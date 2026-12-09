// Compiles LaTeX source to PDF for the /playground editor.
//
// The source is sent to a public TeX Live service. texlive.net is tried first
// because it returns the full LaTeX log when compilation fails; ytotech is the
// fallback if texlive.net is unreachable.

export const maxDuration = 60;

const MAX_SOURCE_BYTES = 200_000;
const COMPILE_TIMEOUT_MS = 45_000;
const LOG_TAIL_CHARS = 12_000;

// Basic per-IP rate limit. It is in-memory, so it resets on restart and is
// per server instance; enough to stop casual abuse of the compile proxy.
const RATE_LIMIT = 20;
const RATE_WINDOW_MS = 60_000;
const hits = new Map<string, number[]>();

function rateLimited(ip: string, now: number): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5_000) hits.clear();
  return recent.length > RATE_LIMIT;
}

type CompileResult =
  | { kind: "pdf"; pdf: ArrayBuffer; compiler: string }
  | { kind: "latex-error"; log: string; compiler: string };

async function compileWithTexlive(source: string, signal: AbortSignal): Promise<CompileResult> {
  const form = new FormData();
  form.append("filecontents[]", source);
  form.append("filename[]", "document.tex");
  form.append("engine", "pdflatex");
  form.append("return", "pdf");

  const res = await fetch("https://texlive.net/cgi-bin/latexcgi", {
    method: "POST",
    body: form,
    signal,
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`texlive.net responded ${res.status}`);

  const type = res.headers.get("content-type") ?? "";
  if (type.includes("application/pdf")) {
    return { kind: "pdf", pdf: await res.arrayBuffer(), compiler: "texlive.net" };
  }
  // On failure texlive.net answers 200 with the plain-text LaTeX log.
  return { kind: "latex-error", log: await res.text(), compiler: "texlive.net" };
}

async function compileWithYtotech(source: string, signal: AbortSignal): Promise<CompileResult> {
  const res = await fetch("https://latex.ytotech.com/builds/sync", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      compiler: "pdflatex",
      resources: [{ main: true, content: source }],
    }),
    signal,
  });

  const type = res.headers.get("content-type") ?? "";
  if (res.ok && type.includes("application/pdf")) {
    return { kind: "pdf", pdf: await res.arrayBuffer(), compiler: "ytotech" };
  }
  if (res.status === 400) {
    const body = await res.text();
    try {
      const parsed = JSON.parse(body) as { logs?: string; error?: string };
      return { kind: "latex-error", log: parsed.logs ?? parsed.error ?? body, compiler: "ytotech" };
    } catch {
      return { kind: "latex-error", log: body, compiler: "ytotech" };
    }
  }
  throw new Error(`ytotech responded ${res.status}`);
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip, Date.now())) {
    return Response.json(
      { error: "Too many compiles. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  let source: unknown;
  try {
    ({ source } = (await request.json()) as { source?: unknown });
  } catch {
    return Response.json({ error: "Request body must be JSON: { source: string }." }, { status: 400 });
  }
  if (typeof source !== "string" || source.trim() === "") {
    return Response.json({ error: "Missing LaTeX source." }, { status: 400 });
  }
  if (new TextEncoder().encode(source).length > MAX_SOURCE_BYTES) {
    return Response.json({ error: "Source is too large (200 KB max)." }, { status: 413 });
  }

  const compilers = [compileWithTexlive, compileWithYtotech];
  const failures: string[] = [];

  for (const compile of compilers) {
    try {
      const result = await compile(source, AbortSignal.timeout(COMPILE_TIMEOUT_MS));
      if (result.kind === "pdf") {
        return new Response(result.pdf, {
          headers: {
            "Content-Type": "application/pdf",
            "Cache-Control": "no-store",
            "X-Compiler": result.compiler,
          },
        });
      }
      return Response.json(
        {
          error: "LaTeX compilation failed.",
          compiler: result.compiler,
          log: result.log.slice(-LOG_TAIL_CHARS),
        },
        { status: 422 }
      );
    } catch (err) {
      failures.push(err instanceof Error ? err.message : String(err));
    }
  }

  return Response.json(
    { error: "All LaTeX compilers are unreachable right now. Try again shortly.", details: failures },
    { status: 502 }
  );
}

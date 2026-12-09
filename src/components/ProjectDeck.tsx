"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { projectFilters, projects, type ProjectCategory } from "@/lib/site";
import { IconClose } from "./icons";

type Filter = "All" | ProjectCategory;
type Project = (typeof projects)[number];

function storeName(url: string) {
  return url.includes("apps.apple.com") ? "App Store" : "Google Play";
}

// Small deterministic "random" so the pile looks scattered but never jumps.
function scatter(i: number) {
  return {
    x: (((i * 53) % 11) - 5) * 16,
    y: (((i * 29) % 7) - 3) * 12,
    rot: (((i * 37) % 13) - 6) * 1.7,
  };
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Scroll-driven project deck: the projects start as a tilted pile, and as the
 * page scrolls each one lifts out to a large centered card, then flies away.
 * With reduced motion the CSS lays the same cards out as a plain grid.
 */
export function ProjectDeck({
  limit,
  headingLevel = "h1",
  id = "projects",
  moreHref,
}: {
  /** Show only the first N projects (after filtering). */
  limit?: number;
  headingLevel?: "h1" | "h2";
  id?: string;
  /** When set, a "View all projects" link appears under the deck. */
  moreHref?: string;
} = {}) {
  const Heading = headingLevel;
  const titleId = `${id}-title`;
  const [filter, setFilter] = useState<Filter>("All");
  const [preview, setPreview] = useState<Project | null>(null);
  const [current, setCurrent] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const list = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)).slice(0, limit),
    [filter, limit]
  );

  // Map scroll position inside the section to a card transform per card.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const n = list.length;
    let frame = 0;
    let lastCurrent = -1;

    function update() {
      frame = 0;
      const rect = section!.getBoundingClientRect();
      const total = section!.offsetHeight - window.innerHeight;
      const s = total > 0 ? clamp(-rect.top / total) : 0;
      const p = -0.4 + s * (n - 0.05);
      const vh = window.innerHeight;

      const active = clamp(Math.round(p - 0.35), 0, n - 1);
      if (active !== lastCurrent) {
        lastCurrent = active;
        setCurrent(active);
      }

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const t = p - i;
        const { x, y, rot } = scatter(i);
        // Pile pose: tilted back, scattered, pushed into depth by how far away it is.
        const k = Math.max(0, -t);
        const pile = { x, y: y + vh * 0.1, z: -k * 34, rx: 50, rz: rot, s: 0.74, o: clamp(8 - k) };
        const center = { x: 0, y: 0, z: 0, rx: 0, rz: 0, s: 1, o: 1 };

        let f;
        let live = false;
        if (t <= -0.4) {
          f = pile;
        } else if (t < 0.1) {
          const e = ease((t + 0.4) / 0.5);
          f = {
            x: lerp(pile.x, 0, e),
            y: lerp(pile.y, 0, e),
            z: lerp(pile.z, 0, e),
            rx: lerp(pile.rx, 0, e),
            rz: lerp(pile.rz, 0, e),
            s: lerp(pile.s, 1, e),
            o: 1,
          };
          live = e > 0.85;
        } else if (t <= 0.6) {
          f = center;
          live = true;
        } else {
          const e = clamp((t - 0.6) / 0.4);
          const ee = e * e;
          f = { x: ee * -40, y: -ee * vh * 1.15, z: 0, rx: ee * 18, rz: ee * -9, s: 1, o: 1 - clamp((e - 0.7) / 0.3) };
        }

        card.style.transform = `translate3d(${f.x}px, ${f.y}px, ${f.z}px) rotateX(${f.rx}deg) rotateZ(${f.rz}deg) scale(${f.s})`;
        card.style.opacity = String(f.o);
        card.style.visibility = f.o <= 0.01 ? "hidden" : "visible";
        card.dataset.live = String(live);
      });
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [list]);

  // Keyboard users: focusing a card scrolls the page to where it is centered.
  function scrollToCard(i: number) {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const total = section.offsetHeight - window.innerHeight;
    const s = clamp((i + 0.75) / (list.length - 0.05));
    const top = section.getBoundingClientRect().top + window.scrollY + s * total;
    if (Math.abs(window.scrollY - top) > 4) window.scrollTo({ top, behavior: "instant" });
  }

  function openPreview(project: Project) {
    setPreview(project);
    dialogRef.current?.showModal();
  }

  return (
    <section
      ref={sectionRef}
      id={id}
      className="deck"
      style={{ "--count": list.length } as CSSProperties}
      aria-labelledby={titleId}
    >
      <div className="deck__stage">
        <div className="deck__head container">
          <Heading id={titleId} className="deck__title">
            Projects
          </Heading>
          <div className="filters deck__filters" role="group" aria-label="Filter projects by category">
            {projectFilters.map((f) => (
              <button
                key={f}
                type="button"
                className="filter-btn"
                aria-pressed={filter === f}
                onClick={() => {
                  setFilter(f);
                  sectionRef.current?.scrollIntoView({ behavior: "instant" });
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="deck__cards">
          {list.map((project, i) => {
            const number = String(projects.indexOf(project) + 1).padStart(2, "0");
            return (
              <div
                key={project.title}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="deck-card"
                style={{ zIndex: list.length - i }}
                onFocus={() => scrollToCard(i)}
                onPointerMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
                }}
              >
                <div className="deck-card__media">
                  {project.image ? (
                    <>
                      <Image src={project.image} alt="" aria-hidden="true" fill sizes="200px" className="deck-card__blur" />
                      <Image
                        src={project.image}
                        alt={`${project.title} preview`}
                        fill
                        sizes="(max-width: 900px) 90vw, 960px"
                        className="deck-card__img"
                      />
                    </>
                  ) : (
                    <span className="deck-card__placeholder">{project.title}</span>
                  )}
                </div>

                {/* Whole-card click target: the store link, or the preview when there is none. */}
                {project.url ? (
                  <a
                    className="deck-card__hit"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Explore ${project.title} on ${storeName(project.url)} (opens in a new tab)`}
                  />
                ) : (
                  <button
                    type="button"
                    className="deck-card__hit"
                    aria-label={`Explore ${project.title}`}
                    onClick={() => openPreview(project)}
                  />
                )}

                <div className="deck-card__info">
                  <span className="deck-card__num">{number}</span>
                  <div>
                    <h2 dir="auto">{project.title}</h2>
                    <span className="deck-card__tag">{project.category}</span>
                  </div>
                  <div className="deck-card__actions">
                    {project.url && (
                      <a
                        className="deck-card__btn"
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} on ${storeName(project.url)}`}
                        title={`Open on ${storeName(project.url)}`}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
                        </svg>
                      </a>
                    )}
                    <button
                      type="button"
                      className="deck-card__btn"
                      onClick={() => openPreview(project)}
                      aria-label={`Preview ${project.title}`}
                      title="Preview"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                      </svg>
                    </button>
                  </div>
                </div>

                <span className="deck-card__explore" aria-hidden="true">
                  Explore
                </span>
              </div>
            );
          })}
        </div>

        <div className="deck__meta container">
          <span aria-hidden="true">
            <strong>{String(current + 1).padStart(2, "0")}</strong> / {String(list.length).padStart(2, "0")}
          </span>
          {moreHref && (
            <Link href={moreHref} className="btn btn--primary deck__more">
              View all {projects.length} projects →
            </Link>
          )}
          <span className="deck__hint" aria-hidden="true">
            Scroll to explore
          </span>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="deck-preview"
        aria-label={preview ? `${preview.title} preview` : "Project preview"}
        onClose={() => setPreview(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        {preview && (
          <div className="deck-preview__body">
            <button
              type="button"
              className="header-pill-btn deck-preview__close"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close preview"
            >
              <IconClose size={16} />
            </button>
            <div className="deck-preview__media">
              {preview.image ? (
                <Image src={preview.image} alt={`${preview.title} preview`} fill sizes="90vw" style={{ objectFit: "contain" }} />
              ) : (
                <span className="deck-card__placeholder">{preview.title}</span>
              )}
            </div>
            <div className="deck-preview__info">
              <div>
                <h2 dir="auto">{preview.title}</h2>
                <span className="deck-card__tag">{preview.category}</span>
              </div>
              {preview.url ? (
                <a className="btn btn--primary" href={preview.url} target="_blank" rel="noopener noreferrer">
                  View on {storeName(preview.url)} ↗
                </a>
              ) : (
                <span className="deck-preview__note">Private client project</span>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

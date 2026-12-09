import type { Metadata } from "next";
import { PlaygroundLoader } from "@/components/playground/PlaygroundLoader";

export const metadata: Metadata = {
  title: "CV LaTeX Playground",
  description: "Edit Ziad Hamdy's CV in LaTeX and preview the PDF live in the browser.",
};

export default function PlaygroundPage() {
  return (
    <section className="pg-page">
      <div className="container pg-intro">
        <div>
          <span className="eyebrow">Playground</span>
          <h1>CV LaTeX Playground</h1>
          <p>
            Edit my CV&apos;s LaTeX source and the PDF re-renders as you type. Your edits and saved versions stay
            in this browser.
          </p>
        </div>
      </div>
      <div className="pg-wrap">
        <PlaygroundLoader />
      </div>
    </section>
  );
}

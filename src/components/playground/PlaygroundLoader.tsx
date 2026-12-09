"use client";

import dynamic from "next/dynamic";
import "./playground.css";

// Monaco and localStorage only exist in the browser, so the playground skips
// server rendering entirely.
const Playground = dynamic(() => import("./Playground"), {
  ssr: false,
  loading: () => (
    <div className="pg pg--loading" aria-busy="true">
      <div className="pg-placeholder">Loading editor…</div>
    </div>
  ),
});

export function PlaygroundLoader() {
  return <Playground />;
}

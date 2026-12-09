"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { site } from "@/lib/site";

// True once the intro has played during this page load, so navigating back to
// the home page inside the app shows a quick fade instead of the full intro.
let introPlayed = false;

/**
 * First-load intro for the home page, modelled on ahmeddoban.vercel.app:
 * the name is drawn stroke by stroke while a progress bar fills, the overlay
 * scales and fades away, then the hero content rises into place.
 *
 * The whole sequence is CSS (see "Home intro" in globals.css), so it is in the
 * server-rendered HTML and still finishes if JavaScript is slow or disabled.
 * JavaScript only removes the finished overlay and decides play vs. skip.
 *
 * Once the entrance has finished, data-intro is switched to "done" directly on
 * the element. Next.js keeps visited pages alive while hidden; when the home page
 * is shown again its CSS animations would restart, so "done" turns them off.
 */
export function HomeIntro({ children }: { children: ReactNode }) {
  const [mode] = useState<"play" | "skip">(() => (introPlayed ? "skip" : "play"));
  const [overlayDone, setOverlayDone] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    introPlayed = true;
    const el = wrapperRef.current;
    const started = performance.now();
    // Runs when the page is hidden (or unmounted). If that happens mid-intro,
    // finish it so returning doesn't replay a half-done entrance. The time check
    // ignores React Strict Mode's immediate mount/unmount/mount in development.
    return () => {
      if (el && performance.now() - started > 300) el.dataset.intro = "done";
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="home-intro"
      data-intro={mode}
      onAnimationEnd={(e) => {
        // The last staged item marks the end of the entrance.
        if ((e.target as HTMLElement).dataset.introLast !== undefined) {
          e.currentTarget.dataset.intro = "done";
        }
      }}
    >
      {mode === "play" && !overlayDone && (
        <div
          className="intro-overlay"
          aria-hidden="true"
          onAnimationEnd={(e) => {
            if (e.target === e.currentTarget) setOverlayDone(true);
          }}
        >
          <svg className="intro-name" viewBox="0 0 640 170">
            <text x="50%" y="62%" textAnchor="middle">
              {Array.from(site.name).map((char, i) => (
                <tspan key={i} style={{ "--i": i } as CSSProperties}>
                  {char === " " ? "\u00a0" : char}
                </tspan>
              ))}
            </text>
          </svg>
          <span className="intro-role">{site.role}</span>
          <div className="intro-bar">
            <span />
          </div>
        </div>
      )}
      {children}
    </div>
  );
}

// The hero name split into letters so each can rise in on its own.
export function AnimatedName({ text }: { text: string }) {
  return (
    <span className="hero-name" aria-hidden="true">
      {Array.from(text).map((char, i) => (
        <span key={i} style={{ "--l": i } as CSSProperties}>
          {char === " " ? "\u00a0" : char}
        </span>
      ))}
    </span>
  );
}

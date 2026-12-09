"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { projectFilters, projects, type ProjectCategory } from "@/lib/site";
import { IconClose } from "./icons";

type Filter = "All" | ProjectCategory;
type Project = (typeof projects)[number];

function storeName(url: string) {
  return url.includes("apps.apple.com") ? "App Store" : "Google Play";
}

// When each card starts leaving the shape (0..0.45), in a shuffled order.
const delayOf = (i: number) => (((i * 7 + 3) % 10) / 10) * 0.45;

type Pose = { x: number; y: number; rot: number; scale: number };
type Shape = "fan" | "heart" | "spiral";
const SHAPES: Shape[] = ["fan", "heart", "spiral"];

/**
 * Where card i of n sits in the collapsed shape, relative to the shape's
 * center. `size` is roughly the shape's radius in px.
 */
function shapePose(shape: Shape, i: number, n: number, size: number): Pose {
  const u = n > 1 ? i / (n - 1) : 0.5;
  if (shape === "fan") {
    // A hand of playing cards, fanned out from a point below.
    const a = ((u - 0.5) * Math.min(110, 18 * n) * Math.PI) / 180;
    return { x: Math.sin(a) * size, y: (1 - Math.cos(a)) * size - size * 0.15, rot: (a * 180) / Math.PI, scale: 0.4 };
  }
  if (shape === "heart") {
    // Classic parametric heart curve, cards tilted along the outline.
    const t = (i / n) * Math.PI * 2 + Math.PI;
    const k = size / 17;
    const x = 16 * Math.sin(t) ** 3 * k;
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * k;
    return { x, y: y - k * 2, rot: (Math.sin(t) * 25), scale: n > 8 ? 0.3 : 0.36 };
  }
  // Spiral: a little whirlpool winding outward.
  const angle = i * 0.85;
  const r = size * (0.12 + 0.88 * Math.sqrt(u));
  return { x: Math.cos(angle) * r, y: Math.sin(angle) * r * 0.8, rot: (angle * 180) / Math.PI + 90, scale: 0.34 };
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Projects grid that starts collapsed into a playful shape (a fanned hand of
 * cards, a heart or a spiral, picked at random). As the section scrolls into
 * view the cards fly out in a random order and land in their grid cells;
 * scrolling back up collapses them into the shape again. The cards are laid out
 * by CSS grid; the script only adds a transform pulling each one into the pile.
 * With reduced motion no transform is applied, so it is a plain grid.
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
  /** When set, a "View all projects" link appears under the grid. */
  moreHref?: string;
} = {}) {
  const Heading = headingLevel;
  const titleId = `${id}-title`;
  const [filter, setFilter] = useState<Filter>("All");
  const [preview, setPreview] = useState<Project | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const list = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)).slice(0, limit),
    [filter, limit]
  );

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>(".deck-card"));
    let frame = 0;
    const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];

    function update() {
      frame = 0;
      const vh = window.innerHeight;
      const top = grid!.getBoundingClientRect().top;
      // Spreading starts once the grid's top has scrolled up to 30% of the
      // viewport, or from where it sits at the top of the page if that is higher
      // (the projects page), so the whole shape is on screen first. Worked out
      // from the grid's page position each time, so it stays right after a
      // resize or phone rotation and does not reset when the filter changes.
      const pageTop = top + window.scrollY;
      const startTop = clamp(pageTop, vh * 0.12, vh * 0.3);
      const p = clamp((startTop - top) / (vh * 0.55));

      // The pile follows the middle of the screen, kept inside the grid area.
      const half = (cards[0]?.offsetHeight ?? 0) / 2;
      const pileX = grid!.clientWidth / 2;
      const size = Math.min(window.innerWidth * 0.34, vh * 0.3, 360);
      const minY = size * 1.05;
      const pileY = clamp(vh * 0.52 - top, minY, Math.max(minY, grid!.clientHeight - half));

      cards.forEach((card, i) => {
        const { x, y, rot, scale } = shapePose(shape, i, cards.length, size);
        const delay = delayOf(i);
        const e = ease(clamp((p - delay) / 0.55));
        const k = 1 - e;
        if (k < 0.001) {
          card.style.transform = "";
          card.dataset.live = "true";
          return;
        }
        const cx = card.offsetLeft + card.offsetWidth / 2;
        const cy = card.offsetTop + card.offsetHeight / 2;
        const dx = (pileX - cx + x) * k;
        const dy = (pileY - cy + y) * k;
        card.style.transform =
          `translate3d(${dx}px, ${dy}px, 0) rotateZ(${rot * k}deg) scale(${1 - (1 - scale) * k})`;
        card.dataset.live = String(e > 0.9);
      });
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    grid.dataset.pile = "ready";
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cards.forEach((card) => {
        card.style.transform = "";
      });
    };
  }, [list]);

  function openPreview(project: Project) {
    setPreview(project);
    dialogRef.current?.showModal();
  }

  return (
    <section id={id} className="deck" aria-labelledby={titleId}>
      <div className="deck__head container">
        <Heading id={titleId} className="deck__title">
          Projects
        </Heading>
        <div className="filters deck__filters" role="group" aria-label="Filter projects by category">
          {projectFilters.map((f) => (
            <button key={f} type="button" className="filter-btn" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div ref={gridRef} className="deck__grid" data-pile="pending">
        {list.map((project, i) => {
          const number = String(projects.indexOf(project) + 1).padStart(2, "0");
          return (
            <div
              key={project.title}
              className="deck-card"
              data-live="true"
              style={{ zIndex: list.length - i }}
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
              }}
            >
              <div className="deck-card__media">
                {project.image ? (
                  <>
                    <Image src={project.image} alt="" aria-hidden="true" fill sizes="160px" className="deck-card__blur" />
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 420px"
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
                  <h3 dir="auto">{project.title}</h3>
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

      {moreHref && (
        <div className="deck__more-wrap">
          <Link href={moreHref} className="btn btn--primary">
            View all {projects.length} projects →
          </Link>
        </div>
      )}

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

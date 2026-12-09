"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { projectFilters, projects, type ProjectCategory } from "@/lib/site";
import { Reveal } from "./Reveal";

type Filter = "All" | ProjectCategory;

function storeName(url: string) {
  return url.includes("apps.apple.com") ? "App Store" : "Google Play";
}

// `limit` shows a fixed number with no "show more" (used on the home page).
// Otherwise `pageSize` cards show first and "Show more projects" reveals the rest.
export function ProjectsGrid({ limit, pageSize = 6 }: { limit?: number; pageSize?: number }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [count, setCount] = useState(pageSize);

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );
  const shown = limit ?? count;
  const visible = filtered.slice(0, shown);
  const hasMore = limit === undefined && filtered.length > shown;

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects by category">
        {projectFilters.map((f) => (
          <button
            key={f}
            type="button"
            className="filter-btn"
            aria-pressed={filter === f}
            onClick={() => {
              setFilter(f);
              setCount(pageSize);
            }}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {visible.map((project, i) => {
          const number = String(projects.indexOf(project) + 1).padStart(2, "0");
          const card = (
            <article className="project">
              <div className="project__media">
                <span className="project__number" aria-hidden="true">
                  {number}
                </span>
                {project.image && (
                  <Image
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    style={{ objectFit: "cover" }}
                  />
                )}
              </div>
              <div className="project__body">
                <span className="project__tag">{project.category}</span>
                <h3 dir="auto">{project.title}</h3>
                {project.url && <span className="project__store">View on {storeName(project.url)} ↗</span>}
              </div>
            </article>
          );
          return (
            <Reveal key={project.title} delay={(i % 3) * 80}>
              {project.url ? (
                <a
                  className="project-link"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title}, view on ${storeName(project.url)} (opens in a new tab)`}
                >
                  {card}
                </a>
              ) : (
                card
              )}
            </Reveal>
          );
        })}
      </div>

      {hasMore && (
        <div className="projects-more">
          <button type="button" className="btn" onClick={() => setCount((c) => c + pageSize)}>
            Show More Projects ({filtered.length - shown} more)
          </button>
        </div>
      )}
    </>
  );
}

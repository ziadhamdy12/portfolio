"use client";

import { useEffect, useRef } from "react";

// Bar grows to its level when it scrolls into view.
export function SkillBar({ name, level, note }: { name: string; level: number; note?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const fill = fillRef.current;
    if (!el || !fill) return;
    const grow = () => {
      fill.style.width = `${level}%`;
    };
    if (!("IntersectionObserver" in window)) {
      grow();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          grow();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [level]);

  return (
    <div className="skill" ref={ref}>
      <div className="skill__head">
        <span>{name}</span>
        <span>{level}%</span>
      </div>
      {note && <p className="skill__note">{note}</p>}
      <div
        className="bar"
        role="progressbar"
        aria-label={`${name} proficiency`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={level}
      >
        <div className="bar__fill" ref={fillRef} />
      </div>
    </div>
  );
}

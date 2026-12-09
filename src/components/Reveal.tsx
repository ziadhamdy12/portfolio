"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

// Fades children in the first time they scroll into view. The visible flag is
// set directly on the element (a one-way visual change), so no re-render is needed.
export function Reveal({ children, delay = 0, className = "" }: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => {
      el.dataset.visible = "true";
    };
    // Anything already on screen shows immediately; the observer handles the rest.
    const rect = el.getBoundingClientRect();
    if ((rect.top < window.innerHeight && rect.bottom > 0) || !("IntersectionObserver" in window)) {
      show();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          show();
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`.trim()}
      style={{ "--delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

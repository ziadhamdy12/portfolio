import { techIcons } from "@/lib/site";

// Scrolling row of technology logos from the Simple Icons CDN.
export function TechStrip() {
  const row = (hidden: boolean) => (
    <ul className="tech-strip__row" aria-hidden={hidden || undefined}>
      {techIcons.map((tech) => (
        <li key={tech.slug} className="tech-strip__item">
          {/* External SVG icons; next/image would need SVG support enabled for no gain. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://cdn.simpleicons.org/${tech.slug}/23968d`}
            alt=""
            width={28}
            height={28}
            loading="lazy"
            decoding="async"
          />
          <span>{tech.name}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <section className="tech-strip" aria-label="Technologies I work with">
      <div className="tech-strip__track">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}

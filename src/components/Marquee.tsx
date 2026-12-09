import { marqueeWords } from "@/lib/site";

// Endless scrolling strip of role keywords. The second copy is decorative.
export function Marquee() {
  const row = (hidden: boolean) => (
    <div className="marquee__row" aria-hidden={hidden || undefined}>
      {marqueeWords.map((word) => (
        <span key={word} className="marquee__item">
          {word}
          <span className="marquee__star" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee" role="presentation">
      <div className="marquee__track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

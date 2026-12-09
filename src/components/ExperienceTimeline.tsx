import { education, experience } from "@/lib/site";
import { Reveal } from "./Reveal";

// Compact work + education timeline for the home page. The resume page has the full detail.
export function ExperienceTimeline() {
  const items = [
    ...experience.map((job) => ({
      key: `${job.company}-${job.period}`,
      period: job.period,
      title: job.role,
      place: `${job.company} · ${job.location}`,
      text: job.points[0],
      note: `Key projects: ${job.projects}`,
    })),
    {
      key: "education",
      period: education.period,
      title: education.degree,
      place: education.school,
      text: education.detail,
      note: `Coursework: ${education.coursework}`,
    },
  ];

  return (
    <div className="timeline timeline--home">
      {items.map((item, i) => (
        <Reveal key={item.key} delay={i * 80}>
          <div className="timeline__item">
            <div className="timeline__period">{item.period}</div>
            <h3 className="timeline__role">{item.title}</h3>
            <div className="timeline__company">{item.place}</div>
            <p>{item.text}</p>
            <p className="timeline__note">{item.note}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

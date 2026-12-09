import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { IconDownload } from "@/components/icons";
import {
  certifications,
  competencies,
  education,
  experience,
  keyProjects,
  languages,
  resumeSummary,
  site,
  technicalSkills,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume",
  description: "Experience, education, and technical skills of Ziad Hamdy, React Native Developer.",
};

export default function ResumePage() {
  return (
    <>
      <PageHero eyebrow="Resume" title="Experience & Education">
        <p>Mobile Application Developer with 3+ years of experience building and deploying full-stack mobile applications.</p>
      </PageHero>

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container resume-layout">
          <div>
            <Reveal>
              <div className="resume-block">
                <h2>Professional Summary</h2>
                <p className="summary">{resumeSummary}</p>
              </div>
            </Reveal>

            <Reveal>
              <div className="resume-block">
                <h2>Professional Experience</h2>
                <div className="timeline">
                  {experience.map((job) => (
                    <div className="timeline__item" key={`${job.company}-${job.period}`}>
                      <div className="timeline__period">{job.period}</div>
                      <h3 className="timeline__role">{job.role}</h3>
                      <div className="timeline__company">
                        {job.company} — {job.location}
                      </div>
                      <ul className="timeline__points">
                        {job.points.map((point) => (
                          <li key={point.slice(0, 40)}>{point}</li>
                        ))}
                      </ul>
                      <p className="timeline__note">
                        <strong>Key projects:</strong> {job.projects}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="resume-block">
                <h2>Key Projects</h2>
                <div className="key-projects">
                  {keyProjects.map((project) => (
                    <article className="key-project" key={project.name}>
                      <h3>
                        {project.name} <span>({project.org})</span>
                      </h3>
                      <p>{project.text}</p>
                      {project.tech && (
                        <p className="key-project__tech">
                          <strong>Technologies:</strong> {project.tech}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="resume-block">
                <h2>Technical Skills</h2>
                <dl className="skill-table">
                  {technicalSkills.map((row) => (
                    <div key={row.label}>
                      <dt>{row.label}</dt>
                      <dd>{row.items}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal>
              <div className="resume-block">
                <h2>Education</h2>
                <div className="timeline">
                  <div className="timeline__item">
                    <div className="timeline__period">{education.period}</div>
                    <h3 className="timeline__role">{education.degree}</h3>
                    <div className="timeline__company">{education.school}</div>
                    <p>{education.detail}</p>
                    <p className="timeline__note">
                      <strong>Relevant coursework:</strong> {education.coursework}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="resume-block">
                <h2>Core Competencies</h2>
                <div className="chips">
                  {competencies.map((c) => (
                    <span className="chip" key={c}>
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <aside className="side-card" aria-label="Resume shortcuts">
            <h3>Quick facts</h3>
            <ul>
              <li>3+ years of experience</li>
              <li>Apps on App Store & Google Play</li>
              <li>{site.location}</li>
            </ul>
            <a href={site.resumePdf} className="btn btn--primary" target="_blank" rel="noopener noreferrer">
              View PDF
            </a>
            <a href={site.resumePdf} className="btn" download>
              <IconDownload size={18} /> Download PDF
            </a>
            <h3 style={{ marginTop: 24 }}>Certifications</h3>
            <ul>
              {certifications.map((c) => (
                <li key={c.name}>
                  <strong>{c.name}:</strong> {c.text}
                </li>
              ))}
            </ul>
            <h3>Languages</h3>
            <ul>
              {languages.map((l) => (
                <li key={l.name}>
                  <strong>{l.name}:</strong> {l.level}
                </li>
              ))}
            </ul>
            <Link href="/contact" className="btn" style={{ width: "100%", justifyContent: "center" }}>
              Get in touch
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}

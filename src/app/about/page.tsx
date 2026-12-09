import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SkillBar } from "@/components/SkillBar";
import { IconArrowRight, IconDownload } from "@/components/icons";
import { aboutParagraphs, heroStats, site, skills } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "About Ziad Hamdy, a React Native developer building scalable cross-platform mobile apps.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About me" title="Building reliable mobile experiences">
        <p>
          React Native Developer with experience building scalable cross-platform mobile applications for iOS and
          Android. Passionate about clean code, seamless user experiences, and high-performance mobile apps.
        </p>
      </PageHero>

      <section className="section">
        <div className="container about-grid">
          <Reveal>
            <div className="photo-frame">
              <Image
                src="/img/profile/ziad.jpg"
                alt={`${site.name} profile photo`}
                fill
                sizes="(max-width: 900px) 80vw, 440px"
                style={{ objectFit: "cover" }}
              />
            </div>
          </Reveal>
          <Reveal delay={150}>
            <span className="eyebrow">Hello</span>
            <h2 className="section-title">Hi, I&apos;m Ziad Hamdy, a React Native Developer</h2>
            <p>Focused on building modern mobile applications.</p>
            {aboutParagraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <div className="hero__actions" style={{ marginTop: 28 }}>
              <Link href="/projects" className="btn btn--primary">
                View My Work <IconArrowRight size={18} />
              </Link>
              <a href={site.resumePdf} className="btn" download>
                <IconDownload size={18} /> Download CV
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Core skills</span>
            <h2 className="section-title">Technologies I work with</h2>
            <p className="section-lead" style={{ marginBottom: 32 }}>
              Technologies and tools I use to build modern mobile applications.
            </p>
            {skills.map((skill) => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} note={skill.note} />
            ))}
          </Reveal>
          <Reveal delay={150}>
            <div className="stats" style={{ marginTop: 0, gridTemplateColumns: "1fr" }}>
              {heroStats.map((stat) => (
                <div className="stat" key={stat.label}>
                  <div className="stat__value">
                    {stat.value}
                    {stat.suffix}
                  </div>
                  <p className="stat__label">{stat.label}</p>
                </div>
              ))}
            </div>
            <blockquote className="quote">
              Building reliable mobile experiences through clean code, modern technologies, and thoughtful design.
            </blockquote>
          </Reveal>
        </div>
      </section>
    </>
  );
}

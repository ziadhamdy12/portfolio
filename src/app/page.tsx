import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { AnimatedName, HomeIntro } from "@/components/HomeIntro";
import { Marquee } from "@/components/Marquee";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { Reveal } from "@/components/Reveal";
import { SkillBar } from "@/components/SkillBar";
import { SkillGroups } from "@/components/SkillGroups";
import { TechStrip } from "@/components/TechStrip";
import { Typewriter } from "@/components/Typewriter";
import {
  IconApi,
  IconArrowRight,
  IconDownload,
  IconGithub,
  IconLinkedin,
  IconMail,
  IconMobile,
  IconPhone,
  IconPin,
  IconWhatsapp,
  serviceIcons,
} from "@/components/icons";
import { helpParagraphs, heroStats, services, site, skills, typedRoles } from "@/lib/site";

export const metadata: Metadata = {
  // Absolute so the tab reads "Ziad Hamdy | React Native & Mobile App Developer".
  title: { absolute: `${site.name} | ${site.tagline}` },
  description: site.description,
};

export default function HomePage() {
  const years = heroStats[0];

  return (
    <>
      <HomeIntro>
        {/* ---------- Hero ---------- */}
        <section className="hero" id="top">
          <div className="container hero__grid">
            <div>
              <div className="intro-item" style={{ "--n": 0 } as CSSProperties}>
                <span className="greeting">Hey there,</span>
              </div>
              <h1 aria-label={`I'm ${site.name}`}>
                <span className="intro-item" style={{ "--n": 0 } as CSSProperties} aria-hidden="true">
                  I&apos;m{" "}
                </span>
                <span className="highlight">
                  <AnimatedName text={site.name} />
                </span>
              </h1>
              <div className="intro-item" style={{ "--n": 1 } as CSSProperties}>
                <div className="typed-line">
                  <Typewriter words={typedRoles} />
                </div>
                <p>
                  React Native developer building high-performance cross-platform apps for iOS and Android,
                  from clean architecture and API integration to App Store and Google Play releases. Currently
                  building the {site.currentCompany.project} app at {site.currentCompany.name}, Cairo.
                </p>
              </div>
              <div className="intro-item" style={{ "--n": 2 } as CSSProperties}>
                <div className="hero__actions">
                  <Link href="/projects" className="btn btn--primary">
                    View My Work <IconArrowRight size={18} />
                  </Link>
                  <Link href="/contact" className="btn">
                    Get In Touch
                  </Link>
                  <a href={site.resumePdf} className="btn" download>
                    <IconDownload size={18} /> Resume
                  </a>
                </div>
              </div>
              <div className="intro-item" style={{ "--n": 3 } as CSSProperties}>
                <div className="hero__meta">
                  <div className="company-badge">
                    <span className="company-badge__dot" aria-hidden="true" />
                    <span>
                      <small>Currently at</small>
                      <strong>{site.currentCompany.name}</strong>
                    </span>
                  </div>
                  <div className="social-row">
                    <a
                      className="icon-btn"
                      href={site.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                    >
                      <IconLinkedin />
                    </a>
                    <a
                      className="icon-btn"
                      href={site.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                    >
                      <IconGithub />
                    </a>
                    <a
                      className="icon-btn"
                      href={site.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp"
                    >
                      <IconWhatsapp />
                    </a>
                    <a className="icon-btn" href={`mailto:${site.email}`} aria-label="Email">
                      <IconMail />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="hero__photo intro-item intro-item--zoom" style={{ "--n": 1 } as CSSProperties}>
              <div className="photo-frame">
                <Image
                  src="/img/profile/ziad.jpg"
                  alt={`${site.name}, React Native Developer`}
                  fill
                  priority
                  sizes="(max-width: 900px) 80vw, 420px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <span className="float-chip float-chip--1">
                <IconMobile size={18} /> Mobile Apps
              </span>
              <span className="float-chip float-chip--2">
                <IconApi size={18} /> React Native
              </span>
              <div className="years-badge">
                <strong>
                  {years.value}
                  {years.suffix}
                </strong>
                <span>Years of experience</span>
              </div>
            </div>
          </div>
        </section>

        <div className="intro-item" data-intro-last style={{ "--n": 4 } as CSSProperties}>
          <Marquee />
        </div>
      </HomeIntro>

      {/* ---------- What do I help ---------- */}
      <section className="section" id="services">
        <div className="container help-grid">
          <Reveal>
            <span className="eyebrow">What I do</span>
            <h2 className="section-title">What do I help?</h2>
            {helpParagraphs.map((text) => (
              <p key={text.slice(0, 24)} className="help-text">
                {text}
              </p>
            ))}
            <div className="stats stats--compact">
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
          </Reveal>

          <div className="service-list">
            {services.map((service, i) => {
              const Icon = serviceIcons[service.icon];
              return (
                <Reveal key={service.title} delay={i * 80}>
                  <article className="card card--row">
                    <div className="card__icon">
                      <Icon size={24} />
                    </div>
                    <div>
                      <h3>{service.title}</h3>
                      <p>{service.text}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Experience ---------- */}
      <section className="section section--alt" id="experience">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Career</span>
            <h2 className="section-title">My Work Experience</h2>
            <p className="section-lead">Where I&apos;ve worked and what I&apos;ve shipped along the way.</p>
          </Reveal>
          <ExperienceTimeline />
          <Link href="/resume" className="btn">
            Full resume <IconArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ---------- Skills ---------- */}
      <section className="section" id="skills">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Toolbox</span>
            <h2 className="section-title">Skills &amp; Expertise</h2>
            <p className="section-lead">
              The technologies I use to design, build, test, and ship mobile apps.
            </p>
          </Reveal>
          <div className="skill-bars">
            {skills.map((skill) => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} note={skill.note} />
            ))}
          </div>
          <SkillGroups />
        </div>
      </section>

      {/* ---------- Projects ---------- */}
      <section className="section section--alt" id="projects">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Selected work</span>
            <h2 className="section-title">Projects</h2>
            <p className="section-lead">
              Apps delivered across food, finance, and e-learning. Cards with a store badge open the live listing.
            </p>
          </Reveal>
          <ProjectsGrid pageSize={6} />
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section className="section" id="contact">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Contact</span>
            <h2 className="section-title contact-title">Let&apos;s make something amazing together.</h2>
            <p className="section-lead">
              Start by{" "}
              <a className="say-hi" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                saying hi
              </a>{" "}
              on WhatsApp, or reach me any of these ways.
            </p>
          </Reveal>
          <div className="contact-cards">
            <Reveal>
              <div className="contact-card">
                <span className="info-item__icon">
                  <IconPin size={20} />
                </span>
                <strong>Location</strong>
                <span>{site.location}</span>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <a className="contact-card" href={`mailto:${site.email}`}>
                <span className="info-item__icon">
                  <IconMail size={20} />
                </span>
                <strong>Email</strong>
                <span>{site.email}</span>
              </a>
            </Reveal>
            <Reveal delay={160}>
              <a className="contact-card" href={site.phoneHref}>
                <span className="info-item__icon">
                  <IconPhone size={20} />
                </span>
                <strong>Call</strong>
                <span>{site.phone}</span>
              </a>
            </Reveal>
            <Reveal delay={240}>
              <a className="contact-card" href={site.resumePdf} download>
                <span className="info-item__icon">
                  <IconDownload size={20} />
                </span>
                <strong>CV</strong>
                <span>Click to download</span>
              </a>
            </Reveal>
          </div>
          <div className="contact-actions">
            <Link href="/contact" className="btn btn--primary">
              Send Message <IconArrowRight size={18} />
            </Link>
            <Link href="/playground" className="btn">
              Try the CV LaTeX playground
            </Link>
          </div>
        </div>
      </section>

      <TechStrip />
    </>
  );
}

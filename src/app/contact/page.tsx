import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { IconDownload, IconMail, IconPhone, IconPin, IconWhatsapp } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Ziad Hamdy for mobile app projects, freelance work, or full-time roles.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's build something great">
        <p>
          Have a project idea, freelance opportunity, or a full-time role in mind? I&apos;m always open to
          discussing mobile app development and collaborations.
        </p>
      </PageHero>

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container contact-grid">
          <Reveal>
            <h2 className="section-title" style={{ fontSize: "1.6rem" }}>
              Contact information
            </h2>
            <p>
              Available for freelance work, collaborations, and full-time opportunities in mobile app development.
            </p>
            <div className="info-item">
              <span className="info-item__icon">
                <IconPin size={20} />
              </span>
              <div>
                <strong>Location</strong>
                <span style={{ color: "var(--muted)" }}>{site.location}</span>
              </div>
            </div>
            <div className="info-item">
              <span className="info-item__icon">
                <IconPhone size={20} />
              </span>
              <div>
                <strong>Phone</strong>
                <a href={site.phoneHref}>{site.phone}</a>
              </div>
            </div>
            <div className="info-item">
              <span className="info-item__icon">
                <IconMail size={20} />
              </span>
              <div>
                <strong>Email</strong>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
            </div>
            <div className="info-item">
              <span className="info-item__icon">
                <IconWhatsapp size={20} />
              </span>
              <div>
                <strong>WhatsApp</strong>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                  Start by saying hi
                </a>
              </div>
            </div>
            <div className="info-item">
              <span className="info-item__icon">
                <IconDownload size={20} />
              </span>
              <div>
                <strong>CV</strong>
                <a href={site.resumePdf} download>
                  Click to download
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <h2 className="section-title" style={{ fontSize: "1.6rem" }}>
              Send me a message
            </h2>
            <p>Share a bit about your app idea or project and I&apos;ll get back to you as soon as possible.</p>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}

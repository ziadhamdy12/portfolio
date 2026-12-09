import Link from "next/link";
import { navLinks, site } from "@/lib/site";
import { IconGithub, IconLinkedin, IconMail, IconPhone, IconWhatsapp } from "./icons";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link href="/" className="brand footer-brand">
            Ziad<span>.</span>Hamdy
          </Link>
          <p>
            {site.role} building fast, reliable cross-platform apps for iOS and Android.
          </p>
          <div className="social-row">
            <a className="icon-btn" href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <IconLinkedin />
            </a>
            <a className="icon-btn" href={site.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <IconGithub />
            </a>
            <a className="icon-btn" href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <IconWhatsapp />
            </a>
            <a className="icon-btn" href={`mailto:${site.email}`} aria-label="Email">
              <IconMail />
            </a>
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="footer-heading">Pages</h2>
          <ul className="footer-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer-heading">Contact</h2>
          <ul className="footer-links">
            <li>
              <a href={`mailto:${site.email}`}>
                <IconMail size={16} /> {site.email}
              </a>
            </li>
            <li>
              <a href={site.phoneHref}>
                <IconPhone size={16} /> {site.phone}
              </a>
            </li>
            <li>
              <a href={site.resumePdf} download>
                Download CV (PDF)
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {site.copyrightYear} {site.name}. All rights reserved.
        </p>
        <p>{site.location}</p>
      </div>
    </footer>
  );
}

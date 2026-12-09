"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { navLinks, site } from "@/lib/site";
import { IconClose, IconMenu, IconMoon, IconPhone, IconSun } from "./icons";

// The theme lives on <html data-theme>, set before paint by the inline script
// in layout.tsx. Components read it as an external store.
function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const getTheme = () => (document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");
const getServerTheme = () => "dark" as const;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);

  // Close the mobile menu when the route changes.
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#000000" : "#f7f6f0");
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage may be blocked; the theme still applies for this page */
    }
  }

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="brand" aria-label={`${site.name} home`}>
          {site.name}
        </Link>

        <div className="nav-panel" data-open={open} id="site-nav">
          <nav aria-label="Primary">
            <ul className="nav">
              {navLinks.map((link) => {
                const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link href={link.href} aria-current={active ? "page" : undefined}>
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="header-actions">
          <a className="header-phone" href={site.phoneHref} aria-label={`Call ${site.phone}`}>
            <span className="header-phone__number">{site.phone.replace(/\s+/g, "")}</span>
            <span className="header-pill-btn" aria-hidden="true">
              <IconPhone size={16} />
            </span>
          </a>
          <button
            type="button"
            className="header-pill-btn"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? <IconSun size={16} /> : <IconMoon size={16} />}
          </button>
          <button
            type="button"
            className="header-pill-btn menu-toggle"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>
    </header>
  );
}

"use client";

import { useEffect, useState } from "react";

const links = [
  ["work", "Work"],
  ["about", "About"],
  ["experience", "Experience"],
  ["expertise", "Expertise"],
  ["contact", "Contact"],
];

export default function Header() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-25% 0px -65% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Main navigation">
        <a className="wordmark" href="#top" aria-label="Bright Obodo, home">BO.</a>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-links" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <div id="primary-links" className={`nav-links${open ? " is-open" : ""}`}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="nav-cv" href="https://drive.google.com/file/d/1vYSHSqqL4BAyoeLAdQ0XJ38z8m0Aku5l/view?usp=sharing" target="_blank" rel="noreferrer">Download CV ↗</a>
        </div>
      </nav>
    </header>
  );
}

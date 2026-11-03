"use client";

import { useState, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";
import { motion } from "motion/react";

const navLinks = [
  { label: "Tentang", href: "#about" },
  { label: "Cerita KopTum", href: "#cerita" },
  { label: "Pilihan rasa", href: "#bento" },
  { label: "Temukan KopTum", href: "#cta" },
];

const socials = [
  { label: "Instagram", href: "https://instagram.com/tuamuda.kopi" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let previousY = window.scrollY;
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      setScrolled(y > 60);
      if (y < 80) setHidden(false);
      else if (Math.abs(y - previousY) >= 6) setHidden(y > previousY);
      if (Math.abs(y - previousY) >= 6 || y < 80) previousY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setOpen(false);
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 600);
  };

  return (
    <>
      {/* Navbar bar */}
      <nav
        className={`navbar${scrolled ? " scrolled" : ""}${hidden && !open ? " navbar-hidden" : ""}`}
      >
        <a
          className="navbar-logo"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          KopTum
        </a>

        <div className="navbar-actions">
        <ThemeToggle />
        <button
          className={`menu-btn${open ? " open" : ""}`}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
        </div>
      </nav>

      {/* Fullscreen overlay menu */}
      <div id="main-menu" className={`fullscreen-menu${open ? " open" : ""}`} inert={!open} aria-hidden={!open}>
        <div className="fullscreen-menu-inner">
          {/* Big nav links */}
          <nav>
            <ul className="menu-nav-links">
              {navLinks.map((link, i) => (
                <li key={link.label} className="menu-nav-item">
                  <motion.a
                    href={link.href}
                    className="menu-nav-link"
                    data-text={link.label}
                    aria-label={link.label}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    initial={{ y: "110%", opacity: 0 }}
                    animate={open ? { y: 0, opacity: 1 } : { y: "110%", opacity: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: open ? 0.1 + i * 0.08 : 0,
                      ease: [0.76, 0, 0.24, 1],
                    }}
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social + contact links */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "2rem",
            }}
          >
            <div className="menu-social">
              {socials.map((s, i) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="menu-social-link"
                  style={{
                    fontSize: "0.875rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "var(--text-muted)",
                    textDecoration: "none",
                    transition: "color 0.3s ease",
                  }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{
                    duration: 0.5,
                    delay: open ? 0.4 + i * 0.06 : 0,
                  }}
                  whileHover={{ color: "var(--brand)" }}
                >
                  {s.label}
                </motion.a>
              ))}
            </div>
            <div className="menu-info">
              <p>Bukittinggi–Pasaman</p>
              <p>Setiap hari · 07.20–12.40 WIB</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

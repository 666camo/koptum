"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import ThemeToggle from "./ThemeToggle";
import { motion } from "motion/react";

const navLinks = [
  { label: "Pilihan rasa", href: "#bento" },
  { label: "Tentang", href: "#about" },
  { label: "Cerita KopTum", href: "#cerita" },
  { label: "Temukan KopTum", href: "#cta" },
];

const socials = [
  { label: "Instagram", href: "https://instagram.com/tuamuda.kopi" },
];

export default function Navbar({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const navigationRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);

  const [hidden, setHidden] = useState(false);
  const [galleryVisible, setGalleryVisible] = useState(false);

  useEffect(() => {
    const gallery = document.getElementById("cerita");
    if (!gallery) return;
    const observer = new IntersectionObserver(([entry]) => {
      setGalleryVisible(entry.isIntersecting);
    });
    observer.observe(gallery);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const menuButton = menuButtonRef.current;
    const previousOverflow = root.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    menuButton?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onOpenChange(false);
      }
      if (event.key !== "Tab") return;
      const controls = navigationRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (!controls?.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      root.style.overflow = previousOverflow;
      document.body.style.overflow = previousBodyOverflow;
      menuButton?.focus({ preventScroll: true });
    };
  }, [open, onOpenChange]);

  useEffect(() => {
    let previousY = window.scrollY;
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      setScrolled(y > 60);
      if (y < 80) setHidden(false);
      else if (Math.abs(y - previousY) >= 6) setHidden(y > previousY);
      if (Math.abs(y - previousY) >= 6 || y < 80) previousY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    onOpenChange(false);
    // Wait for the dialog's scroll lock and background inert state to clear.
    requestAnimationFrame(() => {
      const el = document.getElementById(href.slice(1));
      if (!el) return;
      if (window.location.hash !== href) window.history.pushState(null, "", href);
      el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
      el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    });
  };

  return (
    <div ref={navigationRef} role={open ? "dialog" : undefined} aria-modal={open ? true : undefined} aria-label={open ? "Menu utama KopTum" : undefined}>
      {/* Navbar bar */}
      <nav
        className={`navbar${scrolled ? " scrolled" : ""}${hidden && !open && !galleryVisible ? " navbar-hidden" : ""}`}
      >
        <a
          className="navbar-logo"
          href="#sequence"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#sequence");
          }}
        >
          <span className="navbar-logo-badge">
            <Image src="/brand/koptum-original.jpg" alt="KopTum — beranda" width={864} height={864} unoptimized loading="eager" />
          </span>
        </a>

        <div className="navbar-actions">
        <ThemeToggle />
        <button
          ref={menuButtonRef}
          className={`menu-btn${open ? " open" : ""}`}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => onOpenChange(!open)}
        >
          <span />
          <span />
          <span />
        </button>
        </div>
      </nav>

      {/* Fullscreen overlay menu */}
      <div id="main-menu" className={`fullscreen-menu${open ? " open" : ""}`} inert={!open} aria-hidden={!open} data-lenis-prevent>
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
    </div>
  );
}

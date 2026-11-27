"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import ThemeToggle from "./ThemeToggle";
import KineticNavigation from "@/components/ui/sterling-gate-kinetic-navigation";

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
            className="kinetic-trigger"
            aria-label={open ? "Tutup navigasi" : "Buka navigasi"}
            aria-expanded={open}
            aria-controls="main-menu"
            onClick={() => onOpenChange(!open)}
          >
            <span className="kinetic-label" aria-hidden="true"><span>Navigasi</span><span>Tutup</span></span>
            <span className="kinetic-plus" aria-hidden="true" />
          </button>
        </div>
      </nav>

      <KineticNavigation open={open} onClose={() => onOpenChange(false)} onNavigate={handleNavClick} />
    </div>
  );
}

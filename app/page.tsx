"use client";

import { useEffect, useRef, useState } from "react";
import SequenceScroll from "./components/SequenceScroll";
import Lenis from "lenis";

import Navbar from "./components/Navbar";
import AboutSection from "./components/AboutSection";
import DocumentarySection from "./components/DocumentarySection";
import BentoSection from "./components/BentoSection";
import SpecialMenu from "./components/SpecialMenu";
import CtaSection from "./components/CtaSection";
import Footer from "./components/Footer";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    window.history.scrollRestoration = "auto";

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function syncScrolling() {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      if (reducedMotion.matches) return;

      const lenis = new Lenis({ autoRaf: true, duration: 1.2, smoothWheel: true });
      if (document.querySelector('[aria-modal="true"]')) lenis.stop();
      lenisRef.current = lenis;
    }

    syncScrolling();
    reducedMotion.addEventListener("change", syncScrolling);
    return () => {
      reducedMotion.removeEventListener("change", syncScrolling);
      lenisRef.current?.destroy();
    };
  }, []);

  useEffect(() => {
    if (menuOpen) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, [menuOpen]);

  return (
    <main>
      <Navbar open={menuOpen} onOpenChange={setMenuOpen} />
      <div inert={menuOpen}>
      <SequenceScroll />
      <div className="relative z-10">
        <BentoSection />
        <SpecialMenu />
        <AboutSection />
        <DocumentarySection />
        <CtaSection />
        <Footer />
      </div>
      </div>
    </main>
  );
}

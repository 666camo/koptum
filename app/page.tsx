"use client";

import { useEffect, useRef, useState } from "react";
import SequenceScroll from "./components/SequenceScroll";
import Lenis from "lenis";

import Navbar from "./components/Navbar";
import AboutSection from "./components/AboutSection";
import DocumentarySection from "./components/DocumentarySection";
import BentoSection from "./components/BentoSection";
import StatsSection from "./components/StatsSection";
import CtaSection from "./components/CtaSection";
import Footer from "./components/Footer";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const rafIdRef = useRef<number>(0);

  useEffect(() => {
    window.history.scrollRestoration = "auto";

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      rafIdRef.current = requestAnimationFrame(raf);
    }
    rafIdRef.current = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafIdRef.current);
      lenis.destroy();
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
      <div className="-mt-[100vh] relative z-10">
        <div className="brand-ribbon" aria-label="Rasa klasik, harga asik. Kopi lintas generasi.">
          <span>Rasa klasik.</span><svg className="ribbon-flower" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M12 2v20M2 12h20M5 5l14 14M5 19 19 5" /></svg><span>Harga asik.</span>
          <span className="ribbon-detail" aria-hidden="true">KOPI LINTAS GENERASI</span>
        </div>
        <BentoSection />
        <AboutSection />
        <DocumentarySection />
        <StatsSection />
        <CtaSection />
        <Footer />
      </div>
      </div>
    </main>
  );
}

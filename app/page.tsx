"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import dynamic from "next/dynamic";
import Lenis from "lenis";

import Navbar from "./components/Navbar";
import AboutSection from "./components/AboutSection";
import DocumentarySection from "./components/DocumentarySection";
import BentoSection from "./components/BentoSection";
import StatsSection from "./components/StatsSection";
import CtaSection from "./components/CtaSection";
import Footer from "./components/Footer";

const SequenceScroll = dynamic(() => import("./components/SequenceScroll"), {
  ssr: false,
});

const TOTAL_FRAMES = 192;

function getFrameUrl(i: number) {
  return `/sequence/ezgif-frame-${String(i).padStart(3, "0")}.jpg`;
}

async function preloadImages(
  onProgress: (progress: number) => void
): Promise<HTMLImageElement[]> {
  let loaded = 0;
  const images: HTMLImageElement[] = new Array(TOTAL_FRAMES);

  const promises = Array.from({ length: TOTAL_FRAMES }, (_, i) => {
    return new Promise<void>((resolve) => {
      const img = new Image();
      img.src = getFrameUrl(i + 1);
      images[i] = img;
      img.onload = () => {
        loaded++;
        onProgress(loaded / TOTAL_FRAMES);
        resolve();
      };
      img.onerror = () => {
        loaded++;
        onProgress(loaded / TOTAL_FRAMES);
        resolve();
      };
    });
  });

  await Promise.all(promises);
  return images;
}

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const lenisRef = useRef<Lenis | null>(null);
  const rafIdRef = useRef<number>(0);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.scrollTo(0, { immediate: true });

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
    preloadImages((p) => setProgress(p)).then((imgs) => {
      setImages(imgs);
      setTimeout(() => setLoading(false), 600);
    });
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            className="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.div
              className="preloader-logo"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
            >
              KopTum
            </motion.div>

            <div className="preloader-bar">
              <motion.div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "var(--brand)",
                  transformOrigin: "left",
                  scaleX: progress,
                }}
                transition={{ duration: 0.1 }}
              />
            </div>

            <motion.p
              className="preloader-count"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {Math.round(progress * 100)}%
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <main
        style={{
          opacity: loading ? 0 : 1,
          transition: "opacity 0.6s ease",
        }}
      >
        <Navbar />
        <SequenceScroll images={images} />

        <div className="-mt-[100vh] relative z-10">
          <AboutSection />
          <DocumentarySection />
          <BentoSection />
          <StatsSection />
          <CtaSection />
          <Footer />
        </div>
      </main>
    </>
  );
}

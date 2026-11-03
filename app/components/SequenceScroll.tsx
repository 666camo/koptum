"use client";

import { useEffect, useRef, useCallback } from "react";
import { useMotionValue, useTransform, motion, useSpring } from "motion/react";

const TOTAL_FRAMES = 192;

function MagneticButton() {
  const btnRef = useRef<HTMLDivElement>(null);
  const xSpring = useSpring(0, { stiffness: 200, damping: 20 });
  const ySpring = useSpring(0, { stiffness: 200, damping: 20 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    xSpring.set((e.clientX - cx) * 0.4);
    ySpring.set((e.clientY - cy) * 0.4);
  }, [xSpring, ySpring]);

  const handleMouseLeave = useCallback(() => {
    xSpring.set(0);
    ySpring.set(0);
  }, [xSpring, ySpring]);

  return (
    <div
      ref={btnRef}
      className="magnetic-btn-wrap"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.a href="#cta"
        className="magnetic-btn"
        style={{ x: xSpring, y: ySpring }}
        whileTap={{ scale: 0.97 }}
      >
        <span>Temukan KopTum</span>
        <svg className="magnetic-btn-arrow" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M4 16L16 4M16 4H8M16 4v8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.a>
    </div>
  );
}

interface SequenceScrollProps {
  images: HTMLImageElement[];
}

export default function SequenceScroll({ images }: SequenceScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const currentFrameRef = useRef(-1);
  const rafRef = useRef<number>(0);
  const imagesRef = useRef<HTMLImageElement[]>(images);

  const progressMotion = useMotionValue(0);

  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    const imgs = imagesRef.current;
    if (!canvas || !imgs || imgs.length === 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const idx = Math.min(Math.max(Math.round(frameIndex), 0), TOTAL_FRAMES - 1);
    const img = imgs[idx];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = window.devicePixelRatio || 1;
    const displayW = canvas.clientWidth;
    const displayH = canvas.clientHeight;
    if (displayW === 0 || displayH === 0) return;

    const canvasW = Math.round(displayW * dpr);
    const canvasH = Math.round(displayH * dpr);
    if (canvas.width !== canvasW || canvas.height !== canvasH) {
      canvas.width = canvasW;
      canvas.height = canvasH;
    }

    const scale = Math.max(canvasW / img.naturalWidth, canvasH / img.naturalHeight);
    const drawW = img.naturalWidth * scale;
    const drawH = img.naturalHeight * scale;

    ctx.clearRect(0, 0, canvasW, canvasH);
    ctx.drawImage(img, (canvasW - drawW) / 2, (canvasH - drawH) / 2, drawW, drawH);
  }, []);

  useEffect(() => {
    const tick = () => {
      const container = containerRef.current;
      if (container) {
        const rect = container.getBoundingClientRect();
        const total = container.scrollHeight - window.innerHeight;
        if (total > 0) {
          const progress = Math.min(Math.max(-rect.top / total, 0), 1);
          progressMotion.set(progress);

          const frameIndex = Math.round(progress * (TOTAL_FRAMES - 1));
          if (frameIndex !== currentFrameRef.current) {
            currentFrameRef.current = frameIndex;
            drawFrame(frameIndex);
          }
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [drawFrame, progressMotion]);

  useEffect(() => {
    imagesRef.current = images;
    if (images.length > 0) {
      currentFrameRef.current = -1;
    }
  }, [images]);

  useEffect(() => {
    const onResize = () => {
      currentFrameRef.current = -1;
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const op0 = useTransform(progressMotion, [0, 0.15, 0.22], [1, 1, 0]);
  const y0 = useTransform(progressMotion, [0, 0.22], [0, -30]);
  const pe0 = useTransform(op0, (v: number) => (v > 0.1 ? "auto" : "none"));

  const op1 = useTransform(progressMotion, [0.24, 0.31, 0.44, 0.51], [0, 1, 1, 0]);
  const y1 = useTransform(progressMotion, [0.24, 0.31, 0.44, 0.51], [30, 0, 0, -30]);
  const pe1 = useTransform(op1, (v: number) => (v > 0.1 ? "auto" : "none"));

  const op2 = useTransform(progressMotion, [0.54, 0.61, 0.73, 0.80], [0, 1, 1, 0]);
  const y2 = useTransform(progressMotion, [0.54, 0.61, 0.73, 0.80], [30, 0, 0, -30]);
  const pe2 = useTransform(op2, (v: number) => (v > 0.1 ? "auto" : "none"));

  const op3 = useTransform(progressMotion, [0.82, 0.90, 1], [0, 1, 1]);
  const y3 = useTransform(progressMotion, [0.82, 0.90, 1], [30, 0, 0]);
  const pe3 = useTransform(op3, (v: number) => (v > 0.1 ? "auto" : "none"));

  return (
    <div ref={containerRef} className="sequence-container" id="sequence">
      <div className="sequence-sticky">
        <canvas ref={canvasRef} className="sequence-canvas" />

        <div className="sequence-overlay">
          <motion.div
            className="overlay-text center"
            style={{ opacity: op0, y: y0, pointerEvents: pe0 }}
          >
            <span className="hero-eyebrow">Bukittinggi–Pasaman</span>
            <h1 className="hero-title">
              Satu kopi untuk<br />
              <span className="gold">Semua Generasi</span>
            </h1>
            <p className="hero-sub">
              Kopi lintas generasi.<br />
              Rasa klasik, harga asik.
            </p>
          </motion.div>

          <motion.div
            className="overlay-text left"
            style={{ opacity: op1, y: y1, pointerEvents: pe1 }}
          >
            <div className="slogan-number">01</div>
            <div className="slogan-text">
              Rasa klasik.<br />Teman ngobrol<br />lintas generasi.
            </div>
            <p className="slogan-small">Satu kopi untuk semua generasi</p>
          </motion.div>

          <motion.div
            className="overlay-text right"
            style={{ opacity: op2, y: y2, pointerEvents: pe2 }}
          >
            <div className="slogan-number">02</div>
            <div className="slogan-text">
              Cari rasa<br />yang kamu<br />suka.
            </div>
            <p className="slogan-small">Strong · Soft · Cokelat · Matcha</p>
          </motion.div>

          <motion.div
            className="overlay-text center"
            style={{ opacity: op3, y: y3, pointerEvents: pe3 }}
          >
            <p className="cta-tagline">Waktunya ngopi</p>
            <h2 className="cta-heading">
              Ketemu di<br />
              <span className="sequence-accent">KopTum?</span>
            </h2>
            <MagneticButton />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

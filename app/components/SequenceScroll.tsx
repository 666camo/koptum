"use client";

import { useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { useMotionValue, useTransform, motion } from "motion/react";

const TOTAL_FRAMES = 238;
const KEYFRAME_COUNT = 13;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function frameSrc(index: number) {
  return `/sequence-webp/frame-${String(index + 1).padStart(3, "0")}.webp`;
}

function MenuLink({ label = "Pilih rasa" }: { label?: string }) {
  return (
    <a href="#bento" className="magnetic-btn">
      <span>{label}</span><span aria-hidden="true">↓</span>
    </a>
  );
}

export default function SequenceScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const currentFrameRef = useRef(-1);
  const rafRef = useRef<number>(0);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  const progressMotion = useMotionValue(0);

  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    const imgs = imagesRef.current;
    if (!canvas || !imgs || imgs.length === 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const idx = Math.min(Math.max(Math.round(frameIndex), 0), TOTAL_FRAMES - 1);
    let img = imgs[idx];
    // Keep the scene visible while the requested frame is still downloading.
    for (let distance = 1; !img && distance < TOTAL_FRAMES; distance++) {
      img = imgs[idx - distance] || imgs[idx + distance];
    }
    if (!img) return;


    const dpr = Math.min(window.devicePixelRatio || 1, 2);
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
        const total = container.scrollHeight - (canvasRef.current?.clientHeight || window.innerHeight);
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
    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
    let stopLoading = () => {};
    const start = () => {
      stopLoading();
      imagesRef.current = [];
      currentFrameRef.current = -1;
      canvasRef.current?.getContext("2d")?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      if (reducedMotion.matches) return;

      let stopped = false;
      const pending = new Set<() => void>();
      // Sparse keyframes cover the full scroll before filling in the sequence.
      const keyframes = Array.from({ length: KEYFRAME_COUNT }, (_, index) =>
        Math.round((index / (KEYFRAME_COUNT - 1)) * (TOTAL_FRAMES - 1)),
      );
      const allFrames = Array.from({ length: TOTAL_FRAMES }, (_, index) => index);
      const queue = [...new Set([...keyframes, ...allFrames])];
      const load = (index: number) => new Promise<void>((resolve) => {
        const img = new window.Image();
        const finish = () => {
          clearTimeout(timeout);
          img.onload = img.onerror = null;
          pending.delete(cancel);
          if (!stopped && img.complete && img.naturalWidth > 0) {
            imagesRef.current[index] = img;
            currentFrameRef.current = -1;
          }
          resolve();
        };
        const cancel = () => { img.removeAttribute("src"); finish(); };
        const timeout = window.setTimeout(cancel, 15000);
        pending.add(cancel);
        img.onload = img.onerror = finish;
        img.src = frameSrc(index);
      });
      const worker = async () => {
        while (!stopped && queue.length) await load(queue.shift()!);
      };
      stopLoading = () => {
        stopped = true;
        for (const cancel of pending) cancel();
      };
      void load(queue.shift()!).then(() => {
        if (!stopped) for (let i = 0; i < 4; i++) void worker();
      });
    };
    start();
    reducedMotion.addEventListener("change", start);
    return () => {
      stopLoading();
      reducedMotion.removeEventListener("change", start);
    };
  }, []);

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
  const visible0 = useTransform(op0, (v: number) => (v > 0.1 ? "visible" : "hidden"));

  const op1 = useTransform(progressMotion, [0.24, 0.31, 0.44, 0.51], [0, 1, 1, 0]);
  const y1 = useTransform(progressMotion, [0.24, 0.31, 0.44, 0.51], [30, 0, 0, -30]);
  const pe1 = useTransform(op1, (v: number) => (v > 0.1 ? "auto" : "none"));

  const op2 = useTransform(progressMotion, [0.54, 0.61, 0.73, 0.80], [0, 1, 1, 0]);
  const y2 = useTransform(progressMotion, [0.54, 0.61, 0.73, 0.80], [30, 0, 0, -30]);
  const pe2 = useTransform(op2, (v: number) => (v > 0.1 ? "auto" : "none"));

  const op3 = useTransform(progressMotion, [0.82, 0.90, 1], [0, 1, 1]);
  const y3 = useTransform(progressMotion, [0.82, 0.90, 1], [30, 0, 0]);
  const pe3 = useTransform(op3, (v: number) => (v > 0.1 ? "auto" : "none"));
  const visible3 = useTransform(op3, (v: number) => (v > 0.1 ? "visible" : "hidden"));

  return (
    <div ref={containerRef} className="sequence-container" id="sequence">
      <div className="sequence-sticky">
        <div className="sequence-poster">
          <Image src={frameSrc(0)} alt="" fill unoptimized
            loading="eager" fetchPriority="high" sizes="100vw" style={{ objectFit: "cover" }} />
        </div>
        <canvas ref={canvasRef} className="sequence-canvas" aria-hidden="true" />

        <div className="sequence-overlay">
          <motion.div
            className="overlay-text hero-intro"
            style={{ opacity: op0, y: y0, pointerEvents: pe0, visibility: visible0 }}
          >
            <span className="hero-eyebrow">Bukittinggi–Pasaman</span>
            <h1 className="hero-title">
              <span className="hero-wordmark">KopTum</span>
              <span className="gold">Kopi Tua Muda</span>
            </h1>
            <p className="hero-sub">
              Rasa klasik, harga asik.
            </p>
            <div className="hero-menu-link"><MenuLink label="Lihat menu" /><span className="hero-price">Rp10.000 <span>/ cup</span></span></div>
          </motion.div>

          <motion.div
            className="overlay-text left"
            style={{ opacity: op1, y: y1, pointerEvents: pe1 }}
          >
            <div className="slogan-text">
              Kopi susu<br />dengan es.
            </div>
            <p className="slogan-small">Dari gerobak KopTum</p>
          </motion.div>

          <motion.div
            className="overlay-text right"
            style={{ opacity: op2, y: y2, pointerEvents: pe2 }}
          >
            <div className="slogan-text">
              Empat pilihan<br />di papan menu.
            </div>
            <p className="slogan-small">Strong · Soft · Cokelat · Matcha</p>
          </motion.div>

          <motion.div
            className="overlay-text center"
            style={{ opacity: op3, y: y3, pointerEvents: pe3, visibility: visible3 }}
          >
            <h2 className="cta-heading">
              Mau coba<br />
              <span className="sequence-accent">yang mana?</span>
            </h2>
            <MenuLink />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

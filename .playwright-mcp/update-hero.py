from pathlib import Path
p=Path('app/page.tsx')
s=p.read_text();s=s.replace('useEffect, useState, useRef','useEffect, useRef').replace('import { motion, AnimatePresence } from "motion/react";\n','').replace('import dynamic from "next/dynamic";','import SequenceScroll from "./components/SequenceScroll";')
a=s.index('const SequenceScroll = dynamic');b=s.index('export default function Home()');s=s[:a]+s[b:]
a=s.index('  const [loading');b=s.index('  const lenisRef');s=s[:a]+s[b:]
a=s.index('  useEffect(() => {\n    preloadImages');s=s[:a]+'''  return (
    <main>
      <Navbar />
      <SequenceScroll />
      <div className="-mt-[100vh] relative z-10">
        <BentoSection />
        <AboutSection />
        <DocumentarySection />
        <StatsSection />
        <CtaSection />
        <Footer />
      </div>
    </main>
  );
}
''';p.write_text(s)
p=Path('app/components/SequenceScroll.tsx');s=p.read_text().replace('import { useEffect, useRef, useCallback } from "react";','import { useEffect, useRef, useCallback } from "react";\nimport Image from "next/image";')
a=s.index('interface SequenceScrollProps');b=s.index('  const containerRef',a);s=s[:a]+'export default function SequenceScroll() {\n'+s[b:]
s=s.replace('useRef<HTMLImageElement[]>(images)','useRef<HTMLImageElement[]>([])')
s=s.replace('    const img = imgs[idx];\n    if (!img || !img.complete || img.naturalWidth === 0) return;','''    let img = imgs[idx];
    // Keep the scene visible while the requested frame is still downloading.
    for (let distance = 1; !img && distance < TOTAL_FRAMES; distance++) {
      img = imgs[idx - distance] || imgs[idx + distance];
    }
    if (!img) return;
''').replace('window.devicePixelRatio || 1','Math.min(window.devicePixelRatio || 1, 2)')
a=s.index('  useEffect(() => {\n    imagesRef.current = images;');b=s.index('  useEffect(() => {\n    const onResize',a)
s=s[:a]+'''  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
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
      const queue = [...new Set([0, ...Array.from({ length: 12 }, (_, i) => i * 16), 191,
        ...Array.from({ length: TOTAL_FRAMES }, (_, i) => i)])];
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
        img.src = `/sequence-webp/frame-${String(index + 1).padStart(3, "0")}.webp`;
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

'''+s[b:]
s=s.replace('        <canvas ref={canvasRef} className="sequence-canvas" />','''        <Image src="/sequence-webp/frame-001.webp" alt="" fill unoptimized
          loading="eager" fetchPriority="high" sizes="100vw" style={{ objectFit: "cover" }} />
        <canvas ref={canvasRef} className="sequence-canvas" aria-hidden="true" />''')
p.write_text(s)

"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import RevealText from "./RevealText";

const scenes = [
  { number: "01", title: "Pilih rasamu.", text: "Strong, Soft, Cokelat, atau Matcha. Mulai dari pilihan yang menemani momenmu hari ini.", src: "menu-di-gerobak", alt: "Papan menu diperlihatkan dari belakang gerobak KopTum", width: 521, height: 932, caption: "Cerita dimulai dari sebuah pilihan." },
  { number: "02", title: "Diracik di gerobak.", text: "Cup disiapkan, minuman dituangkan. Lihat lebih dekat keseharian di balik meja KopTum.", src: "meracik-kopi", alt: "Proses menuangkan minuman ke dalam cup berisi es di gerobak KopTum", width: 526, height: 932, caption: "Dari meja racik, untuk waktu ngopimu." },
  { number: "03", title: "Temani ceritamu.", text: "Singgah sebentar, saling menyapa, lalu lanjutkan harimu. Satu kopi untuk semua generasi.", src: "momen-ngopi", alt: "Dua orang berinteraksi di gerobak KopTum di bawah payung", width: 522, height: 934, caption: "Di bawah payung, cerita ikut mengalir." },
];

function StoryScene({ scene }: { scene: typeof scenes[number] }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.18, 0.78, 1], [0.15, 1, 1, 0.15]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.78, 1], [36, 0, 0, -36]);
  const photoY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return <article ref={ref} className="story-scene" aria-labelledby={`story-${scene.number}`}>
    <motion.div className="story-copy" style={reduced ? undefined : { opacity, y }}>
      <span className="story-number" aria-hidden="true">{scene.number}</span>
      <h3 id={`story-${scene.number}`}>{scene.title}</h3>
      <p>{scene.text}</p>
    </motion.div>
    <motion.figure className="story-photo" style={reduced ? undefined : { opacity, y: photoY }}>
      <Image src={`/photos/${scene.src}.webp`} alt={scene.alt} width={scene.width} height={scene.height} sizes="(max-width: 600px) min(88vw, 320px), 350px" />
      <figcaption>{scene.caption}</figcaption>
    </motion.figure>
  </article>;
}

export default function DocumentarySection() {
  return <section id="cerita" className="story-section" aria-labelledby="documentary-title">
    <header className="story-heading">
      <p className="documentary-eyebrow"><span className="chapter-number">03</span> Tiga momen, satu cerita</p>
      <h2 id="documentary-title"><RevealText text="Dari gerobak, jadi cerita." /></h2>
      <p>KopTum dari dekat, lewat momen sehari-hari.</p>
    </header>
    <div id="momen">{scenes.map(scene => <StoryScene key={scene.number} scene={scene} />)}</div>
    <a className="documentary-link story-next" href="#cta">Sekarang, waktunya mampir <span aria-hidden="true">↗</span></a>
  </section>;
}

"use client";

import { useState, useRef, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import RevealText from "./RevealText";

const flavors = [
  { id: "strong", description: "Kopi pekat dengan karakter rasa yang lebih bold.", name: "Strong", color: "#59321e", glow: "#c58b52" },
  { id: "soft", description: "Kopi ringan dan creamy untuk momen santai.", name: "Soft", color: "#80532e", glow: "#e0b982" },
  { id: "cokelat", description: "Cokelat lembut dengan sensasi milky dan nutty yang seimbang.", name: "Cokelat", color: "#683b2c", glow: "#ba846b" },
  { id: "matcha", description: "Rasa earthy yang khas dengan sentuhan creamy.", name: "Matcha", color: "#4a592b", glow: "#b4c579" },
];

export default function BentoSection() {
  const [selected, setSelected] = useState("matcha");
  const [direction, setDirection] = useState(1);
  const reducedMotion = useReducedMotion();
  const swipeStart = useRef<{ x: number; y: number; id: number } | null>(null);
  function chooseFlavor(id: string, movement?: number) {
    if (id === selected) return;
    setDirection(movement ?? (flavors.findIndex(flavor => flavor.id === id) > flavors.findIndex(flavor => flavor.id === selected) ? 1 : -1));
    setSelected(id);
  }
  function stepFlavor(direction: number) {
    chooseFlavor(flavors[(flavors.findIndex(flavor => flavor.id === selected) + direction + flavors.length) % flavors.length].id, direction);
  }
  const active = flavors.find(flavor => flavor.id === selected)!;

  return (
    <section id="bento" className="bento-section cart-section" aria-labelledby="rasa-title" style={{ "--flavor-glow": active.glow, "--flavor-ink": active.color, "--cup-direction": direction } as CSSProperties}>
      <div className="cart-heading">
        <p className="bento-label"><span className="chapter-number">01</span> Mampir dulu, pilih rasamu</p>
        <h2 id="rasa-title" className="bento-title"><RevealText text="Pilih rasa, mulai cerita." /></h2>
        <p className="bento-intro">Sentuh pilihan di papan menu. Cup favoritmu siap menemani.</p>
      </div>
      <div className="cart-scene">
        <div className="cart-stage">
        <div className="cart-glow" aria-hidden="true">
          {flavors.map(flavor => <div key={flavor.id} className={`cart-glow-layer${selected === flavor.id ? " active" : ""}`} style={{ background: `radial-gradient(ellipse, ${flavor.glow}, transparent 68%)` }} />)}
        </div>
        <div className="cart-pole" aria-hidden="true" />
        <Image className="cart-counter" src="/cart/counter.webp" alt="" width={1600} height={535} sizes="(max-width: 600px) 180vw, 100vw" />
        <fieldset className="cart-menu">
          <legend className="sr-only">Pilih varian KopTum</legend>
          <div className="cart-menu-heading" aria-hidden="true">MENU<span>KOPI LINTAS GENERASI</span></div>
          {flavors.map(flavor => (
            <label key={flavor.id} className="cart-option" style={{ "--option-color": flavor.color } as CSSProperties}>
              <input type="radio" name="koptum-flavor" value={flavor.id} checked={selected === flavor.id} onChange={() => chooseFlavor(flavor.id)} />
              <span className="cart-option-label"><span className="cart-option-dot" aria-hidden="true" /><span>{flavor.id === "strong" || flavor.id === "soft" ? <small>KOPTUM</small> : null}{flavor.name}</span></span>
            </label>
          ))}
          <p className="cart-menu-foot">Satu kopi, semua generasi.</p>
        </fieldset>
        <div className="cart-cup" role="group" tabIndex={0} aria-label={`Pilihan cup KopTum ${active.name}`} aria-describedby="cup-swipe-hint"
          onPointerDown={event => {
            if (!event.isPrimary || event.button !== 0) return;
            swipeStart.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerUp={event => {
            const start = swipeStart.current;
            swipeStart.current = null;
            if (!start || start.id !== event.pointerId) return;
            const dx = event.clientX - start.x;
            const dy = event.clientY - start.y;
            if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.3) stepFlavor(dx < 0 ? 1 : -1);
          }}
          onPointerCancel={() => { swipeStart.current = null; }}
          onLostPointerCapture={() => { swipeStart.current = null; }}
          onKeyDown={event => {
            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
              event.preventDefault();
              stepFlavor(event.key === "ArrowRight" ? 1 : -1);
            }
          }}
        >
          <motion.span key={active.id} className="cart-cup-shadow" aria-hidden="true" initial={reducedMotion ? false : { opacity: 0.08, scaleX: 0.75, x: direction * 18 }} animate={{ opacity: 0.2, scaleX: 1, x: 0 }} transition={{ duration: reducedMotion ? 0 : 0.55 }} />
          {flavors.map(flavor => <Image key={flavor.id} src={`/cart/${flavor.id}.webp`} alt="" draggable={false} fill sizes="(max-width: 600px) 55vw, 35vw" className={`cart-cup-image${selected === flavor.id ? " active" : ""}`} />)}
        </div>
        <div className="cart-price-sticker"><span>SEMUA RASA</span><strong>Rp10.000</strong><span>PER CUP</span></div>
        <div className="cart-shot-sticker"><span>EXTRA SHOT</span><strong>+Rp1.000 <small>/ shot</small></strong><span>Tambah espresso, tambah bold.</span></div>
        </div>
        <div className="cart-selection" aria-live="polite" aria-atomic="true">
          <span className="cart-sticker-kicker">Kenalan sama rasanya</span>
          <motion.div key={active.id} initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.3 }}>
            <h3>{active.name}</h3><p>{active.description}</p>
          </motion.div>
          <span className="cart-sticker-mark" aria-hidden="true">KopTum</span>
        </div>
      </div>
      <p id="cup-swipe-hint" className="sr-only">Geser cup kiri / kanan, atau pilih di papan menu.</p>
    </section>
  );
}

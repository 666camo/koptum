"use client";

import { useState, useRef, type CSSProperties } from "react";
import Image from "next/image";
import strongPhoto from "@/assets/kopi/strong.png";
import softPhoto from "@/assets/kopi/soft.png";
import cokelatPhoto from "@/assets/kopi/cokelat.png";
import matchaPhoto from "@/assets/kopi/matcha.png";
import "./coffee-menu.css";

const flavors = [
  { id: "strong", description: "Kopi pekat dengan karakter rasa yang lebih bold.", name: "Strong", photo: strongPhoto, color: "#59321e", glow: "#c58b52" },
  { id: "soft", description: "Kopi ringan dan creamy untuk momen santai.", name: "Soft", photo: softPhoto, color: "#80532e", glow: "#e0b982" },
  { id: "cokelat", description: "Cokelat lembut dengan sensasi milky dan nutty yang seimbang.", name: "Cokelat", photo: cokelatPhoto, color: "#683b2c", glow: "#ba846b" },
  { id: "matcha", description: "Rasa earthy yang khas dengan sentuhan creamy.", name: "Matcha", photo: matchaPhoto, color: "#4a592b", glow: "#b4c579" },
];

export default function BentoSection() {
  const [selected, setSelected] = useState("matcha");
  const [direction, setDirection] = useState(1);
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
    <section id="bento" className="coffee-showcase" aria-labelledby="rasa-title"
      style={{ "--flavor-ink": active.color, "--flavor-glow": active.glow, "--cup-direction": direction } as CSSProperties}>
      <div className="cart-scene">
        <h2 id="rasa-title">Pilih rasa, mulai cerita.</h2>
        <div className="cart-stage">
          <span className="flavor-backdrop" aria-hidden="true">{active.name}</span>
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
            {flavors.map(flavor => (
              <Image key={flavor.id} src={flavor.photo} alt="" draggable={false} fill
                sizes="(max-width: 680px) 59vw, (max-width: 1200px) 40vw, 460px"
                className={`cart-cup-image${selected === flavor.id ? " active" : ""}`} />
            ))}
          </div>
          <div className="cart-selection" aria-live="polite" aria-atomic="true">
            <h3>{active.name}</h3>
            <p>{active.description}</p>
            <div className="flavor-price"><strong>Rp10.000</strong> / cup</div>
            <small>Extra shot +Rp1.000</small>
          </div>
        </div>
        <p id="cup-swipe-hint">Pilih di papan menu atau geser cup.</p>
      </div>
    </section>
  );
}

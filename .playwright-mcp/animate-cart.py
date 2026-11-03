from pathlib import Path
p=Path('app/components/BentoSection.tsx');s=p.read_text(encoding='utf-8-sig');s=s.replace('useState, type CSSProperties','useState, useRef, type CSSProperties');s=s.replace('import Image from','import { motion, useReducedMotion } from "motion/react";\nimport Image from');s=s.replace('  const active =','''  const reducedMotion = useReducedMotion();
  const swipeStart = useRef<{ x: number; y: number; id: number } | null>(null);
  function stepFlavor(direction: number) {
    setSelected(current => flavors[(flavors.findIndex(flavor => flavor.id === current) + direction + flavors.length) % flavors.length].id);
  }
  const active =''');s=s.replace('<div className="cart-glow" aria-hidden="true" />','''<div className="cart-glow" aria-hidden="true">
          {flavors.map(flavor => <div key={flavor.id} className={`cart-glow-layer${selected === flavor.id ? " active" : ""}`} style={{ background: `radial-gradient(ellipse, ${flavor.glow}, transparent 68%)` }} />)}
        </div>''');s=s.replace('<div className="cart-cup" role="img" aria-label={`Ilustrasi cup KopTum ${active.name}`}>','''<div className="cart-cup" role="group" tabIndex={0} aria-label={`Pilihan cup KopTum ${active.name}`} aria-describedby="cup-swipe-hint"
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
        >''');s=s.replace('alt="" fill sizes="(max-width: 600px) 55vw','alt="" draggable={false} fill sizes="(max-width: 600px) 55vw');s=s.replace('<h3>{active.name}</h3>','''<motion.h3 key={active.id} initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.35 }}>{active.name}</motion.h3>''');s=s.replace('<div className="cart-selection"','<p id="cup-swipe-hint" className="cup-swipe-hint">Geser cup kiri / kanan, atau pilih di papan menu.</p>\n      <div className="cart-selection"');p.write_text(s,encoding='utf-8')
p=Path('app/globals.css');s=p.read_text();s=s.replace('background: radial-gradient(ellipse, var(--flavor-glow), transparent 68%); opacity: 0.35; transition: background 0.4s ease;','opacity: 0.35; pointer-events: none;');s=s.replace('right: 10%; bottom: 22%; pointer-events: none;','right: 10%; bottom: 22%; touch-action: pan-y pinch-zoom; cursor: grab; user-select: none;');s=s.replace('.cart-cup-image { object-fit: contain; opacity: 0; transition: opacity 0.3s ease; }','.cart-cup-image { object-fit: contain; opacity: 0; transform: translateY(18px) rotate(-3deg) scale(0.97); transition: opacity 0.32s ease, transform 0.48s cubic-bezier(0.22,1,0.36,1); pointer-events: none; }');s=s.replace('.cart-cup-image.active { opacity: 1; }','.cart-cup-image.active { opacity: 1; transform: translateY(0) rotate(0) scale(1); }');s+='''
.cart-glow-layer { position: absolute; inset: 0; opacity: 0; transition: opacity 0.55s ease; }
.cart-glow-layer.active { opacity: 1; }
.cart-cup:active { cursor: grabbing; }
.cart-cup:focus-visible { outline: 2px dashed var(--brand); outline-offset: -10px; border-radius: 2rem; }
.cup-swipe-hint { text-align: center; padding: 1.5rem 1rem 0; font-size: 0.85rem; color: var(--text-muted); }
@media(prefers-reduced-motion:reduce) { .cart-cup-image { transform: none; transition: none; } .cart-glow-layer { transition: none; } }
''';p.write_text(s)

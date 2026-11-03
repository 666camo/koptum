from pathlib import Path
p=Path('app/components/ThemeToggle.tsx');p.write_text('''"use client";

export default function ThemeToggle() {
  function toggleTheme() {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("koptum-theme", theme); } catch { /* Theme still works when storage is unavailable. */ }
  }
  return <button className="theme-toggle" onClick={toggleTheme}>
    <span className="theme-to-dark">☾ <span>Tema gelap</span></span>
    <span className="theme-to-light">☀ <span>Tema terang</span></span>
  </button>;
}
''',encoding='utf-8')
p=Path('app/components/RevealText.tsx');p.write_text('''"use client";

import { motion, useReducedMotion } from "motion/react";

export default function RevealText({ text }: { text: string }) {
  const reduced = useReducedMotion();
  return <span className="reveal-text" aria-label={text}>
    {text.split(" ").map((word, index) => <span className="reveal-word" aria-hidden="true" key={`${index}-${word}`}>
      <motion.span initial={reduced ? false : { y: "105%", opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduced ? 0 : 0.65, delay: reduced ? 0 : index * 0.035, ease: [0.22, 1, 0.36, 1] }}>{word}</motion.span>{" "}
    </span>)}
  </span>;
}
''',encoding='utf-8')
p=Path('app/components/Navbar.tsx');s=p.read_text();s=s.replace('import { motion }','import ThemeToggle from "./ThemeToggle";\nimport { motion }');s=s.replace('        <button\n          className={`menu-btn','        <div className="navbar-actions">\n        <ThemeToggle />\n        <button\n          className={`menu-btn');s=s.replace('        </button>\n      </nav>','        </button>\n        </div>\n      </nav>');p.write_text(s)
p=Path('app/layout.tsx');s=p.read_text();s=s.replace('      <head>','''      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{document.documentElement.dataset.theme=localStorage.getItem('koptum-theme')==='dark'?'dark':'light'}catch(e){}})()` }} />''');p.write_text(s)
p=Path('app/components/AboutSection.tsx');s=p.read_text();s='import RevealText from "./RevealText";\n\n'+s;a=s.index('        KopTum mengajak');b=s.index('\n      </h2>',a);s=s[:a]+'        <RevealText text="KopTum mengajak semua generasi untuk bertemu dan berbagi cerita lewat kopi." />'+s[b:];p.write_text(s)
p=Path('app/components/DocumentarySection.tsx');s=p.read_text();s='import RevealText from "./RevealText";\n'+s;s=s.replace('Cerita di<br />balik gerobak.','<RevealText text="Cerita di balik gerobak." />');p.write_text(s)
p=Path('app/components/BentoSection.tsx');p.write_text('''import Image from "next/image";
import RevealText from "./RevealText";

const cards = [
  { name: "Strong", src: "/photos/meracik-kopi.webp", number: "01", color: "strong" },
  { name: "Soft", src: "/bento_hero.jpg", number: "02", color: "soft" },
  { name: "Cokelat", src: "/brand/pilihan.png", number: "03", color: "chocolate" },
  { name: "Matcha", src: "/photos/kopi-dan-matcha.webp", number: "04", color: "matcha" },
];

export default function BentoSection() {
  return <section id="bento" className="bento-section" aria-labelledby="rasa-title">
    <p className="bento-label">Empat pilihan, satu KopTum</p>
    <h2 id="rasa-title" className="bento-title"><RevealText text="Beda selera, tetap satu cerita." /></h2>
    <p className="bento-intro">Temukan teman untuk momen ngopimu.</p>
    <div className="menu-grid">{cards.map(card => <article key={card.name} className={`menu-card menu-${card.color}`}>
      <div className="menu-card-top"><span>{card.number}</span><span>KOPTUM</span></div>
      <div className="menu-photo"><Image src={card.src} alt={`Ilustrasi sementara untuk varian ${card.name}`} fill sizes="(max-width: 600px) 88vw, (max-width: 1000px) 42vw, 22vw" /></div>
      <div className="menu-card-bottom"><h3>{card.name}</h3><span>Foto ilustrasi</span></div>
    </article>)}</div>
  </section>;
}
''',encoding='utf-8')
p=Path('app/globals.css');s=p.read_text();s+='''
html { color-scheme: light; }
html[data-theme="dark"] { color-scheme: dark; --bg: #211c16; --surface: #171410; --brand: #e7bd72; --brand-hover: #f3d399; --brand-dark: #e7bd72; --ink: #f1eee7; --text-muted: #c8b99f; --border: #514431; }
.navbar-actions { display: flex; align-items: center; gap: 1rem; }
.theme-toggle { min-height: 44px; padding: 0.5rem 0.85rem; border: 1px solid var(--border); border-radius: 999px; background: transparent; color: var(--ink); cursor: pointer; font: inherit; font-size: 0.85rem; }
.theme-to-light { display: none; }
html[data-theme="dark"] .theme-to-light { display: inline; }
html[data-theme="dark"] .theme-to-dark { display: none; }
html[data-theme="dark"] .magnetic-btn { color: #211c16; }
html[data-theme="dark"] .cta-photo-section .magnetic-btn { color: #704900; }
.reveal-word { display: inline-block; overflow: hidden; vertical-align: bottom; margin-right: 0.22em; padding-bottom: 0.08em; }
.reveal-word > span { display: inline-block; }
.bento-title { max-width: 850px; }
.menu-grid { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 1rem; }
.menu-card { min-width: 0; background: var(--surface); border: 1px solid var(--border); border-radius: 1.5rem; overflow: hidden; transition: transform 0.3s ease; }
.menu-card:hover { transform: translateY(-8px); }
.menu-card-top { display: flex; justify-content: space-between; padding: 1.25rem; color: var(--text-muted); font-size: 0.75rem; letter-spacing: 0.1em; }
.menu-photo { position: relative; aspect-ratio: 3/4; overflow: hidden; }
.menu-photo img { object-fit: cover; transition: transform 0.6s ease; }
.menu-card:hover img { transform: scale(1.04); }
.menu-card-bottom { padding: 1.5rem 1.25rem; }
.menu-card-bottom h3 { font: 500 2.2rem var(--font-heading); color: var(--brand); }
.menu-card-bottom > span { display: block; font-size: 0.75rem; color: var(--text-muted); margin-top: 0.5rem; }
.menu-matcha { border-bottom: 4px solid #84965a; }
.menu-chocolate { border-bottom: 4px solid #94715a; }
.menu-soft { border-bottom: 4px solid #d3b38a; }
.menu-strong { border-bottom: 4px solid #876137; }
@media(max-width:1000px) { .menu-grid { grid-template-columns: repeat(2,minmax(0,1fr)); } }
@media(max-width:600px) { .menu-grid { grid-template-columns: 1fr; } .navbar-actions { gap: 0.5rem; } .theme-toggle { font-size: 0.75rem; } }
@media(prefers-reduced-motion:reduce) { .reveal-word > span { transform: none !important; opacity: 1 !important; } }
''';p.write_text(s)

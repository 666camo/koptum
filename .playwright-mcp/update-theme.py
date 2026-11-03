from pathlib import Path
root=Path('D:/koptum')
p=root/'app/components/Navbar.tsx';s=p.read_text(encoding='utf-8')
s=s.replace('useState, useEffect, useRef, useCallback','useState, useEffect').replace('motion, AnimatePresence','motion')
s=s.replace('{ label: "Story", href: "#about" }','{ label: "Tentang", href: "#about" }').replace('{ label: "Menu", href: "#bento" }','{ label: "Pilihan rasa", href: "#bento" }').replace('  { label: "Reviews", href: "#reviews" },\n','').replace('{ label: "Find Us", href: "#cta" }','{ label: "Temukan KopTum", href: "#cta" }')
s=s.replace('  { label: "TikTok", href: "https://tiktok.com/@tuamuda.kopi" },\n','').replace('  { label: "Twitter / X", href: "#" },\n','')
a=s.index('const contacts = [');b=s.index('export default',a);s=s[:a]+s[b:]
s=s.replace('className="navbar"','className={`navbar${scrolled ? " scrolled" : ""}`}')
a=s.index('        style={{\n          backdropFilter:');b=s.index('\n      >',a);s=s[:a]+s[b:]
s=s.replace('aria-label="Toggle menu"','aria-label={open ? "Tutup menu" : "Buka menu"}\n          aria-expanded={open}\n          aria-controls="main-menu"')
s=s.replace('<div className={`fullscreen-menu${open ? " open" : ""}`}>','<div id="main-menu" className={`fullscreen-menu${open ? " open" : ""}`} inert={!open} aria-hidden={!open}>')
a=s.index('            <div style={{ display: "flex", flexDirection: "column"');b=s.index('\n          </div>',a);s=s[:a]+'''            <div className="menu-info">
              <p>Bukittinggi–Pasaman</p>
              <p>Setiap hari · 07.20–12.40 WIB</p>
            </div>'''+s[b:]
s=s.replace('color: "var(--gold-light)"','color: "var(--gold)"')
p.write_text(s,encoding='utf-8')
p=root/'app/globals.css';s=p.read_text(encoding='utf-8');s=s[s.index('@import "tailwindcss";'):]
a=s.index(':root {');b=s.index('\n}',a)+2
s=s[:a]+''':root {
  --bg: #e6d9c7;
  --surface: #f1eee7;
  --brand: #8e5d00;
  --brand-hover: #704900;
  --brand-dark: #704900;
  --ink: #352714;
  --paper: #f1eee7;
  --text-muted: #66533c;
  --border: #cbb99e;
  --font: "Outfit", system-ui, sans-serif;
  --font-heading: "Fredoka", "Outfit", system-ui, sans-serif;
}'''+s[b:]
# Migrate old theme tokens across all components as well.
for old,new in [('--bg-dark','--surface'),('--gold-light','--brand-hover'),('--gold-dark','--brand-dark'),('--gold','--brand'),('--white','--ink'),('--cream','--ink')]:
 s=s.replace(old,new)
 for component in (root/'app').rglob('*.tsx'):
  t=component.read_text(encoding='utf-8');t=t.replace(old,new);component.write_text(t,encoding='utf-8')
s=s.replace('rgba(200, 169, 110,','rgba(142, 93, 0,').replace('rgba(245, 230, 200, 0.6)','var(--text-muted)').replace('rgba(245, 230, 200, 0.5)','var(--text-muted)').replace('rgba(245, 230, 200, 0.25)','var(--text-muted)').replace('rgba(138, 122, 96, 0.6)','var(--text-muted)')
s=s.replace('  text-transform: uppercase;\n}\n\n.menu-btn','  font-family: var(--font-heading);\n  text-decoration: none;\n}\n\n.menu-btn')
s=s.replace('  padding: 8px;\n  background: none;','  padding: 12px 8px;\n  min-width: 44px;\n  min-height: 44px;\n  justify-content: center;\n  background: none;')
s=s.replace('  mix-blend-mode: normal;','  background: var(--surface);\n  border-bottom: 1px solid var(--border);\n  transition: box-shadow 0.3s ease;')
s=s.replace('  color: var(--surface);','  color: var(--paper);') # button label
s=s.replace('  background: var(--brand-hover);\n  transform: scaleX(0);','  background: var(--brand-hover);\n  transform: scaleX(0);')
s=s.replace('  grid-template-columns: repeat(4, 1fr);','  grid-template-columns: repeat(3, minmax(0, 1fr));')
s=s.replace('  font-size: clamp(3rem, 6vw, 5rem);','  font-family: var(--font-heading);\n  font-size: clamp(1.8rem, 3vw, 3rem);')
s=s.replace('  max-width: 200px;','  max-width: 260px;')
# Retire styling for removed testimonials and decorative CTA orbs.
a=s.index('/* Testimonials */');b=s.index('/* CTA Section */',a);s=s[:a]+s[b:]
a=s.index('.cta-bg-anim {');b=s.index('.cta-section-inner {',a);s=s[:a]+s[b:]
# Replace bento layout with three uncropped official posters.
a=s.index('.bento-grid {');b=s.index('/* Stats Section */',a)
s=s[:a]+'''.bento-title {
  font-family: var(--font-heading);
  font-size: clamp(2.2rem, 5vw, 4.5rem);
  line-height: 1.05;
  color: var(--brand);
}

.bento-intro { color: var(--text-muted); margin: 1.5rem 0 3rem; }
.bento-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.5rem; }
.bento-card { border: 1px solid var(--border); border-radius: 1.5rem; overflow: hidden; background: var(--surface); }
.bento-image { position: relative; aspect-ratio: 4 / 5; }
.bento-card-label { padding: 1.25rem; font-weight: 500; color: var(--brand); }

'''+s[b:]
# Header and sequence retain a dark photographic stage; all other sections use paper colors.
s+='''
.navbar.scrolled { box-shadow: 0 4px 24px rgb(53 39 20 / 8%); }
.navbar-logo, .footer-logo { font-family: var(--font-heading); text-decoration: none; }
.fullscreen-menu { overflow-y: auto; }
.menu-info { font-size: 0.95rem; line-height: 1.8; color: var(--text-muted); }
.sequence-sticky { background: #20160c; }
.sequence-overlay { background: linear-gradient(90deg, rgb(32 22 12 / 68%), rgb(32 22 12 / 48%), rgb(32 22 12 / 68%)); }
.sequence-overlay .hero-title, .sequence-overlay .slogan-text, .sequence-overlay .cta-heading { color: var(--paper); }
.sequence-overlay .hero-title .gold, .sequence-overlay .hero-eyebrow, .sequence-overlay .cta-tagline { color: #ebc98a; }
.sequence-overlay .hero-sub, .sequence-overlay .slogan-small { color: var(--paper); }
.sequence-overlay .cta-heading .sequence-accent { color: #ebc98a; }
.hero-title, .slogan-text, .cta-heading, .preloader-logo { font-family: var(--font-heading); font-weight: 600; line-height: 1.05; }
.hero-eyebrow { letter-spacing: 0.18em; }
.hero-sub { font-size: 1.05rem; font-weight: 400; }
.about-text { font-family: var(--font-heading); font-weight: 500; line-height: 1.25; }
.about-section { background-image: radial-gradient(rgb(142 93 0 / 6%) 0.7px, transparent 0.7px); background-size: 5px 5px; }
.stats-grid .stat-item { border-top: 1px solid var(--border); padding-top: 1.5rem; }
.cta-section-full { background: var(--brand); border-radius: 50% 50% 0 0 / 7% 7% 0 0; }
.cta-full-title { font-family: var(--font-heading); font-weight: 600; line-height: 1.05; color: var(--paper); }
.cta-full-eyebrow, .cta-full-sub, .cta-hours { color: var(--paper); }
.cta-hours { margin: -1rem 0 2rem; font-size: 0.95rem; }
.cta-section-full .magnetic-btn { background: var(--paper); color: var(--brand-dark); }
.cta-section-full .magnetic-btn::before { background: #e6d9c7; }
.magnetic-btn { text-decoration: none; min-height: 48px; }
.footer-col p, .footer-col > a { font-size: 0.9rem; line-height: 1.8; color: var(--text-muted); }
a:focus-visible, button:focus-visible { outline: 3px solid var(--brand); outline-offset: 5px; }
.sequence-overlay a:focus-visible, .cta-section-full a:focus-visible { outline-color: var(--paper); }
section[id] { scroll-margin-top: 88px; }

@media (max-width: 768px) {
  .navbar { padding: 0.75rem 1.25rem; }
  .fullscreen-menu-inner { padding: 6rem 1.5rem 2rem; gap: 2rem; }
  .menu-nav-link { font-size: clamp(2rem, 8vw, 3.5rem); line-height: 1.15; padding: 0.75rem 0; }
  .hero-title { font-size: clamp(2.4rem, 9vw, 4rem); }
  .hero-eyebrow { font-size: 0.7rem; letter-spacing: 0.12em; }
  .about-section { padding: 5rem 6vw; }
  .bento-section { padding: 3rem 6vw 5rem; }
  .bento-grid { grid-template-columns: 1fr; }
  .bento-card { width: 100%; max-width: 480px; margin: 0 auto; }
  .stats-section { padding: 4rem 6vw; }
  .stats-grid { grid-template-columns: 1fr; gap: 2rem; }
  .stats-label { margin-bottom: 2rem; }
  .cta-section-full { padding: 5rem 6vw; min-height: auto; }
  .cta-full-title { font-size: clamp(2.5rem, 10vw, 4rem); }
  .magnetic-btn { padding: 1rem 1.5rem; letter-spacing: 0; }
  .footer { padding: 3rem 6vw; }
  .footer-links { gap: 2rem; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
}
'''
p.write_text(s,encoding='utf-8')
p=root/'app/components/SequenceScroll.tsx';s=p.read_text(encoding='utf-8');s=s.replace('<span style={{ color: "var(--brand)" }}>KopTum?</span>','<span className="sequence-accent">KopTum?</span>');p.write_text(s,encoding='utf-8')

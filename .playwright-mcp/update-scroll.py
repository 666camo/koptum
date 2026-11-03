from pathlib import Path
p=Path('app/components/Navbar.tsx');s=p.read_text();s=s.replace('  useEffect(() => {\n    const onScroll = () => setScrolled(window.scrollY > 60);','''  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let previousY = window.scrollY;
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      setScrolled(y > 60);
      if (y < 80) setHidden(false);
      else if (Math.abs(y - previousY) >= 6) setHidden(y > previousY);
      if (Math.abs(y - previousY) >= 6 || y < 80) previousY = y;
    };''');s=s.replace('className={`navbar${scrolled ? " scrolled" : ""}`}','className={`navbar${scrolled ? " scrolled" : ""}${hidden && !open ? " navbar-hidden" : ""}`}');p.write_text(s)
p=Path('app/components/CtaSection.tsx');s=p.read_text();s='import Image from "next/image";\n\n'+s;s=s.replace('<section id="cta" className="cta-section-full">','''<section id="cta" className="cta-section-full cta-photo-section">
      <Image className="cta-photo" src="/photos/momen-ngopi.webp" alt="" fill sizes="100vw" />
      <div className="cta-photo-shade" aria-hidden="true" />''');p.write_text(s)
p=Path('app/globals.css');s=p.read_text();s+='''
.navbar { transition: transform 0.3s ease, box-shadow 0.3s ease; }
.navbar-hidden { transform: translateY(-110%); }
.navbar:focus-within { transform: translateY(0); }
.cta-photo-section { min-height: 90svh; border-radius: 0; background: #241c12; text-align: left; justify-content: flex-start; }
.cta-photo-section .cta-photo { object-fit: cover; object-position: center 55%; }
.cta-photo-shade { position: absolute; inset: 0; background: linear-gradient(90deg, rgb(20 15 8 / 88%) 0%, rgb(20 15 8 / 70%) 45%, rgb(20 15 8 / 20%) 100%); }
.cta-photo-section .cta-section-inner { text-align: left; max-width: 650px; }
.cta-photo-section .cta-full-sub { margin-left: 0; }
@media (max-width: 768px) {
  .cta-photo-section { min-height: 800px; align-items: flex-end; padding-bottom: 4rem; }
  .cta-photo-section .cta-photo { object-position: 60% center; }
  .cta-photo-shade { background: linear-gradient(0deg, rgb(20 15 8 / 94%) 0%, rgb(20 15 8 / 78%) 42%, rgb(20 15 8 / 10%) 100%); }
}
''';p.write_text(s)

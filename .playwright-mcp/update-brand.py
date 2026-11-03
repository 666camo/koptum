from pathlib import Path
root=Path('D:/koptum')
def write(name,text): (root/name).write_text(text,encoding='utf-8')
def edit(name,replacements):
 p=root/name;s=p.read_text(encoding='utf-8-sig')
 for a,b in replacements:
  assert a in s,(name,a)
  s=s.replace(a,b)
 p.write_text(s,encoding='utf-8')
write('app/components/StatsSection.tsx','''const facts = [
  { value: "8 titik", label: "Ngopi dekat kamu", desc: "Bukittinggi–Pasaman" },
  { value: "Setiap hari", label: "Waktu ngopi", desc: "07.20–12.40 WIB" },
  { value: "Lintas generasi", label: "Satu KopTum", desc: "Rasa klasik, harga asik." },
];

export default function StatsSection() {
  return (
    <section className="stats-section" aria-labelledby="info-title">
      <h2 id="info-title" className="stats-label">Sekilas KopTum</h2>
      <div className="stats-grid">
        {facts.map((fact) => (
          <div key={fact.label} className="stat-item">
            <p className="stat-number">{fact.value}</p>
            <h3 className="stat-label">{fact.label}</h3>
            <p className="stat-desc">{fact.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
''')
write('app/components/Footer.tsx','''const nav = [
  { label: "Tentang", href: "#about" },
  { label: "Pilihan rasa", href: "#bento" },
  { label: "Temukan KopTum", href: "#cta" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <a className="footer-logo" href="#sequence">KopTum</a>
          <p className="footer-tagline">Kopi lintas generasi.<br />Rasa klasik, harga asik.</p>
        </div>
        <div className="footer-links">
          <div className="footer-col">
            <h4>Jelajahi</h4>
            <ul>{nav.map((item) => <li key={item.label}><a href={item.href}>{item.label}</a></li>)}</ul>
          </div>
          <div className="footer-col">
            <h4>Temui kami</h4>
            <p>Bukittinggi–Pasaman</p>
            <p>Setiap hari · 07.20–12.40 WIB</p>
          </div>
          <div className="footer-col">
            <h4>Tetap terhubung</h4>
            <a href="https://www.instagram.com/tuamuda.kopi/" target="_blank" rel="noopener noreferrer">@tuamuda.kopi ↗</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p className="footer-copy">&copy; {new Date().getFullYear()} KopTum.</p>
        <p className="footer-copy">Satu kopi untuk semua generasi.</p>
      </div>
    </footer>
  );
}
''')
write('app/components/CtaSection.tsx','''export default function CtaSection() {
  return (
    <section id="cta" className="cta-section-full">
      <div className="cta-section-inner">
        <p className="cta-full-eyebrow">Bukittinggi–Pasaman</p>
        <h2 className="cta-full-title">Ketemu di<br /><span>KopTum, yuk.</span></h2>
        <p className="cta-full-sub">
          Ada 8 titik ngopi KopTum di Bukittinggi–Pasaman.
          Temukan kabar titik ngopi dan pilihan rasa lewat Instagram kami.
        </p>
        <p className="cta-hours">Buka setiap hari · 07.20–12.40 WIB</p>
        <a className="magnetic-btn" href="https://www.instagram.com/tuamuda.kopi/" target="_blank" rel="noopener noreferrer">
          <span>Kunjungi @tuamuda.kopi</span>
          <svg className="magnetic-btn-arrow" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path d="M4 16L16 4M16 4H8M16 4v8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  );
}
''')
edit('app/page.tsx', [('import TestimonialsSection from "./components/TestimonialsSection";\n',''),('          <TestimonialsSection />\n','')])
edit('app/layout.tsx',[
 ('KopTum — Kopi yang Beda Rasa','KopTum — Kopi Lintas Generasi'),
 ("KopTum is Jakarta's most exciting artisan iced coffee brand. From single-origin cold brew to creamy iced lattes — crafted for those who dare to taste.",'Kopi lintas generasi: rasa klasik, harga asik. Temui KopTum di 8 titik ngopi Bukittinggi–Pasaman. Buka setiap hari 07.20–12.40 WIB.'),
 ('["koptum", "kopi", "iced coffee", "jakarta", "tuamuda kopi", "artisan coffee"]','["koptum", "kopi", "Bukittinggi", "Pasaman", "tuamuda kopi"]'),
 ("Jakarta's premium artisan iced coffee experience.",'Kopi lintas generasi di Bukittinggi–Pasaman. Rasa klasik, harga asik.'),
 ('family=Outfit:wght@100;200;300;400;500;600;700;800;900&display=swap','family=Fredoka:wght@500;600;700&family=Outfit:wght@400;500;600;700;800&display=swap')])
edit('app/components/SequenceScroll.tsx',[
 ('useCallback, useState','useCallback'),('<motion.button','<motion.a href="#cta"'),('</motion.button>','</motion.a>'),('Order Now','Temukan KopTum'),
 ('Est. 2022 · Jakarta','Bukittinggi–Pasaman'),('Kopi yang<br />','Satu kopi untuk<br />'),('Beda Rasa','Semua Generasi'),
 ('From the first sip to the last drop —<br />\n              crafted for those who dare to taste.','Kopi lintas generasi.<br />\n              Rasa klasik, harga asik.'),
 ('Beans<br />hand-picked<br />with purpose.','Rasa klasik.<br />Teman ngobrol<br />lintas generasi.'),
 ('Single origin · Cold brew · Artisan roast','Satu kopi untuk semua generasi'),
 ('Every cup<br />tells a<br />story.','Cari rasa<br />yang kamu<br />suka.'),
 ('Brewed fresh · Served cold · Zero compromise','Strong · Soft · Cokelat · Matcha'),
 ('The moment has come','Waktunya ngopi'),('Ready to<br />\n              experience<br />','Ketemu di<br />')])
edit('app/components/AboutSection.tsx',[
 ('  delay?: number;\n',''),('className = "", delay = 0','className = ""'),('Our Story','Tentang KopTum'),
 ('text="dimulai dari "','text="mengajak "'),('text="dua teman "','text="semua generasi "'),('text="yang percaya "','text="untuk "'),
 ('text="kopi yang baik "','text="bertemu "'),('text="seharusnya "','text="dan "'),('text="bisa dinikmati "','text="berbagi cerita "'),('text="siapa saja."','text="lewat kopi."'),
 ('Kami percaya bahwa secangkir kopi lebih dari sekadar minuman —\n        ia adalah momen, cerita, dan koneksi. Setiap tetes KopTum\n        dibuat dengan bahan pilihan terbaik dan hati yang penuh dedikasi.','Kopi lintas generasi: rasa klasik, harga asik.\n        Dari Bukittinggi sampai Pasaman, temui KopTum untuk menemani\n        waktu ngopi dan obrolan sehari-hari.')])
write('app/components/BentoSection.tsx','''import Image from "next/image";

const cards = [
  { src: "/brand/generasi.png", alt: "Poster KopTum: Satu Kopi Untuk Semua Generasi", label: "Lintas generasi" },
  { src: "/brand/matcha.png", alt: "Logo KopTum dan minuman Matcha pada poster Instagram resmi", label: "Matcha" },
  { src: "/brand/pilihan.png", alt: "Pilihan minuman KopTum dengan label Cokelat, Strong, dan Soft", label: "Cokelat · Strong · Soft" },
];

export default function BentoSection() {
  return (
    <section id="bento" className="bento-section" aria-labelledby="rasa-title">
      <p className="bento-label">Dari KopTum, buat kamu</p>
      <h2 id="rasa-title" className="bento-title">Beda selera,<br />tetap satu cerita.</h2>
      <p className="bento-intro">Kenalan dengan pilihan rasa KopTum.</p>
      <div className="bento-grid">
        {cards.map((card) => (
          <figure key={card.src} className="bento-card">
            <div className="bento-image">
              <Image src={card.src} alt={card.alt} fill sizes="(max-width: 768px) 100vw, 33vw" style={{ objectFit: "contain" }} />
            </div>
            <figcaption className="bento-card-label">{card.label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
''')
# Unverified testimonial content is removed with its unused component.
(root/'app/components/TestimonialsSection.tsx').unlink()

from pathlib import Path
p=Path('app/components/AboutSection.tsx');p.write_text('''export default function AboutSection() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <p className="about-label">Tentang KopTum</p>
      <h2 id="about-title" className="about-text">
        KopTum mengajak <span className="muted">semua generasi</span> untuk
        bertemu dan <span className="muted">berbagi cerita</span> lewat kopi.
      </h2>
      <p className="about-description">
        Kopi lintas generasi: rasa klasik, harga asik.
        Dari Bukittinggi sampai Pasaman, temui KopTum untuk menemani
        waktu ngopi dan obrolan sehari-hari.
      </p>
    </section>
  );
}
''',encoding='utf-8')
p=Path('app/globals.css');s=p.read_text(encoding='utf-8');s+='\n.about-description { margin-top: 3rem; max-width: 480px; font-size: 1.05rem; line-height: 1.8; color: var(--text-muted); }\n';p.write_text(s,encoding='utf-8')

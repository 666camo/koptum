import Image from "next/image";

export default function CtaSection() {
  return (
    <section id="cta" className="cta-section-full cta-photo-section">
      <Image className="cta-photo" src="/photos/momen-ngopi.webp" alt="" fill sizes="100vw" />
      <div className="cta-photo-shade" aria-hidden="true" />
      <div className="cta-section-inner">
        <p className="cta-full-eyebrow"><span className="chapter-number">04</span> Waktunya mampir</p>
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

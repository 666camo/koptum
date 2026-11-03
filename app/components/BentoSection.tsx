import Image from "next/image";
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

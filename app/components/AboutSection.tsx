import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="about" className="gerobak-story" aria-labelledby="about-title">
      <figure>
        <Image src="/photos/detail-gerobak.webp" alt="Tulisan Tua Muda Kopi di panel depan gerobak kuning KopTum" width={526} height={933} sizes="(max-width: 700px) 88vw, 40vw" />
        <figcaption>Gerobak kuning Kopi Tua Muda</figcaption>
      </figure>
      <div>
        <p className="section-label">Tentang KopTum</p>
        <h2 id="about-title">Kopi dari<br /><em>gerobak kuning.</em></h2>
        <p>Di panel depan gerobak kami, dua orang bersulang di bawah tulisan “Tua Muda Kopi”. Di balik meja itu, kami meracik kopi dan menuangkannya ke gelas berisi es di depan pelanggan yang singgah.</p>
        <a href="#cerita">Lihat keseharian KopTum <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}

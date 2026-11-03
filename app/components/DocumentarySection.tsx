import RevealText from "./RevealText";
import Image from "next/image";

const moments = [
  { src: "meracik-kopi", width: 526, height: 932, alt: "Tangan bersarung menuangkan minuman ke cup KopTum berisi es", caption: "Dari racikan ke tegukan." },
  { src: "kopi-dan-matcha", width: 523, height: 931, alt: "Cup kopi dan matcha KopTum berjajar di atas meja racik", caption: "Kopi atau matcha, pilih teman ngobrolmu." },
  { src: "detail-gerobak", width: 526, height: 933, alt: "Detail gerobak Tua Muda Kopi dengan ilustrasi lintas generasi dan papan menu", caption: "Kenali gerobaknya, temukan KopTum-nya." },
  { src: "gerobak-koptum", width: 524, height: 934, alt: "Seseorang berdiri di samping gerobak KopTum di bawah payung krem", caption: "Sudut kecil untuk singgah." },
  { src: "menu-di-gerobak", width: 521, height: 932, alt: "Seseorang menunjukkan papan menu KopTum dari belakang gerobak", caption: "Kenalan dulu dengan pilihan rasanya." },
  { src: "momen-ngopi", width: 522, height: 934, alt: "Momen peracikan minuman dan interaksi dua orang di gerobak KopTum", caption: "Obrolan sehari-hari, ditemani kopi." },
];

export default function DocumentarySection() {
  return (
    <section id="cerita" className="documentary-section" aria-labelledby="documentary-title">
      <div className="documentary-intro">
        <div className="documentary-copy">
          <p className="documentary-eyebrow">Sepotong keseharian KopTum</p>
          <h2 id="documentary-title"><RevealText text="Cerita di balik gerobak." /></h2>
          <p>Di bawah payung, di sela aktivitas sehari-hari. Ada kopi yang diracik, sapaan yang dibalas, dan cerita yang ikut mengalir.</p>
          <p>Inilah KopTum dari dekat. Sederhana, hangat, dan jadi bagian dari momen ngopi kamu.</p>
          <a className="documentary-link" href="#momen">Lihat momen KopTum <span aria-hidden="true">↓</span></a>
        </div>
        <figure className="documentary-feature">
          <Image src="/photos/di-bawah-payung.webp" alt="Seseorang tersenyum di belakang gerobak Tua Muda Kopi di bawah payung besar berwarna krem" width={524} height={933} sizes="(max-width: 768px) 88vw, 40vw" />
          <figcaption>Di bawah payung yang sama, cerita terus berganti.</figcaption>
        </figure>
      </div>
      <div id="momen" className="documentary-gallery" aria-label="Dokumentasi keseharian KopTum">
        {moments.map((moment, index) => (
          <figure key={moment.src} className="documentary-moment">
            <Image src={`/photos/${moment.src}.webp`} alt={moment.alt} width={moment.width} height={moment.height} sizes="(max-width: 768px) 42vw, 28vw" />
            <figcaption><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{moment.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

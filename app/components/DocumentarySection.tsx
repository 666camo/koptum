import StickyScroll, { type GalleryColumns } from "@/components/ui/sticky-scroll";
import conversation from "@/assets/gallery/WhatsApp Image 2026-10-113 at 22.07.44.jpeg";
import cartDetail from "@/assets/gallery/WhatsApp Image 2026-10-13 at 22.07.43.jpeg";
import menuBoard from "@/assets/gallery/WhatsApp Image 2026-10-13 at 22.07.44.jpeg";
import drinks from "@/assets/gallery/WhatsApp Image 2026-10-13 at 22.07.45.jpeg";
import serving from "@/assets/gallery/WhatsApp Image 2026-11-08 at 02.50.07 (11).jpeg";
import garden from "@/assets/gallery/WhatsApp Image 2026-11-08 at 02.50.07 (12).jpeg";
import sidewalk from "@/assets/gallery/WhatsApp Image 2026-11-08 at 02.50.07 (3).jpeg";
import pouring from "@/assets/gallery/WhatsApp Image 2026-11-08 at 02.50.07 (5).jpeg";
import roadside from "@/assets/gallery/WhatsApp Image 2026-11-08 at 02.50.07 (6).jpeg";
import umbrella from "@/assets/gallery/WhatsApp Image 2026-11-08 at 02.50.07.jpeg";
import evening from "@/assets/gallery/WhatsApp Image 2026-11-08 at 02.50.08 (2).jpeg";
import aurKuning from "@/assets/gallery/aurKuning.jpeg";
import simpTembok from "@/assets/gallery/simpTembok.jpeg";
import "./gallery-section.css";

const columns: GalleryColumns = [
  [
    { src: conversation, alt: "Pengunjung berbincang dengan peracik KopTum di bawah payung kuning." },
    { src: cartDetail, alt: "Tulisan Tua Muda Kopi di sisi gerobak dan peralatan di atas meja." },
    { src: garden, alt: "Gerobak KopTum di depan pepohonan dengan dua orang di balik meja." },
    { src: roadside, alt: "Gerobak berpayung kuning di tepi jalan yang dilalui sepeda motor." },
    { src: evening, alt: "Lampu gerobak menyala saat hari mulai gelap." },
  ],
  [
    { src: umbrella, alt: "Gerobak kuning KopTum di bawah payung lebar di depan pertokoan." },
    { src: pouring, alt: "Tangan bersarung menuangkan minuman ke dalam cup KopTum berisi es.", position: "50% 60%" },
    { src: drinks, alt: "Tiga cup minuman KopTum berjajar di meja.", position: "50% 77%" },
  ],
  [
    { src: menuBoard, alt: "Peracik KopTum memperlihatkan papan menu kecil." },
    { src: serving, alt: "Peracik melayani pengunjung dari balik meja gerobak." },
    { src: sidewalk, alt: "Pengunjung singgah di gerobak di tepi jalan." },
    { src: aurKuning, alt: "Gerobak KopTum di Aur Kuning dengan deretan motor di belakangnya." },
    { src: simpTembok, alt: "Gerobak KopTum di Simpang Tembok dengan payung dan papan menu." },
  ],
];

export default function DocumentarySection() {
  return (
    <section id="cerita" className="photo-story-section" aria-labelledby="documentary-title">
      <header className="photo-story-heading">
        <p>Galeri KopTum</p>
        <h2 id="documentary-title">Dari gerobak,<br /><em>jadi cerita.</em></h2>
      </header>
      <StickyScroll columns={columns} />
      <a className="photo-story-next" href="#cta">Sekarang, waktunya mampir <span aria-hidden="true">↗</span></a>
    </section>
  );
}

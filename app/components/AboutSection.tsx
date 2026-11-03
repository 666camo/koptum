import RevealText from "./RevealText";

export default function AboutSection() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <p className="about-label">Tentang KopTum</p>
      <h2 id="about-title" className="about-text">
        <RevealText text="KopTum mengajak semua generasi untuk bertemu dan berbagi cerita lewat kopi." />
      </h2>
      <p className="about-description">
        Kopi lintas generasi: rasa klasik, harga asik.
        Dari Bukittinggi sampai Pasaman, temui KopTum untuk menemani
        waktu ngopi dan obrolan sehari-hari.
      </p>
    </section>
  );
}

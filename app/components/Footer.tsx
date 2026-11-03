const nav = [
  { label: "Tentang", href: "#about" },
  { label: "Cerita KopTum", href: "#cerita" },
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

import { getImageProps } from "next/image";
import logo from "@/assets/info/logo.jpeg";
import { socialLinks, visitArea } from "@/app/koptum-info";

const nav = [
  { label: "Menu kopi", href: "#bento" },
  { label: "Menu Spesial", href: "#menu-spesial" },
  { label: "Party Size", href: "#party-size" },
  { label: "Tentang", href: "#about" },
  { label: "Cerita KopTum", href: "#cerita" },
  { label: "Temukan KopTum", href: "#cta" },
];

export default function Footer() {
  const { props: logoImage } = getImageProps({ src: logo, alt: "", width: 320 });
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <a className="footer-logo" href="#sequence" aria-label="KopTum, kembali ke awal">
            <svg aria-hidden="true" viewBox={`0 0 ${logo.width} ${logo.height}`}>
              <defs>
                <mask id="footer-logo-ink">
                  <image href={logoImage.src} width={logo.width} height={logo.height}
                    style={{ filter: "grayscale(1) invert(1) contrast(1.6)" }} />
                </mask>
              </defs>
              <rect width="100%" height="100%" fill="currentColor" mask="url(#footer-logo-ink)" />
            </svg>
          </a>
          <p className="footer-tagline">Kopi Tua Muda<br />{visitArea}</p>
        </div>
        <div className="footer-links">
          <div className="footer-col">
            <h4>Jelajahi</h4>
            <ul>{nav.map((item) => <li key={item.label}><a href={item.href}>{item.label}</a></li>)}</ul>
          </div>
          <div className="footer-col">
            <h4>Ikuti KopTum</h4>
            <ul className="footer-social">
              <li><a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href={socialLinks.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a></li>
              <li><a href={socialLinks.linktree} target="_blank" rel="noopener noreferrer">Linktree</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p className="footer-copy">&copy; {new Date().getFullYear()} KopTum.</p>
        <a href="#sequence">Kembali ke atas ↑</a>
      </div>
    </footer>
  );
}

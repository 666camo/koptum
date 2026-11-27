import { type CSSProperties, type MouseEvent } from "react";
import Image from "next/image";
import { openingDays, openingHours, socialLinks, visitArea } from "@/app/koptum-info";
import "./kinetic-navigation.css";

const links = [
  { label: "Menu kopi", href: "#bento", image: "kopi-dan-matcha" },
  { label: "Tentang", href: "#about", image: "detail-gerobak" },
  { label: "Cerita KopTum", href: "#cerita", image: "meracik-kopi" },
  { label: "Temukan KopTum", href: "#cta", image: "gerobak-koptum" },
];

type Props = { open: boolean; onClose: () => void; onNavigate: (href: string) => void };

export default function KineticNavigation({ open, onClose, onNavigate }: Props) {
  function navigate(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(event.currentTarget.hash);
  }

  return (
    <div id="main-menu" className="kinetic-nav" data-open={open} inert={!open} aria-hidden={!open} data-lenis-prevent>
      <div className="kinetic-scrim" aria-hidden="true" onClick={onClose} />
      <div className="kinetic-drawer">
        <div className="kinetic-sheet caramel" aria-hidden="true" />
        <div className="kinetic-sheet espresso" aria-hidden="true" />
        <div className="kinetic-surface">
          <nav aria-label="Navigasi utama">
            <ul className="kinetic-links">
              {links.map(({ label, href, image }, index) => (
                <li key={href} style={{ "--order": index } as CSSProperties}>
                  <a href={href} onClick={navigate}>
                    <span>{label}</span>
                    <span className="kinetic-link-end" aria-hidden="true">
                      <span>↗</span>
                      {open && <Image src={`/photos/${image}.webp`} alt="" width={80} height={64} />}
                    </span>
                  </a>
                  {href === "#bento" && (
                    <div className="kinetic-menu-shortcuts">
                      <a href="#menu-spesial" onClick={navigate}>Menu Spesial</a>
                      <span aria-hidden="true">·</span>
                      <a href="#party-size" onClick={navigate}>Party Size</a>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="kinetic-contact">
            <div>{visitArea}<br /><small>{openingDays} · {openingHours}</small></div>
            <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer">@tuamuda.kopi ↗</a>
          </div>
        </div>
      </div>
    </div>
  );
}

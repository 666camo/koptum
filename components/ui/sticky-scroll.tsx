import Image, { type StaticImageData } from "next/image";
import "./sticky-scroll.css";

type GalleryPhoto = {
  src: StaticImageData;
  alt: string;
  position?: string;
};

export type GalleryColumns = readonly [GalleryPhoto[], GalleryPhoto[], GalleryPhoto[]];

export default function StickyScroll({ columns }: { columns: GalleryColumns }) {
  return (
    <div id="momen" className="photo-grid-gallery">
      {columns.map((photos, index) => (
        <div key={index} className={index === 1 ? "photo-grid-center" : "photo-grid-side"}>
          {photos.map(({ src, alt, position }) => (
            <figure key={src.src} className="photo-grid-frame">
              <Image src={src} alt={alt} fill sizes="(max-width: 600px) 40vw, (max-width: 1440px) 33vw, 460px"
                style={{ objectFit: "cover", objectPosition: position }} />
            </figure>
          ))}
        </div>
      ))}
    </div>
  );
}

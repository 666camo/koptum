import Image from "next/image";
import cochop from "@/assets/info/cochop.webp";
import machop from "@/assets/info/machop.webp";
import oldStrong from "@/assets/info/old-strong.webp";
import partySize from "@/assets/info/partySize.jpeg";
import "./special-menu.css";

const specials = [
  { name: "CoChop", recipe: "Cokelat + espresso", photo: cochop, alt: "Cup CoChop dengan potongan cokelat di sisinya" },
  { name: "MaChop", recipe: "Matcha + espresso", photo: machop, alt: "Cup MaChop dengan lapisan susu, matcha, dan espresso" },
  { name: "Old Strong", recipe: "Soft + espresso", photo: oldStrong, alt: "Cup Old Strong dengan susu dan biji kopi di sisinya" },
];

export default function SpecialMenu() {
  return (
    <div className="special-menu-catalog">
      <section id="menu-spesial" aria-labelledby="special-title">
        <h2 id="special-title" className="special-menu-title">Menu <em>Spesial</em></h2>
        <ul className="special-menu-drinks">
          {specials.map(({ name, recipe, photo, alt }) => (
            <li key={name}>
              <Image src={photo} alt={alt} sizes="(max-width: 600px) 32vw, (max-width: 1364px) 29vw, 390px" />
              <div>
                <h3>{name}</h3>
                <p>{recipe}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section id="party-size" aria-labelledby="party-title" className="special-menu-party">
        <Image src={partySize} alt="Empat botol Party Size KopTum dengan label rasa masing-masing" sizes="(max-width: 600px) 88vw, (max-width: 1364px) 44vw, 600px" />
        <div>
          <h2 id="party-title" className="special-menu-title">Party Size <em>500 ml</em></h2>
          <p id="party-flavors">Pilihan rasa</p>
          <ul className="special-menu-bottles" aria-labelledby="party-flavors">
            {["Soft", "Strong", "Matcha", "Cokelat"].map(name => <li key={name}>{name}</li>)}
          </ul>
        </div>
      </section>
    </div>
  );
}

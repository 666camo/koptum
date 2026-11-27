"use client";

import { useState } from "react";
import { locations, openingDays, openingHours, totalLocations, visitArea } from "@/app/koptum-info";
import LocationMap from "./LocationMap";
import "./visit-locations.css";

export default function CtaSection() {
  const [selected, setSelected] = useState(locations[0].gen);
  const activeLocation = locations.find(location => location.gen === selected) ?? locations[0];

  return (
    <section id="cta" className="visit-koptum" aria-labelledby="visit-title">
      <div className="visit-info">
        <h2 id="visit-title">Temukan <em>KopTum</em></h2>
        <p>{totalLocations} titik ngopi di {visitArea}. {locations.length} lokasi tersedia di peta.</p>
        <p className="visit-hours">{openingDays}, <strong>{openingHours}</strong></p>
      </div>
      <div className="visit-layout">
        <div>
          <fieldset className="visit-choices">
            <legend>Pilih lokasi</legend>
            <div className="visit-choices-grid">
              {locations.map(({ gen, name }) => (
                <label key={gen} className="visit-choice">
                  <input className="sr-only" type="radio" name="koptum-location" value={gen}
                    checked={selected === gen} onChange={() => setSelected(gen)} />
                  <span className="visit-choice-label"><span className="visit-gen">{gen}</span>{name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <a className="visit-link" href={activeLocation.mapsUrl} target="_blank" rel="noopener noreferrer">
            Buka {activeLocation.name} di Maps <span aria-hidden="true">↗</span>
          </a>
          <noscript>
            <ul className="visit-fallback" aria-label="Tautan Google Maps">
              {locations.map(({ gen, name, mapsUrl }) => <li key={gen}><a href={mapsUrl}>{name}</a></li>)}
            </ul>
          </noscript>
        </div>
        <LocationMap selected={selected} onSelect={setSelected} />
      </div>
    </section>
  );
}

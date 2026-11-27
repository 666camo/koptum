import { openingDays, openingHours, totalLocations, visitArea } from "@/app/koptum-info";

const facts = [
  { value: `${totalLocations} titik`, label: "Ngopi dekat kamu", desc: visitArea },
  { value: openingDays, label: "Waktu ngopi", desc: openingHours },
  { value: "Lintas generasi", label: "Satu KopTum", desc: "Rasa klasik, harga asik." },
];

export default function StatsSection() {
  return (
    <section className="stats-section" aria-labelledby="info-title">
      <h2 id="info-title" className="stats-label">Sekilas KopTum</h2>
      <div className="stats-grid">
        {facts.map((fact) => (
          <div key={fact.label} className="stat-item">
            <p className="stat-number">{fact.value}</p>
            <h3 className="stat-label">{fact.label}</h3>
            <p className="stat-desc">{fact.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const facts = [
  { value: "8 titik", label: "Ngopi dekat kamu", desc: "Bukittinggi–Pasaman" },
  { value: "Setiap hari", label: "Waktu ngopi", desc: "07.20–12.40 WIB" },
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

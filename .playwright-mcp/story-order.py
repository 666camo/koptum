from pathlib import Path
p=Path('app/page.tsx');s=p.read_text();s=s.replace('          <AboutSection />\n          <DocumentarySection />\n          <BentoSection />','          <BentoSection />\n          <AboutSection />\n          <DocumentarySection />');p.write_text(s)
for name in ['Navbar','Footer']:
 p=Path('app/components/'+name+'.tsx');s=p.read_text(encoding='utf-8-sig');s=s.replace('  { label: "Tentang", href: "#about" },\n  { label: "Cerita KopTum", href: "#cerita" },\n  { label: "Pilihan rasa", href: "#bento" },','  { label: "Pilihan rasa", href: "#bento" },\n  { label: "Tentang", href: "#about" },\n  { label: "Cerita KopTum", href: "#cerita" },');p.write_text(s,encoding='utf-8')
p=Path('app/components/SequenceScroll.tsx');s=p.read_text();s=s.replace('<motion.a href="#cta"','<motion.a href="#bento"').replace('<span>Temukan KopTum</span>','<span>Pilih rasa kamu</span>');p.write_text(s)

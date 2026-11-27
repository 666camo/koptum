export const visitArea = "Bukittinggi–Pasaman";
export const totalLocations = 8;
export const openingDays = "Setiap hari";
export const openingHours = "07.20–00.40 WIB";

export const socialLinks = {
  instagram: "https://instagram.com/tuamuda.kopi",
  tiktok: "https://tiktok.com/@tuamuda.kopi",
  linktree: "https://linktr.ee/koptum",
};

// Map pins and branch names verified against the public KopTum Linktree.
export const locations = [
  { gen: 1, name: "Aur Kuning", coordinates: [-0.314496, 100.385922], mapsUrl: "https://maps.app.goo.gl/S6BL5eWC9meDsho46" },
  { gen: 2, name: "Mochtar", coordinates: [-0.298866, 100.365827], mapsUrl: "https://maps.app.goo.gl/83KrKvw7kaABCY1s8" },
  { gen: 3, name: "Mandiangin", coordinates: [-0.299814, 100.374359], mapsUrl: "https://maps.app.goo.gl/cr2miw6JTMZK8obT9" },
  { gen: 4, name: "Tembok", coordinates: [-0.2989048, 100.3686075], mapsUrl: "https://maps.app.goo.gl/qUF7rcwMmhPxGDuVA" },
  { gen: 5, name: "Gantiang", coordinates: [-0.2970529, 100.3862624], mapsUrl: "https://maps.app.goo.gl/z3hHJedLDyCFjdwEA" },
  { gen: 6, name: "Simpang Gadut", coordinates: [-0.271752, 100.369744], mapsUrl: "https://maps.app.goo.gl/T5BzwBTSAvpVMDk7A" },
] satisfies { gen: number; name: string; coordinates: [number, number]; mapsUrl: string }[];

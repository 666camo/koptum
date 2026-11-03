const sharp = require('D:/koptum/node_modules/sharp');
const path = require('path');
const files = [
 ['1.jpeg','gerobak-koptum'],
 ['2.jpeg','meracik-kopi'],
 ['WhatsApp Image 2026-10-13 at 22.07.43.jpeg','detail-gerobak'],
 ['WhatsApp Image 2026-10-13 at 22.07.44.jpeg','menu-di-gerobak'],
 ['WhatsApp Image 2026-10-13 at 22.07.45.jpeg','kopi-dan-matcha'],
 ['WhatsApp Image 2026-10-13 qat 22.07.43.jpeg','di-bawah-payung'],
 ['WhatsApp Image 2026-10-113 at 22.07.44.jpeg','momen-ngopi'],
];
(async()=>{for(const [source,name] of files){ const info=await sharp(path.join('D:/koptum asset',source)).rotate().webp({quality:82}).toFile(`D:/koptum/public/photos/${name}.webp`);console.log(name,info.width,info.height,info.size);}})().catch(e=>{console.error(e);process.exit(1)});

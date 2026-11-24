const { mkdirSync, readdirSync } = require('node:fs');
const { join } = require('node:path');
const sharp = require('sharp');

const source = join(__dirname, '..', 'sequence');
const output = join(__dirname, '..', 'public', 'sequence-webp');

async function optimizeSequence() {
  const frames = readdirSync(source)
    .map((file) => /^ezgif-frame-(\d+)\.jpg$/.exec(file))
    .filter(Boolean)
    .map(([file, number]) => ({ file, number: Number(number) }))
    .sort((a, b) => a.number - b.number);

  if (!frames.length || frames.some(({ number }, index) => number !== index + 1)) {
    throw new Error('Expected JPG frames numbered consecutively starting at 001');
  }

  mkdirSync(output, { recursive: true });
  let bytes = 0;
  for (const { file, number } of frames) {
    const name = `frame-${String(number).padStart(3, '0')}.webp`;
    const result = await sharp(join(source, file))
      .resize({ width: 1280, withoutEnlargement: true })
      .webp({ quality: 55 })
      .toFile(join(output, name));
    bytes += result.size;
  }

  console.log(JSON.stringify({ frames: frames.length, bytes }));
}

optimizeSequence().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});


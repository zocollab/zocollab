// Temporary helper: decode an 8-bit RGB/RGBA PNG (no deps, uses zlib) and print
// the color at a grid of points so we can rebuild a gradient from EXACT colors.
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

const path = process.argv[2];
const buf = readFileSync(path);

// --- parse chunks ---
let pos = 8; // skip signature
let width = 0, height = 0, bitDepth = 0, colorType = 0;
const idat = [];
while (pos < buf.length) {
  const len = buf.readUInt32BE(pos);
  const type = buf.toString('ascii', pos + 4, pos + 8);
  const data = buf.subarray(pos + 8, pos + 8 + len);
  if (type === 'IHDR') {
    width = data.readUInt32BE(0);
    height = data.readUInt32BE(4);
    bitDepth = data[8];
    colorType = data[9];
  } else if (type === 'IDAT') {
    idat.push(data);
  } else if (type === 'IEND') break;
  pos += 12 + len;
}

const channels = colorType === 6 ? 4 : colorType === 2 ? 3 : 0;
if (bitDepth !== 8 || channels === 0) {
  throw new Error(`Unsupported PNG: bitDepth=${bitDepth} colorType=${colorType}`);
}

const raw = inflateSync(Buffer.concat(idat));
const bpp = channels;
const stride = width * bpp;
const out = Buffer.alloc(height * stride);

// --- unfilter scanlines ---
let rp = 0;
for (let y = 0; y < height; y++) {
  const filter = raw[rp++];
  for (let x = 0; x < stride; x++) {
    const v = raw[rp++];
    const a = x >= bpp ? out[y * stride + x - bpp] : 0;
    const b = y > 0 ? out[(y - 1) * stride + x] : 0;
    const c = x >= bpp && y > 0 ? out[(y - 1) * stride + x - bpp] : 0;
    let r;
    switch (filter) {
      case 0: r = v; break;
      case 1: r = v + a; break;
      case 2: r = v + b; break;
      case 3: r = v + ((a + b) >> 1); break;
      case 4: {
        const p = a + b - c;
        const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        const pred = pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
        r = v + pred;
        break;
      }
      default: throw new Error('bad filter ' + filter);
    }
    out[y * stride + x] = r & 0xff;
  }
}

const hex = (n) => n.toString(16).padStart(2, '0');
const at = (nx, ny) => {
  const x = Math.min(width - 1, Math.round(nx * (width - 1)));
  const y = Math.min(height - 1, Math.round(ny * (height - 1)));
  const i = y * stride + x * bpp;
  return `#${hex(out[i])}${hex(out[i + 1])}${hex(out[i + 2])}`;
};

console.log(`size ${width}x${height} colorType ${colorType}`);
// The frame uses object-cover: portrait 393x852 over a 1536x1024 image.
// cover scale = 852/1024 => visible width = 393/scale = 472px, centered.
// visible x range in source: [(1536-472)/2, (1536+472)/2] = [532, 1004]
const x0 = 532 / width, x1 = 1004 / width;
const lerp = (a, b, t) => a + (b - a) * t;
console.log('\nGrid over the VISIBLE (cover-cropped) region, rows=top->bottom, cols=left->right:');
for (let ry = 0; ry <= 8; ry++) {
  const ny = ry / 8;
  const row = [];
  for (let rx = 0; rx <= 4; rx++) {
    row.push(at(lerp(x0, x1, rx / 4), ny));
  }
  console.log(`y=${(ny * 100).toFixed(0).padStart(3)}%  ${row.join('  ')}`);
}

#!/usr/bin/env node
/**
 * Download every image referenced by colonelwilliamsresort.com into ./public/images
 *
 *   npm install        (only if you haven't already)
 *   node scripts/download-images.js
 *
 * Re-running is safe — existing files are overwritten.
 */
const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const BASE = 'https://colonelwilliamsresort.com/images';
const OUT = path.join(__dirname, '..', 'public', 'images');

const FILES = [
  // Logo, social, misc
  'logo.png',
  'facebook.png',
  'youtube.png',
  'scan-to-review.png',
  'scan-to-booking.png',
  'review.png',
  'wxperts_powerdby.jpg',

  // Sliders
  'slider/slider-1.jpg',
  'slider/slider-2.jpg',
  'slider/slider-3.jpg',

  // Rooms
  'two-queen-bed.jpg',
  'double-room.jpg',
  'junior-suite.jpg',
  'deluxe-suite.jpg',
  'king-bed.jpg',
  'standard-single-room.jpg',
];
// Gallery 1..36
for (let i = 1; i <= 36; i++) FILES.push(`gallery/${i}.jpg`);

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

function fetchOne(relPath) {
  return new Promise((resolve, reject) => {
    const url = `${BASE}/${relPath}`;
    const dest = path.join(OUT, relPath);
    ensureDir(path.dirname(dest));

    const lib = url.startsWith('https') ? https : http;
    const req = lib.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      // Follow simple redirects
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume();
        return fetchOne(relPath).then(resolve, reject);
      }
      if (res.statusCode !== 200) {
        res.resume();
        return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
      }
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => file.close(() => resolve(dest)));
      file.on('error', reject);
    });
    req.on('error', reject);
    req.setTimeout(30000, () => req.destroy(new Error('Timeout')));
  });
}

(async () => {
  ensureDir(OUT);
  console.log(`Downloading ${FILES.length} images to ${OUT} ...\n`);

  let ok = 0, fail = 0;
  for (const f of FILES) {
    try {
      await fetchOne(f);
      ok++;
      process.stdout.write(`  ✓ ${f}\n`);
    } catch (e) {
      fail++;
      process.stdout.write(`  ✗ ${f}  (${e.message})\n`);
    }
  }
  console.log(`\nDone. ${ok} ok, ${fail} failed.`);
  if (fail) process.exit(1);
})();

'use strict';
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'landing', 'content', 'explorers', 'video-program.json');
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

async function durationFor(id) {
  const url = `https://www.youtube.com/watch?v=${id}`;
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  const html = await res.text();
  const sec = html.match(/"lengthSeconds":"(\d+)"/);
  if (sec) return Number(sec[1]);
  const ms = html.match(/"approxDurationMs":"(\d+)"/);
  if (ms) return Math.round(Number(ms[1]) / 1000);
  return null;
}

function fmt(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

(async () => {
  for (const mod of data.modules) {
    for (const lesson of mod.lessons) {
      const id = lesson.youtube;
      if (!id) continue;
      const sec = await durationFor(id);
      if (!sec) {
        console.error('missing', mod.id, lesson.id, id);
        continue;
      }
      lesson.duration_sec = sec;
      lesson.minutes = Math.max(1, Math.round(sec / 60));
      lesson.duration_label = fmt(sec);
      console.log(`${mod.id}:${lesson.id}`, id, lesson.duration_label, `stored minutes=${lesson.minutes}`);
      await new Promise(r => setTimeout(r, 400));
    }
  }
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
})().catch(err => { console.error(err); process.exit(1); });
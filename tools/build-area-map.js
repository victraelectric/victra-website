// Builds the static service-area map and writes it into site/contact.html,
// between the "area-map:start" and "area-map:end" comments.
//
// Inputs
//   tools/area-outline.js  the service-area shape (from OpenStreetMap)
//   a coastline file       Overpass API result for the query below; not kept in git (8 MB)
//     [out:json];way["natural"="coastline"](48.10,-124.35,48.90,-122.75);out geom;
//
// Run from the repo root:  node tools/build-area-map.js path/to/coast.json
// The map uses OpenStreetMap data (ODbL), so contact.html must keep the visible credit.
'use strict';
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const coastFile = process.argv[2];
if (!coastFile) throw new Error('usage: node tools/build-area-map.js path/to/coast.json');

// ---- service area (compact deltas, x 1e4) -> [lon, lat]
const src = fs.readFileSync(path.join(__dirname, 'area-outline.js'), 'utf8');
const raw = src.match(/window\.VICTRA_AREA\s*=\s*"([^"]+)"/)[1].split(',').map(Number);
const area = [];
for (let i = 0, lat = 0, lng = 0; i + 1 < raw.length; i += 2) {
  lat += raw[i]; lng += raw[i + 1]; area.push([lng / 1e4, lat / 1e4]);
}

// ---- projection. The view is 900 x 600; the service area fits inside the middle
// 600 x 600, so any box from square to 3:2 shows all of it.
const W = 900, H = 600, PAD = 30;
const lons = area.map(p => p[0]), lats = area.map(p => p[1]);
const minLon = Math.min(...lons), maxLon = Math.max(...lons);
const minLat = Math.min(...lats), maxLat = Math.max(...lats);
const k = Math.cos((minLat + maxLat) / 2 * Math.PI / 180);
const s = (600 - 2 * PAD) / Math.max((maxLon - minLon) * k, maxLat - minLat);
const cLon = (minLon + maxLon) / 2, cLat = (minLat + maxLat) / 2;
const project = ([lon, lat]) => [W / 2 + (lon - cLon) * k * s, H / 2 - (lat - cLat) * s];

// Frame used to cut and close the coastline, a little larger than the view (in lon/lat).
const M = 8;
const frame = {
  w: cLon - (W / 2 + M) / (k * s), e: cLon + (W / 2 + M) / (k * s),
  s: cLat - (H / 2 + M) / s, n: cLat + (H / 2 + M) / s
};

// ---- join coastline ways end to end. OSM draws them with land on the left.
const ways = JSON.parse(fs.readFileSync(coastFile, 'utf8')).elements.filter(e => e.type === 'way');
const byStart = new Map(ways.map(w => [w.nodes[0], w]));
const ends = new Set(ways.map(w => w.nodes[w.nodes.length - 1]));
const used = new Set();
function follow(first) {
  const pts = [];
  for (let w = first; w && !used.has(w.id); w = byStart.get(w.nodes[w.nodes.length - 1])) {
    used.add(w.id);
    const g = w.geometry.map(p => [p.lon, p.lat]);
    pts.push(...(pts.length ? g.slice(1) : g));
  }
  return pts;
}
const open = [], rings = [];
ways.filter(w => !ends.has(w.nodes[0])).forEach(w => open.push(follow(w)));
ways.forEach(w => { if (!used.has(w.id)) rings.push(follow(w)); });

// ---- cut each line to the frame
const inside = p => p[0] >= frame.w && p[0] <= frame.e && p[1] >= frame.s && p[1] <= frame.n;
function clipSegment(a, b) { // Liang-Barsky
  let t0 = 0, t1 = 1;
  const dx = b[0] - a[0], dy = b[1] - a[1];
  for (const [p, q] of [[-dx, a[0] - frame.w], [dx, frame.e - a[0]], [-dy, a[1] - frame.s], [dy, frame.n - a[1]]]) {
    if (p === 0) { if (q < 0) return null; continue; }
    const r = q / p;
    if (p < 0) { if (r > t1) return null; if (r > t0) t0 = r; }
    else { if (r < t0) return null; if (r < t1) t1 = r; }
  }
  return [[a[0] + t0 * dx, a[1] + t0 * dy], [a[0] + t1 * dx, a[1] + t1 * dy], t0 > 0, t1 < 1];
}
function pieces(line) {
  const out = [];
  let cur = null;
  for (let i = 0; i + 1 < line.length; i++) {
    const c = clipSegment(line[i], line[i + 1]);
    if (!c) continue;
    const [p, q, entered, left] = c;
    if (!cur || entered) cur = [p];
    cur.push(q);
    if (left) { out.push(cur); cur = null; }
  }
  if (cur) out.push(cur);
  return out;
}
const land = [], cutLines = [];
rings.forEach(r => {
  if (r.every(inside)) { land.push(r); return; }
  const at = r.findIndex(p => !inside(p)); // start outside so no piece is split
  const turned = r.slice(at, -1).concat(r.slice(0, at + 1));
  cutLines.push(...pieces(turned));
});
open.forEach(l => cutLines.push(...pieces(l)));

// ---- close the cut pieces: leave the frame, walk it anticlockwise to the next entry.
const fw = frame.e - frame.w, fh = frame.n - frame.s;
function along([x, y]) { // distance anticlockwise from the south-west corner
  const d = [Math.abs(y - frame.s), Math.abs(x - frame.e), Math.abs(y - frame.n), Math.abs(x - frame.w)];
  const side = d.indexOf(Math.min(...d));
  if (Math.min(...d) > 1e-6) throw new Error('coastline has a gap inside the map: ' + [x, y]);
  return [x - frame.w, fw + (y - frame.s), fw + fh + (frame.e - x), 2 * fw + fh + (frame.n - y)][side];
}
const corners = [[0, [frame.w, frame.s]], [fw, [frame.e, frame.s]], [fw + fh, [frame.e, frame.n]], [2 * fw + fh, [frame.w, frame.n]]];
const total = 2 * (fw + fh);
const ahead = (from, to) => (to - from + total) % total;
const left = cutLines.map(l => ({ line: l, from: along(l[0]), to: along(l[l.length - 1]), done: false }));
left.forEach(first => {
  if (first.done) return;
  const ring = [];
  let seg = first;
  do {
    seg.done = true;
    ring.push(...seg.line);
    const next = left.filter(o => !o.done || o === first).sort((a, b) => ahead(seg.to, a.from) - ahead(seg.to, b.from))[0];
    corners.map(c => [ahead(seg.to, c[0]), c[1]])
      .filter(c => c[0] < ahead(seg.to, next.from)).sort((a, b) => a[0] - b[0])
      .forEach(c => ring.push(c[1]));
    seg = next;
  } while (seg !== first);
  land.push(ring);
});

// ---- project, simplify, write path data
function simplify(pts, tol) { // Douglas-Peucker
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = pts[a], dx = pts[b][0] - ax, dy = pts[b][1] - ay, len = dx * dx + dy * dy;
    let far = 0, at = -1;
    for (let i = a + 1; i < b; i++) {
      const t = len ? Math.max(0, Math.min(1, ((pts[i][0] - ax) * dx + (pts[i][1] - ay) * dy) / len)) : 0;
      const d = Math.hypot(pts[i][0] - ax - t * dx, pts[i][1] - ay - t * dy);
      if (d > far) { far = d; at = i; }
    }
    if (far > tol) { keep[at] = 1; stack.push([a, at], [at, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
const size = pts => Math.abs(pts.reduce((sum, p, i) => {
  const q = pts[(i + 1) % pts.length]; return sum + p[0] * q[1] - q[0] * p[1];
}, 0) / 2);
const num = n => String(Math.round(n * 10) / 10);
const d = (pts, close) => 'M' + pts.map(p => num(p[0]) + ' ' + num(p[1])).join('L') + (close ? 'Z' : '');

const landPath = land.map(r => simplify(r.map(project), 0.6)).filter(r => r.length > 3 && size(r) > 3).map(r => d(r, true)).join('');

// The outline runs along the coast, then jumps inland at Mill Bay (its longest segment).
// Coast is drawn solid, the inland edge dashed.
let cut = 0, longest = 0;
for (let j = 0; j + 1 < area.length; j++) {
  const len = Math.hypot(area[j + 1][0] - area[j][0], area[j + 1][1] - area[j][1]);
  if (len > longest) { longest = len; cut = j; }
}
const shape = area.map(project);
const areaPath = d(simplify(shape, 0.7), true);
const coastPath = d(simplify(shape.slice(0, cut + 1), 0.7));
const inlandPath = d(simplify(shape.slice(cut), 0.7));

// side: which side of the dot the name sits
const towns = [
  ['Mill Bay', -123.5530, 48.6505, 'l'],
  ['Sidney', -123.3990, 48.6500, 'r'],
  ['Saanich', -123.3810, 48.4840, 'r'],
  ['Victoria', -123.3656, 48.4284, 'r'],
  ['Langford', -123.5050, 48.4500, 'l'],
  ['Sooke', -123.7270, 48.3740, 'u']
];
const labels = towns.map(([name, lon, lat, side]) => {
  const [x, y] = project([lon, lat]);
  const tx = side === 'l' ? x - 9 : side === 'r' ? x + 9 : x;
  const ty = side === 'u' ? y - 11 : y + 6;
  const anchor = side === 'l' ? 'end' : side === 'r' ? 'start' : 'middle';
  return `<circle cx="${num(x)}" cy="${num(y)}" r="3.5"/><text x="${num(tx)}" y="${num(ty)}" text-anchor="${anchor}">${name}</text>`;
}).join('\n          ');

const svg = `<!-- area-map:start (built by tools/build-area-map.js; don't edit by hand) -->
        <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Map of southern Vancouver Island with the service area shaded: from Mill Bay south, covering the Saanich Peninsula, Greater Victoria, the Westshore and Sooke.">
          <path class="am-land" d="${landPath}"/>
          <path class="am-area" d="${areaPath}"/>
          <path class="am-coast" d="${coastPath}"/>
          <path class="am-inland" d="${inlandPath}"/>
          ${labels}
        </svg>
        <!-- area-map:end -->`;

const page = path.join(root, 'site', 'contact.html');
const html = fs.readFileSync(page, 'utf8');
const marks = /<!-- area-map:start[\s\S]*?area-map:end -->/;
if (!marks.test(html)) throw new Error('area-map comments not found in contact.html');
fs.writeFileSync(page, html.replace(marks, () => svg));
console.log(`ways ${ways.length}, open lines ${open.length}, islands ${rings.length}, svg ${(svg.length / 1024).toFixed(1)} KB`);

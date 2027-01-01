#!/usr/bin/env node
/*
 * generate_reconstructions.mjs — original spec-driven reconstructions for all
 * 228 catalogued Deck Twin components.
 *
 * For every component we read the PUBLIC archived spec
 * (downloads/markdown/<slug>.md: published model size, port table, props)
 * and build an ORIGINAL three.js model from primitives (category-based
 * body shapes), place port stubs/flanges at the published port coordinates,
 * calibrate the bounding box to the published model size, and export
 * reconstructions/<slug>-reconstruction.glb.
 *
 * These are our own reconstructions from public specs — NOT Deck Twin
 * source code (which is a paid-plan feature and is never extracted here)
 * and NOT official downloads. Official GLBs are counted separately by
 * audit_glb_completeness.py (downloads/glb/<slug>.glb, signed-in download).
 *
 * Requires: three (run from a dir with node_modules/three, e.g. /tmp/gen):
 *   npm i three@0.160.0
 *   node generate_reconstructions.mjs [catalogRoot]
 * catalogRoot defaults to the parent of this tools/ directory.
 */
import * as THREE from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

// GLTFExporter needs FileReader in Node for binary export fallback paths.
global.FileReader = class {
  readAsArrayBuffer(b) { b.arrayBuffer().then(ab => { this.result = ab; this.onloadend && this.onloadend(); this.onload && this.onload(); }); }
  readAsDataURL(b) { b.arrayBuffer().then(ab => { this.result = 'data:application/octet-stream;base64,' + Buffer.from(ab).toString('base64'); this.onloadend && this.onloadend(); this.onload && this.onload(); }); }
};

const root = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const mdDir = path.join(root, 'downloads', 'markdown');
const outDir = path.join(root, 'reconstructions');
fs.mkdirSync(outDir, { recursive: true });

const catalog = JSON.parse(fs.readFileSync(path.join(root, 'data', 'components.json'), 'utf8'));
const comps = catalog.components;

// ---------------- spec parsing (public markdown) ----------------
function parseSizeIn(s) {
  const m = String(s || '').match(/([\d.]+)(?:-(\d+)\/(\d+))?/);
  if (!m) return 2;
  let v = parseFloat(m[1]);
  if (m[2]) v += (+m[2]) / (+m[3]);
  return v > 0 ? v : 2;
}
function parseMd(slug) {
  const t = fs.readFileSync(path.join(mdDir, slug + '.md'), 'utf8');
  const title = (t.match(/^#\s+(.+)$/m) || [])[1] || slug;
  const sm = t.match(/Model size:\*\*\s*([\d.]+)\s*×\s*([\d.]+)\s*×\s*([\d.]+)\s*m/);
  const size = sm ? [+sm[1], +sm[2], +sm[3]] : null; // [length(X), width(Z), height(Y)]
  const ports = [];
  const re = /\|\s*`([^`]+)`\s*\|[^|]*\|\s*(-?[\d.]+),\s*(-?[\d.]+),\s*(-?[\d.]+)\s*\|\s*(-?[\d.]+),\s*(-?[\d.]+),\s*(-?[\d.]+)\s*\|\s*([^|]*)\|/g;
  let m;
  while ((m = re.exec(t))) {
    ports.push({
      id: m[1],
      pos: [+m[2], +m[3], +m[4]],
      dir: [+m[5], +m[6], +m[7]],
      sizeIn: parseSizeIn(m[8]),
    });
  }
  return { title, size, ports };
}

// ---------------- primitive helpers ----------------
function box(w, h, d, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z); return m;
}
function cylY(r, h, mat, x = 0, y = 0, z = 0, seg = 18, r2 = null) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r2 === null ? r : r2, r, h, seg), mat);
  m.position.set(x, y, z); return m;
}
function cylX(r, len, mat, x = 0, y = 0, z = 0, seg = 18, r2 = null) {
  const m = cylY(r, len, mat, x, y, z, seg, r2); m.rotation.z = Math.PI / 2; return m;
}
function cylZ(r, len, mat, x = 0, y = 0, z = 0, seg = 18) {
  const m = cylY(r, len, mat, x, y, z, seg); m.rotation.x = Math.PI / 2; return m;
}
function sph(r, mat, x = 0, y = 0, z = 0, w = 18, h = 12) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, w, h), mat);
  m.position.set(x, y, z); return m;
}
function strut(a, b, r, mat, seg = 10) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
  const d = new THREE.Vector3().subVectors(B, A);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), seg), mat);
  m.position.copy(A).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return m;
}
const V3 = (a) => new THREE.Vector3(...a);

// ---------------- materials ----------------
const CAT_COLORS = [
  ['piping', '#8b93a1'], ['valve', '#7d8aa0'], ['vessel', '#9aa5ad'],
  ['thermal', '#a08b74'], ['rotating', '#7f96ad'], ['safety', '#b08d4f'],
  ['instrument', '#b9bfc6'], ['structure', '#6f7a85'], ['electrical', '#5f707c'],
  ['interior', '#8d9299'], ['lifting', '#c47a3a'], ['package', '#7a8b7f'],
  ['onshore', '#8a8378'], ['wellhead', '#707c88'], ['drilling', '#7c6f5f'],
  ['environment', '#4f83a8'],
];
function matsFor(cat) {
  const c = (CAT_COLORS.find(([k]) => cat.toLowerCase().includes(k)) || [null, '#8b93a1'])[1];
  const std = (color, roughness = 0.62, metalness = 0.3) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness });
  return {
    body: std(c), dark: std('#3c434a', 0.7, 0.35), pipe: std('#aab3bc', 0.45, 0.55),
    flange: std('#6b7480', 0.5, 0.6), accent: std('#b3542e', 0.6, 0.2),
    glass: new THREE.MeshStandardMaterial({ color: '#1a2733', roughness: 0.35, metalness: 0.1, emissive: '#0e2a3d' }),
    fabric: std('#33383f', 0.95, 0.0), orange: std('#e86a1c', 0.55, 0.05),
  };
}

// ---------------- classifier ----------------
function classify(slug, title, cat) {
  const s = slug.toLowerCase(), t = title.toLowerCase(), c = cat.toLowerCase();
  if (s === 'sky') return 'sky';
  if (s === 'ocean') return 'ocean';
  if (s.includes('derrick')) return 'derrick';
  if (s === 'pedestal-crane') return 'craneP';
  if (s.includes('lifeboat')) return 'lifeboat';
  if (s.includes('pig')) return 'pigTrap';
  if (s.includes('christmas') || s.includes('bop') || s.includes('wellhead-housing')) return 'wellheadStack';
  if (s.includes('manifold')) return 'manifold';
  if (s === 'riser') return 'riser';
  if (s.includes('crane') || s.includes('monorail') || s.includes('hoist') || s.includes('davit')) return 'craneS';
  if (s.includes('air-cooled')) return 'finfan';
  if (s.includes('exchanger') || s.includes('condenser') || s.includes('cooler')) return 'exchanger';
  if (s.includes('flare') || s.includes('vent-stack') || s.includes('vent-boom')) return 'stackTall';
  if (s.includes('heater') || s.includes('furnace') || s.includes('boiler')) return 'heater';
  if (s.includes('sphere')) return 'sphereTank';
  if (s.includes('chair')) return 'chair';
  if (s === 'door') return 'door';
  if (s.includes('window')) return 'window';
  if (s === 'room') return 'room';
  if (s.includes('video-wall')) return 'screenWall';
  if (s.includes('wall-display')) return 'screen1';
  if (s.includes('console') || s === 'desk') return 'console';
  if (s.includes('cabinet') || s.includes('panel') || s.includes('switchgear')) return 'cabinetRow';
  if (s.includes('container')) return 'container';
  if (s.includes('basket') || s.includes('quad') || s.includes('tote')) return 'frameTank';
  if (s.includes('building') || s.includes('e-house') || s.includes('module') || s.includes('gatehouse')) return 'building';
  if (s.includes('valve') || s.includes('choke')) return 'valve';
  if (s.includes('column')) return c.includes('structure') ? 'framePost' : 'columnV';
  if (s.includes('vessel') || s.includes('separator') || s.includes('drum')) return 'vesselH';
  if (s.includes('tank')) return 'tankV';
  if (s.includes('pump') || s.includes('compressor') || s.includes('motor') || s.includes('turbine') || s.includes('blower')) return 'rotating';
  if (c.includes('piping') || ['flange', 'gasket', 'elbow', 'reducer', 'olet', 'union', 'hose', 'spool', 'fitting', 'bolt', 'clamp', 'trap'].some(k => s.includes(k))) return 'fitting';
  if (c.includes('structure') || s.includes('steel') || s.includes('platform') || s.includes('stair') || s.includes('ladder') || s.includes('gantry') || s.includes('tower')) return 'frame';
  if (c.includes('instrument')) return 'instrument';
  if (c.includes('safety')) return 'safety';
  if (c.includes('package')) return 'package';
  if (c.includes('electrical')) return 'cabinetRow';
  if (c.includes('onshore')) return 'default';
  return 'default';
}

// ---------------- body builders ([L,W,H] target, fractions used) ----------------
const BUILDERS = {
  vesselH(L, W, H, M) {
    const g = new THREE.Group(); const r = Math.min(W * 0.34, H * 0.40), len = L * 0.72, cy = H * 0.55;
    g.add(box(L * 0.85, H * 0.08, W * 0.8, M.dark, 0, H * 0.04, 0));
    g.add(cylX(r, len, M.body, 0, cy, 0, 22));
    for (const sx of [-1, 1]) { const cap = sph(r, M.body, sx * len / 2, cy, 0); cap.scale.x = 0.5; g.add(cap); }
    for (const sx of [-1, 1]) g.add(box(L * 0.12, H * 0.3, W * 0.72, M.dark, sx * L * 0.24, H * 0.15, 0));
    g.add(cylY(r * 0.32, H * 0.22, M.pipe, -L * 0.18, H * 0.88, 0));
    g.add(cylZ(r * 0.3, W * 0.12, M.flange, L * 0.1, cy, W * 0.36));
    return g;
  },
  tankV(L, W, H, M) {
    const g = new THREE.Group(); const r = Math.min(L, W) * 0.37;
    g.add(cylY(r, H * 0.78, M.body, 0, H * 0.49, 0, 24));
    const roof = sph(r, M.body, 0, H * 0.88, 0); roof.scale.y = 0.3; g.add(roof);
    g.add(cylY(r * 0.94, H * 0.14, M.dark, 0, H * 0.07, 0, 24));
    g.add(cylY(r * 0.14, H * 0.14, M.pipe, 0, H * 0.97, 0));
    return g;
  },
  columnV(L, W, H, M) {
    const g = new THREE.Group(); const r = Math.min(L, W) * 0.3;
    g.add(cylY(r, H * 0.72, M.body, 0, H * 0.5, 0, 22));
    const top = sph(r, M.body, 0, H * 0.86, 0); top.scale.y = 0.45; g.add(top);
    const bot = sph(r, M.body, 0, H * 0.14, 0); bot.scale.y = 0.45; g.add(bot);
    g.add(cylY(r * 1.25, H * 0.07, M.dark, 0, H * 0.035, 0));
    return g;
  },
  sphereTank(L, W, H, M) {
    const g = new THREE.Group(); const r = Math.min(L, W, H) * 0.40;
    g.add(sph(r, M.body, 0, H * 0.58, 0, 22, 16));
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      g.add(box(r * 0.16, H * 0.34, r * 0.16, M.dark, Math.cos(a) * r * 0.82, H * 0.17, Math.sin(a) * r * 0.82));
    }
    g.add(cylY(r * 0.16, H * 0.12, M.pipe, 0, H * 0.95, 0));
    return g;
  },
  exchanger(L, W, H, M) {
    const g = new THREE.Group(); const r = Math.min(W * 0.3, H * 0.36), len = L * 0.66, cy = H * 0.52;
    g.add(box(L * 0.85, H * 0.08, W * 0.78, M.dark, 0, H * 0.04, 0));
    g.add(cylX(r, len, M.body, 0, cy, 0, 22));
    for (const sx of [-1, 1]) {
      g.add(box(L * 0.1, H * 0.5, W * 0.52, M.body, sx * (len / 2 + L * 0.05), cy, 0));
      g.add(box(L * 0.12, H * 0.28, W * 0.7, M.dark, sx * L * 0.24, H * 0.14, 0));
    }
    g.add(cylY(r * 0.3, H * 0.2, M.pipe, -L * 0.15, H * 0.86, 0));
    g.add(cylY(r * 0.3, H * 0.2, M.pipe, L * 0.15, H * 0.86, 0));
    return g;
  },
  finfan(L, W, H, M) {
    const g = new THREE.Group();
    for (const sx of [-1, 1]) for (const sz of [-1, 1])
      g.add(box(L * 0.07, H * 0.45, W * 0.07, M.dark, sx * L * 0.4, H * 0.22, sz * W * 0.4));
    g.add(box(L * 0.92, H * 0.45, W * 0.92, M.body, 0, H * 0.62, 0));
    g.add(cylY(W * 0.3, H * 0.14, M.dark, 0, H * 0.9, 0, 22));
    g.add(cylY(W * 0.1, H * 0.12, M.accent, 0, H * 0.95, 0));
    return g;
  },
  heater(L, W, H, M) {
    const g = new THREE.Group(); const r = Math.min(L, W) * 0.34;
    g.add(box(L * 0.9, H * 0.08, W * 0.9, M.dark, 0, H * 0.04, 0));
    g.add(cylY(r, H * 0.6, M.body, 0, H * 0.42, 0, 22));
    g.add(cylY(r * 0.42, H * 0.32, M.pipe, 0, H * 0.86, 0));
    g.add(box(L * 0.3, H * 0.2, W * 0.3, M.dark, L * 0.28, H * 0.18, 0));
    return g;
  },
  stackTall(L, W, H, M) {
    const g = new THREE.Group(); const r = Math.min(L, W) * 0.10;
    g.add(cylY(r * 2.4, H * 0.14, M.dark, 0, H * 0.07, 0));
    g.add(cylY(r, H * 0.86, M.body, 0, H * 0.55, 0));
    g.add(cylY(r * 0.7, H * 0.12, M.flange, 0, H * 0.95, 0, 14, r * 1.15));
    return g;
  },
  valve(L, W, H, M, slug, title) {
    const g = new THREE.Group(); const r = Math.min(W * 0.3, H * 0.34);
    g.add(cylX(r * 0.82, L * 0.72, M.body, 0, H * 0.4, 0, 20));
    g.add(box(L * 0.3, H * 0.42, W * 0.52, M.body, 0, H * 0.42, 0));
    g.add(cylY(r * 0.55, H * 0.3, M.pipe, 0, H * 0.66, 0));
    if (/actuator|motor|electric|pneumatic|solenoid/i.test(slug + title)) {
      g.add(box(L * 0.24, H * 0.3, W * 0.5, M.dark, 0, H * 0.86, 0));
      g.add(cylY(r * 0.18, H * 0.24, M.pipe, 0, H * 0.78, 0));
    } else {
      g.add(cylY(r * 0.16, H * 0.22, M.pipe, 0, H * 0.76, 0));
      const hw = new THREE.Mesh(new THREE.TorusGeometry(Math.min(W * 0.26, L * 0.2), Math.max(0.02, H * 0.016), 10, 28), M.accent);
      hw.rotation.x = Math.PI / 2; hw.position.y = H * 0.9; g.add(hw);
      g.add(box(Math.min(W * 0.5, L * 0.38), H * 0.03, H * 0.03, M.accent, 0, H * 0.9, 0));
    }
    return g;
  },
  fitting(L, W, H, M, slug) {
    const g = new THREE.Group(); const r = Math.min(W, H) * 0.32;
    g.add(cylX(r, L * 0.78, M.body, 0, H * 0.42, 0, 18));
    if (slug.includes('elbow') || slug.includes('tee')) g.add(cylY(r * 0.9, H * 0.6, M.body, L * 0.26, H * 0.55, 0, 16));
    if (slug.includes('reducer')) g.add(cylX(r * 0.6, L * 0.3, M.pipe, -L * 0.42, H * 0.42, 0, 18, r));
    const ft = Math.max(0.04, L * 0.05);
    g.add(cylX(r * 1.5, ft, M.flange, L * 0.4, H * 0.42, 0, 18));
    g.add(cylX(r * 1.5, ft, M.flange, -L * 0.4, H * 0.42, 0, 18));
    return g;
  },
  rotating(L, W, H, M) {
    const g = new THREE.Group(); const R = Math.min(W * 0.32, H * 0.44);
    g.add(box(L * 0.94, H * 0.14, W * 0.88, M.dark, 0, H * 0.07, 0));
    g.add(cylX(R, L * 0.3, M.body, -L * 0.18, H * 0.44, 0, 20));
    g.add(box(L * 0.08, H * 0.6, W * 0.6, M.body, -L * 0.36, H * 0.44, 0));
    g.add(cylX(R * 0.45, L * 0.14, M.dark, L * 0.02, H * 0.44, 0, 14));
    g.add(box(L * 0.34, H * 0.52, W * 0.6, M.accent, L * 0.26, H * 0.4, 0));
    return g;
  },
  building(L, W, H, M) {
    const g = new THREE.Group();
    g.add(box(L * 0.96, H * 0.1, W * 0.96, M.dark, 0, H * 0.05, 0));
    g.add(box(L * 0.9, H * 0.66, W * 0.9, M.body, 0, H * 0.43, 0));
    g.add(box(L * 0.97, H * 0.07, W * 0.97, M.dark, 0, H * 0.79, 0));
    g.add(box(L * 0.16, H * 0.4, W * 0.04, M.dark, -L * 0.2, H * 0.3, W * 0.46));
    for (let i = 0; i < 3; i++) g.add(box(L * 0.18, H * 0.22, W * 0.03, M.glass, L * (0.05 + i * 0.25), H * 0.52, W * 0.46));
    return g;
  },
  cabinetRow(L, W, H, M) {
    const g = new THREE.Group(); const n = 4;
    g.add(box(L * 0.98, H * 0.1, W * 0.7, M.dark, 0, H * 0.05, 0));
    for (let i = 0; i < n; i++)
      g.add(box(L / n * 0.94, H * 0.84, W * 0.62, M.body, -L / 2 + L / n * (i + 0.5), H * 0.52, 0));
    g.add(box(L * 0.98, H * 0.05, W * 0.66, M.dark, 0, H * 0.96, 0));
    return g;
  },
  console(L, W, H, M) {
    const g = new THREE.Group();
    g.add(box(L * 0.94, H * 0.07, W * 0.75, M.body, 0, H * 0.56, 0));
    g.add(box(L * 0.9, H * 0.42, W * 0.06, M.dark, 0, H * 0.3, W * 0.34));
    for (const sx of [-1, 1]) g.add(box(L * 0.06, H * 0.54, W * 0.7, M.dark, sx * L * 0.44, H * 0.27, 0));
    for (let i = 0; i < 3; i++) {
      const mon = box(L * 0.22, H * 0.34, W * 0.04, M.glass, -L * 0.28 + i * L * 0.28, H * 0.78, -W * 0.25);
      mon.rotation.x = -0.1; g.add(mon);
    }
    g.add(box(L * 0.3, H * 0.03, W * 0.16, M.dark, 0, H * 0.61, W * 0.12));
    return g;
  },
  screenWall(L, W, H, M) {
    const g = new THREE.Group();
    for (const sx of [-1, 1]) g.add(box(L * 0.06, H * 0.42, W * 0.14, M.dark, sx * L * 0.35, H * 0.21, 0));
    g.add(box(L * 0.95, H * 0.62, W * 0.08, M.dark, 0, H * 0.73, 0));
    for (let r = 0; r < 3; r++) for (let cIdx = 0; cIdx < 4; cIdx++)
      g.add(box(L * 0.22, H * 0.18, W * 0.03, M.glass, -L * 0.345 + cIdx * L * 0.23, H * 0.56 + r * H * 0.2, W * 0.06));
    return g;
  },
  screen1(L, W, H, M) {
    const g = new THREE.Group();
    g.add(cylY(Math.min(L, W) * 0.06, H * 0.35, M.dark, 0, H * 0.17, 0));
    g.add(box(L * 0.82, H * 0.56, W * 0.16, M.dark, 0, H * 0.62, 0));
    g.add(box(L * 0.76, H * 0.48, W * 0.04, M.glass, 0, H * 0.62, W * 0.1));
    return g;
  },
  chair(L, W, H, M) {
    const g = new THREE.Group();
    g.add(box(L * 0.78, H * 0.09, W * 0.75, M.fabric, 0, H * 0.38, 0));
    const back = box(L * 0.72, H * 0.48, W * 0.09, M.fabric, 0, H * 0.66, -W * 0.36);
    back.rotation.x = -0.1; g.add(back);
    g.add(box(L * 0.4, H * 0.1, W * 0.08, M.fabric, 0, H * 0.95, -W * 0.4));
    g.add(cylY(L * 0.05, H * 0.3, M.pipe, 0, H * 0.18, 0, 12));
    for (let i = 0; i < 5; i++) {
      const leg = box(L * 0.42, H * 0.04, W * 0.09, M.pipe, 0, H * 0.035, 0);
      leg.rotation.y = i * Math.PI * 2 / 5; leg.position.x = Math.cos(i * Math.PI * 2 / 5) * L * 0.16;
      leg.position.z = -Math.sin(i * Math.PI * 2 / 5) * L * 0.16; g.add(leg);
    }
    for (const sx of [-1, 1]) g.add(box(L * 0.07, H * 0.04, W * 0.4, M.fabric, sx * L * 0.38, H * 0.56, 0));
    return g;
  },
  door(L, W, H, M) {
    const g = new THREE.Group();
    g.add(box(L, H, W * 0.16, M.body, 0, H * 0.5, 0));
    const leafG = new THREE.Group(); leafG.position.set(-L * 0.22, H * 0.46, W * 0.1); leafG.rotation.y = 0.7;
    leafG.add(box(L * 0.42, H * 0.82, W * 0.05, M.dark, L * 0.21, 0, 0));
    g.add(leafG);
    g.add(box(L * 0.3, H * 0.08, W * 0.04, M.glass, 0, H * 0.72, W * 0.09));
    return g;
  },
  window(L, W, H, M) {
    const g = new THREE.Group();
    g.add(box(L, H, W * 0.14, M.body, 0, H * 0.5, 0));
    g.add(box(L * 0.56, H * 0.44, W * 0.05, M.glass, 0, H * 0.58, 0));
    g.add(box(L * 0.62, H * 0.06, W * 0.2, M.dark, 0, H * 0.33, 0));
    return g;
  },
  room(L, W, H, M) {
    const g = new THREE.Group();
    g.add(box(L, H * 0.05, W, M.dark, 0, H * 0.025, 0));
    g.add(box(L, H, W * 0.04, M.body, 0, H * 0.5, -W * 0.48));
    g.add(box(L * 0.04, H, W, M.body, -L * 0.48, H * 0.5, 0));
    g.add(box(L * 0.04, H, W, M.body, L * 0.48, H * 0.5, 0));
    return g;
  },
  container(L, W, H, M) {
    const g = new THREE.Group();
    g.add(box(L * 0.94, H * 0.82, W * 0.92, M.body, 0, H * 0.47, 0));
    for (const sx of [-1, 1]) for (const sz of [-1, 1])
      g.add(box(L * 0.05, H * 0.86, W * 0.07, M.dark, sx * L * 0.46, H * 0.47, sz * W * 0.44));
    g.add(box(L * 0.04, H * 0.7, W * 0.8, M.dark, L * 0.48, H * 0.47, 0));
    return g;
  },
  frameTank(L, W, H, M, slug) {
    const g = new THREE.Group();
    g.add(box(L * 0.94, H * 0.07, W * 0.94, M.dark, 0, H * 0.035, 0));
    for (const sx of [-1, 1]) for (const sz of [-1, 1])
      g.add(box(L * 0.06, H * 0.88, W * 0.06, M.accent, sx * L * 0.44, H * 0.5, sz * W * 0.44));
    g.add(box(L * 0.94, H * 0.05, W * 0.07, M.accent, 0, H * 0.94, -W * 0.44));
    g.add(box(L * 0.94, H * 0.05, W * 0.07, M.accent, 0, H * 0.94, W * 0.44));
    if (slug.includes('quad')) {
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++)
        g.add(cylY(Math.min(L, W) * 0.09, H * 0.7, M.pipe, -L * 0.3 + i * L * 0.3, H * 0.45, -W * 0.3 + j * W * 0.3, 12));
      g.add(cylX(Math.min(L, W) * 0.06, L * 0.7, M.dark, 0, H * 0.84, 0, 10));
    } else if (slug.includes('tote')) {
      g.add(cylY(Math.min(L, W) * 0.34, H * 0.72, M.body, 0, H * 0.46, 0, 20));
      g.add(cylY(Math.min(L, W) * 0.12, H * 0.1, M.pipe, 0, H * 0.86, 0));
    }
    for (const sx of [-1, 1]) for (const sz of [-1, 1])
      g.add(strut([sx * L * 0.44, H * 0.9, sz * W * 0.44], [0, H * 0.99, 0], Math.min(L, W) * 0.015, M.dark, 6));
    return g;
  },
  lifeboat(L, W, H, M) {
    const g = new THREE.Group(); const r = Math.min(W * 0.38, H * 0.34);
    g.add(cylX(r, L * 0.62, M.orange, 0, H * 0.42, 0, 20));
    for (const sx of [-1, 1]) { const cap = sph(r, M.orange, sx * L * 0.31, H * 0.42, 0); cap.scale.x = 0.55; g.add(cap); }
    g.add(cylX(r * 0.8, L * 0.45, M.orange, 0, H * 0.63, 0, 18));
    g.add(box(L * 0.5, H * 0.06, W * 0.1, M.dark, 0, H * 0.12, 0));
    for (const sx of [-1, 1]) {
      g.add(box(L * 0.06, H * 0.8, W * 0.08, M.dark, sx * L * 0.3, H * 0.4, -W * 0.34));
      g.add(box(L * 0.06, H * 0.07, W * 0.3, M.dark, sx * L * 0.3, H * 0.78, -W * 0.2));
    }
    return g;
  },
  derrick(L, W, H, M) {
    const g = new THREE.Group();
    const baseY = H * 0.12, topY = H * 0.98;
    const sq = (t) => {
      const fx = (L * 0.3) * (1 - t) + (L * 0.08) * t, fz = (W * 0.85) * (1 - t) + (W * 0.3) * t;
      return [fx, fz];
    };
    const legR = Math.min(L, W) * 0.02 + 0.02;
    const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (const [cx, cz] of corners) {
      const [fx0, fz0] = sq(0), [fx1, fz1] = sq(1);
      g.add(strut([cx * fx0 / 2, baseY, cz * fz0 / 2], [cx * fx1 / 2, topY, cz * fz1 / 2], legR, M.body, 8));
    }
    for (let i = 0; i <= 4; i++) {
      const t = i / 4, y = baseY + (topY - baseY) * t; const [fx, fz] = sq(t);
      for (let j = 0; j < 4; j++) {
        const [ax, az] = corners[j], [bx, bz] = corners[(j + 1) % 4];
        g.add(strut([ax * fx / 2, y, az * fz / 2], [bx * fx / 2, y, bz * fz / 2], legR * 0.6, M.body, 6));
      }
    }
    g.add(box(L * 0.34, H * 0.06, W * 0.9, M.dark, 0, H * 0.06, 0));
    g.add(box(L * 0.16, H * 0.1, W * 0.4, M.body, L * 0.34, H * 0.14, 0));
    g.add(box(L * 0.12, H * 0.05, W * 0.36, M.dark, 0, topY + H * 0.01, 0));
    return g;
  },
  craneP(L, W, H, M) {
    const g = new THREE.Group(); const r = Math.min(L, W) * 0.2;
    g.add(cylY(r * 1.5, H * 0.05, M.dark, 0, H * 0.025, 0, 20));
    g.add(cylY(r, H * 0.44, M.body, 0, H * 0.27, 0, 20));
    g.add(box(L * 0.18, H * 0.2, W * 0.9, M.body, -L * 0.06, H * 0.56, 0));
    g.add(box(L * 0.08, H * 0.16, W * 0.4, M.glass, L * 0.08, H * 0.6, W * 0.18));
    const tip = [L * 0.44, H * 0.96, 0];
    g.add(strut([L * 0.02, H * 0.58, -W * 0.1], tip, Math.min(W, H) * 0.06, M.accent, 10));
    g.add(strut([L * 0.02, H * 0.58, W * 0.1], tip, Math.min(W, H) * 0.06, M.accent, 10));
    g.add(strut(tip, [L * 0.44, H * 0.45, 0], Math.min(W, H) * 0.015, M.dark, 6));
    g.add(box(L * 0.06, H * 0.08, W * 0.16, M.dark, L * 0.44, H * 0.42, 0));
    return g;
  },
  craneS(L, W, H, M, slug) {
    const g = new THREE.Group();
    if (slug.includes('monorail')) {
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) g.add(box(L * 0.05, H * 0.82, W * 0.06, M.dark, sx * L * 0.38, H * 0.41, sz * W * 0.3));
        g.add(box(L * 0.06, H * 0.06, W * 0.7, M.dark, sx * L * 0.38, H * 0.84, 0));
      }
      g.add(box(L * 0.85, H * 0.08, W * 0.1, M.body, 0, H * 0.82, 0));
    } else {
      g.add(cylY(Math.min(L, W) * 0.09, H * 0.05, M.dark, -L * 0.3, H * 0.025, 0, 16));
      g.add(cylY(Math.min(L, W) * 0.055, H * 0.8, M.body, -L * 0.3, H * 0.45, 0, 14));
      g.add(strut([-L * 0.3, H * 0.82, 0], [L * 0.38, H * 0.86, 0], Math.min(L, W) * 0.045, M.accent, 10));
      g.add(strut([-L * 0.3, H * 0.85, 0], [L * 0.36, H * 0.86, 0], Math.min(L, W) * 0.012, M.dark, 6));
    }
    g.add(box(L * 0.1, H * 0.1, W * 0.14, M.dark, L * 0.22, H * 0.76, 0));
    g.add(strut([L * 0.22, H * 0.72, 0], [L * 0.22, H * 0.42, 0], Math.min(L, W) * 0.012, M.dark, 6));
    g.add(box(L * 0.05, H * 0.09, W * 0.08, M.accent, L * 0.22, H * 0.38, 0));
    return g;
  },
  pigTrap(L, W, H, M) {
    const g = new THREE.Group(); const r = Math.min(W * 0.38, H * 0.38);
    g.add(cylX(r, L * 0.62, M.body, L * 0.06, H * 0.52, 0, 22));
    g.add(cylX(r * 1.12, L * 0.07, M.flange, L * 0.4, H * 0.52, 0, 22));
    g.add(cylX(r * 0.55, L * 0.24, M.pipe, -L * 0.36, H * 0.52, 0, 18, r));
    for (const sx of [-1, 1]) g.add(box(L * 0.1, H * 0.26, W * 0.7, M.dark, sx * L * 0.2, H * 0.13, 0));
    g.add(cylY(r * 0.18, H * 0.24, M.pipe, L * 0.28, H * 0.85, 0));
    return g;
  },
  wellheadStack(L, W, H, M, slug) {
    const g = new THREE.Group();
    const r0 = Math.min(L, W) * 0.3;
    if (slug.includes('bop')) {
      const hs = [0.16, 0.2, 0.22, 0.26, 0.16]; let y = 0.02;
      hs.forEach((f, i) => { g.add(box(L * (0.62 - i * 0.06), H * f, W * (0.62 - i * 0.05), M.body, 0, H * (y + f / 2), 0)); y += f; });
      g.add(cylX(r0 * 0.4, L * 0.7, M.pipe, 0, H * 0.4, 0, 14));
    } else {
      const hs = [0.2, 0.24, 0.22, 0.18, 0.16]; const rs = [0.3, 0.26, 0.28, 0.2, 0.14]; let y = 0.03;
      hs.forEach((f, i) => { g.add(cylY(Math.min(L, W) * rs[i], H * f, M.body, 0, H * (y + f / 2), 0, 20)); y += f; });
      g.add(cylX(r0 * 0.35, L * 0.55, M.pipe, L * 0.2, H * 0.42, 0, 14));
      g.add(cylX(r0 * 0.35, L * 0.55, M.pipe, -L * 0.2, H * 0.42, 0, 14));
      g.add(cylY(r0 * 0.3, H * 0.1, M.flange, 0, H * 0.97, 0, 16));
    }
    g.add(cylY(r0 * 1.25, H * 0.05, M.dark, 0, H * 0.025, 0, 20));
    return g;
  },
  manifold(L, W, H, M) {
    const g = new THREE.Group();
    g.add(box(L * 0.96, H * 0.1, W * 0.9, M.dark, 0, H * 0.05, 0));
    for (const sz of [-1, 1]) g.add(cylX(H * 0.14, L * 0.8, M.body, 0, H * 0.5, sz * W * 0.16, 16));
    for (let i = 0; i < 6; i++) g.add(cylY(H * 0.07, H * 0.3, M.pipe, -L * 0.32 + i * L * 0.13, H * 0.68, 0, 10));
    return g;
  },
  riser(L, W, H, M) {
    const g = new THREE.Group(); const r = Math.min(L, W) * 0.3;
    g.add(cylY(r, H * 0.82, M.body, -L * 0.15, H * 0.41, 0, 20));
    g.add(cylY(r * 1.25, H * 0.08, M.dark, -L * 0.15, H * 0.6, 0, 20));
    const elb = sph(r, M.body, -L * 0.15, H * 0.82, 0); g.add(elb);
    g.add(cylX(r, L * 0.4, M.body, L * 0.1, H * 0.82, 0, 18));
    g.add(box(L * 0.22, H * 0.16, W * 0.4, M.dark, -L * 0.02, H * 0.7, W * 0.1));
    g.add(cylY(r * 0.3, H * 0.14, M.accent, -L * 0.02, H * 0.8, W * 0.1, 12));
    return g;
  },
  frame(L, W, H, M) {
    const g = new THREE.Group();
    for (const sx of [-1, 1]) for (const sz of [-1, 1])
      g.add(box(L * 0.07, H, W * 0.07, M.body, sx * L * 0.42, H * 0.5, sz * W * 0.42));
    for (const yf of [0.06, 0.5, 0.96]) {
      g.add(box(L * 0.92, H * 0.05, W * 0.06, M.body, 0, H * yf, -W * 0.42));
      g.add(box(L * 0.92, H * 0.05, W * 0.06, M.body, 0, H * yf, W * 0.42));
      g.add(box(L * 0.06, H * 0.05, W * 0.9, M.body, -L * 0.42, H * yf, 0));
      g.add(box(L * 0.06, H * 0.05, W * 0.9, M.body, L * 0.42, H * yf, 0));
    }
    return g;
  },
  framePost(L, W, H, M) {
    const g = new THREE.Group();
    g.add(box(L * 0.9, H * 0.05, W * 0.9, M.dark, 0, H * 0.025, 0));
    g.add(box(L * 0.32, H * 0.9, W * 0.32, M.body, 0, H * 0.5, 0));
    g.add(box(L * 0.6, H * 0.05, W * 0.6, M.dark, 0, H * 0.97, 0));
    return g;
  },
  instrument(L, W, H, M) {
    const g = new THREE.Group();
    g.add(cylY(Math.min(L, W) * 0.08, H * 0.5, M.pipe, 0, H * 0.25, 0, 12));
    g.add(box(L * 0.5, H * 0.32, W * 0.5, M.body, 0, H * 0.66, 0));
    g.add(cylZ(Math.min(L, W) * 0.22, W * 0.12, M.glass, 0, H * 0.66, W * 0.28, 18));
    return g;
  },
  safety(L, W, H, M) {
    const g = new THREE.Group(); const r = Math.min(W * 0.28, H * 0.3);
    g.add(cylX(r, L * 0.62, M.body, 0, H * 0.38, 0, 18));
    g.add(cylY(r * 0.7, H * 0.34, M.accent, 0, H * 0.62, 0, 16));
    g.add(cylY(r * 0.45, H * 0.16, M.dark, 0, H * 0.84, 0, 12));
    g.add(box(L * 0.5, H * 0.1, W * 0.5, M.dark, 0, H * 0.05, 0));
    return g;
  },
  package(L, W, H, M) {
    const g = new THREE.Group(); const r = Math.min(W * 0.26, H * 0.3);
    g.add(box(L * 0.96, H * 0.1, W * 0.9, M.dark, 0, H * 0.05, 0));
    g.add(cylX(r, L * 0.5, M.body, -L * 0.16, H * 0.42, 0, 18));
    g.add(box(L * 0.32, H * 0.52, W * 0.55, M.body, L * 0.26, H * 0.38, 0));
    g.add(cylY(r * 0.4, H * 0.4, M.pipe, L * 0.3, H * 0.72, -W * 0.2, 12));
    g.add(cylY(r * 0.4, H * 0.4, M.pipe, L * 0.3, H * 0.72, W * 0.05, 12));
    return g;
  },
  sky(L, W, H, M) {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: '#7fa8c9', roughness: 1, metalness: 0, side: THREE.BackSide });
    const s = sph(Math.max(L, W, H) * 0.48, mat, 0, H * 0.5, 0, 24, 16);
    g.add(s); return g;
  },
  ocean(L, W, H, M) {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: '#2e6b8a', roughness: 0.6, metalness: 0.1 });
    g.add(box(L, Math.max(H * 0.3, 0.05), W, mat, 0, H * 0.15, 0));
    return g;
  },
  default(L, W, H, M) {
    const g = new THREE.Group();
    g.add(box(L * 0.82, H * 0.07, W * 0.82, M.dark, 0, H * 0.035, 0));
    g.add(box(L * 0.62, H * 0.58, W * 0.62, M.body, 0, H * 0.39, 0));
    g.add(cylX(Math.min(W, H) * 0.18, L * 0.5, M.pipe, 0, H * 0.72, 0, 16));
    g.add(box(L * 0.2, H * 0.3, W * 0.4, M.accent, L * 0.3, H * 0.24, 0));
    g.add(cylY(Math.min(L, W) * 0.08, H * 0.16, M.pipe, -L * 0.15, H * 0.78, 0, 12));
    return g;
  },
};

// ---------------- ports ----------------
function addPorts(g, ports, M) {
  const Y = new THREE.Vector3(0, 1, 0);
  for (const p of ports) {
    const dir = V3(p.dir); if (dir.lengthSq() < 1e-9) dir.set(1, 0, 0); dir.normalize();
    const pos = V3(p.pos);
    const sizeM = p.sizeIn * 0.0254;
    const r = Math.max(0.03, sizeM * 0.5);
    const stubLen = Math.max(0.18, sizeM * 1.2);
    const stub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.92, r * 0.92, stubLen, 14), M.pipe);
    stub.quaternion.setFromUnitVectors(Y, dir);
    stub.position.copy(pos).addScaledVector(dir, -stubLen / 2);
    const ft = Math.max(0.03, sizeM * 0.22);
    const fl = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.55, r * 1.55, ft, 16), M.flange);
    fl.quaternion.copy(stub.quaternion);
    fl.position.copy(pos).addScaledVector(dir, -ft / 2);
    g.add(stub, fl);
  }
}

// ---------------- fallback sizes ----------------
function fallbackSize(kind, ports) {
  if (kind === 'ocean') return { size: [80, 80, 3], src: 'fallback-ocean' };
  if (kind === 'sky') return { size: [60, 60, 60], src: 'fallback-sky' };
  if (ports.length) {
    const mins = [1e9, 1e9, 1e9], maxs = [-1e9, -1e9, -1e9];
    for (const p of ports) for (let i = 0; i < 3; i++) {
      mins[i] = Math.min(mins[i], p.pos[i]); maxs[i] = Math.max(maxs[i], p.pos[i]);
    }
    const size = [
      Math.max(1, (maxs[0] - mins[0]) * 1.6 + 0.6),
      Math.max(1, (maxs[2] - mins[2]) * 1.6 + 0.6),
      Math.max(0.8, (maxs[1] - mins[1]) * 1.6 + 0.6),
    ];
    return { size, src: 'fallback-ports' };
  }
  return { size: [2, 1.5, 2], src: 'fallback-default' };
}

// ---------------- main ----------------
const exporter = new GLTFExporter();
const manifest = [];
const failures = [];
const kindCount = {};
let totalBytes = 0;

for (let i = 0; i < comps.length; i++) {
  const c = comps[i];
  const slug = c.slug;
  try {
    const spec = parseMd(slug);
    const kind = classify(slug, spec.title, c.category);
    kindCount[kind] = (kindCount[kind] || 0) + 1;
    let size = spec.size, sizeSrc = 'published';
    if (!size) { const f = fallbackSize(kind, spec.ports); size = f.size; sizeSrc = f.src; }
    const [L, W, H] = size;
    const M = matsFor(c.category);
    let body;
    try { body = (BUILDERS[kind] || BUILDERS.default)(L, W, H, M, slug, spec.title); }
    catch (e) { body = BUILDERS.default(L, W, H, M, slug, spec.title); }
    addPorts(body, spec.ports, M);
    // calibrate: per-axis scale to published bbox; centre XZ on origin; base y=0
    const bb = new THREE.Box3().setFromObject(body);
    const sz = new THREE.Vector3(); bb.getSize(sz);
    const ctr = new THREE.Vector3(); bb.getCenter(ctr);
    const sx = sz.x > 1e-6 ? L / sz.x : 1, sy = sz.y > 1e-6 ? H / sz.y : 1, szz = sz.z > 1e-6 ? W / sz.z : 1;
    body.scale.set(sx, sy, szz);
    body.position.set(-ctr.x * sx, -bb.min.y * sy, -ctr.z * szz);
    const scene = new THREE.Group(); scene.name = slug; scene.add(body);
    let meshCount = 0; scene.traverse(o => { if (o.isMesh) meshCount++; });
    const result = await new Promise((res, rej) => exporter.parse(scene, res, rej, { binary: true }));
    const buf = Buffer.from(result instanceof ArrayBuffer ? result : JSON.stringify(result));
    const file = `${slug}-reconstruction.glb`;
    fs.writeFileSync(path.join(outDir, file), buf);
    const sha = crypto.createHash('sha256').update(buf).digest('hex');
    totalBytes += buf.length;
    manifest.push({
      slug, title: spec.title, category: c.category, kind,
      file, bytes: buf.length, sha256: sha, meshes: meshCount,
      ports: spec.ports.length, target_size_m: size, size_source: sizeSrc,
    });
    if ((i + 1) % 25 === 0 || i === comps.length - 1) console.log(`...${i + 1}/${comps.length}`);
  } catch (e) {
    failures.push({ slug, error: String(e && e.message || e) });
  }
}

fs.writeFileSync(path.join(outDir, 'manifest.json'), JSON.stringify({
  generated: '2027-01-01', generator: 'tools/generate_reconstructions.mjs',
  note: 'Original spec-driven reconstructions from public markdown specs. Not Deck Twin source, not official GLB downloads.',
  count: manifest.length, failures, total_bytes: totalBytes, kinds: kindCount, files: manifest,
}, null, 1));
console.log(`done: ${manifest.length} GLBs, failures=${failures.length}, total ${(totalBytes / 1048576).toFixed(1)} MB`);
if (failures.length) console.log('failures:', failures);

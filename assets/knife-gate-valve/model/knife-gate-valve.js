// knife-gate-valve.js
// Independent parametric reconstruction of a lug-type knife gate valve,
// dimensioned from the public Deck Twin component page
// (https://decktwin.com/components/knife-gate-valve) and ASME B16.5
// Class 150 flange drilling. This is NOT the Deck Twin model file:
// Deck Twin's GLB requires a free account and its parametric source is
// in higher plans. Every dimension here is a published fact
// (ports A/B at +/-0.035 m, 0.47 x 0.47 x 1.17 m bounding box at the
// starting settings, NPS 8 / Class 150) or a standard B16.5 table value,
// combined with the construction described on that page: thin lug body
// drilled through for the flange studs, bevelled stainless gate plate,
// packing gland, two-post yoke, rising stem, handwheel.
//
// Frame: origin on the pipe centreline at the body centre, flow along X,
// Y up, Z lateral. Units: metres. Props mirror Deck Twin's:
//   nps  (number, inches, default 8)
//   open (number 0..1, default 1 — 1 = gate fully raised, bore clear)
//   tag  (string, default "HV" here; Deck Twin default is "")
//
// Usage (browser, with an import map for bare "three"):
//   import { buildKnifeGateValve } from './knife-gate-valve.js';
//   const { group, setOpen } = buildKnifeGateValve({ nps: 8, open: 1 });
//   setOpen(0.5); // half raised

import * as THREE from 'three';

/** ASME B16.5 Class 150 flange drilling, metres. rf = raised-face OD. */
export const FLANGE_CLASS150 = {
  2:  { od: 0.1651, rf: 0.1016, bc: 0.1207, holes: 4,  holeD: 0.0191 },
  3:  { od: 0.1905, rf: 0.1270, bc: 0.1524, holes: 4,  holeD: 0.0191 },
  4:  { od: 0.2286, rf: 0.1572, bc: 0.1905, holes: 8,  holeD: 0.0191 },
  6:  { od: 0.2794, rf: 0.2159, bc: 0.2413, holes: 8,  holeD: 0.0222 },
  8:  { od: 0.3450, rf: 0.2697, bc: 0.2985, holes: 8,  holeD: 0.0222 },
  10: { od: 0.4064, rf: 0.3239, bc: 0.3620, holes: 12, holeD: 0.0254 },
  12: { od: 0.4826, rf: 0.3810, bc: 0.4318, holes: 12, holeD: 0.0254 },
  14: { od: 0.5334, rf: 0.4191, bc: 0.4763, holes: 12, holeD: 0.0286 },
};

export const SUPPORTED_NPS = Object.keys(FLANGE_CLASS150).map(Number);

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/**
 * Derived dimensions for a given NPS.
 * Anchors (published Deck Twin values at NPS 8):
 *   face-to-face  = 0.070 m          (ports at x = -/+0.035 m)
 *   handwheel dia = 0.47 m (outer)   (bounding box length/width — the
 *                                     handwheel is the widest part in X and Z)
 *   overall height(open) = 1.17 m    (bounding box height, body bottom to
 *                                     top of the risen stem, calibrated below)
 * Other sizes scale from the bore; formulas are documented in REPORT.md.
 */
export function dimensionsFor(nps) {
  const f = FLANGE_CLASS150[nps] ?? FLANGE_CLASS150[8];
  const boreD = nps * 0.0254 - 0.001;
  const faceToFace = 0.028 + 0.21 * boreD; // 0.0705 m at NPS 8 (ports +/-0.035)
  const handwheelD = boreD * 2.31; // outer diameter, 0.467 m at NPS 8
  const handwheelY = boreD * 4.48; // rim centre plane (see overallHeightOpen)
  return {
    nps,
    boreD,
    flange: f,
    faceToFace,
    bodyThickness: faceToFace * 0.9,
    gateW: boreD * 1.55,
    gateH: boreD * 2.25,
    gateT: clamp(boreD * 0.035, 0.004, 0.014),
    gateBevelH: boreD * 0.18,
    gateTravel: boreD + 0.025,
    stemD: clamp(boreD * 0.09, 0.012, 0.032),
    handwheelD,
    handwheelY,
    rimTube: clamp(boreD * 0.04, 0.008, 0.02),
    yokePostZ: boreD * 0.6,
    // Top of the risen stem at open=1 (handwheelY + 0.02 + boreD*0.35, see
    // setOpen) down to the bottom of the body disc: 1.170 m at NPS 8,
    // matching the published bounding-box height.
    overallHeightOpen: handwheelY + 0.02 + boreD * 0.35 + f.od / 2,
  };
}

export function portsFor(nps) {
  const d = dimensionsFor(nps);
  const x = d.faceToFace / 2;
  return [
    { id: 'A', label: 'End A', position: [-x, 0, 0], direction: [-1, 0, 0], nps, class: 150 },
    { id: 'B', label: 'End B', position: [x, 0, 0], direction: [1, 0, 0], nps, class: 150 },
  ];
}

function discWithHoles(radius, holeSpecs, thickness) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, radius, 0, Math.PI * 2, false);
  for (const h of holeSpecs) {
    const p = new THREE.Path();
    p.absarc(h.x, h.y, h.r, 0, Math.PI * 2, true);
    shape.holes.push(p);
  }
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness, bevelEnabled: false, curveSegments: 56,
  });
  geo.translate(0, 0, -thickness / 2);
  return geo;
}

function box(w, h, d, mat, name) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.name = name;
  return m;
}

function cylY(r, h, mat, name, seg = 28) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), mat);
  m.name = name;
  return m;
}

export function buildKnifeGateValve({ nps = 8, open = 1, tag = 'HV' } = {}) {
  const d = dimensionsFor(nps);
  const f = d.flange;
  const bodyR = f.od / 2;

  const bodyPaint = new THREE.MeshStandardMaterial({ color: 0x2f5d8a, metalness: 0.35, roughness: 0.55 });
  const yokePaint = new THREE.MeshStandardMaterial({ color: 0x274b70, metalness: 0.35, roughness: 0.6 });
  const machined = new THREE.MeshStandardMaterial({ color: 0x9aa3ab, metalness: 0.9, roughness: 0.35 });
  const stainless = new THREE.MeshStandardMaterial({ color: 0xc9ced4, metalness: 0.95, roughness: 0.28 });
  const darkSteel = new THREE.MeshStandardMaterial({ color: 0x3a3f44, metalness: 0.8, roughness: 0.45 });
  const redPaint = new THREE.MeshStandardMaterial({ color: 0xb3271e, metalness: 0.3, roughness: 0.5 });

  const group = new THREE.Group();
  group.name = 'knife-gate-valve';

  // --- Thin lug body, drilled through for the flange studs ---------------
  const boltHoles = [];
  for (let i = 0; i < f.holes; i++) {
    const a = (i / f.holes) * Math.PI * 2 + Math.PI / f.holes;
    boltHoles.push({ x: Math.cos(a) * f.bc / 2, y: Math.sin(a) * f.bc / 2, r: f.holeD / 2 });
  }
  const bodyGeo = discWithHoles(bodyR, [{ x: 0, y: 0, r: d.boreD / 2 }, ...boltHoles], d.bodyThickness);
  const body = new THREE.Mesh(bodyGeo, bodyPaint);
  body.name = 'lug-body';
  body.rotation.y = Math.PI / 2; // extrusion axis -> X (flow)
  group.add(body);

  // Raised faces (ASME B16.5 Class 150, 1.6 mm high)
  for (const s of [-1, 1]) {
    const rfGeo = discWithHoles(f.rf / 2, [{ x: 0, y: 0, r: d.boreD / 2 }], 0.0016);
    const rf = new THREE.Mesh(rfGeo, machined);
    rf.name = s < 0 ? 'raised-face-A' : 'raised-face-B';
    rf.rotation.y = Math.PI / 2;
    rf.position.x = s * (d.bodyThickness / 2 + 0.0008);
    group.add(rf);
  }

  // --- Bevelled stainless gate plate --------------------------------------
  const gateGroup = new THREE.Group();
  gateGroup.name = 'gate';
  const gw = d.gateW / 2, gh = d.gateH, ch = d.boreD * 0.16; // bottom chamfer run
  const gs = new THREE.Shape();
  gs.moveTo(-gw + ch, 0);
  gs.lineTo(gw - ch, 0);
  gs.lineTo(gw, d.gateBevelH);
  gs.lineTo(gw, gh);
  gs.lineTo(-gw, gh);
  gs.lineTo(-gw, d.gateBevelH);
  gs.closePath();
  const gateGeo = new THREE.ExtrudeGeometry(gs, { depth: d.gateT, bevelEnabled: false });
  gateGeo.translate(0, 0, -d.gateT / 2);
  const gate = new THREE.Mesh(gateGeo, stainless);
  gate.name = 'gate-plate-bevelled';
  gate.rotation.y = Math.PI / 2; // plate width -> Z, thickness -> X
  gateGroup.add(gate);
  // stem coupler block on top of the gate
  const coupler = box(d.gateT * 2.4, d.boreD * 0.22, d.stemD * 2.2, darkSteel, 'stem-coupler');
  coupler.position.y = gh + d.boreD * 0.08;
  gateGroup.add(coupler);
  group.add(gateGroup);

  // --- Packing gland where the gate leaves the body ------------------------
  const glandH = d.boreD * 0.42;
  const gland = box(d.faceToFace * 1.15, glandH, d.gateW * 0.52, darkSteel, 'packing-gland');
  gland.position.y = bodyR * 0.94;
  group.add(gland);
  for (const s of [-1, 1]) {
    const bolt = cylY(d.stemD * 0.32, glandH * 1.35, machined, 'gland-stud');
    bolt.position.set(0, bodyR * 0.94, s * d.gateW * 0.32);
    group.add(bolt);
  }

  // --- Two-post yoke --------------------------------------------------------
  const postW = clamp(d.boreD * 0.14, 0.02, 0.05);
  const yokeBaseY = bodyR * 0.55;
  const yokeTopY = d.handwheelY - postW * 0.8;
  for (const s of [-1, 1]) {
    const post = box(postW, yokeTopY - yokeBaseY, postW, yokePaint, s < 0 ? 'yoke-post-A' : 'yoke-post-B');
    post.position.set(0, (yokeBaseY + yokeTopY) / 2, s * d.yokePostZ);
    group.add(post);
    const foot = box(postW * 1.7, postW * 0.7, postW * 1.7, yokePaint, 'yoke-foot');
    foot.position.set(0, yokeBaseY, s * d.yokePostZ);
    group.add(foot);
  }
  const bridge = box(postW * 1.25, postW * 1.1, d.yokePostZ * 2 + postW, yokePaint, 'yoke-bridge');
  bridge.position.y = yokeTopY;
  group.add(bridge);
  const nut = cylY(d.stemD * 1.7, postW * 1.6, darkSteel, 'yoke-nut');
  nut.position.y = yokeTopY + postW * 0.7;
  group.add(nut);

  // blank tag plate on one yoke post (tag text is rendered by the report UI)
  const plate = box(0.002, d.boreD * 0.34, d.boreD * 0.5, machined, 'tag-plate');
  plate.position.set(postW / 2 + 0.001, yokeBaseY + d.boreD * 0.9, d.yokePostZ);
  group.add(plate);

  // --- Rising stem (slides with the gate, protrudes when open) ------------
  const stemGeo = new THREE.CylinderGeometry(d.stemD / 2, d.stemD / 2, 1, 24);
  stemGeo.translate(0, 0.5, 0); // origin at bottom, scale.y = length
  const stem = new THREE.Mesh(stemGeo, stainless);
  stem.name = 'rising-stem';
  group.add(stem);

  // --- Handwheel -------------------------------------------------------------
  const wheel = new THREE.Group();
  wheel.name = 'handwheel';
  wheel.position.y = d.handwheelY;
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(d.handwheelD / 2 - d.rimTube, d.rimTube, 18, 72), redPaint);
  rim.name = 'handwheel-rim';
  rim.rotation.x = Math.PI / 2;
  wheel.add(rim);
  for (let i = 0; i < 4; i++) {
    const spoke = box(d.handwheelD - d.rimTube, d.rimTube * 0.9, d.rimTube * 1.1, redPaint, 'handwheel-spoke');
    spoke.rotation.y = (i * Math.PI) / 4 + Math.PI / 8;
    wheel.add(spoke);
  }
  const hub = cylY(d.stemD * 1.8, d.rimTube * 2.6, darkSteel, 'handwheel-hub');
  wheel.add(hub);
  const crank = cylY(d.rimTube * 0.55, d.boreD * 0.22, darkSteel, 'handwheel-crank-handle');
  crank.position.set(d.handwheelD / 2 - d.rimTube, d.boreD * 0.11, 0);
  wheel.add(crank);
  group.add(wheel);

  // --- Animation: gate travel + rising stem ----------------------------------
  const closedBottomY = -d.boreD / 2 - 0.005;
  function setOpen(o) {
    const t = clamp(Number(o) || 0, 0, 1);
    const gateBottomY = closedBottomY + t * d.gateTravel;
    gateGroup.position.y = gateBottomY;
    const gateTopY = gateBottomY + d.gateH;
    const stemTopY = d.handwheelY + 0.02 + t * d.boreD * 0.35;
    stem.position.y = gateTopY - 0.02;
    stem.scale.y = Math.max(0.01, stemTopY - stem.position.y);
    return t;
  }
  setOpen(open);

  group.userData = {
    component: 'knife-gate-valve',
    reconstruction: 'Independent rebuild from published Deck Twin page data + ASME B16.5 Class 150 table; not the Deck Twin GLB/source.',
    props: { nps, open: clamp(open, 0, 1), tag },
    ports: portsFor(nps),
    dimensions_m: Object.fromEntries(
      Object.entries(d).filter(([k]) => k !== 'flange').map(([k, v]) => [k, v]),
    ),
    flange_class150_m: f,
  };

  return { group, setOpen, dims: d, parts: { body, gateGroup, gate, stem, wheel, gland } };
}

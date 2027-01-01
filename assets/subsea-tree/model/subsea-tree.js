// subsea-tree.js
// Independent parametric reconstruction of a subsea Xmas tree (XT),
// dimensioned from the public Deck Twin component page
// (https://decktwin.com/components/subsea-tree) and its machine-readable
// Markdown (/r/subsea-tree.md), retrieved 2027-01-01. This is NOT the Deck
// Twin model file: their GLB requires a free account and their parametric
// source is in higher plans. Every anchor dimension here is a published
// fact (5.30 x 4.82 x 5.48 m bounding box at starting settings, ports
// production (2.500, 2.300, 0) / annulus (-2.400, 2.300, 0), 4.2 x 3.5 m
// protection frame, guideposts on a 6 ft radius, seabed at y = 0) or the
// construction described on that page.
//
// Frame: origin at the centre of the footprint at deck level, seabed y=0,
// +X production side, -X annulus side, Y up, Z lateral. Units: metres.
// Props mirror Deck Twin's:
//   treeType       "vertical" (default) | "horizontal"
//   productionNps  number, default 5 (UI 4/5/6)
//   annulusNps     number, default 2 (UI 2/2.5/3)
//   choke          boolean, default true (show retrievable choke module)
//   hubOrientation "horizontal" (default) | "vertical" (hubs up in funnels)
//   tag            string, default "XT-S01"
//
// Usage (browser, with an import map for bare "three"):
//   import { buildSubseaTree } from './subsea-tree.js';
//   const { group } = buildSubseaTree({ treeType: 'vertical', choke: true });

import * as THREE from 'three';

export const SUPPORTED_PRODUCTION_NPS = [4, 5, 6];
export const SUPPORTED_ANNULUS_NPS = [2, 2.5, 3];

const FRAME_X = 3.5; // protection frame along X (wing axis)
const FRAME_Z = 4.2; // protection frame along Z (lateral) — 4.2 x 3.5 m frame
const GUIDE_RADIUS = 6 * 0.3048; // 6 ft guidepost radius = 1.8288 m
const WING_Y = 2.3; // published port height

function pipeOD(nps) { return nps * 0.0254 * 1.12; }

export function dimensionsFor(productionNps = 5, annulusNps = 2) {
  const prodPipeD = pipeOD(productionNps);
  const annPipeD = pipeOD(annulusNps);
  return {
    productionNps,
    annulusNps,
    frameX: FRAME_X,
    frameZ: FRAME_Z,
    guideRadius: GUIDE_RADIUS,
    prodPipeD,
    annPipeD,
    prodHubD: prodPipeD * 2.6,
    annHubD: annPipeD * 2.6,
    portProduction: [2.5, WING_Y, 0],
    portAnnulus: [-2.4, WING_Y, 0],
    publishedBBoxM: [5.3, 5.48, 4.82], // X x Y x Z at starting settings
  };
}

export function portsFor({ productionNps = 5, annulusNps = 2, hubOrientation = 'horizontal' } = {}) {
  const d = dimensionsFor(productionNps, annulusNps);
  if (hubOrientation === 'vertical') {
    return [
      { id: 'production', label: 'Production hub (up in funnel)', position: [2.45, 3.35, 0], direction: [0, 1, 0], nps: productionNps },
      { id: 'annulus', label: 'Annulus hub (up in funnel)', position: [-2.35, 3.35, 0], direction: [0, 1, 0], nps: annulusNps },
    ];
  }
  return [
    { id: 'production', label: 'Production flowline hub', position: d.portProduction, direction: [1, 0, 0], nps: productionNps },
    { id: 'annulus', label: 'Annulus hub', position: d.portAnnulus, direction: [-1, 0, 0], nps: annulusNps },
  ];
}

function box(w, h, dpt, mat, name) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, dpt), mat);
  m.name = name;
  return m;
}
function cyl(r, h, mat, name, axis = 'y', r2 = null, seg = 30) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r2 ?? r, r, h, seg), mat);
  m.name = name;
  if (axis === 'x') m.rotation.z = Math.PI / 2;
  if (axis === 'z') m.rotation.x = Math.PI / 2;
  return m;
}
function at(mesh, x, y, z) { mesh.position.set(x, y, z); return mesh; }

export function buildSubseaTree({
  treeType = 'vertical',
  productionNps = 5,
  annulusNps = 2,
  choke = true,
  hubOrientation = 'horizontal',
  tag = 'XT-S01',
} = {}) {
  const d = dimensionsFor(productionNps, annulusNps);
  const vertical = treeType !== 'horizontal';
  const hubUp = hubOrientation === 'vertical';
  const prodR = d.prodPipeD / 2;
  const annR = d.annPipeD / 2;

  const frameMat = new THREE.MeshStandardMaterial({ color: 0x74828f, metalness: 0.55, roughness: 0.55 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x39434c, metalness: 0.7, roughness: 0.5 });
  const treeMat = new THREE.MeshStandardMaterial({ color: 0x2e5f8a, metalness: 0.45, roughness: 0.5 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x9aa5ae, metalness: 0.85, roughness: 0.4 });
  const actuatorMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.3, roughness: 0.55 });
  const chokeMat = new THREE.MeshStandardMaterial({ color: 0x8a3324, metalness: 0.4, roughness: 0.5 });
  const scmMat = new THREE.MeshStandardMaterial({ color: 0xc9a227, metalness: 0.35, roughness: 0.55 });
  const anodeMat = new THREE.MeshStandardMaterial({ color: 0xc8ccd0, metalness: 0.2, roughness: 0.8 });

  const group = new THREE.Group();
  group.name = 'subsea-tree';

  // --- Protection frame 4.2 (Z) x 3.5 (X) m ---------------------------------
  const postH = 3.3, postS = 0.18, hx = FRAME_X / 2, hz = FRAME_Z / 2;
  const mudmat = at(box(FRAME_X + 0.2, 0.16, FRAME_Z + 0.2, darkMat, 'mudmat'), 0, 0.08, 0);
  group.add(mudmat);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    group.add(at(box(postS, postH, postS, frameMat, 'frame-post'), sx * (hx - postS / 2), postH / 2 + 0.16, sz * (hz - postS / 2)));
    // guide funnel on top of each corner post
    group.add(at(cyl(0.1, 0.38, frameMat, 'guide-funnel', 'y', 0.3), sx * (hx - postS / 2), postH + 0.35, sz * (hz - postS / 2)));
    // lifting padeye
    group.add(at(box(0.06, 0.34, 0.3, darkMat, 'lifting-padeye'), sx * (hx - postS / 2), postH + 0.62, sz * (hz - postS / 2)));
    // anode on the outer faces
    group.add(at(box(0.3, 0.55, 0.1, anodeMat, 'anode'), sx * (hx - postS / 2), 1.8, sz * (hz + 0.02)));
    group.add(at(box(0.1, 0.55, 0.3, anodeMat, 'anode'), sx * (hx + 0.02), 1.8, sz * (hz - postS / 2)));
  }
  for (const y of [0.45, postH - 0.05]) {
    for (const sz of [-1, 1]) group.add(at(box(FRAME_X, postS, postS, frameMat, 'frame-rail'), 0, y, sz * (hz - postS / 2)));
    for (const sx of [-1, 1]) group.add(at(box(postS, postS, FRAME_Z, frameMat, 'frame-rail'), sx * (hx - postS / 2), y, 0));
  }
  // vertical fenders on front/back post faces (widest Z extent, ~published width)
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    group.add(at(box(postS + 0.06, postH * 0.55, 0.22, darkMat, 'frame-fender'), sx * (hx - postS / 2), 1.9, sz * (hz + 0.20)));
  }
  // side bumpers on the long faces (widest Z extent of the frame)
  for (const sz of [-1, 1]) for (const bx of [-1.1, 0, 1.1]) {
    group.add(at(box(0.5, 0.22, 0.14, darkMat, 'frame-bumper'), bx, 1.1, sz * (hz + 0.07)));
  }
  // front/back diagonal braces
  for (const sz of [-1, 1]) {
    const len = Math.hypot(FRAME_X - 0.4, postH - 0.6);
    const brace = box(len, 0.12, 0.1, frameMat, 'frame-brace');
    brace.position.set(0, postH / 2 + 0.2, sz * (hz - 0.02));
    brace.rotation.z = Math.atan2(postH - 0.6, FRAME_X - 0.4) * (sz > 0 ? 1 : -1);
    group.add(brace);
  }

  // --- Guide base + four guideposts on a 6 ft radius ------------------------
  group.add(at(cyl(1.05, 0.35, darkMat, 'guide-base'), 0, 0.34, 0));
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + (i * Math.PI) / 2;
    const gx = Math.cos(a) * GUIDE_RADIUS, gz = Math.sin(a) * GUIDE_RADIUS;
    group.add(at(cyl(0.09, 2.5, steelMat, 'guidepost'), gx, 1.45, gz));
    group.add(at(cyl(0.09, 0.32, frameMat, 'guidepost-funnel', 'y', 0.24), gx, 2.85, gz));
  }

  // --- Wellhead + hydraulic collet connector --------------------------------
  group.add(at(cyl(0.48, 1.5, treeMat, 'wellhead'), 0, 1.25, 0));
  group.add(at(cyl(0.6, 0.2, steelMat, 'wellhead-flange'), 0, 1.95, 0));
  group.add(at(cyl(0.66, 0.8, darkMat, 'collet-connector'), 0, 2.4, 0));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    group.add(at(box(0.16, 0.5, 0.16, steelMat, 'collet-dog'), Math.cos(a) * 0.72, 2.4, Math.sin(a) * 0.72));
  }
  group.add(at(cyl(0.7, 0.16, steelMat, 'collet-top-flange'), 0, 2.86, 0));

  // --- Valve actuators helper ------------------------------------------------
  function actuator(x, y, z, name, axis = 'z') {
    const g = new THREE.Group();
    g.name = name;
    const body = at(box(0.34, 0.42, 0.3, actuatorMat, 'actuator-body'), 0, 0, 0);
    const bucket = cyl(0.11, 0.2, steelMat, 'rov-override-bucket', axis);
    if (axis === 'z') bucket.position.z = 0.24;
    if (axis === 'x') bucket.position.x = 0.26;
    if (axis === '-x') { bucket.rotation.z = Math.PI / 2; bucket.position.x = -0.26; }
    if (axis === '-z') { bucket.rotation.x = Math.PI / 2; bucket.position.z = -0.24; }
    g.add(body, bucket);
    g.position.set(x, y, z);
    return g;
  }

  // --- Tree top: vertical valve stack OR horizontal spool -------------------
  if (vertical) {
    group.add(at(box(1.15, 1.8, 1.15, treeMat, 'valve-block'), 0, 3.77, 0));
    group.add(at(cyl(0.34, 0.45, steelMat, 're-entry-mandrel'), 0, 4.85, 0));
    group.add(at(cyl(0.5, 0.22, treeMat, 'tree-cap'), 0, 5.16, 0));
    const eye = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.035, 14, 36), steelMat);
    eye.name = 'tree-cap-lifting-eye';
    eye.position.set(0, 5.305, 0); // top of eye = 5.48 m (published height)
    group.add(eye);
    // PMV/PSV on the front face, AMV on the annulus side, ASV on the back
    group.add(actuator(-0.3, 4.25, 0.68, 'PMV-actuator'));
    group.add(actuator(0.3, 3.55, 0.68, 'PSV-actuator'));
    group.add(actuator(-0.68, 3.9, 0.2, 'AMV-actuator', '-x'));
    group.add(actuator(0.25, 4.1, -0.68, 'ASV-actuator', '-z'));
  } else {
    const spool = at(cyl(0.55, 2.4, treeMat, 'horizontal-spool-body', 'x'), 0, WING_Y, 0);
    group.add(spool);
    group.add(at(cyl(0.62, 0.18, steelMat, 'spool-flange', 'x'), -1.25, WING_Y, 0));
    group.add(at(cyl(0.62, 0.18, steelMat, 'spool-flange', 'x'), 1.25, WING_Y, 0));
    group.add(at(cyl(0.3, 0.55, steelMat, 'top-mandrel'), 0, WING_Y + 0.75, 0));
    group.add(at(cyl(0.16, 0.4, steelMat, 'debris-cap', 'y', 0.34), 0, WING_Y + 1.2, 0));
    group.add(actuator(-0.55, WING_Y + 0.62, 0.25, 'PMV-actuator', 'z'));
    group.add(actuator(0.55, WING_Y + 0.62, 0.25, 'PWV-actuator', 'z'));
    group.add(actuator(0, WING_Y + 0.62, -0.35, 'AMV-actuator', '-z'));
  }

  // --- Wings at y = 2.3 (published port height) ------------------------------
  const prodStartX = vertical ? 0.55 : 1.3;
  const annStartX = vertical ? -0.55 : -1.3;
  if (vertical) {
    // downcomer from the valve block to wing level
    group.add(at(cyl(prodR, 0.85, treeMat, 'production-downcomer'), 0.55, 2.62, 0));
    group.add(at(cyl(annR, 0.85, treeMat, 'annulus-downcomer'), -0.55, 2.62, 0));
  }
  // production wing pipe (with choke module gap when choke shown)
  const chokeX = 1.35;
  const pipeTo = (x0, x1, r, mat, name) => {
    const len = Math.abs(x1 - x0);
    return at(cyl(r, len, mat, name, 'x'), (x0 + x1) / 2, WING_Y, 0);
  };
  group.add(pipeTo(prodStartX, choke ? chokeX - 0.32 : 2.5, prodR, treeMat, 'production-wing'));
  if (choke) {
    group.add(pipeTo(chokeX + 0.32, 2.5, prodR, treeMat, 'production-wing-after-choke'));
    const chokeBody = at(cyl(0.3, 0.95, chokeMat, 'choke-module'), chokeX, WING_Y, 0);
    group.add(chokeBody);
    group.add(at(cyl(0.2, 0.35, chokeMat, 'choke-bonnet'), chokeX, WING_Y + 0.62, 0));
    const chokeAct = at(box(0.42, 0.34, 0.36, actuatorMat, 'choke-actuator'), chokeX, WING_Y + 0.95, 0);
    group.add(chokeAct);
    for (const fx of [chokeX - 0.38, chokeX + 0.38]) {
      group.add(at(cyl(prodR * 1.8, 0.1, steelMat, 'choke-flange', 'x'), fx, WING_Y, 0));
    }
  }
  group.add(pipeTo(annStartX, -2.4, annR, treeMat, 'annulus-wing'));
  // crossover loop (front, connects wings visually)
  group.add(at(cyl(annR, 1.15, treeMat, 'crossover-front', 'z'), -1.05, WING_Y, 0.62));
  group.add(at(new THREE.Mesh(new THREE.SphereGeometry(annR * 1.15, 18, 12), treeMat), -1.05, WING_Y, 0.06));
  group.children[group.children.length - 1].name = 'crossover-elbow';

  // --- Hubs -------------------------------------------------------------------
  function hub(xFace, dirSign, hubR, pipeR, name) {
    const g = new THREE.Group();
    g.name = name;
    const flange = at(cyl(hubR, 0.16, steelMat, 'hub-flange', 'x'), dirSign * -0.08, 0, 0);
    const neck = at(cyl(pipeR * 1.35, 0.22, treeMat, 'hub-neck', 'x'), dirSign * -0.25, 0, 0);
    g.add(flange, neck);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const stud = cyl(0.022, 0.3, darkMat, 'hub-stud', 'x');
      stud.position.set(dirSign * 0.06, Math.cos(a) * hubR * 0.82, Math.sin(a) * hubR * 0.82);
      g.add(stud);
    }
    g.position.set(xFace, WING_Y, 0);
    return g;
  }
  if (!hubUp) {
    group.add(hub(2.5, 1, d.prodHubD / 2, prodR, 'production-hub'));
    group.add(hub(-2.4, -1, d.annHubD / 2, annR, 'annulus-hub'));
  } else {
    // vertical hubs: elbow up into a landing funnel
    for (const [hx, hubR, pipeR, nm] of [[2.45, d.prodHubD / 2, prodR, 'production-hub'], [-2.35, d.annHubD / 2, annR, 'annulus-hub']]) {
      const elbow = new THREE.Mesh(new THREE.SphereGeometry(pipeR * 1.5, 20, 14), treeMat);
      elbow.name = 'hub-elbow-up';
      elbow.position.set(hx, WING_Y, 0);
      group.add(elbow);
      group.add(at(cyl(pipeR, 0.8, treeMat, 'hub-riser'), hx, WING_Y + 0.45, 0));
      group.add(at(cyl(hubR * 0.9, 0.5, frameMat, 'hub-landing-funnel', 'y', hubR * 1.9), hx, WING_Y + 0.95, 0));
      group.add(at(cyl(hubR, 0.12, steelMat, 'hub-flange-up'), hx, WING_Y + 1.05, 0));
    }
  }

  // --- ROV panel (front, +Z) ----------------------------------------------------
  const panel = at(box(2.4, 1.3, 0.08, darkMat, 'rov-panel'), 0, 1.85, hz - 0.35);
  group.add(panel);
  const bucketAt = [[-0.85, 2.2], [-0.3, 2.2], [0.3, 2.2], [0.85, 2.2], [-0.55, 1.55], [0.55, 1.55]];
  for (const [bx, by] of bucketAt) {
    group.add(at(cyl(0.11, 0.2, steelMat, 'rov-bucket', 'z'), bx, by, hz - 0.2));
  }
  for (const bx of [-0.95, 0.95]) {
    group.add(at(cyl(0.05, 0.24, actuatorMat, 'hot-stab', 'z'), bx, 1.5, hz - 0.2));
  }
  const paddle = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.025, 10, 28), actuatorMat);
  paddle.name = 'paddle-valve-handle';
  paddle.position.set(0, 1.5, hz - 0.12);
  group.add(paddle);

  // --- Subsea control module (back, -Z) + flying-lead plate + tubing ----------
  group.add(at(box(1.7, 1.9, 0.45, scmMat, 'subsea-control-module'), 0, 2.0, -hz + 0.55));
  group.add(at(box(1.9, 0.3, 0.7, darkMat, 'scm-mounting-base'), 0, 0.95, -hz + 0.55));
  group.add(at(box(1.3, 0.9, 0.1, darkMat, 'flying-lead-plate'), 0, 2.2, -hz + 0.28));
  for (const [rx, ry] of [[-0.4, 2.45], [0.05, 2.45], [0.45, 2.0], [-0.2, 1.95]]) {
    group.add(at(cyl(0.09, 0.18, steelMat, 'wet-mate-receptacle', 'z'), rx, ry, -hz + 0.18));
  }
  for (const lx of [-0.6, -0.2, 0.25, 0.65]) {
    group.add(at(cyl(0.025, 1.6, darkMat, 'hydraulic-tubing'), lx, 3.4, -hz + 0.62));
  }

  group.userData = {
    component: 'subsea-tree',
    reconstruction: 'Independent rebuild from published Deck Twin page data (bbox, ports, frame/guidepost dimensions); not the Deck Twin GLB/source.',
    props: { treeType, productionNps, annulusNps, choke, hubOrientation, tag },
    ports: portsFor({ productionNps, annulusNps, hubOrientation }),
    dimensions_m: dimensionsFor(productionNps, annulusNps),
  };

  return { group, dims: d };
}

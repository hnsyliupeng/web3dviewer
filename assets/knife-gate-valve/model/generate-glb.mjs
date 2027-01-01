// Regenerate knife-gate-valve-reconstruction-nps8-open.glb from
// knife-gate-valve.js. Requires three (>=0.160) installed, e.g.:
//   mkdir /tmp/kgv && cp knife-gate-valve.js generate-glb.mjs /tmp/kgv/
//   cd /tmp/kgv && npm init -y && npm i three@0.160.0 && node generate-glb.mjs
// Output is written next to this script's copy in the working directory
// as ./knife-gate-valve-reconstruction-nps8-open.glb.
import * as THREE from 'three';

globalThis.FileReader = class { // minimal shim for GLTFExporter's binary path in Node
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((b) => { this.result = b; this.onload?.(); this.onloadend?.(); });
  }
  readAsDataURL(blob) {
    blob.arrayBuffer().then((b) => {
      this.result = 'data:application/octet-stream;base64,' + Buffer.from(b).toString('base64');
      this.onload?.(); this.onloadend?.();
    });
  }
};

import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { buildKnifeGateValve } from './knife-gate-valve.js';
import fs from 'node:fs';

const { group } = buildKnifeGateValve({ nps: 8, open: 1, tag: 'HV' });
group.updateMatrixWorld(true);
const box = new THREE.Box3().setFromObject(group);
const size = box.getSize(new THREE.Vector3());
console.log(`bbox ${size.x.toFixed(3)} x ${size.y.toFixed(3)} x ${size.z.toFixed(3)} m (published: 0.47 x 1.17 x 0.47)`);
const out = await new GLTFExporter().parseAsync(group, { binary: true });
fs.writeFileSync(new URL('./knife-gate-valve-reconstruction-nps8-open.glb', import.meta.url), Buffer.from(out));
console.log(`wrote knife-gate-valve-reconstruction-nps8-open.glb (${out.byteLength} bytes)`);

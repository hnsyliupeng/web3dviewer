// Regenerate subsea-tree-reconstruction-default.glb from subsea-tree.js
// (default variant: vertical tree, productionNps 5, annulusNps 2, choke on,
// horizontal hubs). Requires three (>=0.160) installed, e.g.:
//   mkdir /tmp/st && cp subsea-tree.js generate-glb.mjs /tmp/st/
//   cd /tmp/st && npm init -y && npm i three@0.160.0 && node generate-glb.mjs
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
import { buildSubseaTree } from './subsea-tree.js';
import fs from 'node:fs';

const { group } = buildSubseaTree({});
group.updateMatrixWorld(true);
const box = new THREE.Box3().setFromObject(group);
const size = box.getSize(new THREE.Vector3());
console.log(`bbox ${size.x.toFixed(3)} x ${size.y.toFixed(3)} x ${size.z.toFixed(3)} m (published: 5.30 x 5.48 x 4.82)`);
const out = await new GLTFExporter().parseAsync(group, { binary: true });
fs.writeFileSync(new URL('./subsea-tree-reconstruction-default.glb', import.meta.url), Buffer.from(out));
console.log(`wrote subsea-tree-reconstruction-default.glb (${out.byteLength} bytes)`);

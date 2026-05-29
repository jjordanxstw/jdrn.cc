/**
 * One-time 3D model optimizer for the NOIR portfolio.
 *
 * Source sculptures are Sketchfab photogrammetry scans (~35–53 MB each): high poly
 * with TANGENT + four UV sets. The app overrides every material with flat marble
 * (see src/three/Sculpture.tsx), so textures and UVs are dead weight. This script:
 *   - strips all textures and every vertex attribute except POSITION + NORMAL
 *   - welds + simplifies the mesh (it's a dim background element)
 *   - meshopt-quantizes + compresses (EXT_meshopt_compression)
 * drei's useGLTF decodes meshopt via the bundled three-stdlib MeshoptDecoder — no CDN,
 * no /public/draco hosting required.
 *
 * Run:  node scripts/optimize-models.mjs
 */
import { statSync } from 'node:fs';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { dedup, prune, weld, simplify, reorder, quantize } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder, MeshoptSimplifier } from 'meshoptimizer';

const KEEP = new Set(['POSITION', 'NORMAL']);
const mb = (bytes) => (bytes / 1024 / 1024).toFixed(2) + ' MB';

/** Remove every vertex attribute except POSITION + NORMAL (flat-marble look needs no UVs/tangents). */
const stripExtraAttributes = () => (doc) => {
  for (const mesh of doc.getRoot().listMeshes())
    for (const prim of mesh.listPrimitives())
      for (const semantic of prim.listSemantics())
        if (!KEEP.has(semantic)) prim.setAttribute(semantic, null);
};

/** Detach + dispose all textures (materials are overridden at runtime anyway). */
const stripTextures = () => (doc) => {
  for (const tex of doc.getRoot().listTextures()) tex.dispose();
};

const triCount = (doc) =>
  doc
    .getRoot()
    .listMeshes()
    .flatMap((m) => m.listPrimitives())
    .reduce((n, p) => n + (p.getIndices()?.getCount() ?? 0) / 3, 0);

async function optimize({ input, output, ratio }) {
  await MeshoptEncoder.ready;
  await MeshoptDecoder.ready;
  await MeshoptSimplifier.ready;

  const io = new NodeIO()
    .registerExtensions(ALL_EXTENSIONS)
    .registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });

  const doc = await io.read(input);
  const trisBefore = triCount(doc);

  await doc.transform(
    stripTextures(),
    stripExtraAttributes(),
    dedup(),
    weld(),
    simplify({ simplifier: MeshoptSimplifier, ratio, error: 0.008 }),
    prune(),
    reorder({ encoder: MeshoptEncoder }),
    quantize({ quantizePosition: 14, quantizeNormal: 10 }),
  );

  doc
    .createExtension(EXTMeshoptCompression)
    .setRequired(true)
    .setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE });

  await io.write(output, doc);

  const before = statSync(input).size;
  const after = statSync(output).size;
  console.log(
    `${input.split(/[\\/]/).pop()} → ${output.split(/[\\/]/).pop()}\n` +
      `   size  ${mb(before)} → ${mb(after)}  (${((1 - after / before) * 100).toFixed(1)}% smaller)\n` +
      `   tris  ${Math.round(trisBefore).toLocaleString()} → ${Math.round(triCount(doc)).toLocaleString()}`,
  );
}

// Sources live in gitignored models-src/ (kept for reproducibility, never served);
// optimized outputs go to public/models/ and are committed + bundled into dist.
const jobs = [
  { input: 'models-src/cupid_and_psyche.glb', output: 'public/models/psyche.glb', ratio: 0.4 },
  { input: 'models-src/graveyard_angel_statue.glb', output: 'public/models/angel.glb', ratio: 0.4 },
  // Gothic window backdrop — gentler simplification (ratio 0.6) to preserve thin tracery.
  { input: 'models-src/window_gothic_style.glb', output: 'public/models/window.glb', ratio: 0.6 },
];

for (const job of jobs) {
  await optimize(job);
}
console.log('\nDone.');

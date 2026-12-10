// Compresses a GLB for the web: meshopt geometry, WebP textures capped at a
// given size, light simplification, dedup/prune. Uses the project's own
// sharp, which avoids the gltf-transform CLI's Windows "colourspace" error.
//
//   npm run optimize-3d -- <input.glb> <output.glb> [maxTextureSize=1024]
//
// Writes to a separate output path; never overwrites the input in place.
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import {
  dedup,
  flatten,
  instance,
  join,
  meshopt,
  prune,
  resample,
  simplify,
  sparse,
  textureCompress,
  weld,
} from "@gltf-transform/functions";
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from "meshoptimizer";
import sharp from "sharp";
import path from "node:path";

const [input, output, sizeArg] = process.argv.slice(2);
if (!input || !output || path.resolve(input) === path.resolve(output)) {
  console.error("Usage: npm run optimize-3d -- <input.glb> <output.glb> [maxTextureSize]");
  process.exit(1);
}
const size = Number(sizeArg || 1024);

await MeshoptEncoder.ready;
await MeshoptDecoder.ready;

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({
  "meshopt.encoder": MeshoptEncoder,
  "meshopt.decoder": MeshoptDecoder,
});

const doc = await io.read(input);
await doc.transform(
  dedup(),
  instance({ min: 5 }),
  flatten(),
  join(),
  weld(),
  simplify({ simplifier: MeshoptSimplifier, ratio: 0.5, error: 0.001 }),
  resample(),
  prune(),
  sparse(),
  textureCompress({ encoder: sharp, targetFormat: "webp", resize: [size, size], quality: 82 }),
  meshopt({ encoder: MeshoptEncoder, level: "medium" }),
);
await io.write(output, doc);
console.log(`Wrote ${output}`);

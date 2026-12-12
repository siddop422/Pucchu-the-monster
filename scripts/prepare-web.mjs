import { mkdir, copyFile, readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const out = path.join(root, "www");
const vendor = path.join(out, "vendor");

await mkdir(vendor, { recursive: true });
await copyFile(path.join(root, "index.html"), path.join(out, "index.html"));
await copyFile(
  path.join(root, "node_modules", "three", "build", "three.module.js"),
  path.join(vendor, "three.module.js")
);

try {
  await copyFile(
    path.join(root, "node_modules", "three", "LICENSE"),
    path.join(vendor, "THREE-LICENSE.txt")
  );
} catch {
  // The game still builds if a future Three.js package changes its license-file path.
}

console.log("Prepared browser assets in ./www (including a local Three.js module).");

// Bundles the parts of D3 and TopoJSON that the map uses into one file, vendor/map-libs.min.js.
import { spawnSync } from "node:child_process";
import { rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

rmSync(join(root, "vendor"), { recursive: true, force: true });
const bundled = spawnSync(
  "bun",
  ["build", "scripts/map-libs.js", "--outfile", "vendor/map-libs.min.js", "--minify", "--format=iife"],
  { cwd: root, encoding: "utf8" },
);
if (bundled.status !== 0) throw new Error(`The map libraries did not build: ${bundled.stderr || bundled.error}`);

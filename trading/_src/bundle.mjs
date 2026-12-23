// Bundles trading/_src/app into trading/app/. Needs esbuild and three, in the versions of package.json here:
// from this folder after npm install, from the folder LAB_TOOLS names, or from _tools beside the repo.
import { createRequire } from "node:module";
import { copyFileSync, existsSync, readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const tools =
  process.env.LAB_TOOLS ||
  (existsSync(join(here, "node_modules", "esbuild")) ? here : join(here, "..", "..", "..", "_tools"));
const { build } = createRequire(join(tools, "package.json"))("esbuild");
await build({
  entryPoints: [join(here, "app/main.js")],
  outfile: join(here, "../app/app.js"),
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2022",
  nodePaths: [join(tools, "node_modules")],
  legalComments: "none",
  banner: { js: "/* three.js r188, MIT, https://threejs.org/license. Source: trading/_src/app */" },
});
copyFileSync(join(here, "app/app.css"), join(here, "../app/app.css"));
const f = readFileSync(join(here, "../app/app.js"));
console.log(`app.js ${(f.length / 1024).toFixed(0)} KB, ${(gzipSync(f).length / 1024).toFixed(0)} KB gzipped`);

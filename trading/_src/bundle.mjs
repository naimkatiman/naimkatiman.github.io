// Bundles trading/_src/app into trading/app/app.js. Needs esbuild and three:  LAB_TOOLS=<folder with node_modules> node trading/_src/bundle.mjs
import { createRequire } from "node:module";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const tools = process.env.LAB_TOOLS || join(here, "..", "..", "..", "_tools");
const { build } = createRequire(join(tools, "package.json"))("esbuild");
const sidecar = { name: "sidecar", setup(b) { b.onResolve({ filter: /models\/\w+\.json$/ }, (a) => ({ path: join(here, "../models", a.path.split("/").pop()), namespace: "sidecar" })); b.onLoad({ filter: /.*/, namespace: "sidecar" }, (a) => ({ loader: "json", contents: existsSync(a.path) ? readFileSync(a.path, "utf8") : (console.warn("no sidecar yet: " + a.path), '{"parts":{},"anchors":{"label":[0,3.5,0]}}') })); } };
await build({ plugins: [sidecar], entryPoints: [join(here, "app/main.js")], outfile: join(here, "../app/app.js"), bundle: true, minify: true, format: "esm", target: "es2022", nodePaths: [join(tools, "node_modules")], legalComments: "none", banner: { js: "/* three.js r188, MIT, https://threejs.org/license. Source: trading/_src/app */" } });
const sheets = ["app/app.css", ...readdirSync(join(here, "app/play")).filter((f) => f.endsWith(".css")).sort().map((f) => "app/play/" + f)];
writeFileSync(join(here, "../app/app.css"), sheets.map((f) => readFileSync(join(here, f), "utf8")).join("\n"));
const f = readFileSync(join(here, "../app/app.js"));
console.log(`app.js ${(f.length / 1024).toFixed(0)} KB, ${(gzipSync(f).length / 1024).toFixed(0)} KB gzipped`);

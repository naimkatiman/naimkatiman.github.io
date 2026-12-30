// Tool pages that are drawn by hand instead of from the shared template in build.mjs.
// Each one is an HTML file in pages/ with <!--NAV--> where the five-tool nav goes, so the nav
// still follows tools.mjs. Edit the file in pages/, then run node trading/_src/build.mjs.
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const DIR = join(dirname(fileURLToPath(import.meta.url)), "pages");

export function custom(t, tools, esc) {
  const file = join(DIR, `${t.slug}.html`);
  if (!existsSync(file)) return null;
  const nav = ` <nav aria-label="The five tools" class="tabs"><ol class="dock">${tools
    .map((o) => `<li><a href="../${o.slug}/"${o === t ? ' aria-current="page"' : ""} aria-label="${esc(o.name)}">${esc(o.name)}</a></li>`)
    .join("")}</ol></nav>`;
  return readFileSync(file, "utf8").replace(" <!--NAV-->", nav);
}

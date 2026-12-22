// Builds trading/<slug>/index.html for each tool in tools.mjs.
//   node trading/_src/build.mjs          write the pages
//   node trading/_src/build.mjs --check  fail if a page is out of date or a local file it uses is missing
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { TOOLS, SITE, GH } from "./tools.mjs";
import { home } from "./home.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const copyBlock = (cmd, name) => `<div class="cmd"><pre><code>${esc(cmd)}</code></pre><button type="button" data-copy="${esc(cmd)}" aria-label="Copy the ${esc(name)} start command">Copy</button></div>`;

const terminal = (label, text) =>
  `<figure><div class="term"><div class="term-bar"><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><span>${esc(label)}</span></div><pre>${esc(text)}</pre></div>`;

function media(t) {
  const m = t.media;
  if (m.kind === "terminal") return `${terminal(m.label, m.text)}<figcaption>${esc(m.caption)}</figcaption></figure>`;
  const inner = m.video
    ? `<video class="shot" data-motion src="${m.video}" poster="${m.poster}" width="${m.w}" height="${m.h}" muted loop playsinline preload="metadata" aria-label="${esc(m.alt)}"></video>`
    : `<img class="shot" src="${m.img}" width="${m.w}" height="${m.h}" alt="${esc(m.alt)}" fetchpriority="high">`;
  return `<figure>${inner}<figcaption>${esc(m.caption)}</figcaption></figure>`;
}

function proof(t) {
  const p = t.proof;
  let body = "";
  if (p.kind === "terminal") body = `${terminal(p.label, p.text)}<figcaption>${esc(p.note)}</figcaption></figure>`;
  if (p.kind === "image")
    body = `<figure><img class="shot" src="${p.src}" width="${p.w}" height="${p.h}" alt="${esc(p.alt)}" loading="lazy"><figcaption>${esc(p.note)}</figcaption></figure>`;
  if (p.kind === "table")
    body = `<div class="table"><table><thead><tr>${p.head.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${p.rows
      .map((r) => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`)
      .join("")}</tbody></table></div>`;
  return `<section class="band" aria-labelledby="proof-h"><div class="wrap"><h2 id="proof-h">${esc(t.proofTitle)}</h2>${body}</div></section>`;
}

function page(t) {
  const i = TOOLS.indexOf(t);
  const next = TOOLS[(i + 1) % TOOLS.length];
  const url = `${SITE}/trading/${t.slug}/`;
  const code = `${GH}/${t.repo}`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: t.name,
    description: t.description,
    url,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Windows, macOS, Linux",
    isAccessibleForFree: true,
    license: "https://opensource.org/licenses/MIT",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: { "@type": "Person", name: "Naim Katiman", url: GH },
    sameAs: [code],
  };
  const actions = [
    t.open ? `<a class="btn primary" href="${esc(t.open.href)}">${esc(t.open.label)}</a>` : "",
    t.probe ? `<a class="btn primary" href="${esc(t.probe.path)}" data-probe hidden>${esc(t.probe.label)}</a>` : "",
    `<a class="btn" href="${code}">View the code on GitHub</a>`,
  ].join("");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Open source trading lab">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${url}og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="color-scheme" content="light dark">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Overpass:wght@400;600;800&family=Overpass+Mono:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../assets/tool.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
<a class="skip" href="#start">Skip to the start command</a>
<nav class="route" aria-label="The five tools">
 <div class="wrap">
  <a class="home" href="../">Open source trading lab</a>
  <ol>${TOOLS.map(
    (o) =>
      `<li><a href="../${o.slug}/"${o === t ? ' aria-current="page"' : ""}><span class="pin">${o.n}</span><span class="lbl">${esc(o.name)}</span></a></li>`
  ).join("")}</ol>
 </div>
</nav>

<header class="hero band">
 <div class="wrap grid">
  <div class="legend">
   <p class="tag"><span class="pin">${t.n}</span><span>${esc(t.name)}<span class="sep" aria-hidden="true">·</span>${esc(t.tag)}</span></p>
   <h1>${esc(t.headline)}</h1>
   <p class="lede">${esc(t.lede)}</p>
   <div class="actions">${actions}</div>
   <ul class="facts"><li>Free and MIT licensed</li><li>No API key or account</li><li>Runs on your machine</li></ul>
  </div>
  <div class="media">${media(t)}</div>
 </div>
</header>

<main>
<section class="band start" id="start" aria-labelledby="start-h">
 <div class="wrap">
  <h2 id="start-h">Start it with one command</h2>
  ${copyBlock(t.cmd, t.name)}
  <p class="note">${esc(t.cmdNote)}</p>
 </div>
</section>

<section class="band" aria-labelledby="get-h">
 <div class="wrap">
  <h2 id="get-h">What you get</h2>
  <ul class="feats">${t.features.map(([h, p]) => `<li><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join("")}</ul>
  ${
    t.gallery.length
      ? `<div class="gallery">${t.gallery
          .map(([src, alt, cap]) => `<figure><img class="shot" src="${src}" alt="${esc(alt)}" loading="lazy" width="1440" height="900"><figcaption>${esc(cap)}</figcaption></figure>`)
          .join("")}</div>`
      : ""
  }
 </div>
</section>

${proof(t)}

<section class="band limits" aria-labelledby="lim-h">
 <div class="wrap">
  <h2 id="lim-h">What it does not do</h2>
  <ul>${t.limits.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
 </div>
</section>

<section class="band next" aria-labelledby="next-h">
 <div class="wrap">
  <h2 id="next-h">Next on the route</h2>
  <a class="nextcard" href="../${next.slug}/"><span class="pin">${next.n}</span><span><b>${esc(next.name)}</b><span>${esc(next.headline)}</span></span></a>
  <p><a href="../">See all five tools on one page</a></p>
 </div>
</section>
</main>

<footer class="band">
 <div class="wrap">
  <p>Research and education software. Results are modeled on public prices, not broker fills, and nothing here is financial advice.</p>
  <p>Built by <a href="${GH}">Naim Katiman</a> in Kuala Lumpur<span class="sep" aria-hidden="true">·</span><a href="${code}">${esc(t.name)} on GitHub</a><span class="sep" aria-hidden="true">·</span><a href="${code}/issues">Report a problem</a></p>
 </div>
</footer>
<script src="../assets/tool.js" defer></script>
</body>
</html>
`;
}

let bad = 0;
{
  const out = join(ROOT, "index.html"), html = home(TOOLS, esc);
  if (!check) writeFileSync(out, html);
  else if (!existsSync(out) || readFileSync(out, "utf8") !== html) (console.error("out of date: trading/index.html (run node trading/_src/build.mjs)"), bad++);
}
for (const t of TOOLS) {
  const out = join(ROOT, t.slug, "index.html");
  const html = page(t);
  const refs = [t.media.img, t.media.video, t.media.poster, t.proof.src, ...t.gallery.map((g) => g[0]), "og.jpg"].filter(Boolean);
  for (const r of refs)
    if (!existsSync(join(ROOT, t.slug, r))) {
      console.error(`missing: trading/${t.slug}/${r}`);
      bad++;
    }
  if (check) {
    const cur = existsSync(out) ? readFileSync(out, "utf8") : "";
    if (cur !== html) {
      console.error(`out of date: trading/${t.slug}/index.html (run node trading/_src/build.mjs)`);
      bad++;
    }
  } else writeFileSync(out, html);
}
for (const f of ["assets/tool.css", "assets/tool.js"]) if (!existsSync(join(ROOT, f))) (console.error(`missing: trading/${f}`), bad++);
// Every relative link or file a page uses must exist in this repo.
for (const dir of ["", ...TOOLS.map((t) => t.slug)]) {
  const file = join(ROOT, dir, "index.html");
  if (!existsSync(file)) continue;
  for (const [, ref] of readFileSync(file, "utf8").matchAll(/(?:href|src|poster)="([^"#?]+)/g)) {
    if (/^(https?:|mailto:|data:)/.test(ref) || ref.includes("${")) continue;
    const target = ref.startsWith("/") ? join(ROOT, "..", ref) : join(ROOT, dir, ref);
    const probe = TOOLS.some((t) => t.probe && t.probe.path === ref);
    if (probe) continue; // served by another repo's Pages site once it is turned on
    if (!existsSync(target.endsWith("/") ? join(target, "index.html") : target)) (console.error(`broken link in trading/${dir ? dir + "/" : ""}index.html: ${ref}`), bad++);
  }
}
if (bad) process.exit(1);
console.log(check ? "pages are up to date" : `wrote ${TOOLS.length} pages`);

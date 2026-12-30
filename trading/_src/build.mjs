// Builds trading/<slug>/index.html for each tool in tools.mjs.
//   node trading/_src/build.mjs          write the pages
//   node trading/_src/build.mjs --check  fail if a page is out of date or a local file it uses is missing
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { TOOLS, SITE, GH } from "./tools.mjs";
import { home, MODULE } from "./home.mjs";
import { custom } from "./custom.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// a command may wrap, but never inside --an-option
export const flags = (s) => esc(s).replace(/--[\w-]+( [a-z]+(?=$|\n))?/g, '<span class="nw">$&</span>');
const copyBlock = (cmd, name) =>
  `<div class="cmd"><pre tabindex="0" aria-label="${esc(name)} start command"><code>${flags(cmd)}</code></pre><button type="button" data-copy="${esc(cmd)}" aria-label="Copy the ${esc(name)} start command">Copy</button></div>`;

const terminal = (label, text) =>
  `<figure><div class="term"><div class="term-bar">${esc(label)}</div><pre tabindex="0" aria-label="${esc(label)}">${esc(text)}</pre></div>`;

function media(t) {
  const m = t.media;
  if (m.kind === "terminal") return `${terminal(m.label, m.text)}<figcaption>${esc(m.caption)}</figcaption></figure>`;
  const inner = m.video
    ? `<video class="shot" data-motion src="${m.video}" poster="${m.poster}" width="${m.w}" height="${m.h}" muted loop playsinline preload="metadata" aria-label="${esc(m.alt)}"></video>`
    : `<img class="shot" src="${m.img}" width="${m.w}" height="${m.h}" alt="${esc(m.alt)}">`;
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
      .map(
        (r) =>
          `<tr><th scope="row">${esc(r[0])}</th>${r
            .slice(1)
            .map((c) => `<td>${esc(c)}</td>`)
            .join("")}</tr>`,
      )
      .join("")}</tbody></table></div>`;
  return `<section class="band proof" aria-labelledby="proof-h"><div class="wrap"><h2 id="proof-h">${esc(t.proofTitle)}</h2>${body}</div></section>`;
}

// The questions on a page, in the form search engines read.
const faqLd = (t) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: t.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

// A sitemap and robots file at the root of the site, so search engines find every tool page.
function sitemap() {
  const urls = [
    `${SITE}/trading/`,
    ...TOOLS.flatMap((t) => [
      `${SITE}/trading/${t.slug}/`,
      ...(t.open?.href === "demo/" ? [`${SITE}/trading/${t.slug}/demo/`] : []),
    ]),
    `${SITE}/trading/prompt-vs-market/`,
    `${SITE}/trading/thesis-loop/`,
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`;
}
const ROBOTS = `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`;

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
    t.open ? `<a class="btn solid" href="${esc(t.open.href)}">${esc(t.open.label)}</a>` : "",
    t.probe ? `<a class="btn solid" href="${esc(t.probe.path)}" data-probe hidden>${esc(t.probe.label)}</a>` : "",
    `<a class="btn" href="${code}">View the code on GitHub</a>`,
  ].join("");
  const id = MODULE[t.slug][0],
    after = MODULE[next.slug][0];
  const drawn = (n, eager) =>
    ["light", "dark"]
      .map(
        (k) =>
          `<img class="${k}" src="../assets/${n}-${k}.webp" alt="" width="1040" height="960"${eager && k === "light" ? ' fetchpriority="high"' : ' loading="lazy"'}>`,
      )
      .join("");
  return `<!DOCTYPE html>
<html lang="en" data-studio="light">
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
<meta name="theme-color" content="#d9dbdb">
<link rel="icon" href="../assets/icon.svg" type="image/svg+xml">
${["barlow-400", "barlow-500"].map((f) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="../assets/fonts/${f}.woff2">`).join("\n")}
<link rel="stylesheet" href="../assets/type.css">
<link rel="stylesheet" href="../assets/tool.css">
<script>try{document.documentElement.dataset.studio=localStorage.getItem("lab-studio")==="dark"?"dark":"light"}catch(e){}</script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
${t.faq ? `<script type="application/ld+json">${JSON.stringify(faqLd(t))}</script>` : ""}
</head>
<body>
<a class="skip" href="#start">Skip to the start command</a>
<div class="hero">
<header class="bar"><a class="mark" href="../">Open source trading lab</a><div class="right"><button type="button" class="lamp" data-studio-switch aria-label="Switch to the dark studio" aria-pressed="false"><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10" cy="10" r="6.5"/><path d="M10 3.500a6.500 6.500 0 0 1 0 13z" fill="currentColor"/></svg></button></div>
 <nav aria-label="The five tools" class="tabs"><ol class="dock">${TOOLS.map((o) => `<li><a href="../${o.slug}/"${o === t ? ' aria-current="page"' : ""} aria-label="${esc(o.name)}">${esc(o.name)}</a></li>`).join("")}</ol></nav></header>
<div class="wrap grid">
 <div class="say">
  <p class="tag"><b>${esc(t.name)}</b><span class="sep" aria-hidden="true">·</span>${esc(t.tag)}</p>
  <h1>${esc(t.headline)}</h1>
  <p class="lede">${esc(t.lede)}</p>
  <div id="start">${copyBlock(t.cmd, t.name)}<p class="note">${esc(t.cmdNote)} Free and MIT licensed.</p>${t.smoke ? `<p class="tested" data-tested="${t.slug}" hidden></p>` : ""}</div>
  <div class="actions">${actions}</div>
 </div>
 <div class="module" data-only="${id}" data-name="${esc(t.name)}"><a href="../#${id}">${drawn(id, true)}<span>See it on the instrument</span></a><p>${esc(MODULE[t.slug][1])}</p></div>
</div>
</div>

<main>
<section class="band" aria-labelledby="see-h"><div class="wrap"><h2 id="see-h">${esc(t.name)} at work</h2>${media(t)}</div></section>

<section class="band" aria-labelledby="get-h">
 <div class="wrap">
  <h2 id="get-h">What you get</h2>
  <ul class="feats">${t.features.map(([h, p]) => `<li><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join("")}</ul>
  ${
    t.gallery.length
      ? `<div class="gallery">${t.gallery
          .map(
            ([src, alt, cap]) =>
              `<figure><img class="shot" src="${src}" alt="${esc(alt)}" loading="lazy" width="1440" height="900"><figcaption>${esc(cap)}</figcaption></figure>`,
          )
          .join("")}</div>`
      : ""
  }
 </div>
</section>

${proof(t)}
${
  t.faq
    ? `
<section class="band faq" aria-labelledby="faq-h">
 <div class="wrap">
  <h2 id="faq-h">Questions people ask</h2>
  <dl>${t.faq.map(([q, a]) => `<div><dt>${esc(q)}</dt><dd>${esc(a)}</dd></div>`).join("")}</dl>
 </div>
</section>
`
    : ""
}
<section class="band limits" aria-labelledby="lim-h">
 <div class="wrap">
  <h2 id="lim-h">What it does not do</h2>
  <ul>${t.limits.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
 </div>
</section>

<section class="band next" aria-labelledby="next-h">
 <div class="wrap">
  <h2 id="next-h">Next tool</h2>
  <a class="go" href="../${next.slug}/"><span>${drawn(after)}</span><span><b>${esc(next.name)}</b><span>${esc(next.headline)}</span></span></a>
  <p><a href="../">See all five tools on one page</a></p>
 </div>
</section>
</main>

<footer class="band">
 <div class="wrap">
  <p>Research and education software. Results are modeled, some of them on example prices, and are not broker fills. Nothing here is financial advice.</p>
  <p>Built by <a href="${GH}">Naim Katiman</a> in Kuala Lumpur<span class="sep" aria-hidden="true">·</span><a href="${code}">${esc(t.name)} on GitHub</a><span class="sep" aria-hidden="true">·</span><a href="${code}/issues">Report a problem</a></p>
 </div>
</footer>
<script src="../assets/tool.js" defer></script>
</body>
</html>
`;
}

let bad = 0;
for (const [name, body] of [
  ["sitemap.xml", sitemap()],
  ["robots.txt", ROBOTS],
]) {
  const out = join(ROOT, "..", name);
  if (!check) writeFileSync(out, body);
  else if (!existsSync(out) || readFileSync(out, "utf8") !== body)
    (console.error(`out of date: ${name} (run node trading/_src/build.mjs)`), bad++);
}
{
  const out = join(ROOT, "index.html"),
    html = home(TOOLS, esc);
  if (!check) writeFileSync(out, html);
  else if (!existsSync(out) || readFileSync(out, "utf8") !== html)
    (console.error("out of date: trading/index.html (run node trading/_src/build.mjs)"), bad++);
}
for (const t of TOOLS) {
  const out = join(ROOT, t.slug, "index.html");
  const html = custom(t, TOOLS, esc) ?? page(t);
  const refs = [
    t.media.img,
    t.media.video,
    t.media.poster,
    t.proof.src,
    ...t.gallery.map((g) => g[0]),
    "og.jpg",
  ].filter(Boolean);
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
for (const f of ["assets/tool.css", "assets/tool.js", "assets/type.css"])
  if (!existsSync(join(ROOT, f))) (console.error(`missing: trading/${f}`), bad++);
// Every relative link or file a page uses must exist in this repo.
for (const dir of ["", ...TOOLS.map((t) => t.slug)]) {
  const file = join(ROOT, dir, "index.html");
  if (!existsSync(file)) continue;
  for (const [, ref] of readFileSync(file, "utf8").matchAll(/(?:href|src|poster)="([^"#?]+)/g)) {
    if (/^(https?:|mailto:|data:)/.test(ref) || ref.includes("${")) continue;
    const target = ref.startsWith("/") ? join(ROOT, "..", ref) : join(ROOT, dir, ref);
    const probe = TOOLS.some((t) => t.probe && t.probe.path === ref);
    if (probe) continue; // served by another repo's Pages site once it is turned on
    if (!existsSync(target.endsWith("/") ? join(target, "index.html") : target))
      (console.error(`broken link in trading/${dir ? dir + "/" : ""}index.html: ${ref}`), bad++);
  }
}
if (bad) process.exit(1);
console.log(check ? "pages are up to date" : `wrote ${TOOLS.length} pages`);

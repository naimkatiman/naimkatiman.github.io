// The landing page. Without WebGL it is a plain list of five tools; with it, the same five panels sit over the island.
import { existsSync } from "node:fs";
import { SITE, GH } from "./tools.mjs";

const STOP = {
  "mini-bloomberg": ["look", "See what moved.", "Look", "What moved?"],
  "mini-hedge-fund": ["test", "Can a strategy beat just holding?", "Test", "Beat holding?"],
  tradingrail: ["cost", "See what costs take.", "Cost", "After costs?"],
  holygrail: ["replay", "See what being late costs.", "Replay", "Too late?"],
  tradeclaw: ["audit", "Check a channel before you pay.", "Audit", "Honest?"],
};

// Stations whose sliders and grids repeat what the machine does. They stay folded until asked for, or until a keyboard gets to them.
const FINE = new Set(["look", "test", "cost", "replay", "audit"]);
const TUNE = `<button type="button" class="tune" data-tune aria-pressed="false" aria-label="Show sliders and buttons"><svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 6h6.500M15.500 6H17M3 14h1.500M10.500 14H17"/><circle cx="12.500" cy="6" r="2.500"/><circle cx="7.500" cy="14" r="2.500"/></svg></button>`;

// The hands-on part of each panel lives in panels/<station>.mjs, its behaviour in app/play/<station>.js.
const PLAY = {};
for (const [slug, [id]] of Object.entries(STOP)) {
  const f = new URL(`./panels/${id}.mjs`, import.meta.url);
  if (existsSync(f)) PLAY[slug] = `<div class="play">${(await import(f)).default}</div>`;
}

const CROSS = `<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>`;

export function home(TOOLS, esc) {
  const url = `${SITE}/trading/`;
  const title = "Open source trading lab";
  const desc = "Five free trading tools on one island you can turn, ride and touch: a market terminal, a paper-trading fund, a cost checker, a signal replay workbench and a signal channel auditor.";
  const stop = (t) => {
    const [id, line] = STOP[t.slug];
    return `<li class="stop${PLAY[t.slug] ? " has-play fresh" : ""}" id="${id}"><article aria-labelledby="${id}-h">
 <div class="who"><span class="pin" aria-hidden="true">${t.n}</span><h2 id="${id}-h">${esc(t.name)}</h2>${FINE.has(id) ? TUNE : ""}<button type="button" class="x" data-back aria-label="Back to the map">${CROSS}</button></div>
 <p class="line">${esc(line)}</p>
 ${PLAY[t.slug] || ""}
 <div class="acts">${t.open ? `<a class="try" href="${esc(/^https?:/.test(t.open.href) ? t.open.href : `${t.slug}/${t.open.href}`)}">${esc(t.open.short || "Open in browser")}</a>` : ""}<button type="button" class="get" data-get aria-expanded="false" aria-controls="${id}-more" aria-label="Get ${esc(t.name)}">Get it</button></div>
 <button type="button" class="peek" data-peek>Open the barrel</button>
 <div class="more" id="${id}-more">
 <div class="cmd"><pre tabindex="0" aria-label="Start command"><code>${esc(t.cmd)}</code></pre><button type="button" data-copy="${esc(t.cmd)}" aria-label="Copy the ${esc(t.name)} start command">Copy</button></div>
 <button type="button" class="send" data-send="${esc(t.name + "\n" + t.cmd + "\n\n" + GH + "/" + t.repo)}">Send to my computer</button>
 <p class="need">${esc(t.cmdNote.split(". ")[0].replace(/\.$/, ""))}</p>
 <p class="links"><a href="${t.slug}/">How it works</a><a href="${GH}/${t.repo}">Code</a></p>
 </div>
</article></li>`;
  };
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${url}og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1f8fb6">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='14' fill='%23d6127e'/%3E%3Cpath d='M7 21l6-8 5 5 7-9' fill='none' stroke='%23fff' stroke-width='3.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E">
<link rel="preload" as="image" href="assets/first.webp" fetchpriority="high" media="(min-aspect-ratio: 4/5)">
<link rel="preload" as="image" href="assets/first-tall.webp" fetchpriority="high" media="(max-aspect-ratio: 4/5)">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Overpass:wght@400;600;800;900&family=Overpass+Mono:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="app/app.css">
<script>window.WebGL2RenderingContext&&document.documentElement.classList.add("soon")</script>
<script type="module" src="app/app.js" onerror="document.documentElement.classList.remove('soon')"></script>
${["props", "tram", ...Object.values(STOP).map((s) => s[0])].map((m) => `<link rel="preload" as="fetch" crossorigin fetchpriority="low" href="models/${m}.glb">`).join("\n")}
</head>
<body>
<main class="stage">
 <picture class="first" aria-hidden="true"><source media="(max-aspect-ratio: 4/5)" srcset="assets/first-tall.webp"><img src="assets/first.webp" alt="" fetchpriority="high"></picture>
 <canvas id="world" aria-hidden="true"></canvas>
 <header class="title"><h1>The real number</h1><p>Five free tools that show what a trade is worth after everything is taken out.</p></header>
 <div class="pins" aria-hidden="true">${TOOLS.map((t) => `<button type="button" class="pinlabel" tabindex="-1"><span class="pin">${t.n}</span><b>${esc(STOP[t.slug][3])}</b></button>`).join("")}</div>
 <button type="button" class="sky" aria-pressed="false" aria-label="Night"><svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true"><mask id="moon"><rect width="48" height="48" fill="#fff"/><circle class="bite" cx="60" cy="10" r="14" fill="#000"/></mask><g class="rays" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M24 3v5M24 40v5M3 24h5M40 24h5M9.2 9.2l3.5 3.5M35.3 35.3l3.5 3.5M38.8 9.2l-3.5 3.5M12.7 35.3l-3.5 3.5"/></g><circle class="orb" cx="24" cy="24" r="11" fill="currentColor" mask="url(#moon)"/></svg></button>
 <button type="button" class="ear" aria-pressed="false" aria-label="Sound"><svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 19v10h7l10 8V11l-10 8z" fill="currentColor"/><g class="waves"><path d="M31 18c3 3.5 3 8.500 0 12"/><path d="M37 12.5c6 6.5 6 16.500 0 23"/></g><path class="mute" d="M32 19l10 10M42 19L32 29"/></svg></button>
 <button type="button" class="tomap">Map</button>
 <div class="tag" aria-hidden="true"><b>$100</b><span>as posted</span></div>
 <div class="hint" aria-hidden="true"></div>
 <div class="fee" role="status"></div>
 <p class="count" aria-hidden="true"></p>
 <ol class="stops">
${TOOLS.map(stop).join("\n")}
 </ol>
 <nav class="dock" aria-label="Stations"><div class="line-grip" aria-hidden="true"></div>${TOOLS.map((t) => `<button type="button" aria-pressed="false" aria-controls="${STOP[t.slug][0]}"><span class="pin" aria-hidden="true">${t.n}</span><span>${STOP[t.slug][2]}</span></button>`).join("")}<button type="button" class="ticket" aria-expanded="false" aria-controls="slip"><span>Ticket</span><b>0/5</b></button></nav>
 <section class="slip" id="slip" aria-label="Your ticket" inert><div><header><h2>Your ticket</h2><button type="button" class="x" data-tear aria-label="Close the ticket">${CROSS}</button></header>
 <ol>${TOOLS.map((t) => `<li><span class="pin" aria-hidden="true">${t.n}</span><p><b></b><span class="what"></span></p><button type="button" aria-label="Try ${esc(t.name)}">Try it</button><a href="${GH}/${t.repo}" aria-label="${esc(t.name)} code">Code</a></li>`).join("")}</ol>
 <p class="fees"></p>
 <p class="real"><b></b><span><strong>The real number</strong><span class="how"></span></span></p>
 <a class="next" href="#"></a>
 <div class="do"><button type="button" data-take></button><button type="button" data-save>Save picture</button></div><p class="eg">Example numbers from this page.</p></div></section>
</main>
<dialog class="booth"><div class="room"><header><button type="button" data-leave><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M12.500 4l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Island</button><p><span class="pin" aria-hidden="true"></span><b data-name></b></p><a data-tab target="_blank" rel="noopener" aria-label="Open in its own tab"><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M8 4H4v12h12v-4M11 3h6v6M17 3l-8 8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></a><button type="button" class="get" data-how>Get it</button></header><div class="hall"></div></div></dialog>
<footer>
 <p>Free, open source, MIT licensed. No account, no API key. Built by <a href="${GH}">Naim Katiman</a> in Kuala Lumpur.</p>
 <p>Research and education software. Results are modeled on public prices, not broker fills, and nothing here is financial advice.</p>
</footer>
<script src="assets/tool.js" defer></script>
</body>
</html>
`;
}

// The landing page. The instrument is drawn over it; the list of tools below is complete without it.
import { SITE, GH } from "./tools.mjs";
import { MARKETS, LIMIT } from "./app/core/market.js";
import { COSTS } from "./app/core/statement.js";
import { STEPS } from "./app/core/replay.js";

// id, what the module on the instrument lets you do
export const MODULE = {
  "mini-bloomberg": ["look", "Push a post down or pull one up and watch the average move. Example prices."],
  "mini-hedge-fund": ["test", "Call the winner, then run 250 days of random example prices."],
  tradingrail: ["cost", "Slide the three costs and see what is left of $100."],
  holygrail: ["replay", "Slide the hairline to the minute you really got in. Example trade."],
  tradeclaw: ["audit", "Turn a call over to see how it was really posted. Example channel."],
};
const range = (c, label, min, max, step = 1) =>
  `<label>${label}<input type="range" data-c="${c}" min="${min}" max="${max}" step="${step}" value="0"></label>`;
const press = (c, label) => `<button type="button" data-c="${c}">${label}</button>`;
const HANDS = {
  look: `<label>Market<select data-c="pick">${MARKETS.map(([n], i) => `<option value="${i}">${n}</option>`).join("")}</select></label>${range("push", "Move, percent", -LIMIT, LIMIT, 0.1)}${press("newday", "New day")}`,
  test: press("strategy", "Bet strategy") + press("hold", "Bet holding"),
  cost:
    range("spread", "Spread", 0, COSTS.spread) +
    range("slippage", "Slippage", 0, COSTS.slippage) +
    range("fees", "Fees", 0, COSTS.fees) +
    press("reset", "Reset"),
  replay: range("late", "How late you got in", 0, STEPS) + press("play", "Play"),
  audit: `<div class="calls" role="group" aria-label="The twelve calls">${Array.from({ length: 12 }, (_, i) => `<button type="button" data-c="call" aria-pressed="false" aria-label="Call ${i + 1}">${i + 1}</button>`).join("")}</div>${press("all", "Check all")}`,
};
const icon = (d, w = 1.7) =>
  `<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const CROSS = icon('<path d="M5 5l10 10M15 5L5 15"/>');

export function home(TOOLS, esc) {
  const url = `${SITE}/trading/`,
    title = "Open source trading lab";
  const desc =
    "Five free trading tools on one instrument you can turn and operate: a market terminal, a paper-trading fund, a cost checker, a signal replay workbench and a signal channel auditor.";
  const link = (t) => esc(/^https?:/.test(t.open.href) ? t.open.href : `${t.slug}/${t.open.href}`);
  const cmd = (t) =>
    `<div class="cmd"><pre tabindex="0" aria-label="${esc(t.name)} start command"><code>${esc(t.cmd)}</code></pre><button type="button" data-copy="${esc(t.cmd)}" aria-label="Copy the ${esc(t.name)} start command">Copy</button></div>`;
  const send = (t) =>
    `<button type="button" class="send" data-send="${esc(t.name + "\n" + t.cmd + "\n\n" + GH + "/" + t.repo)}">Send to my computer</button>`;
  const need = (t) => {
    const win = t.cmdNote.match(/On Windows[^.]*/)?.[0];
    return esc(t.cmdNote.split(". ")[0].replace(/\.$/, "")) + (win ? `<span class="win">. ${esc(win)}</span>` : "");
  };

  const cap = (t) => {
    const [id, line] = MODULE[t.slug];
    return `<section class="cap" id="${id}" data-tool="${esc(t.name)}" aria-label="${esc(t.name)}" tabindex="-1" inert>
  <div class="row"><div class="who"><h2>${esc(t.name)}</h2><p>${esc(line)}</p></div>${id === "cost" || id === "replay" ? '<p class="net">The real number <b></b></p>' : ""}<div class="acts"><a class="btn solid try" href="${link(t)}">${esc(t.open.short || t.open.label)}</a><button type="button" class="btn" data-get aria-expanded="false" aria-controls="${id}-more"><span>Run it<span class="tail"> yourself</span></span></button><button type="button" class="btn icon" data-home aria-label="Back to the whole view">${CROSS}<span>Whole view</span></button></div></div>
  <div class="hands" data-for="${id}">${HANDS[id]}<output></output></div>
  <div class="more" id="${id}-more" hidden>${cmd(t)}<p class="need">${need(t)}. <a href="${t.slug}/">How it works</a> <a href="${GH}/${t.repo}">Code</a></p>${send(t)}</div>
 </section>`;
  };

  const item = (t, i) => `<li class="tool" data-tool="${esc(t.name)}">
  <a class="pic" href="${t.slug}/" tabindex="-1" aria-hidden="true">${["light", "dark"].map((k) => `<img class="${k}" src="assets/${MODULE[t.slug][0]}-${k}.webp" alt="" loading="lazy" width="1040" height="960">`).join("")}</a>
  <div class="text"><p class="tag">${esc(t.tag)}</p><h3><a href="${t.slug}/">${esc(t.name)}</a></h3><p>${esc(t.headline)}</p>
  ${cmd(t)}<p class="need">${need(t)}</p>
  <p class="links"><a class="btn solid try" href="${link(t)}">${esc(t.open.short || t.open.label)}</a><a href="${t.slug}/">How it works</a><a href="${GH}/${t.repo}">Code</a><button type="button" class="link" data-show="${i + 1}">Try it on the instrument</button></p></div>
 </li>`;

  return `<!DOCTYPE html>
<html lang="en" class="flat" data-studio="light">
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
<meta name="theme-color" content="#d9dbdb">
<link rel="icon" href="assets/icon.svg" type="image/svg+xml">
${["barlow-500", "barlow-semi-condensed-500", "barlow-semi-condensed-600"].map((f) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="assets/fonts/${f}.woff2">`).join("\n")}
<link rel="stylesheet" href="assets/type.css">
<link rel="stylesheet" href="app/app.css">
<script>{const d=document.documentElement;try{d.dataset.studio=localStorage.getItem("lab-studio")==="dark"?"dark":"light"}catch(e){}window.WebGL2RenderingContext&&d.classList.remove("flat");/[?&]only=(look|test|cost|replay|audit)(&|$)/.test(location.search)&&d.classList.add("only")}</script>
<script type="module" src="app/app.js" onerror="document.documentElement.classList.add('flat')"></script>
</head>
<body>
<a class="skip" href="#tools">Skip to the list of tools</a>
<main>
<div class="stage">
 ${["light", "dark"].map((n) => `<picture class="still ${n}"><source media="(max-width: 899px)" srcset="assets/first-tall-${n}.webp"><img src="assets/first-${n}.webp" alt="" ${n === "light" ? 'fetchpriority="high"' : 'loading="lazy"'}></picture>`).join("")}
 <picture><source media="(max-width: 599px)" srcset="assets/instrument-tall.webp" width="780" height="1100"><img class="whole" src="assets/instrument.webp" alt="The instrument: five modules, one for each tool, and a readout that says $38 is left of a posted $100" loading="lazy" width="1398" height="720"></picture>
 <canvas id="bench" aria-hidden="true"></canvas>
 <header class="bar"><a class="mark" href="./"><span class="long">${title}</span><span class="short">Trading lab</span></a><nav aria-label="Page"><a href="#tools">All tools</a><button type="button" data-statement>Statement</button><button type="button" class="icon" data-studio-switch aria-pressed="false" aria-label="Switch to the dark studio">${icon('<circle cx="10" cy="10" r="6.5"/><path d="M10 3.500a6.500 6.500 0 0 1 0 13z" fill="currentColor"/>')}</button><button type="button" class="icon" data-sound aria-pressed="false" aria-label="Sound">${icon('<path d="M3.500 8v4h3l4 3.500v-11L6.500 8z"/><path class="on" d="M13.500 7.500c1.300 1.500 1.300 3.500 0 5M15.800 5.500c2.300 2.700 2.300 6.300 0 9"/><path class="off" d="M13.500 8l4 4M17.500 8l-4 4"/>')}</button></nav></header>
 <div class="title"><h1>The real number</h1><p>Five free tools to check what a trade is really worth.</p><div class="hands" data-for="readout">${press("run", "Run the trade")}<output></output></div></div>
 <p class="hint" aria-hidden="true"><span class="why">A trade is posted as a $100 win.</span><span class="mouse">Slide a fader. Drag to turn, scroll to zoom.</span><span class="keys">Arrow keys change the tool. W A S D moves, Q E turns, R F tilts, + and − zoom.</span><span class="touch">Slide a fader. Drag to look round.</span></p>
 ${TOOLS.map(cap).join("\n ")}
 <button type="button" class="btn whole-view" data-whole tabindex="-1">Whole view</button>
 <nav class="dock" aria-label="The five tools">${TOOLS.map((t, i) => `<button type="button" data-go="${i + 1}" aria-pressed="false" aria-label="${esc(t.name)}">${esc(t.name).replace("Hedge Fund", "Hedge&nbsp;Fund")}</button>`).join("")}</nav>
 <aside class="paper" aria-label="Statement" inert><header><h2>Statement</h2><button type="button" class="btn icon" data-close aria-label="Close the statement">${CROSS}</button></header>
  <p class="for">One example trade, with the settings on the instrument.</p>
  <dl><div><dt>Posted win</dt><dd>$100</dd></div><div><dt>Spread</dt><dd data-line="spread"></dd></div><div><dt>Slippage</dt><dd data-line="slippage"></dd></div><div><dt>Fees</dt><dd data-line="fees"></dd></div><div><dt data-line="when"></dt><dd data-line="late"></dd></div><div class="sum"><dt>The real number</dt><dd data-line="real"></dd></div></dl>
  <p data-why></p><p class="do"><a class="btn solid" data-next href="#"></a><button type="button" class="btn" data-copy="">Copy</button></p></aside>
</div>
<section class="tools" id="tools" aria-labelledby="tools-h"><h2 id="tools-h">The five tools</h2><p class="lede">Each one runs on your own machine. Free, open source, MIT licensed. No account and no API key.</p>
<ol>${TOOLS.map(item).join("\n")}</ol></section>
</main>
<dialog class="booth"><div class="room"><header><button type="button" class="btn" data-leave>${icon('<path d="M12 5l-5 5 5 5"/>')}Back</button><b data-name></b><span><a class="btn icon" data-tab target="_blank" rel="noopener" aria-label="Open in its own tab">${icon('<path d="M8 4H4v12h12v-4M11 3h6v6M17 3l-8 8"/>')}</a><button type="button" class="btn solid" data-how><span>Run it<span class="tail"> yourself</span></span></button></span></header><div class="hall"></div></div></dialog>
<footer><p>Built by <a href="${GH}">Naim Katiman</a> in Kuala Lumpur.</p><p>Also here: <a href="prompt-vs-market/">Prompt vs Market</a>, nine viral AI stock prompts tested on real prices, and <a href="thesis-loop/">Thesis Loop</a>, a paper desk that tests your trading idea before it trades.</p><p>Research and education software. The instrument runs on example prices. The tools model their results, so they are not broker fills, and nothing here is financial advice.</p></footer>
<script src="assets/tool.js" defer></script>
</body>
</html>
`;
}

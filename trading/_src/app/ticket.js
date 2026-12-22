// The ticket: every station you really used is punched, and the slip prints what happened to you there.
const read = (p, s) => p.querySelector(s)?.textContent.trim() || "";
// [the number, what it says], or null while there is nothing to report yet
const RESULT = {
  look: (p) => [read(p, "[data-avg]"), "market average"],
  test: (p) => { const n = read(p, ".count").match(/(\d+ of \d+)/); return n && [n[1], "races won by the strategy"]; },
  cost: (p) => [read(p, "[data-keep]"), "left of $100"],
  replay: (p) => (read(p, "[data-verdict]") === "Running" ? null : [read(p, "[data-usd]"), read(p, "[data-when]").toLowerCase()]),
  audit: (p) => (/checked|honestly/.test(read(p, "[data-word]")) ? [read(p, "[data-count]"), read(p, "[data-word]").replace(/\.$/, "")] : null),
};
const KEY = "lab-ticket", FEES = "lab-fees";
const feeLine = (n, of) => (!n ? "Five fees hide on the island. Look in the barrels." : n < of ? `Hidden fees found: ${n} of ${of}` : "All five hidden fees found");

// One trade, one sum: a hundred dollars as posted, less the costs you set, less what your lateness lost.
export function real(got) {
  const num = (s) => +s.replace(/[^\d-]/g, "");
  const costs = got.cost ? 100 - num(got.cost[0]) : 0, late = got.replay ? 100 - num(got.replay[0]) : 0;
  return { costs, late, left: 100 - costs - late };
}
export const usd = (n) => (n < 0 ? "-$" : "$") + Math.abs(n);

export function makeTicket({ ids, panels, dock, plays, go, opened, punched, shoot, sound, still }) {
  const $ = (s) => document.querySelector(s), root = document.documentElement;
  const tab = $(".ticket"), word = tab.querySelector("span"), next = $(".next"), count = tab.querySelector("b"), slip = $(".slip"), rows = [...slip.querySelectorAll("li")], take = slip.querySelector("[data-take]"), save = slip.querySelector("[data-save]");
  const phone = matchMedia("(pointer: coarse) and (max-width: 899px)");
  const got = {}, seen = {}, fees = new Set(), feeText = slip.querySelector(".fees");
  try { for (const id of JSON.parse(sessionStorage.getItem(FEES) || "[]")) if (ids.includes(id)) fees.add(id); } catch (_) { /* odd or missing: none found yet */ }
  let on = false, wait = 0;
  const full = () => ids.every((id) => got[id]);
  try { const old = JSON.parse(sessionStorage.getItem(KEY) || "{}"); for (const id of ids) if (Array.isArray(old[id]) && old[id].length === 2 && old[id].every((s) => typeof s === "string" && s.length < 40)) got[id] = old[id]; } catch (_) { /* storage can be off */ }

  function commands() {
    const list = ids.map((id, i) => got[id] && [panels[i].querySelector("h2").textContent, panels[i].querySelector("[data-copy]").dataset.copy]).filter(Boolean);
    return list.map(([n, c]) => `${n}\n${c}`).join("\n\n") + `\n\n${location.origin}${location.pathname}`;
  }
  function paint() {
    const n = ids.filter((id) => got[id]).length;
    root.classList.toggle("has-ticket", n > 0);
    tab.classList.toggle("full", full());
    word.textContent = full() ? "Result" : "Ticket";
    count.textContent = `${n}/${ids.length}`;
    tab.setAttribute("aria-label", `Your ticket, ${n} of ${ids.length} stations used`);
    ids.forEach((id, i) => {
      dock[i].classList.toggle("done", !!got[id]);
      rows[i].classList.toggle("done", !!got[id]);
      rows[i].querySelector("b").textContent = got[id] ? got[id][0] : panels[i].querySelector("h2").textContent;
      rows[i].querySelector("span.what").textContent = got[id] ? got[id][1] : "";
    });
    feeText.textContent = feeLine(fees.size, ids.length);
    feeText.classList.toggle("all", fees.size === ids.length);
    const sum = real(got), line = slip.querySelector(".real");
    line.querySelector("b").textContent = usd(sum.left);
    line.classList.toggle("lost", sum.left <= 0);
    line.querySelector(".how").textContent = got.cost || got.replay ? `$100${got.cost ? ` less ${usd(sum.costs)} costs` : ""}${got.replay ? ` less ${usd(sum.late)} late` : ""}` : "Nothing taken out yet";
    // one clear next step: the tool that measures whatever took the most
    if (full()) {
      const [i, say] = sum.costs <= 0 && sum.late <= 0 ? [4, "Check a real channel"] : sum.costs >= sum.late ? [2, "Check your own costs"] : [3, "Replay your own calls"];
      next.href = panels[i].querySelector(".try").href; next.textContent = say;
    }
    slip.classList.toggle("whole", full());
    const text = commands();
    if (phone.matches) { delete take.dataset.copy; take.dataset.send = text; take.textContent = "Send to my computer"; }
    else { delete take.dataset.send; take.dataset.copy = text; take.textContent = "Copy commands"; }
  }
  function punch(id, r) {
    const first = !got[id];
    got[id] = r;
    try { sessionStorage.setItem(KEY, JSON.stringify(got)); } catch (_) { /* then it lasts as long as the page */ }
    paint();
    if (!first) return;
    punched?.(ids.indexOf(id));
    sound.tick(0.9);
    if (still.matches) return;
    dock[ids.indexOf(id)].querySelector(".pin").animate([{ transform: "scale(1.7)" }, { transform: "scale(.8)", offset: 0.55 }, { transform: "none" }], { duration: 420, easing: "ease-out" });
    tab.animate([{ transform: "translateY(-16px) rotate(-5deg)" }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(.3,1.7,.5,1)" });
  }
  function open() {
    go(-1);
    on = true;
    paint();
    tab.setAttribute("aria-expanded", "true");
    // a full ticket is counted out on the water first; the slip follows
    opened(true, full(), () => {
      if (!on) return;
      slip.inert = false;
      root.classList.add("slipping");
      slip.querySelector("[data-tear]").focus({ preventScroll: true });
    });
  }
  function close(focus) {
    if (!on) return;
    on = false;
    slip.inert = true;
    root.classList.remove("slipping");
    tab.setAttribute("aria-expanded", "false");
    opened(false);
    if (focus) tab.focus({ preventScroll: true });
  }
  tab.addEventListener("click", () => (on ? close(true) : open()));
  slip.querySelector("[data-tear]").addEventListener("click", () => close(true));
  rows.forEach((r, i) => r.querySelector("button").addEventListener("click", () => { go(i); dock[i].focus({ preventScroll: true }); }));
  phone.addEventListener("change", paint);

  // ---- the picture to keep: the island as it is now, with the slip under it
  async function picture() {
    const w = 1080, h = 1350, top = 700, c = document.createElement("canvas"), g = c.getContext("2d");
    c.width = w; c.height = h;
    await Promise.all(["900 64px Overpass", "700 30px Overpass"].map((f) => document.fonts.load(f))).catch(() => {});
    shoot(g, w, top);
    g.fillStyle = "#fffdf5"; g.beginPath(); g.moveTo(0, top);
    for (let x = 0; x < w; x += 40) { g.lineTo(x + 20, top - 18); g.lineTo(x + 40, top); }
    g.lineTo(w, h); g.lineTo(0, h); g.fill();
    g.textBaseline = "alphabetic";
    g.fillStyle = "#13242e"; g.font = "900 76px Overpass, sans-serif"; g.fillText("The real number", 64, top + 98);
    const sum = real(got); g.textAlign = "right"; g.fillStyle = sum.left > 0 ? "#0f7a72" : "#d6127e"; g.fillText(usd(sum.left), w - 64, top + 98); g.textAlign = "left";
    ids.forEach((id, i) => {
      const y = top + 182 + i * 76, r = got[id];
      g.fillStyle = r ? "#0f7a72" : "#d9d6ca"; g.beginPath(); g.arc(88, y - 16, 25, 0, 7); g.fill();
      g.fillStyle = "#fff"; g.font = "800 28px Overpass, sans-serif"; g.textAlign = "center"; g.fillText(i + 1, 88, y - 6); g.textAlign = "left";
      g.fillStyle = r ? "#13242e" : "#8b9296"; g.font = "900 48px Overpass, sans-serif";
      const big = r ? r[0] : panels[i].querySelector("h2").textContent; g.fillText(big, 136, y);
      if (r) { const x = 136 + g.measureText(big).width + 18; g.fillStyle = "#44606b"; g.font = "700 30px Overpass, sans-serif"; g.fillText(r[1], x, y - 2); }
    });
    g.fillStyle = "#44606b"; g.font = "700 27px Overpass, sans-serif";
    if (fees.size) { g.textAlign = "right"; g.fillText(`Hidden fees ${fees.size}/${ids.length}`, w - 64, h - 52); g.textAlign = "left"; }
    g.fillText("Example numbers.  naimkatiman.github.io/trading", 64, h - 52);
    return new Promise((ok) => c.toBlob(ok, "image/png"));
  }
  save.addEventListener("click", async () => {
    const file = new File([await picture()], "my-ticket.png", { type: "image/png" });
    if (phone.matches && navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === "AbortError") return; } }
    const a = document.createElement("a"), url = URL.createObjectURL(file);
    a.href = url; a.download = file.name; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  });
  paint();

  return {
    get open() { return on; },
    fees,
    fee(i) { fees.add(ids[i]); try { sessionStorage.setItem(FEES, JSON.stringify([...fees])); } catch (_) { /* lasts as long as the page */ } paint(); return fees.size; },
    get sum() { return real(got); },
    get left() { return real(got).left; },
    close,
    // a result counts once it has stood still for a moment, so a slider in motion does not print
    tick(dt) {
      if ((wait += dt) < 0.35) return;
      wait = 0;
      ids.forEach((id, i) => {
        const p = plays[id];
        if (!p || !(p.used ?? p.touched)) return;
        const r = RESULT[id](panels[i]), s = r && r.join("|");
        if (s && s === seen[id] && s !== got[id]?.join("|")) punch(id, r);
        seen[id] = s;
      });
    },
  };
}

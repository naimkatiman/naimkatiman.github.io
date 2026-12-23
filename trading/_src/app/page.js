// Everything in HTML round the instrument: the bar, the caption of the tool in view, the statement and the native controls behind each module.
import { makeBooth } from "./booth.js";
import { statement, usd } from "./core/statement.js";
import { MINUTES } from "./core/replay.js";

const $ = (q, el = document) => el.querySelector(q),
  $$ = (q, el = document) => [...el.querySelectorAll(q)];
export function makePage({ sound, still, go, theme, held }) {
  const root = document.documentElement,
    caps = $$(".cap"),
    dock = $$(".dock [data-go]"),
    paper = $(".paper"),
    hint = $(".hint"),
    title = $(".title"),
    wide = matchMedia("(min-width: 900px)");
  let at = -1,
    opener = null;
  const booth = makeBooth({ still: matchMedia("(prefers-reduced-motion: reduce)"), changed: (on) => held(on) });

  dock.forEach((b) =>
    b.addEventListener("click", (e) => {
      go(+b.dataset.go === at ? -1 : +b.dataset.go);
      if (!e.detail && at > 0) caps[at - 1].focus({ preventScroll: true });
    }),
  );
  $("[data-whole]").addEventListener("click", () => go(-1));
  $$("[data-home]").forEach((b) =>
    b.addEventListener("click", () => {
      const i = at;
      go(-1);
      dock[i - 1]?.focus({ preventScroll: true });
    }),
  );
  caps.forEach((c) => {
    const b = $("[data-get]", c),
      more = $(".more", c);
    b.addEventListener("click", () => {
      const on = more.hidden;
      more.hidden = !on;
      c.classList.toggle("open", on);
      b.setAttribute("aria-expanded", on);
      go(at);
    });
  }); // the module moves up to make room
  $$("[data-show]").forEach((b) =>
    b.addEventListener("click", (e) => {
      scrollTo({ top: 0, behavior: still() ? "auto" : "smooth" });
      go(+b.dataset.show);
      if (!e.detail) caps[+b.dataset.show - 1].focus({ preventScroll: true });
    }),
  );

  // ---- light and dark studio
  const lamp = $("[data-studio-switch]"),
    set = (n) => {
      root.dataset.studio = n;
      lamp.setAttribute("aria-pressed", n === "dark");
      lamp.setAttribute("aria-label", n === "dark" ? "Switch to the light studio" : "Switch to the dark studio");
      theme(n);
    };
  lamp.addEventListener("click", () => {
    const n = root.dataset.studio === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("lab-studio", n);
    } catch (_) {
      /* not kept then */
    }
    set(n);
  });
  const ear = $("[data-sound]");
  ear.addEventListener("click", () => {
    const on = sound.toggle();
    ear.setAttribute("aria-pressed", on);
    if (on) sound.tick();
  });

  // ---- the statement
  const nets = $$(".net b"),
    cell = Object.fromEntries($$("[data-line]", paper).map((e) => [e.dataset.line, e]));
  function show(s) {
    const t = statement(s),
      minus = (n) => (n ? usd(-n) : "$0");
    for (const k of ["spread", "slippage", "fees", "late"]) {
      cell[k].textContent = minus(t[k]);
      cell[k].classList.toggle("took", t[k] > 0);
    }
    cell.when.textContent = s.late ? `${s.late * MINUTES} minutes late` : "On time";
    cell.real.textContent = usd(t.real);
    cell.real.classList.toggle("took", t.real <= 0);
    nets.forEach((b) => {
      b.textContent = usd(t.real);
    });
    const [i, why] =
      t.costs <= 0 && t.late <= 0
        ? [5, "Nothing was taken here. Check whether a real channel is this clean"]
        : t.costs === t.late
          ? [3, "Costs and being late took the same. Check your own signals after costs"]
          : t.costs > t.late
            ? [3, "Costs took the most. Check your own signals after costs"]
            : [4, "Being late took the most. Replay your own calls at the price you got"];
    $("[data-why]", paper).textContent = why + " with " + caps[i - 1].dataset.tool + ".";
    const a = $("[data-next]", paper),
      src = $(".try", caps[i - 1]);
    a.href = src.href;
    a.textContent = "Open " + caps[i - 1].dataset.tool;
    paper.dataset.text = `Statement for one example trade\nPosted win $100\nSpread ${minus(t.spread)}\nSlippage ${minus(t.slippage)}\nFees ${minus(t.fees)}\n${cell.when.textContent} ${minus(t.late)}\nThe real number ${usd(t.real)}\n${location.origin}${location.pathname}`;
    $("[data-copy]", paper).dataset.copy = paper.dataset.text;
  }
  function openPaper(on) {
    if (on === paper.classList.contains("on")) return;
    if (on) opener = document.activeElement;
    paper.classList.toggle("on", on);
    paper.inert = !on;
    root.classList.toggle("reading", on);
    go(at); // the instrument steps aside, it is never covered

    if (on) $("[data-close]", paper).focus({ preventScroll: true });
    else (opener && opener !== document.body ? opener : $("[data-statement]"))?.focus({ preventScroll: true });
  }
  $$("[data-statement]").forEach((b) => b.addEventListener("click", () => openPaper(true)));
  $("[data-close]", paper).addEventListener("click", () => openPaper(false));
  addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Escape" && paper.classList.contains("on")) {
        e.stopImmediatePropagation();
        openPaper(false);
      }
    },
    true,
  );

  // Escape closes one thing at a time: the start command first, then the view of the tool
  addEventListener(
    "keydown",
    (e) => {
      const c =
        e.key === "Escape" &&
        !document.body.matches(":has(dialog[open])") &&
        caps.find((c) => c.classList.contains("open"));
      if (c) {
        e.stopImmediatePropagation();
        const b = $("[data-get]", c);
        b.click();
        b.focus({ preventScroll: true });
      }
    },
    true,
  );

  return {
    show,
    statement: openPaper,
    busy: () => booth.open || document.body.matches(":has(dialog[open])"),
    roam(on) {
      root.classList.toggle("roam", on);
      $("[data-whole]").tabIndex = on ? 0 : -1;
    },
    hint(on) {
      hint.classList.toggle("on", on && at < 0);
    },
    // one line that says what the machine is doing; null when it is done
    tell(text) {
      root.classList.toggle("opening", text !== null);
      if (text === null) return;
      $(".why", hint).textContent = text;
      hint.classList.toggle("on", at < 0);
    },
    // the names in the bar stand in the order of the modules
    order(seq) {
      const bar = $(".dock"),
        now = $$("[data-go]", bar).map((b) => +b.dataset.go);
      if (now.join() !== seq.join()) bar.append(...seq.map((i) => dock[i - 1]));
    },
    studio: set,
    start() {
      let n = "light";
      try {
        n = localStorage.getItem("lab-studio") || n;
      } catch (_) {
        /* default */
      }
      set(n === "dark" ? "dark" : "light");
    },
    at(i) {
      const was = at,
        inside = i !== at && caps.some((c) => c.contains(document.activeElement));
      at = i;
      root.classList.toggle("close", i >= 0);
      caps.forEach((c, k) => {
        const on = k === i - 1;
        c.classList.toggle("on", on);
        c.inert = !on;
        if (!on) {
          $(".more", c).hidden = true;
          c.classList.remove("open");
          $("[data-get]", c).setAttribute("aria-expanded", "false");
        }
      });
      dock.forEach((b) => b.setAttribute("aria-pressed", +b.dataset.go === i));
      if (i >= 0) hint.classList.remove("on");
      if (inside) (i > 0 ? caps[i - 1] : dock[was - 1])?.focus({ preventScroll: true }); // a caption that leaves hands the focus on
    },
    // the part of the window that is free for the instrument, in pixels
    safe(close, cols) {
      const w = root.clientWidth - (paper.classList.contains("on") && root.clientWidth >= 1100 ? 420 : 0),
        h = $(".stage").clientHeight,
        m = wide.matches ? w * 0.045 : 12,
        bar = $(".bar").offsetHeight,
        foot = $(".dock").offsetHeight + (wide.matches ? 26 : 14);
      if (!close) {
        const side = cols === 3 && h < 560;
        return side
          ? { l: w * 0.33, r: w - m, t: bar, b: h - foot }
          : cols === 3
            ? { l: m, r: w - m, t: title.offsetTop + title.offsetHeight + 2, b: h - foot - 34 }
            : ((top) => {
                const b = h - foot - 34,
                  tall = w < 600 ? b - top : (w - 2 * m) * 1.34,
                  t = top + Math.max(0, (b - top - tall) * 0.4);
                return { l: m, r: w - m, t, b: Math.min(b, t + tall) };
              })(title.offsetTop + title.offsetHeight + 14);
      }
      if (cols === 3 && h < 560) return { l: w * 0.36, r: w - 16, t: bar + 6, b: h - foot - 4 };
      const open = caps.find((c) => c.classList.contains("open")),
        cap = open ? open.offsetHeight - 24 : Math.max(...caps.map((c) => $(".row", c).offsetHeight));
      return { l: m, r: w - m, t: bar + 14, b: h - foot - cap - 24 };
    },
    // the native controls of one module, and one quiet voice for screen readers
    controls(id) {
      const el = $(`.hands[data-for=${id}]`),
        o = {};
      let wait = 0;
      for (const c of $$("[data-c]", el)) {
        const n = c.dataset.c;
        if (n in o) o[n] = [].concat(o[n], c);
        else o[n] = c;
      }
      const say = $("output", el);
      o.say = (text) => {
        clearTimeout(wait);
        wait = setTimeout(() => {
          if (say.textContent !== text) say.textContent = text;
        }, 350);
      };
      return o;
    },
  };
}

// Copy buttons, autoplay only when motion is welcome, and links that appear only once their page exists.
document.addEventListener("click", async (e) => {
  const b = e.target.closest("button[data-copy]");
  if (!b) return;
  const label = (b.dataset.label ||= b.textContent);
  try {
    await navigator.clipboard.writeText(b.dataset.copy);
    b.textContent = "Copied";
  } catch (_) {
    b.textContent = "Select it";
  }
  setTimeout(() => {
    b.textContent = label;
    delete b.dataset.label;
  }, 1600);
});

// A phone cannot run a start command, so it hands it over: the share sheet, or a mail to yourself.
document.addEventListener("click", async (e) => {
  const text = e.target.closest("button[data-send]")?.dataset.send;
  if (!text) return;
  if (navigator.share) {
    try {
      await navigator.share({ title: "Open source trading lab", text });
      return;
    } catch (err) {
      if (err.name === "AbortError") return;
    }
  }
  location.href = `mailto:?subject=${encodeURIComponent("Run this on my computer")}&body=${encodeURIComponent(text)}`;
});

// The studio of the tool pages follows the one chosen on the landing page. The landing page has its own switch.
const lamp = document.querySelector(".lamp[data-studio-switch]"),
  page = document.documentElement;
if (lamp) {
  const show = () => {
    const dark = page.dataset.studio === "dark";
    lamp.setAttribute("aria-pressed", dark);
    lamp.setAttribute("aria-label", dark ? "Switch to the light studio" : "Switch to the dark studio");
  };
  lamp.addEventListener("click", () => {
    page.dataset.studio = page.dataset.studio === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("lab-studio", page.dataset.studio);
    } catch (_) {
      /* not kept then */
    }
    show();
  });
  show();
}

// With a mouse, the module on a tool page is the real one: it loads over its picture once the page is quiet.
const slot = document.querySelector(".module[data-only]");
if (
  slot &&
  window.WebGL2RenderingContext &&
  matchMedia("(hover: hover) and (pointer: fine) and (min-width: 900px)").matches
) {
  const load = () => {
    const f = document.createElement("iframe");
    f.src = `../?only=${slot.dataset.only}`;
    f.tabIndex = -1;
    f.setAttribute("aria-hidden", "true");
    f.title = `${slot.dataset.name}, a working module`;
    addEventListener("message", (e) => {
      if (e.source !== f.contentWindow || e.origin !== location.origin) return;
      if (e.data === "lab-ready") {
        slot.classList.add("live");
        tell();
      }
      if (e.data === "lab-lost") {
        slot.classList.remove("live");
        f.remove();
      }
    });
    const tell = () => f.contentWindow?.postMessage("lab-studio:" + (page.dataset.studio || "light"), location.origin);
    lamp?.addEventListener("click", tell);
    slot.append(f);
  };
  addEventListener("load", () => (window.requestIdleCallback || setTimeout)(load, { timeout: 500 }));
}

const still = matchMedia("(prefers-reduced-motion: reduce)");
for (const v of document.querySelectorAll("video[data-motion]")) {
  const sync = () => {
    if (still.matches) {
      v.pause();
      v.controls = true;
    } else {
      v.controls = false;
      v.play().catch(() => {
        v.controls = true;
      });
    }
  };
  sync();
  still.addEventListener?.("change", sync);
}

// A browser demo that depends on a repo setting shows its button only when it answers.
for (const a of document.querySelectorAll("a[data-probe]")) {
  fetch(a.getAttribute("href"), { method: "HEAD", cache: "no-store" })
    .then((r) => {
      if (r.ok) a.hidden = false;
    })
    .catch(() => {});
}

// Every morning a check runs this page's start command on fresh Linux, macOS and Windows machines.
// Its answer sits beside the command. With no answer, or one older than two days, nothing is shown.
const tested = document.querySelector("[data-tested]");
if (tested) {
  fetch("https://raw.githubusercontent.com/naimkatiman/naimkatiman.github.io/status/start-commands.json", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((s) => {
      const mine = s?.tools?.[tested.dataset.tested];
      const age = s ? Date.now() - Date.parse(s.at) : Infinity;
      if (!mine || !Object.keys(mine.os).length || !(age < 2 * 864e5)) return;
      const hours = Math.round(age / 36e5);
      const when = hours < 1 ? "less than an hour ago" : hours === 1 ? "an hour ago" : `${hours} hours ago`;
      const list = (a) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`);
      const order = ["Linux", "macOS", "Windows"];
      const good = order.filter((o) => mine.os[o]?.ok),
        bad = order.filter((o) => mine.os[o] && !mine.os[o].ok);
      tested.textContent = bad.length
        ? `${good.length ? `This command worked on ${list(good)} in today's check, but not on ${list(bad)}.` : `This command did not work in today's check.`} `
        : `This exact command ran clean ${when} on fresh ${list(good)} machines. `;
      tested.classList.toggle("bad", bad.length > 0);
      if (s.run) {
        const a = document.createElement("a");
        a.href = s.run;
        a.textContent = "See the check";
        tested.append(a);
      }
      tested.hidden = false;
    })
    .catch(() => {});
}

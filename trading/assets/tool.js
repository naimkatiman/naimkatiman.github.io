// Copy buttons, autoplay only when motion is welcome, and links that appear only once their page exists.
document.addEventListener("click", async (e) => {
  const b = e.target.closest("button[data-copy]");
  if (!b) return;
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = "Copied"; }
  catch (_) { b.textContent = "Select it"; }
  setTimeout(() => { b.textContent = "Copy"; }, 1600);
});

const still = matchMedia("(prefers-reduced-motion: reduce)");
for (const v of document.querySelectorAll("video[data-motion]")) {
  const sync = () => {
    if (still.matches) { v.pause(); v.controls = true; }
    else { v.controls = false; v.play().catch(() => { v.controls = true; }); }
  };
  sync();
  still.addEventListener?.("change", sync);
}

// A browser demo that depends on a repo setting shows its button only when it answers.
for (const a of document.querySelectorAll("a[data-probe]")) {
  fetch(a.getAttribute("href"), { method: "HEAD", cache: "no-store" })
    .then((r) => { if (r.ok) a.hidden = false; })
    .catch(() => {});
}

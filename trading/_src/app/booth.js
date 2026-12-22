// Step inside: the real tool opens in front of its station, and the island waits behind it, out of focus.
// Only for tools that live on this site. The others forbid being framed, so their button stays a plain link.
export function makeBooth({ still, station, changed }) {
  const box = document.querySelector(".booth"), $ = (q) => box.querySelector(q), hall = $(".hall");
  let open = false, y0 = 0, card = null, frame = null, timer = 0;
  const HOME = [location.origin, "https://naimkatiman.github.io"], inside = (href) => HOME.includes(new URL(href, location.href).origin);

  function enter(link) {
    if (open) return;
    open = true;
    y0 = scrollY;
    history.scrollRestoration = "manual";
    card = link.closest(".stop");
    clearTimeout(timer);
    const name = card.querySelector("h2").textContent, [x, y] = station();
    box.setAttribute("aria-label", name);
    $("[data-name]").textContent = name;
    $(".pin").textContent = card.querySelector(".pin").textContent;
    $("[data-tab]").href = link.href;
    box.style.setProperty("--x", x + "px");
    box.style.setProperty("--y", y + "px");
    box.classList.add("wait");
    frame?.remove();
    frame = Object.assign(document.createElement("iframe"), { title: name, src: link.href });
    frame.addEventListener("load", () => box.classList.remove("wait"));
    hall.append(frame);
    box.showModal();
    box.getBoundingClientRect();
    box.classList.add("on");
    history.pushState({ booth: 1 }, "", location.href);
    changed(true);
  }
  function leave(back = true) {
    if (!open) return;
    open = false;
    box.classList.remove("on");
    changed(false);
    const home = () => { if (open) return; scrollTo(0, y0); card.querySelector(".try")?.focus({ preventScroll: true }); };
    const done = () => { frame?.remove(); frame = null; box.close(); home(); if (back && history.state?.booth) { addEventListener("popstate", () => setTimeout(home, 30), { once: true }); history.back(); } }; // stepping back in history drops the focus, and can jump to the #name, so both are put right after it
    clearTimeout(timer);
    if (still.matches) done(); else timer = setTimeout(done, 320);
  }
  document.querySelectorAll(".try").forEach((a) => a.addEventListener("click", (e) => {
    if (!inside(a.href) || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault();
    enter(a);
  }));
  addEventListener("popstate", () => { leave(false); setTimeout(() => { if (!open && card) scrollTo(0, y0); }, 30); });
  box.addEventListener("cancel", (e) => { e.preventDefault(); leave(); });
  box.addEventListener("click", (e) => { if (e.target === box) leave(); });
  $("[data-leave]").addEventListener("click", () => leave());
  $("[data-how]").addEventListener("click", () => { const c = card; leave(); if (!c.classList.contains("got")) c.querySelector("[data-get]").click(); });
  return { get open() { return open; } };
}

// Step inside: the real tool opens over the instrument, which waits behind it.
// Only for tools that live on this site. The others forbid being framed, so their button stays a plain link.
export function makeBooth({ still, changed }) {
  const box = document.querySelector(".booth"),
    $ = (q) => box.querySelector(q),
    hall = $(".hall");
  let open = false,
    y0 = 0,
    card = null,
    link0 = null,
    frame = null,
    timer = 0;
  const HOME = [location.origin, "https://naimkatiman.github.io"],
    inside = (href) => HOME.includes(new URL(href, location.href).origin);

  function enter(link) {
    if (open) return;
    open = true;
    link0 = link;
    y0 = scrollY;
    history.scrollRestoration = "manual";
    card = link.closest("[data-tool]");
    clearTimeout(timer);
    const name = card.dataset.tool;
    box.setAttribute("aria-label", name);
    $("[data-name]").textContent = name;
    $("[data-tab]").href = link.href;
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
    const home = () => {
      if (open) return;
      scrollTo(0, y0);
      link0?.focus({ preventScroll: true });
    };
    const done = () => {
      frame?.remove();
      frame = null;
      box.close();
      home();
      if (back && history.state?.booth) {
        addEventListener("popstate", () => setTimeout(home, 30), { once: true });
        history.back();
      }
    }; // stepping back in history drops the focus, and can jump to the #name, so both are put right after it
    clearTimeout(timer);
    if (still.matches) done();
    else timer = setTimeout(done, 320);
  }
  document.querySelectorAll(".try").forEach((a) =>
    a.addEventListener("click", (e) => {
      if (!inside(a.href) || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
      e.preventDefault();
      enter(a);
    }),
  );
  addEventListener("popstate", () => {
    if (!open) return;
    leave(false);
    setTimeout(() => {
      if (!open) scrollTo(0, y0);
    }, 30);
  });
  box.addEventListener("cancel", (e) => {
    e.preventDefault();
    leave();
  });
  box.addEventListener("click", (e) => {
    if (e.target === box) leave();
  });
  $("[data-leave]").addEventListener("click", () => leave());
  $("[data-how]").addEventListener("click", () => {
    const c = card;
    leave();
    if (c.querySelector(".more")?.hidden) c.querySelector("[data-get]").click();
  });
  return {
    get open() {
      return open;
    },
  };
}

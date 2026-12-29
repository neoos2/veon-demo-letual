// Page behaviour: price tabs, tone scale state, menu sheet, mobile booking bar.
// Everything is progressive: without scripts all prices are listed and every link works.

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Price tabs (WAI-ARIA tabs, manual arrows) ---------- */
function initTabs(root: HTMLElement): void {
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const indicator = root.querySelector<HTMLElement>(".price-tabs__indicator");
  const list = root.querySelector<HTMLElement>('[role="tablist"]');
  if (!tabs.length || !list) return;

  const place = (tab: HTMLButtonElement): void => {
    if (!indicator) return;
    const style = getComputedStyle(tab);
    const padL = parseFloat(style.paddingLeft) || 0;
    const padR = parseFloat(style.paddingRight) || 0;
    indicator.style.setProperty("--ix", `${tab.offsetLeft + padL}px`);
    indicator.style.setProperty("--iw", `${Math.max(tab.offsetWidth - padL - padR, 1)}`);
  };

  const select = (tab: HTMLButtonElement, focus: boolean): void => {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute("aria-controls") ?? "");
      panel?.classList.toggle("is-active", on);
    }
    place(tab);
    if (focus) tab.focus();
    tab.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(tab, false));
    tab.addEventListener("keydown", (e: KeyboardEvent) => {
      let next = -1;
      if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length - 1;
      if (next >= 0) {
        e.preventDefault();
        select(tabs[next], true);
      }
    });
  });

  const current = (): HTMLButtonElement => tabs.find((t) => t.getAttribute("aria-selected") === "true") ?? tabs[0];
  place(current());
  if ("ResizeObserver" in window) new ResizeObserver(() => place(current())).observe(list);
  document.fonts?.addEventListener("loadingdone", () => place(current()));
}
document.querySelectorAll<HTMLElement>("[data-tabs]").forEach(initTabs);

/* ---------- Tone scale: active plate follows the section in view ---------- */
const plates = Array.from(document.querySelectorAll<HTMLAnchorElement>(".tone-scale__plate"));
if (plates.length && "IntersectionObserver" in window) {
  const byId = new Map(plates.map((p) => [p.dataset.target ?? "", p]));
  const setActive = (id: string): void => {
    for (const [key, plate] of byId) {
      plate.classList.toggle("is-active", key === id);
      if (key === id) plate.setAttribute("aria-current", "true");
      else plate.removeAttribute("aria-current");
    }
  };
  setActive("hero");
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
  );
  for (const id of byId.keys()) {
    const section = document.getElementById(id);
    if (section) io.observe(section);
  }
}

/* ---------- Menu sheet: close after choosing an anchor ---------- */
const sheet = document.getElementById("menu-sheet");
if (sheet && "hidePopover" in sheet) {
  sheet.addEventListener("click", (e) => {
    const link = (e.target as HTMLElement).closest('a[href^="#"]');
    if (link) (sheet as HTMLElement & { hidePopover(): void }).hidePopover();
  });
}

/* ---------- Mobile booking bar: shown once the hero buttons leave the view ---------- */
const bar = document.querySelector<HTMLElement>("[data-mbar]");
const heroActions = document.querySelector<HTMLElement>("[data-hero-actions]");
if (bar && heroActions) {
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const passed = !e.isIntersecting && e.boundingClientRect.top < 0;
        bar.classList.toggle("is-on", passed);
      }
    });
    io.observe(heroActions);
  } else {
    bar.classList.add("is-on");
  }
}

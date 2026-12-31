(() => {
  const $ = (s) => document.querySelector(s), modal = $("#ageModal"), yes = $("#yesBtn"), no = $("#noBtn");
  if (!modal.hidden) { document.body.style.overflow = "hidden"; yes.focus(); }
  yes.addEventListener("click", () => {
    try { localStorage.setItem("adulto", "si"); } catch (_) {}
    modal.hidden = true;
    document.body.style.overflow = "";
  });
  no.addEventListener("click", () => { location.href = "https://www.google.es"; });
  modal.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    e.preventDefault();
    (document.activeElement === yes ? no : yes).focus();
  });

  const burger = $("#burger"), nav = $("#nav");
  const menu = (open) => { nav.classList.toggle("open", open); burger.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
  burger.addEventListener("click", () => menu(!nav.classList.contains("open")));
  nav.addEventListener("click", () => menu(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") menu(false); });
})();

(() => {
  const box = document.querySelector("#carrusel");
  if (!box) return;
  const s = [...box.querySelectorAll(".sl")];
  let n = 0;
  const go = (k) => {
    n = (k + s.length) % s.length;
    s.forEach((x, i) => {
      const p = (i - n + s.length) % s.length;
      x.className = "sl" + (p === 0 ? " on" : p === 1 ? " nx" : p === s.length - 1 ? " pv" : "");
      x.querySelector("a").tabIndex = p === 0 ? 0 : -1;
    });
  };
  box.querySelector(".prev").addEventListener("click", () => go(n - 1));
  box.querySelector(".next").addEventListener("click", () => go(n + 1));
  let x0 = null;
  box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", (e) => {
    const d = e.changedTouches[0].clientX - x0;
    if (Math.abs(d) > 40) go(n + (d < 0 ? 1 : -1));
  }, { passive: true });
  go(0);
})();

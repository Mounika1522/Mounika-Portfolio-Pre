const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
addEventListener("pointerdown", (e) => {
  const b = e.target.closest("button, a");
  if (!b || calm) return;
  const r = b.getBoundingClientRect(),
    s = document.createElement("span");
  s.className = "ripple";
  s.style.left = e.clientX - r.left + "px";
  s.style.top = e.clientY - r.top + "px";
  if (getComputedStyle(b).position === "static") b.style.position = "relative";
  b.style.overflow = "hidden";
  b.appendChild(s);
  setTimeout(() => s.remove(), 600);
});
addEventListener("pointermove", (e) => {
  if (calm || e.pointerType !== "mouse") return;
  document.documentElement.style.setProperty("--mx", e.clientX + "px");
  document.documentElement.style.setProperty("--my", e.clientY + "px");
  const c = e.target.closest(".glass");
  if (!c) return;
  const r = c.getBoundingClientRect(),
    x = e.clientX - r.left,
    y = e.clientY - r.top;
  c.style.setProperty("--x", x + "px");
  c.style.setProperty("--y", y + "px");
  if (c.classList.contains("project")) {
    c.style.transform = `perspective(900px) rotateX(${(0.5 - y / r.height) * 7}deg) rotateY(${(x / r.width - 0.5) * 7}deg) translateY(-6px)`;
    c.onpointerleave = () => (c.style.transform = "");
  }
});
addEventListener(
  "scroll",
  () => {
    let id = "home";
    document.querySelectorAll(".pf section[id]").forEach((s) => {
      if (s.getBoundingClientRect().top < 140) id = s.id;
    });
    document
      .querySelectorAll("[data-nav]")
      .forEach((n) => n.classList.toggle("active", n.dataset.nav === id));
  },
  { passive: true },
);

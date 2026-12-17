import { animate, scroll, inView, stagger } from "https://cdn.jsdelivr.net/npm/motion@12/+esm";

const P = window.PROFILE;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
const EASE = [0.2, 0.8, 0.2, 1];
const SOFT = { type: "spring", stiffness: 300, damping: 28 };

if (!reduced) document.documentElement.classList.add("js");

/* ---------- Bảng màu nhất quán: mỗi nhóm/category luôn nhận cùng một màu ---------- */
const PALETTE = ["blue", "red", "yellow"];
const CSSVAR = { blue: "var(--blue)", red: "var(--red)", yellow: "var(--yellow)" };
const colorMap = new Map();
const colorOf = (key) => {
  if (!colorMap.has(key)) colorMap.set(key, PALETTE[colorMap.size % PALETTE.length]);
  return colorMap.get(key);
};
const ICONS = { "Cuộc thi": "🏆", "Học bổng": "🎓", "Chứng chỉ": "📜", "Học tập": "📘", "Dự án": "🚀", "Công nghệ": "⌘", "Ngoại ngữ": "Aa", "Hoạt động": "✦" };
const iconOf = (k) => ICONS[k] || "★";

/* ============================================================
   RENDER
   ============================================================ */
const initials = P.name.trim().split(/\s+/).map((w) => w[0]).slice(-2).join("").toUpperCase();

document.title = `${P.name} — Thành tích`;
$("#logo").innerHTML = `<span class="logo-mark">★</span>${esc(P.name)}`;
$("#role").textContent = P.role;
$("#heroName").textContent = P.name;
$("#tagline").textContent = P.tagline;
$("#keywords").innerHTML = (P.keywords || []).map((k) => `<li>${esc(k)}</li>`).join("");
$("#avatar").textContent = initials;
$("#cardName").textContent = P.name;
$("#cardLoc").textContent = `📍 ${P.location}`;

$("#recent").innerHTML = P.timeline.slice(0, 3).map((t) => {
  const c = colorOf(t.tag);
  return `<li><span class="ico c-${c}">${iconOf(t.tag)}</span><div><b>${esc(t.title)}</b><small>${esc(t.year)} · ${esc(t.org)}</small></div></li>`;
}).join("");

$("#statsGrid").innerHTML = P.stats.map((s, i) => `
  <div class="stat" style="--accent:${CSSVAR[PALETTE[i % 3]]}">
    <div class="stat-num"><span data-count="${Number(s.value) || 0}">0</span><small>${esc(s.suffix)}</small></div>
    <div class="stat-label">${esc(s.label)}</div>
  </div>`).join("");

const F = P.featured;
$("#featured").innerHTML = `
  <div>
    <span class="badge">★ ${esc(F.badge)}</span>
    <h3>${esc(F.title)}</h3>
    <p>${esc(F.desc)}</p>
    <ul class="points">${(F.points || []).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
  </div>
  <div class="featured-year"><span>Năm</span><strong>${esc(F.year)}</strong></div>`;

$("#timelineItems").innerHTML = `<span class="t-fill" id="tFill" aria-hidden="true"></span>` + P.timeline.map((t) => {
  const c = colorOf(t.tag);
  return `
  <li class="t-item" style="--dot:${CSSVAR[c]}">
    <div class="t-card">
      <div class="t-year">${esc(t.year)}</div>
      <div>
        <h3>${esc(t.title)}</h3>
        <div class="t-meta"><span>${esc(t.org)}</span><span class="tag c-${c}">${esc(t.tag)}</span></div>
        <p>${esc(t.desc)}</p>
      </div>
    </div>
  </li>`;
}).join("");

const ALL = "Tất cả";
const cats = [ALL, ...new Set(P.certificates.map((c) => c.category))];
$("#filters").innerHTML = cats.map((c, i) =>
  `<button class="filter${i === 0 ? " active" : ""}" data-cat="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}</button>`).join("");
$("#certGrid").innerHTML = P.certificates.map((c) => {
  const col = colorOf(c.category);
  return `
  <article class="cert" data-cat="${esc(c.category)}">
    <div class="cert-top"><span class="cert-icon c-${col}">${iconOf(c.category)}</span><span class="cert-year">${esc(c.year)}</span></div>
    <h3>${esc(c.title)}</h3>
    <div class="cert-foot"><span>${esc(c.issuer)}</span><span class="tag c-${col}">${esc(c.category)}</span></div>
  </article>`;
}).join("");

$("#skillList").innerHTML = P.skills.map((s, i) => `
  <div class="skill">
    <div class="skill-head"><span>${esc(s.name)}</span><span>${Number(s.level)}%</span></div>
    <div class="skill-bar" style="--bar:${CSSVAR[PALETTE[i % 3]]}"><i data-level="${Number(s.level)}"></i></div>
  </div>`).join("");

$("#mailBtn").href = `mailto:${P.email}`;
$("#socials").innerHTML = P.socials.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join("");
$("#footer").innerHTML = `<span>© ${new Date().getFullYear()} ${esc(P.name)}. All rights reserved.</span><span>${esc(P.location)}</span>`;

/* ============================================================
   NAV: shadow khi cuộn, menu mobile, link đang active
   ============================================================ */
const nav = $("#nav");
const menu = $("#menu");
const menuBtn = $("#menuBtn");
const onScroll = () => nav.classList.toggle("scrolled", scrollY > 8);
onScroll();
addEventListener("scroll", onScroll, { passive: true });

const setMenu = (open) => {
  menu.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
};
menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
$$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));
matchMedia("(min-width: 769px)").addEventListener("change", (e) => e.matches && setMenu(false));

const links = $$(".menu a:not(.btn)");
const spy = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${en.target.id}`));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
links.forEach((l) => { const s = $(l.getAttribute("href")); if (s) spy.observe(s); });

/* ============================================================
   MOTION
   ============================================================ */
if (reduced) {
  $$("[data-count]").forEach((el) => (el.textContent = el.dataset.count));
  $$(".skill-bar i").forEach((el) => (el.style.transform = `scaleX(${el.dataset.level / 100})`));
  $("#tFill").style.transform = "scaleY(1)";
} else {
  // Intro hero
  animate(".hero-in", { opacity: [0, 1], y: [16, 0] }, { delay: stagger(0.08, { startDelay: 0.05 }), duration: 0.7, ease: EASE });
  animate(".shape", { scale: [0.6, 1], opacity: [0, 1] }, { delay: stagger(0.1, { startDelay: 0.4 }), duration: 0.8, ease: EASE });
  animate(".recent li", { opacity: [0, 1], x: [12, 0] }, { delay: stagger(0.08, { startDelay: 0.6 }), duration: 0.6, ease: EASE });
  // Hình trang trí trôi rất nhẹ
  animate(".hero .shape-blue", { y: [0, -8, 0] }, { duration: 6, repeat: Infinity, ease: "easeInOut" });
  animate(".hero .shape-red", { y: [0, 8, 0] }, { duration: 7, repeat: Infinity, ease: "easeInOut" });

  // Scroll
  scroll(animate("#progress", { scaleX: [0, 1] }, { ease: "linear" }));
  scroll(animate("#tFill", { scaleY: [0, 1] }, { ease: "linear" }), { target: $("#timelineItems"), offset: ["start 75%", "end 60%"] });

  // Reveal
  inView(".reveal", (el) => { animate(el, { opacity: [0, 1], y: [20, 0] }, { duration: 0.7, ease: EASE }); }, { amount: 0.25 });

  inView("#statsGrid", (grid) => {
    animate($$(".stat", grid), { opacity: [0, 1], y: [20, 0] }, { delay: stagger(0.07), duration: 0.6, ease: EASE });
    $$("[data-count]", grid).forEach((el, i) => {
      animate(0, Number(el.dataset.count), { duration: 1.4, delay: 0.1 + i * 0.07, ease: EASE, onUpdate: (v) => (el.textContent = Math.round(v)) });
    });
  }, { amount: 0.4 });

  inView(".t-item", (el) => { animate(el, { opacity: [0, 1], y: [16, 0] }, { duration: 0.6, ease: EASE }); }, { amount: 0.4 });

  inView("#certGrid", (grid) => {
    animate($$(".cert", grid), { opacity: [0, 1], y: [20, 0] }, { delay: stagger(0.06), duration: 0.6, ease: EASE });
  }, { amount: 0.15 });

  inView("#skillList", (list) => {
    animate($$(".skill", list), { opacity: [0, 1], y: [12, 0] }, { delay: stagger(0.06), duration: 0.6, ease: EASE });
    $$(".skill-bar i", list).forEach((bar, i) =>
      animate(bar, { scaleX: [0, bar.dataset.level / 100] }, { duration: 1.2, delay: 0.2 + i * 0.06, ease: EASE }));
  }, { amount: 0.35 });

  // Hover: nâng nhẹ thẻ
  if (canHover) {
    $$(".cert, .stat, .t-card").forEach((el) => {
      el.addEventListener("pointerenter", () => animate(el, { y: -4 }, SOFT));
      el.addEventListener("pointerleave", () => animate(el, { y: 0 }, SOFT));
    });
  }
}

/* ============================================================
   FILTER chứng chỉ
   ============================================================ */
const buttons = $$(".filter");
const cards = $$(".cert");
let busy = false;
buttons.forEach((btn) => btn.addEventListener("click", async () => {
  if (busy || btn.classList.contains("active")) return;
  busy = true;
  buttons.forEach((b) => { b.classList.toggle("active", b === btn); b.setAttribute("aria-pressed", b === btn); });
  const show = (c) => btn.dataset.cat === ALL || c.dataset.cat === btn.dataset.cat;
  if (!reduced) await animate(cards.filter((c) => !c.hidden), { opacity: 0, y: 8 }, { duration: 0.18 });
  cards.forEach((c) => (c.hidden = !show(c)));
  if (!reduced) animate(cards.filter(show), { opacity: [0, 1], y: [12, 0] }, { delay: stagger(0.05), duration: 0.45, ease: EASE });
  busy = false;
}));

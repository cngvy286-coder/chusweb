// Motion tải SAU khi nội dung đã hiện (không chặn trang, không làm bố cục nhảy).
// Trước khi tải xong, animate() chỉ bỏ qua.
let motion = null;
const animate = (...a) => motion?.animate(...a);

const P = window.PROFILE;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
const EASE = [0.2, 0.8, 0.2, 1];
const SOFT = { type: "spring", stiffness: 300, damping: 28 };

/* ============================================================
   SONG NGỮ
   ============================================================ */
const UI = {
  vi: {
    "nav.stats": "Con số", "nav.timeline": "Hành trình", "nav.certs": "Chứng chỉ", "nav.skills": "Kỹ năng",
    "nav.open": "Mở menu", "nav.close": "Đóng menu",
    "hero.hi": "Xin chào, mình là", "hero.cta1": "Xem thành tích", "hero.cta2": "Xem chứng chỉ", "hero.recent": "Thành tích gần đây",
    "ft.year": "Năm",
    "tl.label": "Hành trình", "tl.title": "Các cột mốc đáng nhớ", "tl.desc": "Những giải thưởng, học bổng và dự án theo từng năm.",
    "ct.label": "Chứng chỉ", "ct.title": "Chứng chỉ & chứng nhận", "ct.desc": "Lọc theo lĩnh vực, bấm vào ảnh để xem chi tiết.",
    "ct.all": "Tất cả", "ct.view": "Xem ảnh", "ct.filter": "Lọc chứng chỉ",
    "sk.label": "Kỹ năng", "sk.title": "Những gì mình làm tốt",
    "lb.close": "Đóng", "footer": "Mọi thành tích đều bắt đầu từ một lần thử.",
    "doc.title": "Thành tích", "theme.dark": "Bật chế độ tối", "theme.light": "Bật chế độ sáng",
  },
  en: {
    "nav.stats": "Numbers", "nav.timeline": "Journey", "nav.certs": "Certificates", "nav.skills": "Skills",
    "nav.open": "Open menu", "nav.close": "Close menu",
    "hero.hi": "Hi, I'm", "hero.cta1": "See achievements", "hero.cta2": "View certificates", "hero.recent": "Recent achievements",
    "ft.year": "Year",
    "tl.label": "Journey", "tl.title": "Milestones that matter", "tl.desc": "Awards, scholarships and projects, year by year.",
    "ct.label": "Certificates", "ct.title": "Certificates & credentials", "ct.desc": "Filter by field, click an image to view it.",
    "ct.all": "All", "ct.view": "View image", "ct.filter": "Filter certificates",
    "sk.label": "Skills", "sk.title": "What I do well",
    "lb.close": "Close", "footer": "Every achievement starts with a single try.",
    "doc.title": "Achievements", "theme.dark": "Switch to dark mode", "theme.light": "Switch to light mode",
  },
};
let lang = UI[localStorage.getItem("lang")] ? localStorage.getItem("lang") : "vi";
const t = (k) => UI[lang][k] ?? UI.vi[k] ?? k;
const tr = (v) => (v && typeof v === "object" ? v[lang] ?? v.vi : v); // chữ trong data.js
const key = (v) => (v && typeof v === "object" ? v.vi : v);            // khoá cố định, không đổi theo ngôn ngữ

/* ============================================================
   ICON — SVG nét, một màu (currentColor)
   ============================================================ */
const svg = (d) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS = {
  "Cuộc thi": svg('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M17 6h3v1.5A3.5 3.5 0 0 1 16.5 11M7 6H4v1.5A3.5 3.5 0 0 0 7.5 11"/>'),
  "Học bổng": svg('<path d="M22 9 12 4 2 9l10 5 10-5z"/><path d="M6 11v5c3.5 2.5 8.5 2.5 12 0v-5M22 9v6"/>'),
  "Chứng chỉ": svg('<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M7 9h10M7 13h5"/><circle cx="17" cy="17" r="3"/>'),
  "Học tập": svg('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>'),
  "Dự án": svg('<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/>'),
  "Công nghệ": svg('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'),
  "Ngoại ngữ": svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>'),
  "Hoạt động": svg('<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0M16 4.5a3.2 3.2 0 0 1 0 6.2M21 20a6 6 0 0 0-3.5-5.4"/>'),
};
const STAR = svg('<path d="m12 3 2.7 5.5 6 .9-4.4 4.2 1 6L12 16.8 6.7 19.6l1-6-4.4-4.2 6-.9z"/>');
const ICON_IMG = svg('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>');
const iconOf = (k) => ICONS[key(k)] || STAR;

/* Màu nhất quán: mỗi nhóm luôn cùng một màu */
const PALETTE = ["ink", "accent", "soft"];
const CSSVAR = { ink: "var(--ink)", accent: "var(--accent)", soft: "#a1a1aa" };
const colorMap = new Map();
const colorOf = (k) => {
  k = key(k);
  if (!colorMap.has(k)) colorMap.set(k, PALETTE[colorMap.size % PALETTE.length]);
  return colorMap.get(k);
};

/* ============================================================
   RENDER — chạy lại mỗi khi đổi ngôn ngữ
   ============================================================ */
const ALL = "__all";
let activeCat = ALL;

function render() {
  document.documentElement.lang = lang;
  document.title = `${P.name} — ${t("doc.title")}`;
  $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $("#menuBtn").setAttribute("aria-label", t($("#menu").classList.contains("open") ? "nav.close" : "nav.open"));
  $("#filters").setAttribute("aria-label", t("ct.filter"));
  $("#lbClose").setAttribute("aria-label", t("lb.close"));
  syncThemeButton();

  $("#logo").innerHTML = `<span class="logo-mark">★</span>${esc(P.name)}`;
  $("#role").textContent = tr(P.role);
  $("#heroName").textContent = P.name;
  $("#tagline").textContent = tr(P.tagline);
  $("#keywords").innerHTML = (P.keywords || []).map((k) => `<li>${esc(tr(k))}</li>`).join("");

  const initials = P.name.trim().split(/\s+/).map((w) => w[0]).slice(-2).join("").toUpperCase();
  $("#avatar").innerHTML = P.avatar ? `<img src="${esc(P.avatar)}" alt="${esc(P.name)}" />` : esc(initials);
  $("#avatar").classList.toggle("has-img", !!P.avatar);
  $("#cardName").textContent = P.name;
  $("#cardLoc").textContent = tr(P.location);

  $("#recent").innerHTML = P.timeline.slice(0, 3).map((it) => `
    <li><span class="ico c-${colorOf(it.tag)}">${iconOf(it.tag)}</span>
    <div><b>${esc(tr(it.title))}</b><small>${esc(it.year)} · ${esc(tr(it.org))}</small></div></li>`).join("");

  $("#statsGrid").innerHTML = P.stats.map((s, i) => `
    <div class="stat" style="--bar-color:${CSSVAR[PALETTE[i % 3]]}">
      <div class="stat-num"><span data-count="${Number(s.value) || 0}">${Number(s.value) || 0}</span><small>${esc(tr(s.suffix))}</small></div>
      <div class="stat-label">${esc(tr(s.label))}</div>
    </div>`).join("");

  const F = P.featured;
  $("#featured").innerHTML = `
    <div>
      <span class="badge">★ ${esc(tr(F.badge))}</span>
      <h2 class="featured-title">${esc(tr(F.title))}</h2>
      <p>${esc(tr(F.desc))}</p>
      <ul class="points">${(F.points || []).map((p) => `<li>${esc(tr(p))}</li>`).join("")}</ul>
    </div>
    <div class="featured-year"><span>${esc(t("ft.year"))}</span><strong>${esc(F.year)}</strong></div>`;

  $("#timelineItems").innerHTML = `<span class="t-fill" id="tFill" aria-hidden="true"></span>` + P.timeline.map((it) => {
    const c = colorOf(it.tag);
    return `
    <li class="t-item" style="--dot:${CSSVAR[c]}">
      <div class="t-card">
        <div class="t-year">${esc(it.year)}</div>
        <div>
          <h3>${esc(tr(it.title))}</h3>
          <div class="t-meta"><span>${esc(tr(it.org))}</span><span class="tag c-${c}">${esc(tr(it.tag))}</span></div>
          <p>${esc(tr(it.desc))}</p>
        </div>
      </div>
    </li>`;
  }).join("");

  const cats = [...new Map(P.certificates.map((c) => [key(c.category), c.category])).entries()];
  $("#filters").innerHTML = [[ALL, t("ct.all")], ...cats.map(([k, v]) => [k, tr(v)])].map(([k, label]) =>
    `<button class="filter${k === activeCat ? " active" : ""}" data-cat="${esc(k)}" aria-pressed="${k === activeCat}">${esc(label)}</button>`).join("");

  $("#certGrid").innerHTML = P.certificates.map((c, i) => {
    const col = colorOf(c.category);
    const k = key(c.category);
    const hidden = activeCat !== ALL && activeCat !== k ? " hidden" : "";
    const media = c.image
      ? `<button class="cert-thumb" type="button" data-index="${i}" aria-label="${esc(t("ct.view"))}: ${esc(tr(c.title))}">
           <img src="${esc(c.image)}" alt="" loading="lazy" /><span class="thumb-hint">${ICON_IMG}${esc(t("ct.view"))}</span>
         </button>`
      : "";
    return `
    <article class="cert${c.image ? " has-img" : ""}" data-cat="${esc(k)}"${hidden}>
      ${media}
      <div class="cert-top"><span class="cert-icon c-${col}">${iconOf(c.category)}</span><span class="cert-year">${esc(c.year)}</span></div>
      <h3>${esc(tr(c.title))}</h3>
      <div class="cert-foot"><span>${esc(tr(c.issuer))}</span><span class="tag c-${col}">${esc(tr(c.category))}</span></div>
    </article>`;
  }).join("");

  $("#skillList").innerHTML = P.skills.map((s, i) => `
    <div class="skill">
      <div class="skill-head"><span>${esc(tr(s.name))}</span><span>${Number(s.level)}%</span></div>
      <div class="skill-bar" style="--bar:${CSSVAR[PALETTE[i % 3]]}"><i data-level="${Number(s.level)}"></i></div>
    </div>`).join("");

  $("#footer").innerHTML = `<span>© ${new Date().getFullYear()} ${esc(P.name)}. ${esc(t("footer"))}</span><span>${esc(tr(P.location))}</span>`;

  bindHover();
}

/* Trạng thái cuối, không animation — khi đổi ngôn ngữ hoặc khi bật giảm chuyển động */
function showFinalState() {
  $$(".skill-bar i").forEach((el) => (el.style.transform = `scaleX(${el.dataset.level / 100})`));
  const fill = $("#tFill");
  if (fill) fill.style.transform = "scaleY(1)";
}

function bindHover() {
  if (reduced || !canHover) return;
  $$(".cert, .stat, .t-card").forEach((el) => {
    el.addEventListener("pointerenter", () => animate(el, { y: -4 }, SOFT));
    el.addEventListener("pointerleave", () => animate(el, { y: 0 }, SOFT));
  });
}

/* ============================================================
   DARK MODE
   ============================================================ */
const root = document.documentElement;
const themeMeta = $("meta[name=theme-color]");
function syncThemeButton() {
  const dark = root.dataset.theme === "dark";
  const btn = $("#themeBtn");
  btn.setAttribute("aria-label", t(dark ? "theme.light" : "theme.dark"));
  btn.title = btn.getAttribute("aria-label");
  btn.setAttribute("aria-pressed", dark);
  themeMeta.content = dark ? "#0a0a0b" : "#ffffff";
}
function setTheme(theme, save) {
  if (!reduced) {
    root.classList.add("theme-anim");
    clearTimeout(setTheme.timer);
    setTheme.timer = setTimeout(() => root.classList.remove("theme-anim"), 400);
  }
  root.dataset.theme = theme;
  if (save) localStorage.setItem("theme", theme);
  syncThemeButton();
}
/* View Transitions API (Chrome, Edge, Safari 18+) — trình duyệt cũ tự dùng cách dự phòng */
const canVT = !reduced && typeof document.startViewTransition === "function";
function withTransition(kind, update) {
  if (!canVT) { update(); return null; }
  root.classList.add("vt-" + kind);
  const vt = document.startViewTransition(update);
  vt.finished.finally(() => root.classList.remove("vt-" + kind));
  return vt;
}

$("#themeBtn").addEventListener("click", (e) => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  const vt = withTransition("theme", () => {
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
    syncThemeButton();
  });
  if (!vt) { setTheme(next, true); }
  else {
    // Màu mới lan ra theo hình tròn từ vị trí nút bấm
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    vt.ready.then(() => root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
      { duration: 650, easing: "cubic-bezier(.65, 0, .35, 1)", pseudoElement: "::view-transition-new(root)" }
    ));
  }
  if (!reduced) animate("#themeBtn svg", { rotate: [-90, 0], scale: [0.6, 1] }, { duration: 0.4, ease: EASE });
});
// Chưa tự chọn thì đi theo cài đặt của máy
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
  if (!localStorage.getItem("theme")) setTheme(e.matches ? "dark" : "light", false);
});

/* ============================================================
   KHỞI CHẠY
   ============================================================ */
if (!reduced) document.documentElement.classList.add("js");
render();
document.documentElement.classList.remove("rendering");

motion = await import("https://cdn.jsdelivr.net/npm/motion@12/+esm").catch(() => null);
if (!motion) { document.documentElement.classList.remove("js"); document.getElementById("curtain")?.remove(); document.documentElement.classList.remove("has-curtain"); }
const { scroll, inView, stagger } = motion || {};

$$(".lang button").forEach((b) => b.addEventListener("click", () => {
  if (b.dataset.lang === lang) return;
  const apply = () => {
    lang = b.dataset.lang;
    localStorage.setItem("lang", lang);
    document.documentElement.classList.remove("js"); // hiện hết, không chạy lại hiệu ứng vào
    render();
    showFinalState();
  };
  // Chữ cũ mờ dần sang chữ mới; trình duyệt cũ: fade nhẹ phần nội dung
  if (!withTransition("lang", apply)) {
    apply();
    if (!reduced) animate("main", { opacity: [0.5, 1] }, { duration: 0.3 });
  }
}));

/* ============================================================
   NAV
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
  menuBtn.setAttribute("aria-label", t(open ? "nav.close" : "nav.open"));
};
menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
$$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));
matchMedia("(min-width: 769px)").addEventListener("change", (e) => e.matches && setMenu(false));

const links = $$(".menu a");
const spy = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${en.target.id}`));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
links.forEach((l) => { const s = $(l.getAttribute("href")); if (s) spy.observe(s); });

/* ============================================================
   MOTION
   ============================================================ */
const animating = () => document.documentElement.classList.contains("js");

/* Màn che khi mở trang (1 lần mỗi phiên) */
const curtain = $("#curtain");
let introDelay = 0;
if (curtain && root.classList.contains("has-curtain")) {
  sessionStorage.setItem("introSeen", "1");
  introDelay = 0.75;
  animate("#curtain .curtain-mark", { scale: [0.6, 1], opacity: [0, 1] }, { duration: 0.4, ease: EASE });
  animate(curtain, { y: ["0%", "-100%"] }, { duration: 0.7, delay: 0.4, ease: [0.76, 0, 0.24, 1] })
    .then(() => { curtain.remove(); root.classList.remove("has-curtain"); });
} else if (curtain) {
  curtain.remove();
}

/* Cuộn mượt khi bấm link trong trang (#...) */
let scrollAnim = null;
const stopScroll = () => { scrollAnim?.stop(); scrollAnim = null; };
["wheel", "touchstart", "keydown"].forEach((ev) => addEventListener(ev, stopScroll, { passive: true }));
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href^=\"#\"]");
  if (!a || reduced || !motion) return;
  const id = a.getAttribute("href");
  const target = id === "#top" ? document.body : $(id);
  if (!target) return;
  e.preventDefault();
  const navH = nav.offsetHeight;
  const to = id === "#top" ? 0 : Math.max(0, target.getBoundingClientRect().top + scrollY - navH - 12);
  const dist = Math.abs(to - scrollY);
  stopScroll();
  scrollAnim = animate(scrollY, to, {
    duration: Math.min(1.1, 0.45 + dist / 4000),
    ease: [0.65, 0, 0.35, 1],
    onUpdate: (v) => scrollTo(0, v),
  });
  history.replaceState(null, "", id);
});

if (reduced || !motion) {
  showFinalState();
} else {
  animate(".hero-in", { opacity: [0, 1], y: [16, 0] }, { delay: stagger(0.08, { startDelay: 0.05 + introDelay }), duration: 0.7, ease: EASE });
  animate(".shape", { scale: [0.6, 1], opacity: [0, 1] }, { delay: stagger(0.1, { startDelay: 0.4 + introDelay }), duration: 0.8, ease: EASE });
  animate(".recent li", { opacity: [0, 1], x: [12, 0] }, { delay: stagger(0.08, { startDelay: 0.6 + introDelay }), duration: 0.6, ease: EASE });
  animate(".hero .shape-ink", { y: [0, -8, 0] }, { duration: 6, repeat: Infinity, ease: "easeInOut" });
  animate(".hero .shape-accent", { y: [0, 8, 0] }, { duration: 7, repeat: Infinity, ease: "easeInOut" });

  scroll(animate("#progress", { scaleX: [0, 1] }, { ease: "linear" }));
  // Timeline tự vẽ (dùng callback vì #tFill được tạo lại khi đổi ngôn ngữ)
  scroll((p) => { const f = $("#tFill"); if (f && animating()) f.style.transform = `scaleY(${p})`; },
    { target: $("#timelineItems"), offset: ["start 75%", "end 60%"] });

  const onView = (sel, fn, amount) => inView(sel, (el) => { if (animating()) fn(el); }, { amount });

  onView(".reveal", (el) => animate(el, { opacity: [0, 1], y: [20, 0] }, { duration: 0.7, ease: EASE }), 0.25);

  onView("#statsGrid", (grid) => {
    animate($$(".stat", grid), { opacity: [0, 1], y: [20, 0] }, { delay: stagger(0.07), duration: 0.6, ease: EASE });
    $$("[data-count]", grid).forEach((el, i) => {
      animate(0, Number(el.dataset.count), { duration: 1.4, delay: 0.1 + i * 0.07, ease: EASE, onUpdate: (v) => (el.textContent = Math.round(v)) });
    });
  }, 0.4);

  onView("#timelineItems", (list) =>
    animate($$(".t-item", list), { opacity: [0, 1], y: [16, 0] }, { delay: stagger(0.06), duration: 0.6, ease: EASE }), 0.1);

  onView("#certGrid", (grid) =>
    animate($$(".cert", grid), { opacity: [0, 1], y: [20, 0] }, { delay: stagger(0.06), duration: 0.6, ease: EASE }), 0.15);

  onView("#skillList", (list) => {
    animate($$(".skill", list), { opacity: [0, 1], y: [12, 0] }, { delay: stagger(0.06), duration: 0.6, ease: EASE });
    $$(".skill-bar i", list).forEach((bar, i) =>
      animate(bar, { scaleX: [0, bar.dataset.level / 100] }, { duration: 1.2, delay: 0.2 + i * 0.06, ease: EASE }));
  }, 0.35);
}

/* ============================================================
   LỌC chứng chỉ — event delegation, vẫn chạy sau khi render lại
   ============================================================ */
let busy = false;
$("#filters").addEventListener("click", async (e) => {
  const btn = e.target.closest(".filter");
  if (!btn || busy || btn.dataset.cat === activeCat) return;
  busy = true;
  activeCat = btn.dataset.cat;
  $$(".filter").forEach((b) => { b.classList.toggle("active", b === btn); b.setAttribute("aria-pressed", b === btn); });
  const cards = $$(".cert");
  const show = (c) => activeCat === ALL || c.dataset.cat === activeCat;
  if (!reduced) await animate(cards.filter((c) => !c.hidden), { opacity: 0, y: 8 }, { duration: 0.18 });
  cards.forEach((c) => (c.hidden = !show(c)));
  if (!reduced && motion) animate(cards.filter(show), { opacity: [0, 1], y: [12, 0] }, { delay: stagger(0.05), duration: 0.45, ease: EASE });
  busy = false;
});

/* ============================================================
   LIGHTBOX xem ảnh chứng chỉ
   ============================================================ */
const lb = $("#lightbox");
const openLightbox = (c) => {
  $("#lbImg").src = c.image;
  $("#lbImg").alt = tr(c.title);
  $("#lbCap").innerHTML = `<b>${esc(tr(c.title))}</b><span>${esc(tr(c.issuer))} · ${esc(c.year)}</span>`;
  lb.showModal();
  document.body.style.overflow = "hidden";
  if (!reduced) {
    animate(lb, { opacity: [0, 1] }, { duration: 0.25 });
    animate("#lightbox figure", { scale: [0.96, 1], y: [10, 0] }, { duration: 0.4, ease: EASE });
  }
};
const closeLightbox = async () => {
  if (!lb.open) return;
  if (!reduced) await animate(lb, { opacity: 0 }, { duration: 0.18 });
  lb.close();
};
lb.addEventListener("close", () => { document.body.style.overflow = ""; lb.style.opacity = ""; });
$("#certGrid").addEventListener("click", (e) => {
  const th = e.target.closest(".cert-thumb");
  if (th) openLightbox(P.certificates[Number(th.dataset.index)]);
});
$("#lbClose").addEventListener("click", closeLightbox);
lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
lb.addEventListener("cancel", (e) => { e.preventDefault(); closeLightbox(); });

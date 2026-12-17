import { animate, scroll, inView, stagger } from "https://cdn.jsdelivr.net/npm/motion@12/+esm";

const P = window.PROFILE;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

// Motion language: one ease-out curve for entrances, one soft spring for interaction
const EASE = [0.16, 1, 0.3, 1];
const SOFT = { type: "spring", stiffness: 220, damping: 26, mass: 0.8 };

if (!reduced) document.documentElement.classList.add("js");

/* ============================================================
   1. RENDER CONTENT FROM data.js
   ============================================================ */
document.title = `${P.name} — Thành tích`;
$("#logo").innerHTML = `${esc(P.name)}<b>.</b>`;
$("#role").textContent = P.role;
$("#tagline").textContent = P.tagline;
$("#issue").textContent = `Vol. ${new Date().getFullYear()}`;
$("#heroLoc").textContent = P.location;

const heroName = $("#heroName");
heroName.setAttribute("aria-label", P.name);
const letters = Array.from(P.name);
heroName.innerHTML = letters
  .map((ch, i) => `<span class="char${i === letters.length - 1 ? " accent" : ""}" aria-hidden="true">${ch === " " ? "&nbsp;" : esc(ch)}</span>`)
  .join("");

const kw = P.keywords.map((k) => `<span>${esc(k)}</span>`).join("");
$("#marquee").innerHTML = kw + kw;

$("#statsGrid").innerHTML = P.stats
  .map((s) => `<div class="stat"><div class="stat-num"><span data-count="${s.value}">0</span><small>${esc(s.suffix)}</small></div><div class="stat-label">${esc(s.label)}</div></div>`)
  .join("");

const F = P.featured;
const words = F.title.split(" ");
const titleHtml = words.length > 2
  ? `${esc(words.slice(0, -2).join(" "))} <em>${esc(words.slice(-2).join(" "))}</em>`
  : esc(F.title);
$("#featured").innerHTML = `
  <div>
    <span class="featured-badge">🏆 ${esc(F.badge)}</span>
    <h3>${titleHtml}</h3>
    <p>${esc(F.desc)}</p>
    <ul class="points">${F.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
  </div>
  <div class="featured-year" aria-hidden="true">${esc(F.year)}</div>`;

$("#timelineItems").innerHTML = P.timeline
  .map((t) => `
    <div class="t-item">
      <div class="t-year">${esc(t.year)}</div>
      <div class="t-body">
        <h4>${esc(t.title)}</h4>
        <div class="t-meta"><span>${esc(t.org)}</span><span class="tag">${esc(t.tag)}</span></div>
        <p>${esc(t.desc)}</p>
      </div>
    </div>`)
  .join("");

const icons = { "Công nghệ": "⌘", "Ngoại ngữ": "Aa", "Hoạt động": "✦" };
const cats = ["Tất cả", ...new Set(P.certificates.map((c) => c.category))];
$("#filters").innerHTML = cats
  .map((c, i) => `<button class="filter${i === 0 ? " active" : ""}" data-cat="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}</button>`)
  .join("");
$("#certGrid").innerHTML = P.certificates
  .map((c) => `
    <article class="cert" data-cat="${esc(c.category)}">
      <div>
        <div class="cert-icon" aria-hidden="true">${icons[c.category] || "★"}</div>
        <h4>${esc(c.title)}</h4>
      </div>
      <div class="cert-foot"><span>${esc(c.issuer)}</span><b>${esc(c.year)}</b></div>
    </article>`)
  .join("");

$("#skillList").innerHTML = P.skills
  .map((s) => `
    <div class="skill reveal">
      <div class="skill-head"><span>${esc(s.name)}</span><span>${s.level}%</span></div>
      <div class="skill-bar"><i data-level="${s.level}"></i></div>
    </div>`)
  .join("");

$("#mailBtn").href = `mailto:${P.email}`;
$("#socials").innerHTML = P.socials.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join("");
$("#footer").innerHTML = `<span>© ${new Date().getFullYear()} ${esc(P.name)}. Mọi thành tích đều bắt đầu từ một lần thử.</span><span>${esc(P.location)}</span>`;

// Nav: solid background once the page has scrolled
const nav = $("#nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ============================================================
   2. MOTION
   ============================================================ */
if (reduced) {
  $$("[data-count]").forEach((el) => (el.textContent = el.dataset.count));
  $$(".skill-bar i").forEach((el) => (el.style.transform = `scaleX(${el.dataset.level / 100})`));
  $("#timelineFill").style.transform = "scaleY(1)";
  setupFilters(false);
} else {
  intro();
  scrollEffects();
  revealOnView();
  if (finePointer) interactions();
  setupFilters(true);
}

function intro() {
  // Letters rise from behind a mask — no blur, just position
  animate(".hero-name .char", { y: ["105%", "0%"] }, { delay: stagger(0.05, { startDelay: 0.1 }), duration: 1.1, ease: EASE });
  animate(".nav", { opacity: [0, 1] }, { duration: 0.8, delay: 0.1 });
  animate(".hero-fade", { opacity: [0, 1], y: [16, 0] }, { delay: stagger(0.1, { startDelay: 0.5 }), duration: 0.9, ease: EASE });

  // Medal: a single entrance, then a slow constant rotation (no pulsing)
  animate("#medal", { opacity: [0, 1], scale: [0.85, 1] }, { duration: 1, delay: 0.8, ease: EASE });
  animate("#medal svg", { rotate: 360 }, { duration: 40, repeat: Infinity, ease: "linear" });

  animate("#marquee", { x: ["0%", "-50%"] }, { duration: 40, repeat: Infinity, ease: "linear" });
}

function scrollEffects() {
  scroll(animate("#progress", { scaleX: [0, 1] }, { ease: "linear" }));

  // Gentle hero parallax
  const hero = $(".hero");
  scroll(animate(".hero-name", { y: [0, 80] }, { ease: "linear" }), { target: hero, offset: ["start start", "end start"] });
  scroll(animate("#medal", { y: [0, -60] }, { ease: "linear" }), { target: hero, offset: ["start start", "end start"] });

  // Timeline line draws with scroll
  scroll(animate("#timelineFill", { scaleY: [0, 1] }, { ease: "linear" }), {
    target: $("#timelineWrap"),
    offset: ["start 70%", "end 60%"],
  });

  // Outline year drifts slightly across the featured card
  scroll(animate(".featured-year", { x: [40, -20] }, { ease: "linear" }), { target: $("#featured"), offset: ["start end", "end start"] });
}

function revealOnView() {
  inView(".reveal", (el) => {
    animate(el, { opacity: [0, 1], y: [28, 0] }, { duration: 0.9, ease: EASE });
  }, { amount: 0.3 });

  inView("#statsGrid", (grid) => {
    animate($$(".stat", grid), { opacity: [0, 1], y: [28, 0] }, { delay: stagger(0.08), duration: 0.9, ease: EASE });
    $$("[data-count]", grid).forEach((el, i) => {
      animate(0, Number(el.dataset.count), {
        duration: 1.8,
        delay: 0.15 + i * 0.08,
        ease: EASE,
        onUpdate: (v) => (el.textContent = Math.round(v)),
      });
    });
  }, { amount: 0.4 });

  inView(".t-item", (el) => {
    animate(el, { opacity: [0, 1], y: [24, 0] }, { duration: 0.8, ease: EASE });
  }, { amount: 0.4 });

  inView("#certGrid", (grid) => {
    animate($$(".cert", grid), { opacity: [0, 1], y: [32, 0] }, { delay: stagger(0.07), duration: 0.8, ease: EASE });
  }, { amount: 0.15 });

  inView(".skill-bar", (bar) => {
    const fill = $("i", bar);
    animate(fill, { scaleX: [0, fill.dataset.level / 100] }, { duration: 1.4, ease: EASE, delay: 0.1 });
  }, { amount: 0.8 });
}

function interactions() {
  // Buttons: subtle magnetic pull (max ~6px), tiny press
  $$(".magnetic").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 12;
      const y = ((e.clientY - r.top) / r.height - 0.5) * 8;
      animate(btn, { x, y }, SOFT);
    });
    btn.addEventListener("pointerleave", () => animate(btn, { x: 0, y: 0, scale: 1 }, SOFT));
    btn.addEventListener("pointerdown", () => animate(btn, { scale: 0.97 }, SOFT));
    btn.addEventListener("pointerup", () => animate(btn, { scale: 1 }, SOFT));
  });

  // Certificate cards: lift a few pixels
  $$(".cert").forEach((card) => {
    card.addEventListener("pointerenter", () => animate(card, { y: -6 }, SOFT));
    card.addEventListener("pointerleave", () => animate(card, { y: 0 }, SOFT));
  });
}

function setupFilters(withMotion) {
  const buttons = $$(".filter");
  const cards = $$(".cert");
  let busy = false;

  buttons.forEach((btn) =>
    btn.addEventListener("click", async () => {
      if (busy || btn.classList.contains("active")) return;
      busy = true;
      buttons.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-pressed", b === btn);
      });
      const cat = btn.dataset.cat;
      const show = (c) => cat === "Tất cả" || c.dataset.cat === cat;

      if (withMotion) {
        const visible = cards.filter((c) => c.style.display !== "none");
        await animate(visible, { opacity: 0, y: 12 }, { duration: 0.2, ease: "easeIn" });
      }
      cards.forEach((c) => (c.style.display = show(c) ? "" : "none"));
      if (withMotion) {
        animate(cards.filter(show), { opacity: [0, 1], y: [20, 0] }, { delay: stagger(0.05), duration: 0.6, ease: EASE });
      }
      busy = false;
    })
  );
}

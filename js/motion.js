// Hiệu ứng Motion — module, tải SAU khi nội dung đã hiện (dùng chung biến toàn cục của main.js)
const M = await import("https://cdn.jsdelivr.net/npm/motion@12/+esm").catch(() => null);
if (!M) noMotion();
else {
  motion = M;
  const { scroll, inView, stagger } = M;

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
    if (!a || reduced) return;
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

  if (reduced) {
    showFinalState();
  } else {
    animate(".hero-in", { opacity: [0, 1], y: [16, 0] }, { delay: stagger(0.08, { startDelay: 0.05 + introDelay }), duration: 0.7, ease: EASE });
    animate(".shape", { scale: [0.6, 1], opacity: [0, 1] }, { delay: stagger(0.1, { startDelay: 0.4 + introDelay }), duration: 0.8, ease: EASE });
    animate(".recent li", { opacity: [0, 1], x: [12, 0] }, { delay: stagger(0.08, { startDelay: 0.6 + introDelay }), duration: 0.6, ease: EASE });
    animate(".hero .shape-ink", { y: [0, -8, 0] }, { duration: 6, repeat: Infinity, ease: "easeInOut" });
    animate(".hero .shape-accent", { y: [0, 8, 0] }, { duration: 7, repeat: Infinity, ease: "easeInOut" });

    scroll(animate("#progress", { scaleX: [0, 1] }, { ease: "linear" }));
    // Timeline tự vẽ (dùng callback vì #tFill được tạo lại khi đổi ngôn ngữ)
    if (P.timeline.length) scroll((p) => { const f = $("#tFill"); if (f && animating()) f.style.transform = `scaleY(${p})`; },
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
}

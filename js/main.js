/* main: الهيدر، القائمة، الظهور عند التمرير، المقص، المؤشر */
(function () {
  var $ = function (q) { return document.querySelector(q); }, $$ = function (q) { return Array.from(document.querySelectorAll(q)); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  I18n.init();

  // Header: يبقى صلب بعد التمرير
  var header = $("#header");
  function onScroll() { header.classList.toggle("is-solid", scrollY > 40); scissors(); }

  // قائمة الموبايل
  var burger = $("#burger"), nav = $("#nav");
  function closeNav() { nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; }
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open)); document.body.style.overflow = open ? "hidden" : "";
  });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) closeNav(); });
  addEventListener("keydown", function (e) { if (e.key === "Escape") closeNav(); });

  // مقص الـ Hero بيفتح مع التمرير
  var blades = $$(".hero__scissors g");
  function scissors() {
    if (reduce || !blades.length) return;
    var a = 4 + Math.min(scrollY / 500, 1) * 22;
    blades[0].style.transform = "rotate(-" + a + "deg)"; blades[1].style.transform = "rotate(" + a + "deg)";
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Reveal عند الظهور
  document.documentElement.classList.add("js");
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  $$(".reveal:not(.is-in)").forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 90 + "ms"; io.observe(el); });

  // مؤشر مخصص + زراير مغناطيسية (ديسكتوب فقط)
  if (!reduce && matchMedia("(hover: hover)").matches) {
    var c = $(".cursor"), x = 0, y = 0, cx = 0, cy = 0;
    addEventListener("pointermove", function (e) { x = e.clientX; y = e.clientY; });
    (function loop() { cx += (x - cx) * 0.18; cy += (y - cy) * 0.18; c.style.transform = "translate(" + cx + "px," + cy + "px)"; requestAnimationFrame(loop); })();
    document.addEventListener("pointerover", function (e) { c.classList.toggle("is-big", !!e.target.closest("a,button,.svc")); });
    $$(".magnetic").forEach(function (m) {
      m.addEventListener("pointermove", function (e) { var r = m.getBoundingClientRect(); m.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * 0.25 + "px," + (e.clientY - r.top - r.height / 2) * 0.35 + "px)"; });
      m.addEventListener("pointerleave", function () { m.style.transform = ""; });
    });
  }

  $("#year").textContent = new Date().getFullYear();
})();

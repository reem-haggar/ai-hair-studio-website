/* gallery: lightbox بـ <dialog> (Esc بيقفل تلقائي) + الأسهم */
(function () {
  var items = [], idx = 0;
  var dlg = document.getElementById("lightbox"), img = document.getElementById("lb-img");

  function show(i) {
    idx = (i + items.length) % items.length;
    img.onerror = function () { img.onerror = null; img.src = items[idx].fallback; };
    img.src = items[idx].src; img.alt = I18n.t("alt_photo") + " " + (idx + 1);
    document.getElementById("lb-cap").textContent = (idx + 1) + " / " + items.length;
  }
  document.getElementById("gallery-grid").addEventListener("click", function (e) {
    var b = e.target.closest(".gallery__item"); if (!b) return;
    show(+b.dataset.index); dlg.showModal();
  });
  document.getElementById("lb-prev").addEventListener("click", function () { show(idx - 1); });
  document.getElementById("lb-next").addEventListener("click", function () { show(idx + 1); });
  document.getElementById("lb-close").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("keydown", function (e) {
    var rtl = document.documentElement.dir === "rtl";
    if (e.key === "ArrowRight") show(idx + (rtl ? -1 : 1));
    if (e.key === "ArrowLeft") show(idx + (rtl ? 1 : -1));
  });
  window.Gallery = { set: function (list) { items = list; } };
})();

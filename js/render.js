/* render: يرسم الخدمات والمعرض والعنوان والمواعيد من ملف الداتا */
(function () {
  var S = window.SITE;
  var live = S.mode === "live", dev = S.mode === "dev";
  var show = function (confirmed) { return !live || confirmed; };

  function sampleTag() {
    var s = document.createElement("span"); s.className = "sample"; s.textContent = I18n.t("sample"); return s;
  }
  function tagIfSample(el, confirmed) { if (dev && !confirmed) el.append(sampleTag()); }

  // صورة تظهر؟ dev: كله | demo: ستوك وحقيقي | live: حقيقي فقط
  function imageVisible(img) {
    if (dev) return true;
    if (S.mode === "demo") return img.status !== "placeholder";
    return img.status === "real";
  }
  function imageUrl(img) {
    if (img.pexels && img.status !== "real") {
      return "https://images.pexels.com/photos/" + img.pexels + "/pexels-photo-" + img.pexels + ".jpeg?auto=compress&cs=tinysrgb&fit=crop&w=" + img.w + "&h=" + img.h;
    }
    return img.src;
  }
  function makeImg(img, alt) {
    var im = document.createElement("img");
    im.src = imageUrl(img); im.width = img.w; im.height = img.h; im.loading = "lazy"; im.alt = alt;
    im.onerror = function () { im.onerror = null; im.src = img.src; };   // لو صورة الإنترنت فشلت نرجع للمحلي
    return im;
  }

  function visibleServices() { return S.services.filter(function (s) { return show(s.nameConfirmed); }); }

  function renderServices() {
    var box = document.getElementById("services-list"); box.innerHTML = "";
    visibleServices().forEach(function (s, i) {
      var el = document.createElement("article"); el.className = "svc reveal is-in";
      var top = document.createElement("div");
      var no = document.createElement("span"); no.className = "svc__no"; no.textContent = String(i + 1).padStart(2, "0");
      var h = document.createElement("h3"); h.textContent = I18n.t("sv_" + s.id);
      top.append(no, h);
      if (show(s.minutesConfirmed)) {
        var m = document.createElement("p"); m.className = "svc__meta"; m.textContent = s.minutes + " " + I18n.t("minutes");
        tagIfSample(m, s.minutesConfirmed); top.append(m);
      }
      var p = document.createElement("p"); p.className = "svc__price";
      if (show(s.priceConfirmed)) { p.textContent = I18n.t("egp") + " " + s.price; tagIfSample(p, s.priceConfirmed); }
      else p.textContent = I18n.t("price_wa");
      el.append(top, p); box.append(el);
    });
  }

  function renderGallery() {
    var items = S.gallery.filter(imageVisible), grid = document.getElementById("gallery-grid");
    document.getElementById("gallery").hidden = items.length === 0;
    grid.innerHTML = "";
    items.forEach(function (g, i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "gallery__item reveal is-in"; b.dataset.index = i;
      b.setAttribute("aria-label", I18n.t("alt_photo") + " " + (i + 1));
      b.append(makeImg(g, I18n.t("alt_photo") + " " + (i + 1))); grid.append(b);
    });
    window.Gallery && Gallery.set(items.map(function (g) { return { src: imageUrl(g), fallback: g.src }; }));
  }

  function renderStudioImage() {
    var f = document.getElementById("studio-photo"), img = S.studioImage, ok = imageVisible(img);
    f.hidden = !ok; f.parentElement.classList.toggle("studio--solo", !ok);
    if (!ok) return;
    f.innerHTML = ""; f.append(makeImg(img, I18n.t("alt_photo")));
  }

  function renderVisit() {
    var A = S.address, H = S.hours, box = document.getElementById("visit-info"); box.innerHTML = "";
    var addrOk = show(A.confirmed), hoursOk = show(H.confirmed);
    if (addrOk) {
      var l = document.createElement("p"); l.className = "label"; l.textContent = I18n.t("addr");
      var p = document.createElement("p"); p.textContent = I18n.t("addr_text");
      var n = document.createElement("p"); n.className = "label"; n.style.marginTop = "8px"; n.style.textTransform = "none"; n.style.letterSpacing = "0"; n.textContent = A.mapsUrl ? "" : I18n.t("addr_pin");
      box.append(l, p, n);
    }
    if (hoursOk) {
      var l2 = document.createElement("p"); l2.className = "label"; l2.style.marginTop = "24px"; l2.textContent = I18n.t("hours"); tagIfSample(l2, H.confirmed);
      var ul = document.createElement("ul"); ul.className = "hours";
      var fmt = new Intl.DateTimeFormat(document.documentElement.lang, { weekday: "long" });
      for (var d = 0; d < 7; d++) {
        var li = document.createElement("li"), w = H.week[d];
        var a = document.createElement("span"); a.textContent = fmt.format(new Date(2024, 0, 7 + d));   // 7 يناير 2024 = أحد
        var b = document.createElement("span"); b.textContent = w ? w[0] + " – " + w[1] : "—";
        li.append(a, b); ul.append(li);
      }
      box.append(l2, ul);
    }
    if (!addrOk && !hoursOk) { var q = document.createElement("p"); q.textContent = I18n.t("soon_addr"); box.append(q); }
    var dir = document.getElementById("directions"); dir.hidden = !(addrOk && A.mapsUrl); dir.href = A.mapsUrl || "#";
  }

  function renderBarbers() {
    var sec = document.getElementById("barbers"), list = S.barbers.filter(function (b) { return b.confirmed; });
    sec.hidden = list.length === 0; if (!list.length) return;
    var box = document.getElementById("barbers-list"); box.innerHTML = "";
    list.forEach(function (b) {
      var c = document.createElement("article"); c.className = "svc"; var h = document.createElement("h3"); h.textContent = b.name;
      var r = document.createElement("p"); r.textContent = b.role; c.append(h, r); box.append(c);
    });
  }

  function renderBadge() {
    var n = document.getElementById("dev-note");
    n.hidden = !(dev || (S.mode === "demo" && S.previewBadge));
    n.textContent = I18n.t(dev ? "dev_note" : "preview_note");
  }

  function all() { renderServices(); renderGallery(); renderStudioImage(); renderVisit(); renderBarbers(); renderBadge(); }
  document.addEventListener("langchange", all);

  // أرقام التواصل والروابط (من ملف الداتا)
  var B = S.business, wa = "https://wa.me/" + B.whatsapp;
  document.querySelectorAll("[data-wa]").forEach(function (a) { a.href = wa; });
  document.querySelectorAll("[data-tel]").forEach(function (a) { a.href = "tel:" + B.phone; });
  document.querySelectorAll("[data-social]").forEach(function (a) { a.href = S.social[a.dataset.social]; });
  document.querySelectorAll("[data-phone-text]").forEach(function (a) { a.textContent = B.phoneDisplay; });

  window.Render = { visibleServices: visibleServices };
})();

/* i18n: تبديل اللغة، الاتجاه RTL، حفظ الاختيار، واقتراح لغة المتصفح */
(function () {
  var LANGS = ["en", "de", "ru", "it", "ar"];
  var current = 0;

  function t(key, vars) {
    var row = window.I18N[key] || [];
    var v = row[current] != null ? row[current] : (row[0] != null ? row[0] : key);
    if (vars) for (var k in vars) v = v.split("{" + k + "}").join(vars[k]);
    return v;
  }

  function apply() {
    var html = document.documentElement;
    html.lang = LANGS[current];
    html.dir = LANGS[current] === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-label]").forEach(function (el) { el.setAttribute("aria-label", t(el.dataset.i18nLabel)); });
    document.title = t("meta_title");
    [["meta[name=description]", "meta_desc"], ["meta[property='og:title']", "meta_title"], ["meta[property='og:description']", "meta_desc"]].forEach(function (p) {
      var m = document.querySelector(p[0]); if (m) m.setAttribute("content", t(p[1]));
    });
    document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === LANGS[current])); });
    document.dispatchEvent(new CustomEvent("langchange"));
  }

  function set(code, remember) {
    var i = LANGS.indexOf(code); if (i < 0) return;
    current = i;
    if (remember !== false) { try { localStorage.setItem("lang", code); } catch (e) {} }
    apply();
  }

  function suggestFromBrowser() {
    var bar = document.getElementById("suggest");
    var code = (navigator.language || "en").slice(0, 2).toLowerCase();
    try { if (sessionStorage.getItem("suggest-dismissed")) return; } catch (e) {}
    if (!bar || code === "en" || LANGS.indexOf(code) < 0) return;
    var btn = bar.querySelector(".btn"), idx = LANGS.indexOf(code);
    btn.textContent = window.I18N.suggest[idx];
    btn.onclick = function () { set(code); bar.hidden = true; };
    bar.querySelector("button[data-close]").onclick = function () { bar.hidden = true; try { sessionStorage.setItem("suggest-dismissed", "1"); } catch (e) {} };
    bar.hidden = false;
  }

  function init() {
    document.querySelectorAll(".lang button").forEach(function (b) { b.addEventListener("click", function () { set(b.dataset.lang); }); });
    var saved = null; try { saved = localStorage.getItem("lang"); } catch (e) {}
    set(saved || "en", false);
    if (!saved) suggestFromBrowser();
  }

  window.I18n = { t: t, set: set, init: init, get code() { return LANGS[current]; } };
})();

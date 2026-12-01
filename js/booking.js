/* booking: ويزارد 4 خطوات، النتيجة رسالة واتساب جاهزة (طلب حجز، مش تأكيد) */
(function () {
  var S = window.SITE, step = 1, TOTAL = 4;
  var state = { service: "", date: "", time: "", name: "", note: "" };
  var $ = function (id) { return document.getElementById(id); };
  var form = $("wizard");

  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function hoursKnown() { return S.mode !== "live" || S.hours.confirmed; }
  function dayHours(dateStr) {
    if (!hoursKnown() || !dateStr) return undefined;
    var d = new Date(dateStr + "T12:00:00"); return S.hours.week[d.getDay()];
  }

  function chip(label, pressed, onClick) {
    var b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.textContent = label;
    b.setAttribute("aria-pressed", String(pressed)); b.addEventListener("click", onClick); return b;
  }

  function renderServices() {
    var box = $("svc-options"); box.innerHTML = "";
    Render.visibleServices().forEach(function (s) {
      box.append(chip(I18n.t("sv_" + s.id), state.service === s.id, function () { state.service = s.id; renderServices(); }));
    });
  }

  function slots() {
    var h = dayHours(state.date);
    if (h) {
      var out = [], a = parseInt(h[0], 10), b = parseInt(h[1], 10);
      for (var x = a; x < b; x++) out.push({ v: String(x).padStart(2, "0") + ":00", l: String(x).padStart(2, "0") + ":00" });
      return out;
    }
    return ["morning", "afternoon", "evening"].map(function (k) { return { v: k, l: I18n.t("t_" + k) }; });
  }

  function renderTimes() {
    var box = $("time-options"); box.innerHTML = "";
    slots().forEach(function (s) {
      box.append(chip(s.l, state.time === s.v, function () { state.time = s.v; renderTimes(); }));
    });
  }

  function timeLabel() { var s = slots().filter(function (x) { return x.v === state.time; })[0]; return s ? s.l : state.time; }

  function message() {
    var svc = I18n.t("sv_" + state.service);
    var date = new Date(state.date + "T12:00:00").toLocaleDateString(document.documentElement.lang, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    var note = state.note ? "\n" + I18n.t("msg_note") + ": " + state.note : "";
    return I18n.t("msg", { s: svc, d: date, t: timeLabel(), n: state.name, note: note });
  }

  function validate(n) {
    if (n === 1 && !state.service) return "err_service";
    if (n === 2) {
      var min = iso(new Date()), max = new Date(); max.setDate(max.getDate() + S.booking.maxDaysAhead);
      if (!state.date || state.date < min || state.date > iso(max)) return "err_date";
      if (hoursKnown() && !dayHours(state.date)) return "err_closed";
    }
    if (n === 3 && !state.time) return "err_time";
    if (n === 4 && !state.name.trim()) return "err_name";
    return "";
  }

  function go(n) {
    step = n;
    form.querySelectorAll(".step").forEach(function (el) { el.classList.toggle("on", +el.dataset.step === n); });
    document.querySelectorAll("#progress i").forEach(function (el, i) { el.classList.toggle("on", i < n); });
    $("step-label").textContent = I18n.t("step_of", { a: n, b: TOTAL }) + " · " + I18n.t("st" + n);
    $("w-back").hidden = n === 1;
    $("w-next").hidden = n === TOTAL; $("w-send").hidden = n !== TOTAL;
    $("w-error").textContent = "";
    if (n === 3) renderTimes();
    if (n === TOTAL) $("summary").innerHTML = "";
  }

  function summary() {
    var box = $("summary"); box.innerHTML = "";
    [["st1", I18n.t("sv_" + state.service)], ["st2", state.date], ["st3", timeLabel()]].forEach(function (r) {
      var p = document.createElement("div"); p.textContent = I18n.t(r[0]) + ": " + r[1]; box.append(p);
    });
  }

  $("w-next").addEventListener("click", function () {
    var e = validate(step); if (e) { $("w-error").textContent = I18n.t(e); return; }
    if (step === 3) { go(4); summary(); return; } go(step + 1);
  });
  $("w-back").addEventListener("click", function () { go(step - 1); });
  $("date").addEventListener("change", function (e) { state.date = e.target.value; state.time = ""; });
  $("name").addEventListener("input", function (e) { state.name = e.target.value; });
  $("note").addEventListener("input", function (e) { state.note = e.target.value; });

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var e = validate(4); if (e) { $("w-error").textContent = I18n.t(e); return; }
    var url = "https://wa.me/" + S.business.whatsapp + "?text=" + encodeURIComponent(message());
    window.open(url, "_blank", "noopener");
  });

  var d = new Date(); $("date").min = iso(d);
  var mx = new Date(); mx.setDate(mx.getDate() + S.booking.maxDaysAhead); $("date").max = iso(mx);

  document.addEventListener("langchange", function () { renderServices(); if (step === 3) renderTimes(); go(step); if (step === 4) summary(); });
  window.Booking = { message: message, state: state };
})();

/* Murugesan Consulting Desk — Floating Corner Live Notification Pill (v1.40) */
(function () {
  if (window._mjDeskFloatingPillLoaded) return;
  window._mjDeskFloatingPillLoaded = true;

  var SESS_HIDE_KEY = "MJ_DESK_FLOAT_HIDE_SESS_V140";
  var isMaster = location.pathname.indexOf("desk-master") !== -1 || !!document.getElementById("tab-orders");

  function _esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function _getDeskAlert() {
    var kpiText = "";
    if (isMaster) {
      var revEl = document.getElementById("kpiReview") || document.getElementById("kpiPending") || document.getElementById("badgeReviewCount");
      var cnt = revEl ? (parseInt(revEl.textContent || "0", 10) || 0) : 0;
      if (cnt > 0) return { icon: "🔔", title: "சரிபார்ப்பு / நிலுவை: " + cnt, sub: "தட்டி ஆர்டர்களைப் பார்க்கவும்" };
      return { icon: "📋", title: "Consulting Desk Live", sub: "ஆர்டர்கள் & அறிவிப்புகள்" };
    } else {
      var pendEl = document.getElementById("kpiPending") || document.getElementById("kpiAssigned");
      var pcnt = pendEl ? (parseInt(pendEl.textContent || "0", 10) || 0) : 0;
      if (pcnt > 0) return { icon: "🆕", title: "புதிய ஆர்டர்கள்: " + pcnt, sub: "தட்டி ஆர்டரை ஏற்கவும்" };
      return { icon: "🔔", title: "ஜோதிடர் Desk Live", sub: "புதிய ஆர்டர் அலர்ட் ON" };
    }
  }

  window.mjDeskDismissFloatPill = function (ev) {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    try { sessionStorage.setItem(SESS_HIDE_KEY, "1"); } catch (e) {}
    var el = document.getElementById("mjDeskFloatPillV140");
    if (el) el.remove();
  };

  window.mjDeskClickFloatPill = function () {
    if (isMaster && typeof window.switchTab === "function") {
      try { window.switchTab("orders"); } catch (e) {}
    }
    var list = document.getElementById("ordersList") || document.getElementById("astroOrdersList") || document.getElementById("tab-orders");
    if (list && list.scrollIntoView) list.scrollIntoView({ behavior: "smooth", block: "start" });
    if (window.mjNotify && typeof window.mjNotify.requestPermission === "function" && typeof Notification !== "undefined" && Notification.permission === "default") {
      window.mjNotify.requestPermission();
    }
  };

  function _renderDeskFloat() {
    try { if (sessionStorage.getItem(SESS_HIDE_KEY) === "1") return; } catch (e) {}
    var info = _getDeskAlert();
    var old = document.getElementById("mjDeskFloatPillV140");
    var sig = info.title + "|" + info.sub;
    if (old && old.getAttribute("data-sig") === sig) return;
    if (old) old.remove();

    var dock = document.createElement("div");
    dock.id = "mjDeskFloatPillV140";
    dock.setAttribute("data-sig", sig);
    dock.style.cssText = "position:fixed;right:14px;bottom:22px;z-index:99980;max-width:255px;";
    dock.innerHTML = ''
      + '<div onclick="window.mjDeskClickFloatPill()" style="background:linear-gradient(135deg,#4a0b18 0%,#7c1d2e 100%);color:#fff;border:2px solid #fbbf24;border-radius:9999px;padding:8px 12px;box-shadow:0 10px 25px rgba(0,0,0,0.34);display:flex;align-items:center;gap:8px;cursor:pointer;">'
      + '  <span style="font-size:18px;line-height:1;">' + info.icon + '</span>'
      + '  <div style="min-width:0;flex:1;text-align:left;line-height:1.2;">'
      + '    <div style="font-size:11px;font-weight:900;color:#fde68a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + _esc(info.title) + '</div>'
      + '    <div style="font-size:10px;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + _esc(info.sub) + '</div>'
      + '  </div>'
      + '  <button type="button" aria-label="Close" onclick="window.mjDeskDismissFloatPill(event)" style="width:22px;height:22px;border-radius:9999px;background:rgba(255,255,255,0.22);color:#fff;font-size:11px;font-weight:900;border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;">✕</button>'
      + '</div>';
    document.body.appendChild(dock);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(_renderDeskFloat, 1200); setInterval(_renderDeskFloat, 3000); });
  } else {
    setTimeout(_renderDeskFloat, 1200); setInterval(_renderDeskFloat, 3000);
  }
})();

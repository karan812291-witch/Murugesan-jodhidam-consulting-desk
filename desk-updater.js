/* ============================================================================
   Murugesan Consulting Desk — Clean Version-Checked Live Updater (v1.31)
   Shows "🔄 புதுப்பி (Update)" ONLY when GitHub version.json > local APP_VERSION
   ============================================================================ */
(function () {
  if (window.mjDeskUpdater) return;
  const LOCAL_VER = "v1.31";

  function ensureUpdateBar(newVer) {
    let bar = document.getElementById('mjDeskUpdateBar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'mjDeskUpdateBar';
      bar.style.cssText = 'position:fixed;left:12px;right:12px;bottom:76px;z-index:99970;max-width:480px;margin:0 auto;background:linear-gradient(135deg,#0F172A,#1E293B);color:#FBF8F4;border:2px solid #F59E0B;border-radius:16px;padding:11px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;box-shadow:0 12px 32px rgba(0,0,0,0.4);font-family:"Noto Sans Tamil","Inter",sans-serif;';
      document.body.appendChild(bar);
    }
    bar.innerHTML = ''
      + '<div style="font-size:12.5px;font-weight:800;line-height:1.4;">✨ புதிய பதிப்பு (<span style="color:#FDE68A;">' + newVer + '</span>) தயார்!<div style="font-size:11px;font-weight:600;color:#CBD5E1;">புதிய வசதிகளைப் பெற புதுப்பிக்கவும்.</div></div>'
      + '<button type="button" id="btnMjDeskApplyUpd" onclick="mjDeskUpdater.applyUpdate()" style="padding:8px 14px;border-radius:10px;border:none;background:linear-gradient(135deg,#F59E0B,#D97706);color:#1E293B;font-size:12.5px;font-weight:900;cursor:pointer;white-space:nowrap;flex-shrink:0;">🔄 புதுப்பி</button>';
    bar.style.display = 'flex';
  }

  async function checkForUpdate() {
    try {
      const res = await fetch('./version.json?t=' + Date.now(), { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.version && String(data.version).trim() !== LOCAL_VER) {
        ensureUpdateBar(String(data.version).trim());
      }
    } catch (e) {}
  }

  async function applyUpdate() {
    const btn = document.getElementById('btnMjDeskApplyUpd');
    if (btn) { btn.disabled = true; btn.textContent = '⏳ புதுப்பிக்கிறது...'; }
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map(k => caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map(r => r.update().catch(() => {})));
      }
    } catch (e) {}
    location.reload();
  }

  window.addEventListener('load', () => setTimeout(checkForUpdate, 1800));
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') checkForUpdate();
  });

  window.mjDeskUpdater = { LOCAL_VER, checkForUpdate, applyUpdate };
})();

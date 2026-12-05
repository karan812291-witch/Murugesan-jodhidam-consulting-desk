/* ============================================================================
   Murugesan Consulting Desk — Real-Time Mobile System Notifications & Chime
   v1.13 (Auto-Prompt on First Tap + 2-Step Android Unblock Guide + Chime)
   ============================================================================ */
(function () {
  if (window.mjNotify) return;

  function playChime() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const now = ctx.currentTime;
      [660, 880].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.14);
        gain.gain.setValueAtTime(0.001, now + i * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.16, now + i * 0.14 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.14 + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.14);
        osc.stop(now + i * 0.14 + 0.28);
      });
    } catch (e) {}
  }

  function showUnblockGuideModal() {
    let m = document.getElementById('mjDeskNotifGuideModal');
    if (!m) {
      m = document.createElement('div');
      m.id = 'mjDeskNotifGuideModal';
      m.style.cssText = 'position:fixed;inset:0;z-index:99980;background:rgba(15,23,42,0.72);display:flex;align-items:center;justify-content:center;padding:18px;font-family:"Noto Sans Tamil","Inter",sans-serif;';
      m.innerHTML = `
        <div style="width:100%;max-width:400px;background:#fff;border-radius:20px;overflow:hidden;border:2px solid #F59E0B;box-shadow:0 20px 50px rgba(0,0,0,0.4);">
          <div style="background:#5C0B1B;color:#FDE68A;padding:14px 16px;display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:14.5px;">🔔 Notification ON செய்யும் 2 எளிய படிகள்</strong>
            <button type="button" onclick="document.getElementById('mjDeskNotifGuideModal').style.display='none'" style="background:rgba(255,255,255,0.18);color:#fff;border:none;width:30px;height:30px;border-radius:50%;font-size:16px;cursor:pointer;">×</button>
          </div>
          <div style="padding:16px;font-size:13px;color:#1E293B;line-height:1.7;">
            <p style="margin-bottom:10px;">உங்கள் மொபைலில் இந்த ஆப்-க்கான Notification தற்போது <strong>OFF</strong> நிலையில் உள்ளது. 5 வினாடியில் ON செய்யலாம்:</p>
            <ol style="padding-left:20px;font-weight:700;margin-bottom:14px;">
              <li>உங்கள் போன் Home Screen-இல் உள்ள இந்த ஆப் ஐகானை <strong>அழுத்திப் பிடியுங்கள் (Long Press)</strong>.</li>
              <li><strong>App Info (ℹ️) → Notifications → Allow Notifications (ON)</strong> கொடுங்கள்.</li>
            </ol>
            <button type="button" onclick="document.getElementById('mjDeskNotifGuideModal').style.display='none';mjNotify.requestPermission();" style="width:100%;padding:11px;border-radius:12px;border:none;background:#047857;color:#fff;font-size:13.5px;font-weight:800;cursor:pointer;">🔄 ON செய்துவிட்டேன் — மீண்டும் சரிபார்</button>
          </div>
        </div>`;
      document.body.appendChild(m);
    } else {
      m.style.display = 'flex';
    }
  }

  async function requestPermission() {
    if (!('Notification' in window)) {
      if (typeof showToast === 'function') showToast('இந்த சாதனத்தில் Notification ஆதரவில்லை.');
      return 'unsupported';
    }
    if (Notification.permission === 'denied') {
      showUnblockGuideModal();
      return 'denied';
    }
    try {
      const perm = await Notification.requestPermission();
      updateBanner();
      if (perm === 'granted') {
        send('🔔 அறிவிப்புகள் இயக்கப்பட்டது!', 'புதிய ஆர்டர்கள் மற்றும் பலன் புதுப்பிப்புகள் உடனுக்குடன் உங்கள் போனில் வரும்.', './icon-192.png', 'mj-test-ok');
      } else if (perm === 'denied') {
        showUnblockGuideModal();
      }
      return perm;
    } catch (e) {
      showUnblockGuideModal();
      return 'denied';
    }
  }

  async function send(title, body, icon, tag) {
    playChime();
    try { if (navigator.vibrate) navigator.vibrate([140, 60, 140]); } catch (e) {}
    if (typeof showToast === 'function') showToast(title + ' — ' + body);

    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const opts = {
      body: body || '',
      icon: icon || './icon-192.png',
      badge: icon || './icon-192.png',
      tag: tag || ('mj-' + Date.now()),
      renotify: true,
      vibrate: [140, 60, 140]
    };
    try {
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.ready;
        if (reg && reg.showNotification) {
          await reg.showNotification(title, opts);
          return;
        }
      }
      new Notification(title, opts);
    } catch (e) {
      try { new Notification(title, opts); } catch (e2) {}
    }
  }

  function updateBanner() {
    const b = document.getElementById('mjNotifyPermBanner');
    if (!b) return;
    if (!('Notification' in window) || Notification.permission === 'granted') {
      b.style.display = 'none';
    } else {
      b.style.display = 'flex';
    }
  }

  // Auto-prompt once cleanly on first user tap if permission is still 'default'
  function bindAutoPromptOnce() {
    if (!('Notification' in window) || Notification.permission !== 'default') return;
    const onceHandler = function () {
      document.removeEventListener('click', onceHandler, true);
      if (Notification.permission === 'default') {
        Notification.requestPermission().then(() => updateBanner()).catch(() => {});
      }
    };
    document.addEventListener('click', onceHandler, true);
  }

  window.addEventListener('load', () => {
    setTimeout(() => {
      updateBanner();
      bindAutoPromptOnce();
    }, 600);
  });


  const MJ_VAPID_KEY = "BO6-zdnw8yCMMU2-LVfX4vBMD11U7Ii5jVOnENbHKvSUF-wRuUwXmztUIMwr_Kf_td2fCfeqNGLsvtlz4k-jljI";
  const MJ_PUSH_WORKER = "https://murugesan-razorpay-worker.karan812291.workers.dev";

  async function registerFcm(role, userId, app) {
    try {
      if (!('Notification' in window) || Notification.permission !== 'granted') return;
      if (typeof firebase === 'undefined' || !firebase.messaging) return;
      const reg = await navigator.serviceWorker.register('./firebase-messaging-sw.js', { scope: './firebase-cloud-messaging-push-scope' });
      const messaging = firebase.messaging();
      const token = await messaging.getToken({ vapidKey: MJ_VAPID_KEY, serviceWorkerRegistration: reg });
      if (token && userId) {
        await fetch(MJ_PUSH_WORKER + '/push/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token, role, userId: String(userId), app: app || 'desk' })
        });
      }
    } catch (e) {
      console.warn('[MJ FCM Desk]', e && e.message ? e.message : e);
    }
  }

  function pushRemote(opts) {
    try {
      fetch(MJ_PUSH_WORKER + '/push/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(opts || {})
      }).catch(() => {});
    } catch (e) {}
  }

  window.mjNotify = {
    requestPermission,
    send,
    updateBanner,
    playChime,
    showUnblockGuideModal,
    registerFcm,
    pushRemote
  };
})();

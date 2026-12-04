/* ============================================================================
   Murugesan Consulting Desk — Real-Time Mobile System Notifications & Chime
   v1.10 (Service Worker showNotification + Web Audio Chime + Vibration)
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

  async function requestPermission() {
    if (!('Notification' in window)) {
      if (typeof showToast === 'function') showToast('இந்த சாதனத்தில் Browser Notification ஆதரவில்லை.');
      return 'unsupported';
    }
    try {
      const perm = await Notification.requestPermission();
      updateBanner();
      if (perm === 'granted') {
        send('🔔 அறிவிப்புகள் இயக்கப்பட்டது!', 'புதிய ஆர்டர்கள் மற்றும் பலன் புதுப்பிப்புகள் உடனுக்குடன் உங்கள் போனில் வரும்.', './icon-192.png', 'mj-test-ok');
      } else if (typeof showToast === 'function') {
        showToast('Notification அனுமதி மறுக்கப்பட்டது — Phone Settings → Apps → Notifications-இல் ON செய்யவும்.');
      }
      return perm;
    } catch (e) {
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

  window.addEventListener('load', () => setTimeout(updateBanner, 600));

  window.mjNotify = {
    requestPermission,
    send,
    updateBanner,
    playChime
  };
})();

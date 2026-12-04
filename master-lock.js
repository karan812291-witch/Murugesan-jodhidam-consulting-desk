/* ============================================================================
   Murugesan Consulting Desk — Owner App Lock (4-Digit PIN + Biometric/Fingerprint)
   v1.6 Enterprise Security Module (WebAuthn Platform Authenticator + SHA-256 PIN)
   ============================================================================ */
(function () {
  if (window.mjMasterLock) return;

  const CFG_KEY = 'mj_desk_master_lock_cfg_v1';
  let isLocked = false;
  let pinBuf = '';

  function getCfg() {
    try {
      return JSON.parse(localStorage.getItem(CFG_KEY) || 'null') || { enabled: false, pinHash: '', bioEnabled: false, bioCredId: '' };
    } catch (e) {
      return { enabled: false, pinHash: '', bioEnabled: false, bioCredId: '' };
    }
  }

  function saveCfg(cfg) {
    localStorage.setItem(CFG_KEY, JSON.stringify(cfg));
  }

  async function sha256(str) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('mj_lock_' + str));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  function b64Encode(buf) {
    return btoa(String.fromCharCode(...new Uint8Array(buf)));
  }

  function b64Decode(str) {
    const bin = atob(str);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return arr.buffer;
  }

  function ensureLockOverlay() {
    let ov = document.getElementById('mjMasterLockOverlay');
    if (ov) return ov;
    ov = document.createElement('div');
    ov.id = 'mjMasterLockOverlay';
    ov.style.cssText = 'position:fixed;inset:0;z-index:99990;background:linear-gradient(160deg,#3D0611 0%,#5C0B1B 50%,#1E293B 100%);color:#FBF8F4;display:none;flex-direction:column;align-items:center;justify-content:center;padding:24px;font-family:"Noto Sans Tamil","Inter",sans-serif;';
    ov.innerHTML = `
      <img src="./icon-master-192.png" alt="Logo" style="width:74px;height:74px;border-radius:50%;border:3px solid #F59E0B;margin-bottom:12px;background:#fff;" />
      <h2 style="font-size:19px;font-weight:800;margin:0;">🔒 உரிமையாளர் பூட்டு</h2>
      <p style="font-size:12.5px;color:#FDE68A;margin:6px 0 18px;">4 இலக்க PIN அல்லது கைரேகை மூலம் திறக்கவும்</p>
      <div id="mjLockDots" style="display:flex;gap:14px;margin-bottom:14px;">
        <span class="mj-dot"></span><span class="mj-dot"></span><span class="mj-dot"></span><span class="mj-dot"></span>
      </div>
      <div id="mjLockErr" style="color:#FCA5A5;font-size:12.5px;font-weight:700;min-height:18px;margin-bottom:12px;"></div>
      <div style="display:grid;grid-template-columns:repeat(3,72px);gap:12px;">
        ${[1,2,3,4,5,6,7,8,9].map(n => `<button type="button" onclick="mjMasterLock.key(${n})" style="height:56px;border-radius:16px;border:1px solid rgba(255,255,255,0.22);background:rgba(255,255,255,0.12);color:#fff;font-size:21px;font-weight:800;cursor:pointer;">${n}</button>`).join('')}
        <button type="button" id="mjLockBioBtn" onclick="mjMasterLock.unlockBiometric()" style="height:56px;border-radius:16px;border:1px solid #F59E0B;background:rgba(245,158,11,0.2);color:#FDE68A;font-size:20px;cursor:pointer;" title="கைரேகை">👆</button>
        <button type="button" onclick="mjMasterLock.key(0)" style="height:56px;border-radius:16px;border:1px solid rgba(255,255,255,0.22);background:rgba(255,255,255,0.12);color:#fff;font-size:21px;font-weight:800;cursor:pointer;">0</button>
        <button type="button" onclick="mjMasterLock.backspace()" style="height:56px;border-radius:16px;border:1px solid rgba(255,255,255,0.22);background:rgba(255,255,255,0.12);color:#fff;font-size:18px;font-weight:800;cursor:pointer;">⌫</button>
      </div>
      <button type="button" id="mjLockBioBigBtn" onclick="mjMasterLock.unlockBiometric()" style="margin-top:18px;padding:11px 22px;border-radius:999px;border:1.5px solid #F59E0B;background:linear-gradient(135deg,#F59E0B,#D97706);color:#1E293B;font-size:13.5px;font-weight:800;cursor:pointer;display:none;">👆 கைரேகை (Fingerprint) மூலம் திற</button>
    `;
    const style = document.createElement('style');
    style.textContent = '.mj-dot{width:15px;height:15px;border-radius:50%;border:2px solid #FDE68A;background:transparent;transition:background 0.12s;}.mj-dot.filled{background:#F59E0B;border-color:#F59E0B;}';
    document.head.appendChild(style);
    document.body.appendChild(ov);
    return ov;
  }

  function updateDots() {
    const dots = document.querySelectorAll('#mjLockDots .mj-dot');
    dots.forEach((d, i) => d.classList.toggle('filled', i < pinBuf.length));
  }

  function showLockScreen() {
    const cfg = getCfg();
    if (!cfg.enabled || !cfg.pinHash) return;
    isLocked = true;
    pinBuf = '';
    const ov = ensureLockOverlay();
    ov.style.display = 'flex';
    document.getElementById('mjLockErr').textContent = '';
    updateDots();
    const showBio = !!(cfg.bioEnabled && cfg.bioCredId && window.PublicKeyCredential);
    document.getElementById('mjLockBioBtn').style.visibility = showBio ? 'visible' : 'hidden';
    document.getElementById('mjLockBioBigBtn').style.display = showBio ? 'inline-flex' : 'none';
    if (showBio) {
      setTimeout(() => unlockBiometric(true), 350);
    }
  }

  function hideLockScreen() {
    isLocked = false;
    pinBuf = '';
    const ov = document.getElementById('mjMasterLockOverlay');
    if (ov) ov.style.display = 'none';
  }

  async function key(num) {
    if (pinBuf.length >= 4) return;
    pinBuf += String(num);
    updateDots();
    document.getElementById('mjLockErr').textContent = '';
    if (pinBuf.length === 4) {
      const cfg = getCfg();
      const h = await sha256(pinBuf);
      if (h === cfg.pinHash) {
        hideLockScreen();
      } else {
        document.getElementById('mjLockErr').textContent = '❌ தவறான PIN எண் — மீண்டும் முயற்சிக்கவும்';
        pinBuf = '';
        setTimeout(updateDots, 250);
      }
    }
  }

  function backspace() {
    pinBuf = pinBuf.slice(0, -1);
    updateDots();
  }

  async function registerBiometric() {
    if (!window.PublicKeyCredential) {
      if (typeof showToast === 'function') showToast('இந்த சாதனத்தில் கைரேகை WebAuthn ஆதரவில்லை.');
      return false;
    }
    try {
      const challenge = crypto.getRandomValues(new Uint8Array(32));
      const userId = crypto.getRandomValues(new Uint8Array(16));
      const cred = await navigator.credentials.create({
        publicKey: {
          challenge,
          rp: { name: 'Murugesan Jodhidam Master Desk', id: location.hostname },
          user: { id: userId, name: 'karan812291@gmail.com', displayName: 'J. Karan (Owner)' },
          pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
          authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required' },
          timeout: 60000
        }
      });
      if (cred && cred.rawId) {
        const cfg = getCfg();
        cfg.bioEnabled = true;
        cfg.bioCredId = b64Encode(cred.rawId);
        saveCfg(cfg);
        return true;
      }
    } catch (e) {
      if (typeof showToast === 'function') showToast('கைரேகை பதிவு ரத்து/தோல்வி: ' + (e.message || e.name));
    }
    return false;
  }

  async function unlockBiometric(silent) {
    const cfg = getCfg();
    if (!cfg.bioEnabled || !cfg.bioCredId || !window.PublicKeyCredential) return;
    try {
      const challenge = crypto.getRandomValues(new Uint8Array(32));
      const assertion = await navigator.credentials.get({
        publicKey: {
          challenge,
          allowCredentials: [{ type: 'public-key', id: b64Decode(cfg.bioCredId) }],
          userVerification: 'required',
          timeout: 60000
        }
      });
      if (assertion) {
        hideLockScreen();
      }
    } catch (e) {
      if (!silent) {
        const errEl = document.getElementById('mjLockErr');
        if (errEl) errEl.textContent = 'கைரேகை சரிபார்ப்பு ரத்தானது — PIN பயன்படுத்தலாம்';
      }
    }
  }

  function openSettingsModal() {
    let m = document.getElementById('modalMasterLock');
    if (!m) {
      m = document.createElement('div');
      m.id = 'modalMasterLock';
      m.className = 'modal-backdrop';
      m.innerHTML = `
        <div class="modal-sheet" style="max-width:440px;">
          <div class="modal-head">
            <h2>🔒 ஆப் பாதுகாப்பு பூட்டு (PIN &amp; Fingerprint)</h2>
            <button class="modal-close" onclick="closeModal('modalMasterLock')">×</button>
          </div>
          <div class="modal-body" id="lockSettingsBody"></div>
          <div class="modal-foot">
            <button class="btn-sm btn-outline" onclick="closeModal('modalMasterLock')">மூடு</button>
          </div>
        </div>
      `;
      document.body.appendChild(m);
    }
    renderSettingsBody();
    openModal('modalMasterLock');
  }

  function renderSettingsBody() {
    const cfg = getCfg();
    const body = document.getElementById('lockSettingsBody');
    body.innerHTML = `
      <div style="background:${cfg.enabled ? '#ECFDF5' : '#F8FAFC'};border:1.5px solid ${cfg.enabled ? '#A7F3D0' : '#E2E8F0'};border-radius:12px;padding:12px 14px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <strong style="font-size:14px;">ஆப் பூட்டு நிலை: ${cfg.enabled ? '🟢 ON' : '⚪ OFF'}</strong>
          <div style="font-size:12px;color:#475569;margin-top:2px;">${cfg.bioEnabled ? '👆 கைரேகை + 🔑 PIN செயலில்' : (cfg.enabled ? '🔑 4 இலக்க PIN செயலில்' : 'தற்போது பூட்டு இல்லை')}</div>
        </div>
        ${cfg.enabled ? `<button class="btn-sm btn-primary" onclick="closeModal('modalMasterLock');mjMasterLock.lockNow()">🔒 இப்போது பூட்டு</button>` : ''}
      </div>

      <div class="field">
        <label>${cfg.pinHash ? 'புதிய 4 இலக்க PIN அமை (மாற்ற விரும்பினால்)' : '4 இலக்க Master PIN அமை *'}</label>
        <input id="lockPinInput" type="password" inputmode="numeric" maxlength="4" placeholder="எ.கா: 1234" />
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        <button class="btn-sm btn-emerald" onclick="mjMasterLock.enablePin()">✅ PIN பூட்டு ON செய்</button>
        <button class="btn-sm btn-gold" onclick="mjMasterLock.enableBio()">👆 கைரேகை (Fingerprint) இணை</button>
        ${cfg.enabled ? `<button class="btn-sm btn-danger" onclick="mjMasterLock.disableLock()">🔓 பூட்டை நீக்கு (OFF)</button>` : ''}
      </div>

      <div style="font-size:11.5px;color:#64748B;line-height:1.5;">
        குறிப்பு: ஆப் பூட்டு ON செய்தால் ஒவ்வொரு முறை ஆப் திறக்கும்போதும் PIN அல்லது கைரேகை கேட்கும். PIN மறந்துவிட்டால் Google Sign-In மூலம் மீண்டும் உள்நுழையலாம்.
      </div>
    `;
  }

  async function enablePin() {
    const pin = (document.getElementById('lockPinInput').value || '').trim();
    const cfg = getCfg();
    if (!/^\d{4}$/.test(pin)) {
      if (cfg.pinHash && !pin) {
        cfg.enabled = true; saveCfg(cfg); renderSettingsBody();
        if (typeof showToast === 'function') showToast('🔒 ஆப் பூட்டு ON செய்யப்பட்டது!');
        return;
      }
      if (typeof showToast === 'function') showToast('சரியாக 4 எண்கள் (0-9) கொண்ட PIN உள்ளிடவும்.');
      return;
    }
    cfg.pinHash = await sha256(pin);
    cfg.enabled = true;
    saveCfg(cfg);
    renderSettingsBody();
    if (typeof showToast === 'function') showToast('🔒 4 இலக்க PIN பூட்டு வெற்றிகரமாக அமைக்கப்பட்டது!');
  }

  async function enableBio() {
    const cfg = getCfg();
    if (!cfg.pinHash) {
      const pin = (document.getElementById('lockPinInput').value || '').trim();
      if (!/^\d{4}$/.test(pin)) {
        if (typeof showToast === 'function') showToast('முதலில் மாற்றுப் பாதுகாப்பிற்காக 4 இலக்க PIN உள்ளிடவும்.');
        return;
      }
      cfg.pinHash = await sha256(pin);
      cfg.enabled = true;
      saveCfg(cfg);
    }
    const ok = await registerBiometric();
    if (ok) {
      renderSettingsBody();
      if (typeof showToast === 'function') showToast('👆 கைரேகை (Fingerprint) பூட்டு வெற்றிகரமாக இணைக்கப்பட்டது!');
    }
  }

  function disableLock() {
    saveCfg({ enabled: false, pinHash: '', bioEnabled: false, bioCredId: '' });
    renderSettingsBody();
    if (typeof showToast === 'function') showToast('🔓 ஆப் பூட்டு நீக்கப்பட்டது');
  }

  window.mjMasterLock = {
    initOnAuth: () => { const c = getCfg(); if (c.enabled && c.pinHash) showLockScreen(); },
    lockNow: showLockScreen,
    openSettingsModal,
    enablePin,
    enableBio,
    disableLock,
    key,
    backspace,
    unlockBiometric
  };
})();

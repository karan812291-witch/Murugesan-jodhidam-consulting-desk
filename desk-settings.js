/* ============================================================================
   Murugesan Consulting Desk — Dynamic Office & Partner Settings (v1.38)
   Password-Protected (Default: 81229102@change) + Owner Email Reset
   ============================================================================ */
(function () {
  if (window.mjDeskSettings) return;

  const LS_KEY = 'mj_desk_office_settings_v1';
  const OWNER_RESET_EMAIL = 'karan812291@gmail.com';
  const DEFAULT_PASS_HASH = '8c3816b9ab82c8e0d5ddf8a5684d0eb6b0a1170431d2ad29f8ab2718a47a31fe';

  const DEFAULTS = {
    brandName: 'முருகேசன் ஜோதிடம்',
    managerName: 'ஜெ. கரண் BE, DA.',
    officePhone: '9789637343',
    officeAddress: 'சங்கராபுரம், கள்ளக்குறிச்சி',
    officeHours: 'காலை 9:00 – இரவு 8:00',
    officeUpi: 'karan812291@okaxis',
    defaultSharePct: 60,
    defaultDeadline: '24 மணி நேரம்',
    antiLeakEnabled: true,
    autoRemindersEnabled: true,
    settingsPassHash: DEFAULT_PASS_HASH
  };

  let current = Object.assign({}, DEFAULTS);
  try {
    const saved = JSON.parse(localStorage.getItem(LS_KEY) || '{}');
    if (saved && typeof saved === 'object') current = Object.assign({}, DEFAULTS, saved);
  } catch (e) {}

  async function sha256Hex(str) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(str || '')));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  function get() {
    return Object.assign({}, DEFAULTS, current);
  }

  function applyLiveUI() {
    if (window.mjPlaybook && typeof window.mjPlaybook.render === 'function') {
      try { window.mjPlaybook.render(); } catch (e) {}
    }
    const shareInput = document.getElementById('astShare');
    const editId = document.getElementById('astEditId');
    if (shareInput && (!editId || !editId.value)) {
      shareInput.value = current.defaultSharePct || 60;
    }
  }

  function startSync() {
    if (typeof db === 'undefined') return;
    try {
      db.collection('desk_settings').doc('main').onSnapshot((doc) => {
        if (doc.exists) {
          current = Object.assign({}, DEFAULTS, doc.data() || {});
          try { localStorage.setItem(LS_KEY, JSON.stringify(current)); } catch (e) {}
          applyLiveUI();
        }
      }, () => {});
    } catch (e) {}
  }

  function ensureModals() {
    if (!document.getElementById('modalDeskSettingsLock')) {
      const lockDiv = document.createElement('div');
      lockDiv.className = 'modal-backdrop';
      lockDiv.id = 'modalDeskSettingsLock';
      lockDiv.innerHTML = `
        <div class="modal-sheet" style="max-width:420px;">
          <div class="modal-head">
            <h2>🔐 அமைப்புகள் பாதுகாப்பு கடவுச்சொல்</h2>
            <button class="modal-close" onclick="closeModal('modalDeskSettingsLock')">×</button>
          </div>
          <div class="modal-body" style="gap:10px;">
            <p style="margin:0;font-size:12.5px;color:#475569;line-height:1.5;">பெயர், எண், UPI & அலுவலக அமைப்புகளை மாற்ற பாதுகாப்புக் கடவுச்சொல்லை உள்ளிடவும்.</p>
            <div class="field">
              <label>கடவுச்சொல் (Settings Password) *</label>
              <input id="deskSetPassInput" type="password" placeholder="கடவுச்சொல்லை உள்ளிடவும்" onkeydown="if(event.key==='Enter') mjDeskSettings.verifyPassword();" />
            </div>
            <div id="deskSetPassErr" style="display:none;color:#DC2626;font-size:12px;font-weight:700;"></div>
            <button type="button" class="btn-sm btn-primary" style="width:100%;padding:11px;justify-content:center;" onclick="mjDeskSettings.verifyPassword()">🔓 திற (Unlock Settings)</button>
            <button type="button" class="btn-sm btn-outline" style="width:100%;justify-content:center;color:#92400E;border-color:#FDE68A;background:#FFFBEB;" onclick="mjDeskSettings.toggleResetBox()">🔁 கடவுச்சொல் மறந்துவிட்டதா? (Owner Email Reset)</button>

            <div id="deskSetResetBox" style="display:none;padding:12px;border-radius:12px;background:#F8FAFC;border:1.5px solid #CBD5E1;margin-top:4px;">
              <div style="font-size:12px;font-weight:800;color:#7A1026;margin-bottom:6px;">📧 உரிமையாளர் மின்னஞ்சல் மூலம் Reset செய்</div>
              <div class="field" style="margin-bottom:8px;">
                <label>உரிமையாளர் Email ID உறுதிப்படுத்தவும் *</label>
                <input id="deskResetEmail" type="email" placeholder="karan812291@gmail.com" />
              </div>
              <div class="field" style="margin-bottom:8px;">
                <label>புதிய கடவுச்சொல் (குறைந்தது 6 எழுத்து) *</label>
                <input id="deskResetNewPass" type="password" placeholder="புதிய கடவுச்சொல்" />
              </div>
              <button type="button" class="btn-sm btn-emerald" style="width:100%;justify-content:center;" onclick="mjDeskSettings.resetWithOwnerEmail()">✅ Email சரிபார்த்து Reset செய்</button>
            </div>
          </div>
        </div>`;
      document.body.appendChild(lockDiv);
    }

    if (!document.getElementById('modalDeskSettings')) {
      const div = document.createElement('div');
      div.className = 'modal-backdrop';
      div.id = 'modalDeskSettings';
      div.innerHTML = `
        <div class="modal-sheet" style="max-width:520px;">
          <div class="modal-head">
            <h2>⚙️ அலுவலக & பொறுப்பாளர் அமைப்புகள்</h2>
            <button class="modal-close" onclick="closeModal('modalDeskSettings')">×</button>
          </div>
          <div class="modal-body" style="gap:10px;">
            <div style="padding:10px 12px;border-radius:11px;background:#FFFBEB;border:1px solid #FDE68A;font-size:12px;color:#92400E;line-height:1.5;">
              💡 இங்கு மாற்றும் <strong>பெயர், தொலைபேசி எண் & நேரம்</strong> உடனடியாக WhatsApp செய்திகள், வழிகாட்டி (Playbook) மற்றும் Branded PDF அறிக்கைகளில் தானாக மாறிவிடும். Partner / Owner / Staff யாரை வேண்டுமானாலும் மாற்றலாம்!
            </div>
            <div class="form-grid two">
              <div class="field">
                <label>நிறுவனப் பெயர்</label>
                <input id="setBrandName" type="text" placeholder="முருகேசன் ஜோதிடம்" />
              </div>
              <div class="field">
                <label>பொறுப்பாளர் பெயர் (Partner / Owner) *</label>
                <input id="setMgrName" type="text" placeholder="எ.கா: ஜெ. கரண் BE, DA." />
              </div>
              <div class="field">
                <label>அதிகாரப்பூர்வ WhatsApp / Call எண் *</label>
                <input id="setOfficePhone" type="tel" maxlength="10" placeholder="10 இலக்க எண்" />
              </div>
              <div class="field">
                <label>கட்டண UPI ID</label>
                <input id="setOfficeUpi" type="text" placeholder="name@okaxis" />
              </div>
              <div class="field">
                <label>அலுவலக முகவரி</label>
                <input id="setOfficeAddr" type="text" placeholder="சங்கராபுரம், கள்ளக்குறிச்சி" />
              </div>
              <div class="field">
                <label>ஆலோசனை நேரம்</label>
                <input id="setOfficeHours" type="text" placeholder="காலை 9:00 – இரவு 8:00" />
              </div>
              <div class="field">
                <label>இயல்பு ஜோதிடர் பங்கு (%)</label>
                <input id="setDefShare" type="number" min="10" max="95" />
              </div>
              <div class="field">
                <label>இயல்பு காலக்கெடு (SLA)</label>
                <select id="setDefDeadline">
                  <option value="4 மணி நேரம்">4 மணி நேரம் (அவசரம்)</option>
                  <option value="12 மணி நேரம்">12 மணி நேரம்</option>
                  <option value="24 மணி நேரம்">24 மணி நேரம்</option>
                  <option value="48 மணி நேரம்">48 மணி நேரம்</option>
                </select>
              </div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:4px;">
              <label style="display:flex;align-items:center;gap:8px;padding:10px;border-radius:10px;background:#F8FAFC;border:1px solid #E2E8F0;font-size:12px;font-weight:700;cursor:pointer;">
                <input type="checkbox" id="setAntiLeak" style="width:16px;height:16px;" />
                <span>🛡️ Anti-Leak Firewall</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;padding:10px;border-radius:10px;background:#F8FAFC;border:1px solid #E2E8F0;font-size:12px;font-weight:700;cursor:pointer;">
                <input type="checkbox" id="setAutoRem" style="width:16px;height:16px;" />
                <span>🔔 Auto-Reminders</span>
              </label>
            </div>
            <div class="field" style="margin-top:4px;">
              <label>🔑 புதிய அமைப்புகள் கடவுச்சொல் (மாற்ற விரும்பினால் மட்டும்)</label>
              <input id="setNewPassOpt" type="password" placeholder="மாற்ற வேண்டாம் எனில் காலியாக விடவும்" />
            </div>
          </div>
          <div class="modal-foot">
            <button type="button" class="btn-sm btn-outline" onclick="closeModal('modalDeskSettings')">ரத்து</button>
            <button type="button" class="btn-sm btn-primary" id="btnSaveDeskSettings" onclick="mjDeskSettings.save()">💾 அமைப்புகளைச் சேமி</button>
          </div>
        </div>`;
      document.body.appendChild(div);
    }
  }

  function openModalUI() {
    ensureModals();
    const inp = document.getElementById('deskSetPassInput');
    const err = document.getElementById('deskSetPassErr');
    const rbox = document.getElementById('deskSetResetBox');
    if (inp) inp.value = '';
    if (err) err.style.display = 'none';
    if (rbox) rbox.style.display = 'none';
    if (typeof openModal === 'function') openModal('modalDeskSettingsLock');
    setTimeout(() => { if (inp) inp.focus(); }, 180);
  }

  function openUnlockedSettings() {
    ensureModals();
    const s = get();
    document.getElementById('setBrandName').value = s.brandName;
    document.getElementById('setMgrName').value = s.managerName;
    document.getElementById('setOfficePhone').value = s.officePhone;
    document.getElementById('setOfficeUpi').value = s.officeUpi;
    document.getElementById('setOfficeAddr').value = s.officeAddress;
    document.getElementById('setOfficeHours').value = s.officeHours;
    document.getElementById('setDefShare').value = s.defaultSharePct;
    document.getElementById('setDefDeadline').value = s.defaultDeadline;
    document.getElementById('setAntiLeak').checked = s.antiLeakEnabled !== false;
    document.getElementById('setAutoRem').checked = s.autoRemindersEnabled !== false;
    const np = document.getElementById('setNewPassOpt');
    if (np) np.value = '';
    if (typeof openModal === 'function') openModal('modalDeskSettings');
  }

  async function verifyPassword() {
    const inp = document.getElementById('deskSetPassInput');
    const err = document.getElementById('deskSetPassErr');
    const typed = (inp ? inp.value : '').trim();
    if (!typed) {
      if (err) { err.textContent = 'கடவுச்சொல்லை உள்ளிடவும்.'; err.style.display = 'block'; }
      return;
    }
    const enteredHash = await sha256Hex(typed);
    const activeHash = (current && current.settingsPassHash) || DEFAULT_PASS_HASH;
    if (enteredHash === activeHash) {
      if (typeof closeModal === 'function') closeModal('modalDeskSettingsLock');
      openUnlockedSettings();
    } else {
      if (err) { err.textContent = '❌ தவறான கடவுச்சொல்! மீண்டும் முயற்சிக்கவும் அல்லது Owner Email மூலம் Reset செய்யவும்.'; err.style.display = 'block'; }
    }
  }

  function toggleResetBox() {
    const rbox = document.getElementById('deskSetResetBox');
    if (!rbox) return;
    rbox.style.display = rbox.style.display === 'none' ? 'block' : 'none';
  }

  async function resetWithOwnerEmail() {
    const typedEmail = (document.getElementById('deskResetEmail')?.value || '').trim().toLowerCase();
    const newPass = (document.getElementById('deskResetNewPass')?.value || '').trim();
    const err = document.getElementById('deskSetPassErr');
    const signedUser = (typeof auth !== 'undefined' && auth.currentUser) ? auth.currentUser : null;
    const signedEmail = signedUser ? String(signedUser.email || '').toLowerCase() : '';

    if (signedEmail !== OWNER_RESET_EMAIL) {
      if (err) {
        err.textContent = '🔒 உரிமையாளர் மின்னஞ்சல் (' + OWNER_RESET_EMAIL + ') மூலம் உள்நுழைந்து மட்டுமே Reset செய்ய முடியும்!';
        err.style.display = 'block';
      }
      return;
    }
    if (typedEmail !== OWNER_RESET_EMAIL) {
      if (err) {
        err.textContent = '❌ உரிமையாளர் Email ID பொருந்தவில்லை!';
        err.style.display = 'block';
      }
      return;
    }
    if (newPass.length < 6) {
      if (err) {
        err.textContent = 'புதிய கடவுச்சொல் குறைந்தது 6 எழுத்துகள் இருக்க வேண்டும்.';
        err.style.display = 'block';
      }
      return;
    }

    const newHash = await sha256Hex(newPass);
    current.settingsPassHash = newHash;
    try { localStorage.setItem(LS_KEY, JSON.stringify(current)); } catch (e) {}
    try {
      if (typeof db !== 'undefined') {
        await db.collection('desk_settings').doc('main').set({ settingsPassHash: newHash, passwordResetAt: new Date().toISOString() }, { merge: true });
      }
      if (typeof showToast === 'function') showToast('✅ அமைப்புகள் கடவுச்சொல் வெற்றிகரமாக Reset செய்யப்பட்டது!');
      if (typeof closeModal === 'function') closeModal('modalDeskSettingsLock');
      openUnlockedSettings();
    } catch (e) {
      if (err) { err.textContent = 'பிழை: ' + (e.message || e.code); err.style.display = 'block'; }
    }
  }

  async function save() {
    const phone = document.getElementById('setOfficePhone').value.replace(/\D/g, '');
    const mgrName = document.getElementById('setMgrName').value.trim();
    if (!mgrName || phone.length !== 10) {
      if (typeof showToast === 'function') showToast('பொறுப்பாளர் பெயர் & 10 இலக்க எண் அவசியம்!');
      return;
    }
    const payload = {
      brandName: document.getElementById('setBrandName').value.trim() || DEFAULTS.brandName,
      managerName: mgrName,
      officePhone: phone,
      officeUpi: document.getElementById('setOfficeUpi').value.trim() || DEFAULTS.officeUpi,
      officeAddress: document.getElementById('setOfficeAddr').value.trim() || DEFAULTS.officeAddress,
      officeHours: document.getElementById('setOfficeHours').value.trim() || DEFAULTS.officeHours,
      defaultSharePct: Math.min(95, Math.max(10, Number(document.getElementById('setDefShare').value) || 60)),
      defaultDeadline: document.getElementById('setDefDeadline').value || '24 மணி நேரம்',
      antiLeakEnabled: document.getElementById('setAntiLeak').checked,
      autoRemindersEnabled: document.getElementById('setAutoRem').checked,
      updatedAt: new Date().toISOString()
    };

    const optNewPass = (document.getElementById('setNewPassOpt')?.value || '').trim();
    if (optNewPass) {
      if (optNewPass.length < 6) {
        if (typeof showToast === 'function') showToast('புதிய கடவுச்சொல் குறைந்தது 6 எழுத்துகள் இருக்க வேண்டும்!');
        return;
      }
      payload.settingsPassHash = await sha256Hex(optNewPass);
    }

    const btn = document.getElementById('btnSaveDeskSettings');
    if (btn) { btn.disabled = true; btn.textContent = 'சேமிக்கப்படுகிறது...'; }
    current = Object.assign({}, DEFAULTS, current, payload);
    try { localStorage.setItem(LS_KEY, JSON.stringify(current)); } catch (e) {}
    applyLiveUI();

    try {
      if (typeof db !== 'undefined') {
        await db.collection('desk_settings').doc('main').set(payload, { merge: true });
      }
      if (typeof closeModal === 'function') closeModal('modalDeskSettings');
      if (window.mjOwnerAudit) mjOwnerAudit.log('settings_changed', 'அலுவலக அமைப்புகள் மாற்றம்: ' + payload.managerName + ' • ' + payload.officePhone + ' • UPI: ' + payload.officeUpi, {});
      if (typeof showToast === 'function') showToast('✅ அலுவலக அமைப்புகள் சேமிக்கப்பட்டு உடனே புதுப்பிக்கப்பட்டது!');
    } catch (e) {
      console.error('Save settings error:', e);
      if (typeof showToast === 'function') showToast('⚠️ சாதனத்தில் சேமிக்கப்பட்டது (Cloud sync-க்கு Firestore Rules Publish செய்யவும்)');
      if (typeof closeModal === 'function') closeModal('modalDeskSettings');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = '💾 அமைப்புகளைச் சேமி'; }
    }
  }

  window.mjDeskSettings = {
    get,
    openModal: openModalUI,
    verifyPassword,
    toggleResetBox,
    resetWithOwnerEmail,
    save,
    startSync
  };
  window.addEventListener('load', () => setTimeout(startSync, 600));
})();

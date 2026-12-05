/* ============================================================================
   Murugesan Consulting Desk — Pricing Categories & Editable Rate Card (v1.39)
   MASTER APP ONLY — Zero visibility in Astrologer App (Astrologer sees ₹ share only)
   ============================================================================ */
(function () {
  if (window.mjDeskPackages) return;

  const LS_KEY = 'mj_desk_pricing_packages_v1';
  const DEFAULT_PACKAGES = [
    {
      id: 'entry_99',
      icon: '🎁',
      title: 'முதல் கேள்வி சலுகை (Entry Offer)',
      price: 99,
      duration: '5–10 நிமிடம் (Voice / Text)',
      serviceDefault: '1 கேள்வி சிறப்புப் பலன்',
      details: 'புதிய வாடிக்கையாளர்களுக்கான அறிமுக ஆஃபர் — 1 முக்கிய கேள்விக்குத் தெளிவான பதில்.',
      audience: 'முதல் முறை அணுகும் புதிய வாடிக்கையாளர்கள் (Lead Magnet)'
    },
    {
      id: 'quick_299',
      icon: '⚡',
      title: 'விரைவுக் கேள்வி (Quick Question)',
      price: 299,
      duration: '10–15 நிமிட போன் Call / Voice Note',
      serviceDefault: '1 கேள்வி சிறப்புப் பலன்',
      details: 'வேலை, காதல், தொழில் அல்லது உடனடி முடிவிற்கான குறிப்பிட்ட கேள்வி ஆலோசனை.',
      audience: 'விரைவான வழிகாட்டுதல் & முதல் முறை போன் ஆலோசனை'
    },
    {
      id: 'special_699',
      icon: '💍',
      title: 'சிறப்புப் பலன்கள் (Specialised)',
      price: 699,
      duration: 'போன் Call + 2 பக்க Branded PDF',
      serviceDefault: 'திருமணப் பொருத்தம்',
      details: 'திருமணப் பொருத்தம் (10 பொருத்தம் + தோஷ ஆய்வு), தொழில்/வியாபாரம், முகூர்த்தம் அல்லது வாஸ்து.',
      audience: 'திருமண வீட்டார் & புதிய தொழில் தொடங்குபவர்கள்'
    },
    {
      id: 'standard_999',
      icon: '🪐',
      title: 'முழு ஜாதகப் பலன் (Standard Combo)',
      price: 999,
      duration: '30–40 நிமிட Call + 1 வருட கோச்சாரம் + PDF',
      serviceDefault: 'முழு ஜாதகப் பலன்',
      details: 'நடப்பு தசா–புக்தி, 1 வருட கோச்சாரப் பலன், 2–3 முக்கிய கேள்விகள் + எளிய பரிகாரங்கள் & Branded PDF.',
      audience: 'முழுமையான வழிகாட்டுதல் தேடுவோர் (அதிகம் விற்பனையாகும் பிரிவு)'
    },
    {
      id: 'premium_2999',
      icon: '👑',
      title: 'பிரீமியம் / NRI பேக்கேஜ் (VIP / Urgent)',
      price: 2999,
      duration: '60 நிமிட Call + 5 வருட விரிவான PDF + Follow-up',
      serviceDefault: 'முழு ஜாதகப் பலன்',
      details: 'விரிவான வாழ்க்கைக் கணிப்பு, 5 வருடப் பலன்கள், ஆழமான பரிகாரங்கள், Urgent Priority Slot & Follow-up.',
      audience: 'வெளிநாடு வாழ் தமிழர்கள் (NRIs), தொழிலதிபர்கள் & அவசர ஆலோசனை'
    }
  ];

  let packages = DEFAULT_PACKAGES.map(p => Object.assign({}, p));
  try {
    const cached = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
    if (Array.isArray(cached) && cached.length) packages = cached;
  } catch (e) {}

  let isEditMode = false;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function getAll() {
    return packages.map(p => Object.assign({}, p));
  }

  function getById(id) {
    return packages.find(p => p.id === id) || null;
  }

  function startSync() {
    if (typeof db === 'undefined') return;
    try {
      db.collection('desk_settings').doc('packages').onSnapshot((doc) => {
        if (doc.exists && Array.isArray(doc.data().items) && doc.data().items.length) {
          packages = doc.data().items;
          try { localStorage.setItem(LS_KEY, JSON.stringify(packages)); } catch (e) {}
          populateOrderPackageSelect();
        }
      }, () => {});
    } catch (e) {}
  }

  function populateOrderPackageSelect() {
    const sel = document.getElementById('ordPackageSelect');
    if (!sel) return;
    const prev = sel.value;
    sel.innerHTML = `<option value="">-- தனிப்பயன் கட்டணம் (Custom Amount) --</option>`
      + packages.map(p => `<option value="${esc(p.id)}">${p.icon} ${esc(p.title)} — ₹${Number(p.price).toLocaleString('en-IN')}</option>`).join('');
    if (prev && packages.some(p => p.id === prev)) sel.value = prev;
    onOrderPackageChange(false);
  }

  function onOrderPackageChange(shouldFillFee) {
    const sel = document.getElementById('ordPackageSelect');
    const info = document.getElementById('ordPackageInfoBox');
    if (!sel || !info) return;
    const pkg = getById(sel.value);
    if (!pkg) {
      info.style.display = 'none';
      return;
    }
    info.style.display = 'block';
    info.innerHTML = `
      <div style="font-weight:800;color:#7A1026;margin-bottom:3px;">${pkg.icon} ${esc(pkg.title)} — <strong>₹${Number(pkg.price).toLocaleString('en-IN')}</strong></div>
      <div style="color:#334155;">⏱️ <strong>கால அளவு:</strong> ${esc(pkg.duration)}</div>
      <div style="color:#475569;margin-top:2px;">✨ ${esc(pkg.details)}</div>
      <div style="color:#065F46;margin-top:2px;">🎯 <strong>ஏற்றது:</strong> ${esc(pkg.audience)}</div>
    `;
    if (shouldFillFee !== false) {
      const feeEl = document.getElementById('ordFee');
      if (feeEl) feeEl.value = pkg.price;
      const svcEl = document.getElementById('ordService');
      if (svcEl && pkg.serviceDefault) {
        for (let i = 0; i < svcEl.options.length; i++) {
          if (svcEl.options[i].value === pkg.serviceDefault) { svcEl.value = pkg.serviceDefault; break; }
        }
      }
      if (typeof updateSplitPreview === 'function') updateSplitPreview();
    }
  }

  function ensureModal() {
    if (document.getElementById('modalDeskPackages')) return;
    const div = document.createElement('div');
    div.className = 'modal-backdrop';
    div.id = 'modalDeskPackages';
    div.innerHTML = `
      <div class="modal-sheet" style="max-width:560px;max-height:92vh;">
        <div class="modal-head">
          <h2>💰 கட்டணப் பிரிவுகள் &amp; திருத்தம் (Master Only)</h2>
          <button class="modal-close" onclick="closeModal('modalDeskPackages')">×</button>
        </div>
        <div class="modal-body" id="deskPackagesBody" style="gap:10px;"></div>
        <div class="modal-foot" id="deskPackagesFoot"></div>
      </div>`;
    document.body.appendChild(div);
  }

  function buildWhatsappRateCard() {
    const s = (window.mjDeskSettings && typeof window.mjDeskSettings.get === 'function') ? window.mjDeskSettings.get() : {};
    const brand = s.brandName || 'முருகேசன் ஜோதிடம்';
    const phone = s.officePhone || '9789637343';
    const hours = s.officeHours || 'காலை 9:00 – இரவு 8:00';
    const lines = packages.map((p, i) => `${i + 1}. ${p.icon} *${p.title}* — *₹${Number(p.price).toLocaleString('en-IN')}*\n   ⏱️ ${p.duration}\n   ✨ ${p.details}`);
    return `🙏 வணக்கம்! *${brand}* ஆலோசனைக் கட்டண விவரங்கள்:\n\n${lines.join('\n\n')}\n\n✅ நேர அழுத்தமின்றி நிலையான கட்டணம் (Flat Fee) + எளிய பரிகார வழிகாட்டுதல்.\n📞 முன்பதிவுக்கு: ${phone} (${hours})`;
  }

  function renderModal() {
    const body = document.getElementById('deskPackagesBody');
    const foot = document.getElementById('deskPackagesFoot');
    if (!body || !foot) return;

    if (isEditMode) {
      body.innerHTML = `
        <div style="padding:9px 12px;border-radius:10px;background:#FFFBEB;border:1px solid #FDE68A;font-size:12px;color:#92400E;">
          ✏️ ஒவ்வொரு பிரிவின் கட்டணம் (₹), கால அளவு மற்றும் விளக்கத்தைத் திருத்தி <strong>“சேமி”</strong> அழுத்தவும். (Master App-ல் மட்டுமே தெரியும்!)
        </div>
        ${packages.map((p, idx) => `
          <div style="padding:12px;border-radius:13px;background:#FFFFFF;border:1.5px solid #E2E8F0;">
            <div style="font-size:13px;font-weight:800;color:#7A1026;margin-bottom:8px;">${p.icon} பிரிவு ${idx + 1}</div>
            <div class="form-grid two" style="margin-bottom:6px;">
              <div class="field">
                <label>பிரிவு பெயர்</label>
                <input id="pkgTitle_${idx}" type="text" value="${esc(p.title)}" />
              </div>
              <div class="field">
                <label>கட்டணம் (₹) *</label>
                <input id="pkgPrice_${idx}" type="number" min="0" value="${Number(p.price) || 0}" />
              </div>
            </div>
            <div class="field" style="margin-bottom:6px;">
              <label>கால அளவு / வடிவம்</label>
              <input id="pkgDur_${idx}" type="text" value="${esc(p.duration)}" />
            </div>
            <div class="field">
              <label>சேவை விளக்கம்</label>
              <textarea id="pkgDet_${idx}" rows="2">${esc(p.details)}</textarea>
            </div>
          </div>
        `).join('')}
      `;
      foot.innerHTML = `
        <button type="button" class="btn-sm btn-outline" onclick="mjDeskPackages.setEdit(false)">ரத்து</button>
        <button type="button" class="btn-sm btn-primary" id="btnSavePackages" onclick="mjDeskPackages.saveEdits()">💾 கட்டணங்களைச் சேமி</button>
      `;
    } else {
      body.innerHTML = `
        <div style="padding:9px 12px;border-radius:10px;background:#ECFDF5;border:1px solid #A7F3D0;font-size:12px;color:#065F46;line-height:1.45;">
          🔒 <strong>Master App மட்டுமே:</strong> இந்த முழு கட்டணப் பட்டியல் உங்களுக்கும் Manager-க்கும் மட்டுமே தெரியும். ஜோதிடர்களுக்கு அவர்களின் <strong>₹ பங்குத் தொகை</strong> மட்டுமே செல்லும்!
        </div>
        ${packages.map(p => `
          <div style="padding:13px;border-radius:14px;background:#FFFFFF;border:1.5px solid #E8DFD1;border-left:4px solid var(--maroon);">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:5px;">
              <span style="font-size:13.5px;font-weight:800;color:#7A1026;">${p.icon} ${esc(p.title)}</span>
              <span style="padding:4px 10px;border-radius:999px;background:#FEF3C7;color:#92400E;font-size:13.5px;font-weight:900;border:1px solid #F59E0B;">₹${Number(p.price).toLocaleString('en-IN')}</span>
            </div>
            <div style="font-size:12px;font-weight:700;color:#1E293B;">⏱️ ${esc(p.duration)}</div>
            <div style="font-size:12px;color:#475569;margin-top:4px;line-height:1.5;">✨ ${esc(p.details)}</div>
            <div style="font-size:11.5px;color:#065F46;font-weight:700;margin-top:4px;">🎯 யாருக்கு ஏற்றது: ${esc(p.audience)}</div>
          </div>
        `).join('')}
      `;
      foot.innerHTML = `
        <button type="button" class="btn-sm btn-emerald" onclick="mjDeskPackages.shareRateCardWa()">📲 WhatsApp பட்டியல் அனுப்பு</button>
        <button type="button" class="btn-sm btn-gold" onclick="mjDeskPackages.setEdit(true)">✏️ கட்டணம் திருத்து</button>
      `;
    }
  }

  async function saveEdits() {
    const updated = packages.map((p, idx) => ({
      id: p.id,
      icon: p.icon,
      serviceDefault: p.serviceDefault,
      audience: p.audience,
      title: (document.getElementById('pkgTitle_' + idx)?.value || p.title).trim(),
      price: Math.max(0, Number(document.getElementById('pkgPrice_' + idx)?.value) || 0),
      duration: (document.getElementById('pkgDur_' + idx)?.value || p.duration).trim(),
      details: (document.getElementById('pkgDet_' + idx)?.value || p.details).trim()
    }));

    const btn = document.getElementById('btnSavePackages');
    if (btn) { btn.disabled = true; btn.textContent = 'சேமிக்கப்படுகிறது...'; }
    packages = updated;
    try { localStorage.setItem(LS_KEY, JSON.stringify(packages)); } catch (e) {}
    populateOrderPackageSelect();

    try {
      if (typeof db !== 'undefined') {
        await db.collection('desk_settings').doc('packages').set({ items: packages, updatedAt: new Date().toISOString() }, { merge: true });
      }
      if (window.mjOwnerAudit) mjOwnerAudit.log('settings_changed', 'கட்டணப் பட்டியல் (Pricing Packages) புதுப்பிக்கப்பட்டது', {});
      isEditMode = false;
      renderModal();
      if (typeof showToast === 'function') showToast('✅ கட்டணப் பிரிவுகள் சேமிக்கப்பட்டது!');
    } catch (e) {
      isEditMode = false;
      renderModal();
      if (typeof showToast === 'function') showToast('✅ கட்டணங்கள் சாதனத்தில் சேமிக்கப்பட்டது!');
    }
  }

  function openPackagesModal(startInEdit) {
    isEditMode = !!startInEdit;
    ensureModal();
    renderModal();
    if (typeof openModal === 'function') openModal('modalDeskPackages');
  }

  function shareRateCardWa() {
    window.open('https://wa.me/?text=' + encodeURIComponent(buildWhatsappRateCard()), '_blank');
  }

  window.mjDeskPackages = {
    getAll,
    getById,
    populateOrderPackageSelect,
    onOrderPackageChange,
    open: openPackagesModal,
    setEdit: (v) => { isEditMode = !!v; renderModal(); },
    saveEdits,
    shareRateCardWa,
    startSync
  };

  window.addEventListener('load', () => {
    setTimeout(() => {
      startSync();
      populateOrderPackageSelect();
    }, 550);
  });
})();

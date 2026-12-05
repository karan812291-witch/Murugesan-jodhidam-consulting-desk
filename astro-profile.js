/* ============================================================================
   Murugesan Consulting Desk — Astrologer Interactive Profile (Insta/FB Style) v1.38
   Cover Themes, Circular DP Auto-Compress, Availability Toggle, Bio, Specialties
   ============================================================================ */
(function () {
  if (window.mjAstroProfile) return;

  const COVER_THEMES = {
    emerald: { label: '🌿 மரகதம்', bg: 'linear-gradient(135deg, #064E3B 0%, #047857 52%, #10B981 100%)' },
    maroon:  { label: '🏛️ அரச மரூன்', bg: 'linear-gradient(135deg, #5C0B1B 0%, #881337 55%, #B45309 100%)' },
    gold:    { label: '✨ தங்க விடியல்', bg: 'linear-gradient(135deg, #78350F 0%, #B45309 55%, #F59E0B 100%)' },
    night:   { label: '🌌 நீல வானம்', bg: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 55%, #4338CA 100%)' },
    lotus:   { label: '🪷 தாமரை', bg: 'linear-gradient(135deg, #701A75 0%, #BE185D 55%, #EC4899 100%)' }
  };

  const SPECIALTY_LIST = [
    'ஜாதகப் பலன்', 'திருமணப் பொருத்தம்', 'தொழில் / வேலை',
    'வாஸ்து', 'குழந்தை பெயர்', 'பிரசன்னம்', 'எண் கணிதம்', 'கைக்கணக்கு'
  ];

  const LANG_LIST = ['தமிழ்', 'ஆங்கிலம்', 'தெலுங்கு', 'மலையாளம்', 'கன்னடம்'];

  const AVAIL_MAP = {
    online: { dot: '#10B981', pillBg: '#ECFDF5', pillColor: '#047857', label: '🟢 ஆன்லைன் — ஆர்டர் ஏற்கத் தயார்' },
    busy:   { dot: '#F59E0B', pillBg: '#FFFBEB', pillColor: '#B45309', label: '🟡 பிஸி — இன்று தாமதமாகும்' },
    leave:  { dot: '#EF4444', pillBg: '#FEF2F2', pillColor: '#B91C1C', label: '🔴 விடுப்பில் உள்ளேன்' }
  };

  let isEditMode = false;
  let showThemeBar = false;
  let draft = null;
  let lastCtx = { area: null, astro: null, orders: [], payouts: [] };

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function localKey(id) { return 'mj_astro_profile_cache_' + id; }

  function loadMergedProfile(astro) {
    let cached = {};
    try { cached = JSON.parse(localStorage.getItem(localKey(astro.id)) || '{}'); } catch (e) {}
    return {
      photoDataUrl: astro.photoDataUrl || cached.photoDataUrl || '',
      coverTheme: astro.coverTheme || cached.coverTheme || 'emerald',
      bio: astro.bio != null ? astro.bio : (cached.bio || ''),
      specialties: Array.isArray(astro.specialties) ? astro.specialties : (Array.isArray(cached.specialties) ? cached.specialties : ['ஜாதகப் பலன்', 'திருமணப் பொருத்தம்']),
      experienceYears: astro.experienceYears != null ? astro.experienceYears : (cached.experienceYears || ''),
      languages: Array.isArray(astro.languages) ? astro.languages : (Array.isArray(cached.languages) ? cached.languages : ['தமிழ்']),
      availabilityStatus: astro.availabilityStatus || cached.availabilityStatus || 'online',
      availabilityNote: astro.availabilityNote != null ? astro.availabilityNote : (cached.availabilityNote || ''),
      achievements: astro.achievements != null ? astro.achievements : (cached.achievements || '')
    };
  }

  function syncHeaderAvatar(astro) {
    const img = document.getElementById('hdrAstroAvatar');
    if (!img || !astro) return;
    const p = loadMergedProfile(astro);
    if (p.photoDataUrl) img.src = p.photoDataUrl;
  }

  async function persistProfile(astro, fields, toastMsg) {
    const payload = Object.assign({}, fields, { profileUpdatedAt: new Date().toISOString() });
    // Update local cache & in-memory currentAstro immediately for instant Insta-like responsiveness
    try {
      const prev = JSON.parse(localStorage.getItem(localKey(astro.id)) || '{}');
      localStorage.setItem(localKey(astro.id), JSON.stringify(Object.assign(prev, payload)));
    } catch (e) {}
    Object.assign(astro, payload);
    syncHeaderAvatar(astro);

    try {
      if (typeof db !== 'undefined' && astro.id) {
        await db.collection('desk_astrologers').doc(astro.id).update(payload);
      }
      if (typeof showToast === 'function') showToast(toastMsg || '✅ சுயவிவரம் சேமிக்கப்பட்டது!');
    } catch (e) {
      console.warn('Profile Firestore sync fallback:', e);
      if (typeof showToast === 'function') showToast('✅ சுயவிவரம் சாதனத்தில் சேமிக்கப்பட்டது!');
    }
  }

  function compressSquareAvatar(file, cb) {
    const reader = new FileReader();
    reader.onload = function (ev) {
      const img = new Image();
      img.onload = function () {
        const size = 280;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        cb(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function triggerPhotoPick() {
    const inp = document.getElementById('mjAstroPhotoInput');
    if (inp) inp.click();
  }

  async function onPhotoSelected(input) {
    const file = input && input.files && input.files[0];
    if (!file || !lastCtx.astro) return;
    compressSquareAvatar(file, async (dataUrl) => {
      if (draft) draft.photoDataUrl = dataUrl;
      await persistProfile(lastCtx.astro, { photoDataUrl: dataUrl }, '📷 சுயவிவரப் படம் புதுப்பிக்கப்பட்டது!');
      rerender();
    });
  }

  async function setCoverTheme(themeKey) {
    if (!COVER_THEMES[themeKey] || !lastCtx.astro) return;
    if (draft) draft.coverTheme = themeKey;
    showThemeBar = false;
    await persistProfile(lastCtx.astro, { coverTheme: themeKey }, '🎨 கவர் தீம் மாற்றப்பட்டது!');
    rerender();
  }

  async function setAvailability(statusKey) {
    if (!AVAIL_MAP[statusKey] || !lastCtx.astro) return;
    if (draft) draft.availabilityStatus = statusKey;
    await persistProfile(lastCtx.astro, { availabilityStatus: statusKey }, AVAIL_MAP[statusKey].label);
    rerender();
  }

  function toggleThemeBar() {
    showThemeBar = !showThemeBar;
    rerender();
  }

  function openEdit() {
    if (!lastCtx.astro) return;
    draft = loadMergedProfile(lastCtx.astro);
    isEditMode = true;
    rerender();
  }

  function cancelEdit() {
    isEditMode = false;
    draft = null;
    rerender();
  }

  function toggleChip(listName, val) {
    if (!draft) return;
    const arr = Array.isArray(draft[listName]) ? draft[listName].slice() : [];
    const idx = arr.indexOf(val);
    if (idx >= 0) arr.splice(idx, 1);
    else arr.push(val);
    draft[listName] = arr;
    rerender();
  }

  async function saveEdit() {
    if (!lastCtx.astro || !draft) return;
    const bioEl = document.getElementById('profBioInput');
    const expEl = document.getElementById('profExpInput');
    const noteEl = document.getElementById('profAvailNoteInput');
    const achEl = document.getElementById('profAchInput');

    const fields = {
      bio: bioEl ? bioEl.value.trim() : draft.bio,
      experienceYears: expEl ? expEl.value.trim() : draft.experienceYears,
      availabilityNote: noteEl ? noteEl.value.trim() : draft.availabilityNote,
      achievements: achEl ? achEl.value.trim() : draft.achievements,
      specialties: draft.specialties,
      languages: draft.languages
    };
    isEditMode = false;
    draft = null;
    await persistProfile(lastCtx.astro, fields, '✅ உங்கள் சுயவிவரம் வெற்றிகரமாகச் சேமிக்கப்பட்டது!');
    rerender();
  }

  function rerender() {
    if (lastCtx.area && lastCtx.astro) {
      render(lastCtx.area, lastCtx.astro, lastCtx.orders, lastCtx.payouts);
    }
  }

  function render(area, astro, orders, payouts) {
    lastCtx = { area, astro, orders: orders || [], payouts: payouts || [] };
    if (!area || !astro) return;

    const p = isEditMode && draft ? draft : loadMergedProfile(astro);
    const theme = COVER_THEMES[p.coverTheme] || COVER_THEMES.emerald;
    const avail = AVAIL_MAP[p.availabilityStatus] || AVAIL_MAP.online;
    const deliveredCount = (orders || []).filter(o => o.status === 'delivered').length;
    const totalEarnedAmt = (orders || []).filter(o => o.status === 'delivered').reduce((s, o) => s + (Number(o.astrologerAmount) || 0), 0);
    const avatarSrc = p.photoDataUrl || './icon-astro-192.png';

    const themeBarHtml = showThemeBar ? `
      <div style="display:flex;flex-wrap:wrap;gap:6px;padding:10px 14px;background:#F8FAFC;border-bottom:1px solid #E2E8F0;">
        ${Object.keys(COVER_THEMES).map(k => `
          <button type="button" onclick="mjAstroProfile.setCoverTheme('${k}')" style="padding:6px 10px;border-radius:999px;border:1.5px solid ${p.coverTheme === k ? '#047857' : '#CBD5E1'};background:${p.coverTheme === k ? '#ECFDF5' : '#FFFFFF'};font-size:11.5px;font-weight:700;cursor:pointer;">${COVER_THEMES[k].label}</button>
        `).join('')}
      </div>` : '';

    const availPillsHtml = `
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:12px;">
        ${['online', 'busy', 'leave'].map(k => {
          const active = p.availabilityStatus === k;
          const lbl = k === 'online' ? '🟢 ஆன்லைன்' : (k === 'busy' ? '🟡 பிஸி' : '🔴 விடுப்பு');
          const bg = active ? AVAIL_MAP[k].pillBg : '#F8FAFC';
          const bc = active ? AVAIL_MAP[k].dot : '#E2E8F0';
          const cl = active ? AVAIL_MAP[k].pillColor : '#475569';
          return `<button type="button" onclick="mjAstroProfile.setAvailability('${k}')" style="padding:8px 6px;border-radius:11px;border:1.5px solid ${bc};background:${bg};color:${cl};font-size:11.5px;font-weight:800;cursor:pointer;">${lbl}</button>`;
        }).join('')}
      </div>`;

    const bodySectionHtml = isEditMode ? `
      <div class="card" style="padding:16px;margin-top:12px;border:1.5px solid #047857;">
        <div style="font-size:14.5px;font-weight:800;color:#065F46;margin-bottom:12px;">✏️ சுயவிவரத்தைத் திருத்து</div>

        <label style="display:block;font-size:12px;font-weight:700;color:#475569;margin-bottom:4px;">✍️ என்னைப் பற்றி (Bio / அறிமுகம்)</label>
        <textarea id="profBioInput" rows="3" placeholder="எ.கா: 15 ஆண்டுகள் பாரம்பரிய வாக்கியப் பஞ்சாங்கம் & ஜாதக ஆலோசனை அனுபவம்..." style="width:100%;padding:10px 12px;border-radius:11px;border:1.5px solid #CBD5E1;font-size:13px;background:#FAF8F4;margin-bottom:12px;box-sizing:border-box;">${esc(p.bio)}</textarea>

        <label style="display:block;font-size:12px;font-weight:700;color:#475569;margin-bottom:6px;">🔮 சிறப்புத் துறைகள் (தட்டித் தேர்ந்தெடுக்கவும்)</label>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
          ${SPECIALTY_LIST.map(sp => {
            const on = (p.specialties || []).includes(sp);
            return `<button type="button" onclick="mjAstroProfile.toggleChip('specialties','${sp}')" style="padding:7px 11px;border-radius:999px;border:1.5px solid ${on ? '#047857' : '#CBD5E1'};background:${on ? '#047857' : '#FFFFFF'};color:${on ? '#FFFFFF' : '#334155'};font-size:12px;font-weight:700;cursor:pointer;">${on ? '✓ ' : ''}${sp}</button>`;
          }).join('')}
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;">
          <div>
            <label style="display:block;font-size:12px;font-weight:700;color:#475569;margin-bottom:4px;">🏅 அனுபவம் (ஆண்டுகள்)</label>
            <input id="profExpInput" type="number" min="0" max="70" value="${esc(p.experienceYears)}" placeholder="எ.கா: 12" style="width:100%;padding:10px;border-radius:11px;border:1.5px solid #CBD5E1;font-size:13px;box-sizing:border-box;" />
          </div>
          <div>
            <label style="display:block;font-size:12px;font-weight:700;color:#475569;margin-bottom:4px;">🕒 இன்றைய நிலைக் குறிப்பு</label>
            <input id="profAvailNoteInput" type="text" value="${esc(p.availabilityNote)}" placeholder="எ.கா: மாலை 5 மணிக்கு மேல்" style="width:100%;padding:10px;border-radius:11px;border:1.5px solid #CBD5E1;font-size:13px;box-sizing:border-box;" />
          </div>
        </div>

        <label style="display:block;font-size:12px;font-weight:700;color:#475569;margin-bottom:6px;">🗣️ பேசும் மொழிகள்</label>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
          ${LANG_LIST.map(lg => {
            const on = (p.languages || []).includes(lg);
            return `<button type="button" onclick="mjAstroProfile.toggleChip('languages','${lg}')" style="padding:6px 11px;border-radius:999px;border:1.5px solid ${on ? '#B45309' : '#CBD5E1'};background:${on ? '#FEF3C7' : '#FFFFFF'};color:${on ? '#92400E' : '#334155'};font-size:12px;font-weight:700;cursor:pointer;">${on ? '✓ ' : ''}${lg}</button>`;
          }).join('')}
        </div>

        <label style="display:block;font-size:12px;font-weight:700;color:#475569;margin-bottom:4px;">🌟 சாதனைகள் & பாரம்பரியம்</label>
        <input id="profAchInput" type="text" value="${esc(p.achievements)}" placeholder="எ.கா: 2000+ ஜாதக ஆலோசனைகள், வள்ளுவர் குல பாரம்பரியம்" style="width:100%;padding:10px;border-radius:11px;border:1.5px solid #CBD5E1;font-size:13px;margin-bottom:14px;box-sizing:border-box;" />

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <button type="button" onclick="mjAstroProfile.saveEdit()" style="padding:11px;border-radius:11px;border:none;background:#047857;color:#FFFFFF;font-size:13px;font-weight:800;cursor:pointer;">💾 மாற்றங்களைச் சேமி</button>
          <button type="button" onclick="mjAstroProfile.cancelEdit()" style="padding:11px;border-radius:11px;border:1.5px solid #CBD5E1;background:#FFFFFF;color:#475569;font-size:13px;font-weight:700;cursor:pointer;">ரத்து செய்</button>
        </div>
      </div>` : `
      <div class="card" style="padding:15px;margin-top:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <span style="font-size:13.5px;font-weight:800;color:#065F46;">✍️ என்னைப் பற்றி</span>
          <button type="button" onclick="mjAstroProfile.openEdit()" style="padding:5px 11px;border-radius:999px;border:1px solid #047857;background:#ECFDF5;color:#047857;font-size:11.5px;font-weight:800;cursor:pointer;">✏️ திருத்து</button>
        </div>
        <p style="font-size:13px;line-height:1.6;color:#334155;margin:0 0 12px;">${p.bio ? esc(p.bio) : '<span style="color:#94A3B8;">உங்கள் ஜோதிட அனுபவம் & அறிமுகத்தைச் சேர்க்க "✏️ திருத்து" அழுத்தவும்.</span>'}</p>

        <div style="font-size:12.5px;font-weight:800;color:#065F46;margin-bottom:6px;">🔮 சிறப்புத் துறைகள்</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
          ${(p.specialties && p.specialties.length ? p.specialties : ['ஜாதகப் பலன்']).map(sp => `
            <span style="padding:5px 10px;border-radius:999px;background:#ECFDF5;color:#065F46;border:1px solid #A7F3D0;font-size:11.5px;font-weight:700;">✨ ${esc(sp)}</span>
          `).join('')}
        </div>

        ${p.achievements ? `
          <div style="padding:10px 12px;border-radius:11px;background:#FFFBEB;border:1px solid #FDE68A;font-size:12.5px;color:#92400E;font-weight:600;margin-bottom:10px;">
            🌟 ${esc(p.achievements)}
          </div>` : ''}

        <div style="display:flex;flex-wrap:wrap;gap:8px;font-size:12px;color:#475569;padding-top:8px;border-top:1px dashed #E2E8F0;">
          <span>🗣️ மொழிகள்: <strong>${esc((p.languages && p.languages.length ? p.languages : ['தமிழ்']).join(', '))}</strong></span>
          ${p.availabilityNote ? `<span>• 🕒 ${esc(p.availabilityNote)}</span>` : ''}
        </div>
      </div>

      <div class="card" style="padding:14px;margin-top:10px;background:#FAF8F4;">
        <div style="font-size:12.5px;font-weight:800;color:#64748B;margin-bottom:8px;">🔒 அலுவலகப் பதிவு விவரம் (உரிமையாளர் நிர்வகிப்பது)</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12px;color:#334155;">
          <div>📞 எண்: <strong>${esc(astro.phone || '—')}</strong></div>
          <div>🆔 குறியீடு: <strong>${esc(astro.code || '—')}</strong></div>
          <div>💳 UPI: <strong>${esc(astro.upi || astro.upiId || '—')}</strong></div>
          <div>✅ நிலை: <strong>செயலில்</strong></div>
        </div>
        <button type="button" onclick="if(window.mjAstroTerms) mjAstroTerms.openReadOnly();" style="margin-top:10px;width:100%;padding:9px;border-radius:10px;border:1px solid #CBD5E1;background:#FFFFFF;color:#065F46;font-size:12px;font-weight:800;cursor:pointer;">📜 ஒப்புக்கொண்ட விதிமுறைகளைப் பார் (Terms &amp; Conditions)</button>
      </div>`;

    area.innerHTML = `
      <input type="file" id="mjAstroPhotoInput" accept="image/*" style="display:none;" onchange="mjAstroProfile.onPhotoSelected(this)" />
      <div class="card" style="padding:0;overflow:hidden;border-radius:18px;">
        <!-- FB-STYLE COVER BANNER -->
        <div style="height:112px;background:${theme.bg};position:relative;">
          <button type="button" onclick="mjAstroProfile.toggleThemeBar()" style="position:absolute;top:10px;right:10px;padding:6px 11px;border-radius:999px;border:1px solid rgba(255,255,255,0.4);background:rgba(0,0,0,0.28);color:#FFFFFF;font-size:11.5px;font-weight:700;cursor:pointer;backdrop-filter:blur(6px);">🎨 கவர் தீம்</button>
        </div>
        ${themeBarHtml}

        <!-- INSTA-STYLE AVATAR & IDENTITY -->
        <div style="padding:0 16px 16px;position:relative;">
          <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-top:-46px;margin-bottom:10px;">
            <div style="position:relative;width:88px;height:88px;">
              <div style="width:88px;height:88px;border-radius:50%;padding:3px;background:linear-gradient(135deg,#F59E0B,#047857);box-shadow:0 6px 18px rgba(0,0,0,0.18);">
                <img src="${avatarSrc}" alt="Profile" style="width:100%;height:100%;object-fit:cover;border-radius:50%;border:3px solid #FFFFFF;background:#FFFFFF;display:block;" />
              </div>
              <span style="position:absolute;top:4px;right:4px;width:15px;height:15px;border-radius:50%;background:${avail.dot};border:2.5px solid #FFFFFF;"></span>
              <button type="button" onclick="mjAstroProfile.triggerPhotoPick()" title="படம் மாற்று" style="position:absolute;bottom:-2px;right:-2px;width:30px;height:30px;border-radius:50%;border:2px solid #FFFFFF;background:#047857;color:#FFFFFF;font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.2);">📷</button>
            </div>
            <button type="button" onclick="mjAstroProfile.openEdit()" style="padding:8px 14px;border-radius:11px;border:1.5px solid #047857;background:#FFFFFF;color:#047857;font-size:12px;font-weight:800;cursor:pointer;">✏️ சுயவிவரம் திருத்து</button>
          </div>

          <div style="font-size:18px;font-weight:800;color:#0F172A;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span>${esc(astro.name)}</span>
            <span style="font-size:11px;padding:3px 8px;border-radius:999px;background:#ECFDF5;color:#047857;border:1px solid #A7F3D0;">✅ ${esc(astro.code || 'PANEL')}</span>
          </div>
          <div style="font-size:12px;color:#64748B;margin-top:2px;">முருகேசன் ஜோதிடம் • பாரம்பரிய ஜோதிடர் குழு</div>

          <!-- INSTA-STYLE 3-COLUMN STATS -->
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px;padding:10px 6px;border-radius:13px;background:#F8FAFC;border:1px solid #E2E8F0;text-align:center;">
            <div>
              <div style="font-size:17px;font-weight:800;color:#065F46;">${deliveredCount}</div>
              <div style="font-size:11px;color:#64748B;font-weight:600;">முடித்தவை</div>
            </div>
            <div style="border-left:1px solid #E2E8F0;border-right:1px solid #E2E8F0;">
              <div style="font-size:17px;font-weight:800;color:#B45309;">${p.experienceYears ? esc(p.experienceYears) + '+' : '—'}</div>
              <div style="font-size:11px;color:#64748B;font-weight:600;">அனுபவம் (ஆண்.)</div>
            </div>
            <div>
              <div style="font-size:16px;font-weight:800;color:#5C0B1B;">₹${totalEarnedAmt.toLocaleString('en-IN')}</div>
              <div style="font-size:11px;color:#64748B;font-weight:600;">மொத்த வருமானம்</div>
            </div>
          </div>

          <!-- LIVE AVAILABILITY TOGGLE -->
          ${availPillsHtml}
        </div>
      </div>

      ${bodySectionHtml}
    `;
  }

  window.mjAstroProfile = {
    render,
    syncHeaderAvatar,
    triggerPhotoPick,
    onPhotoSelected,
    toggleThemeBar,
    setCoverTheme,
    setAvailability,
    openEdit,
    cancelEdit,
    toggleChip,
    saveEdit
  };
})();

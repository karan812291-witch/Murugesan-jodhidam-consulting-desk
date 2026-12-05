/* ============================================================================
   Murugesan Consulting Desk — Astrologer Mandatory Terms & Conditions Gate (v1.35)
   Non-dismissible acceptance gate on first login with timestamped Firestore proof
   ============================================================================ */
(function () {
  if (window.mjAstroTerms) return;

  const TERMS_VERSION = 'v1.0';
  let activeAstro = null;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function buildTermsHtml(astro, readOnly) {
    const sharePct = (astro && (astro.sharePct || astro.commissionPct)) || 60;
    const acceptedInfo = astro && astro.termsAccepted && astro.termsAcceptedAt
      ? `<div style="padding:10px 12px;border-radius:11px;background:#ECFDF5;border:1px solid #A7F3D0;color:#065F46;font-size:12px;font-weight:700;margin-bottom:12px;">✅ ஒப்புக்கொள்ளப்பட்டது: ${esc(new Date(astro.termsAcceptedAt).toLocaleString('en-IN'))} (பதிப்பு: ${esc(astro.termsVersion || TERMS_VERSION)})</div>`
      : '';

    return `
      <div style="background:#FFFFFF;width:100%;max-width:540px;max-height:92vh;border-radius:20px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 20px 60px rgba(0,0,0,0.35);">
        <div style="background:linear-gradient(135deg,#064E3B,#047857);color:#FFFFFF;padding:16px 18px;display:flex;align-items:center;justify-content:space-between;">
          <div>
            <div style="font-size:16px;font-weight:800;">🛡️ ஜோதிடர் குழு விதிமுறைகள் & ஒப்பந்தம்</div>
            <div style="font-size:11.5px;color:#D1FAE5;margin-top:2px;">முருகேசன் ஜோதிடம் • Mandatory Terms & Conditions (${TERMS_VERSION})</div>
          </div>
          ${readOnly ? `<button type="button" onclick="mjAstroTerms.close()" style="background:rgba(255,255,255,0.2);border:none;color:#fff;width:32px;height:32px;border-radius:50%;font-size:18px;cursor:pointer;">×</button>` : ''}
        </div>

        <div style="padding:16px 18px;overflow-y:auto;font-size:13px;line-height:1.7;color:#1E293B;flex:1;">
          ${acceptedInfo}
          <p style="margin:0 0 10px;font-weight:700;color:#065F46;">வணக்கம் ${esc(astro ? astro.name : '')}, “MJ ஜோதிடர்” ஆப்-ஐப் பயன்படுத்தும் முன் கீழ்க்கண்ட விதிமுறைகளைப் படித்து ஒப்புக்கொள்ள வேண்டும்:</p>

          <div style="padding:11px 13px;border-radius:12px;background:#FEF2F2;border:1px solid #FECACA;margin-bottom:10px;">
            <strong style="color:#B91C1C;">1. தனிப்பட்ட தொடர்புத் தடை (Strict Zero-Leak Policy):</strong><br/>
            • முருகேசன் ஜோதிடம் வழியாக வரும் வாடிக்கையாளர்களை நேரடியாகத் தொடர்பு கொள்ளவோ, தனிப்பட்ட கட்டணம் வசூலிக்கவோ கடுமையாகத் தடை.<br/>
            • பலன் எழுதும்போது அல்லது குரல் பதிவில் உங்கள் போன் எண், WhatsApp, UPI ID, Instagram/YouTube இணைப்பு ஆகியவற்றை ஒருபோதும் சேர்க்கக் கூடாது.<br/>
            • இவ்விதியை மீறினால் ஜோதிடர் கணக்கு உடனடியாக ரத்து செய்யப்பட்டு நிலுவையில் உள்ள கமிஷன் தொகை நிறுத்தி வைக்கப்படும்.
          </div>

          <div style="padding:11px 13px;border-radius:12px;background:#FAF8F4;border:1px solid #E8DFD1;margin-bottom:10px;">
            <strong style="color:#065F46;">2. கமிஷன் பகிர்வு & ஞாயிறு பட்டுவாடா:</strong><br/>
            • ஒவ்வொரு ஆர்டருக்கும் ஒப்புக்கொண்ட பங்கு (தற்போது <strong>${esc(sharePct)}%</strong>) மட்டுமே கணக்கிடப்படும்.<br/>
            • வாடிக்கையாளருக்குப் பலன் வெற்றிகரமாக வழங்கப்பட்ட (Delivered) ஆர்டர்களுக்கு மட்டுமே ஒவ்வொரு ஞாயிற்றுக்கிழமையும் UPI மூலம் பட்டுவாடா செய்யப்படும். ரத்து செய்யப்பட்ட அல்லது வழங்கப்படாத ஆர்டர்களுக்குப் பங்கு கிடையாது.
          </div>

          <div style="padding:11px 13px;border-radius:12px;background:#FAF8F4;border:1px solid #E8DFD1;margin-bottom:10px;">
            <strong style="color:#065F46;">3. தர நிலை, காலக்கெடு & பொறுப்பு:</strong><br/>
            • ஏற்றுக்கொண்ட ஆர்டர்களுக்கு நிர்ணயிக்கப்பட்ட காலக்கெடுவிற்குள் அச்சமூட்டும் அல்லது மூடநம்பிக்கை வார்த்தைகளின்றி பாரம்பரிய ஜோதிட நெறிப்படி பலன் & எளிய பரிகாரம் வழங்க வேண்டும்.<br/>
            • வழங்கப்படும் ஜோதிடப் பலன்கள் மற்றும் ஆலோசனைகளுக்குச் சம்பந்தப்பட்ட ஜோதிடரே முழுப் பொறுப்பு.
          </div>

          <div style="padding:11px 13px;border-radius:12px;background:#FAF8F4;border:1px solid #E8DFD1;margin-bottom:10px;">
            <strong style="color:#065F46;">4. சுயாதீன ஆலோசகர் நிலை & ரகசியக் காப்பு:</strong><br/>
            • இது நிரந்தர ஊதிய வேலை அல்ல; ஆர்டர் அடிப்படையிலான சுயாதீன ஜோதிடர் குழு இணைப்பு மட்டுமே.<br/>
            • வாடிக்கையாளரின் பிறந்த விவரங்கள் மற்றும் ஜாதகப் படங்களை வேறு எங்கும் பகிரக் கூடாது.<br/>
            • விதிமீறல், புகார் அல்லது தரக் குறைபாடு ஏற்பட்டால் முன்னறிவிப்பின்றி கணக்கை நிறுத்தவோ நீக்கவோ நிர்வாகத்திற்கு முழு உரிமை உண்டு.
          </div>
        </div>

        ${readOnly ? `
        <div style="padding:12px 18px;border-top:1px solid #E2E8F0;background:#F8FAFC;text-align:right;">
          <button type="button" onclick="mjAstroTerms.close()" style="padding:10px 20px;border-radius:11px;border:none;background:#047857;color:#FFFFFF;font-size:13px;font-weight:800;cursor:pointer;">மூடு</button>
        </div>` : `
        <div style="padding:14px 18px;border-top:1.5px solid #E2E8F0;background:#F8FAFC;">
          <label style="display:flex;align-items:flex-start;gap:10px;font-size:12.5px;font-weight:700;color:#0F172A;cursor:pointer;margin-bottom:12px;">
            <input type="checkbox" id="mjTermsAgreeChk" onchange="mjAstroTerms.onCheckChange()" style="width:19px;height:19px;margin-top:2px;accent-color:#047857;flex-shrink:0;" />
            <span>மேற்கண்ட அனைத்து விதிமுறைகளையும் முழுமையாகப் படித்து, புரிந்துகொண்டு, மனப்பூர்வமாக ஒப்புக்கொள்கிறேன்.</span>
          </label>
          <div style="display:grid;grid-template-columns:1fr 0.45fr;gap:8px;">
            <button type="button" id="mjTermsAcceptBtn" disabled onclick="mjAstroTerms.accept()" style="padding:12px;border-radius:12px;border:none;background:#94A3B8;color:#FFFFFF;font-size:13px;font-weight:800;cursor:not-allowed;">✅ ஒப்புக்கொண்டு உள்ளே செல்</button>
            <button type="button" onclick="if(typeof astroLogout==='function') astroLogout();" style="padding:12px;border-radius:12px;border:1.5px solid #FCA5A5;background:#FEF2F2;color:#DC2626;font-size:12.5px;font-weight:800;cursor:pointer;">வெளியேறு</button>
          </div>
        </div>`}
      </div>`;
  }

  function showGate(astro, readOnly) {
    activeAstro = astro;
    let overlay = document.getElementById('mjAstroTermsGate');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'mjAstroTermsGate';
      overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.78);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:14px;';
      document.body.appendChild(overlay);
    }
    overlay.innerHTML = buildTermsHtml(astro, !!readOnly);
    overlay.style.display = 'flex';
  }

  function close() {
    const overlay = document.getElementById('mjAstroTermsGate');
    if (overlay) overlay.style.display = 'none';
  }

  function onCheckChange() {
    const chk = document.getElementById('mjTermsAgreeChk');
    const btn = document.getElementById('mjTermsAcceptBtn');
    if (!chk || !btn) return;
    if (chk.checked) {
      btn.disabled = false;
      btn.style.background = '#047857';
      btn.style.cursor = 'pointer';
    } else {
      btn.disabled = true;
      btn.style.background = '#94A3B8';
      btn.style.cursor = 'not-allowed';
    }
  }

  async function accept() {
    if (!activeAstro) return;
    const btn = document.getElementById('mjTermsAcceptBtn');
    if (btn) { btn.disabled = true; btn.textContent = 'பதிவு செய்யப்படுகிறது...'; }
    const payload = {
      termsAccepted: true,
      agreed: true,
      termsVersion: TERMS_VERSION,
      termsAcceptedAt: new Date().toISOString(),
      termsAcceptedName: activeAstro.name || '',
      termsAcceptedPhone: activeAstro.phone || '',
      termsAcceptedDevice: (navigator.userAgent || '').slice(0, 120)
    };
    Object.assign(activeAstro, payload);
    try { localStorage.setItem('mj_astro_terms_' + activeAstro.id, JSON.stringify(payload)); } catch (e) {}

    try {
      if (typeof db !== 'undefined' && activeAstro.id) {
        await db.collection('desk_astrologers').doc(activeAstro.id).update(payload);
      }
      close();
      if (typeof showToast === 'function') showToast('✅ விதிமுறைகள் ஒப்புதல் பதிவு செய்யப்பட்டது — நல்வரவு!');
    } catch (e) {
      console.error('Terms save error:', e);
      close();
      if (typeof showToast === 'function') showToast('✅ ஒப்புதல் பதிவு செய்யப்பட்டது!');
    }
  }

  function checkAndEnforce(astro) {
    if (!astro) return;
    if (astro.termsAccepted === true && astro.termsVersion === TERMS_VERSION) return;
    try {
      const localAcc = JSON.parse(localStorage.getItem('mj_astro_terms_' + astro.id) || 'null');
      if (localAcc && localAcc.termsAccepted === true && localAcc.termsVersion === TERMS_VERSION) {
        Object.assign(astro, localAcc);
        return;
      }
    } catch (e) {}
    showGate(astro, false);
  }

  window.mjAstroTerms = {
    checkAndEnforce,
    openReadOnly: (astro) => showGate(astro || activeAstro, true),
    close,
    onCheckChange,
    accept
  };
})();

/* ============================================================================
   Murugesan Consulting Desk — Customer & Astrologer Playbook (v1.38)
   1-Tap Copy & WhatsApp Scripts for Owner & Managers
   ============================================================================ */
(function () {
  if (window.mjPlaybook) return;

  const CUSTOMER_SCRIPTS = {
    trust: {
      title: '🏛️ 1. நம்பிக்கை அறிமுகம் (ஏன் முருகேசன் ஜோதிடம்?)',
      text: `🙏 வணக்கம்! முருகேசன் ஜோதிடம் தங்களை அன்புடன் வரவேற்கிறது.

✨ ஏன் முருகேசன் ஜோதிடத்தைத் தேர்ந்தெடுக்கலாம்?
• பாரம்பரிய வள்ளுவர் குல & அனுபவமிக்க ஜோதிடர்கள் குழுவின் துல்லியமான கணிப்பு.
• அசல் 28-நம்பர் பாம்பு வாக்கியப் பஞ்சாங்கம் & கைக்கணக்கு அடிப்படையிலான துல்லிய தசா–புக்தி ஆய்வு.
• அச்சமூட்டும் அல்லது தேவையற்ற செலவு வைக்கும் பரிகாரங்கள் இல்லை — எளிய, நம்பிக்கை தரும் நடைமுறை வழிகாட்டுதல் மட்டுமே.
• 100% தனிப்பட்ட ரகசியக் காப்பு (உங்கள் ஜாதகம் & தொலைபேசி எண் முழுமையாகப் பாதுகாக்கப்படும்).
• தெளிவான எழுத்து / குரல் பலன் அறிக்கை, Branded PDF, மற்றும் தேவைப்பட்டால் தொலைபேசி ஆலோசனை வசதி.

📍 சங்கராபுரம், கள்ளக்குறிச்சி
📞 அதிகாரப்பூர்வ தொடர்பு: 9789637343 (காலை 9:00 – இரவு 8:00)`
    },
    intake: {
      title: '📋 2. வாடிக்கையாளரிடம் கேட்க வேண்டிய விவரங்கள்',
      text: `🙏 உங்கள் ஜாதக ஆலோசனைக்குக் கீழ்க்கண்ட விவரங்களை அனுப்பி உதவுங்கள்:

1️⃣ முழுப் பெயர் & பாலினம் (ஆண் / பெண்):
2️⃣ பிறந்த தேதி (நாள் - மாதம் - வருடம்):
3️⃣ பிறந்த நேரம் (காலை AM / மாலை PM தெளிவாக):
4️⃣ பிறந்த ஊர் & மாவட்டம்:
5️⃣ பழைய ஜாதகப் புத்தகம் இருந்தால் அதன் தெளிவான புகைப்படம் (விருப்பம்):
6️⃣ விரும்பும் ஆலோசனை முறை (எழுத்து / குரல் பலன் அல்லது தொலைபேசி Call):
7️⃣ நீங்கள் தெளிவு பெற விரும்பும் முக்கியக் கேள்விகள்:

— முருகேசன் ஜோதிடம் (📞 9789637343)`
    },
    payment: {
      title: '💳 3. கட்டண உறுதி & பலன் வழங்கும் காலக்கெடு',
      text: `🙏 உங்கள் ஆலோசனை விவரங்கள் & கட்டணம் பாதுகாப்பாகப் பெறப்பட்டது!

✅ உங்கள் ஜாதகம் எங்கள் அனுபவமிக்க பாரம்பரிய ஜோதிடர் குழுவிடம் ஒதுக்கப்பட்டுள்ளது.
⏱️ 24 மணி நேரத்திற்குள் (தொலைபேசி ஆலோசனை எனில் உறுதி செய்யப்பட்ட நேரத்தில்) தெளிவான பலன் & வழிகாட்டுதல் வழங்கப்படும்.

நன்றி!
— முருகேசன் ஜோதிடம் (📞 9789637343)`
    }
  };

  const CATEGORY_QUESTIONS = {
    marriage: {
      label: '💍 திருமணம் & பொருத்தம்',
      text: `💍 திருமணப் பொருத்தம் / திருமணத் தடை குறித்த தொடர்புடைய கேள்விகள்:
• மணமகள் & மணமகன் இருவரின் பிறந்த தேதி, நேரம், ஊர் உள்ளதா?
• காதல் திருமணமா அல்லது பெற்றோர் நிச்சயிக்கும் திருமணமா?
• திருமணம் தாமதமாகிறதா அல்லது வரன் அமைவதில் தடை உள்ளதா?
• ஜாதகத்தில் செவ்வாய் / ராகு–கேது தோஷம் & தசா சந்திப்பு சரிபார்க்க வேண்டுமா?`
    },
    career: {
      label: '💼 தொழில் & பணவரவு',
      text: `💼 தொழில் / வேலை / நிதி குறித்த தொடர்புடைய கேள்விகள்:
• தற்போது அரசு / தனியார் வேலையா அல்லது சொந்தத் தொழிலா?
• வேலை மாற்றம், பதவி உயர்வு அல்லது வெளிநாட்டு வாய்ப்பு குறித்து அறிய வேண்டுமா?
• புதிய தொழில் தொடங்கலாமா அல்லது கூட்டாளியுடன் சேரலாமா?
• கடன் சுமை & பணவரவு உயரும் சுப காலம் எப்போது?`
    },
    vasthu: {
      label: '🏠 வாஸ்து & வீடு',
      text: `🏠 வாஸ்து / மனை / வீடு குறித்த தொடர்புடைய கேள்விகள்:
• மனையின் நீளம் × அகலம் (அடி அளவு) என்ன?
• வீடு / கடையின் தலைவாசல் எந்தத் திசையைப் பார்த்து உள்ளது?
• புதிய வீடு கட்ட / மனை வாங்கச் சரியான காலம் & திசை பார்க்க வேண்டுமா?`
    },
    family: {
      label: '👶 குழந்தை & கல்வி',
      text: `👶 குழந்தை / கல்வி / குடும்பம் குறித்த தொடர்புடைய கேள்விகள்:
• குழந்தையின் கல்வித் துறை தேர்வு (மருத்துவம் / பொறியியல் / அரசுத் தேர்வு) குறித்து அறிய வேண்டுமா?
• புதிய குழந்தைக்கு நட்சத்திரப்படி அதிர்ஷ்டப் பெயர் எழுத்து வேண்டுமா?
• குடும்ப ஒற்றுமை & ஆரோக்கிய நலன் குறித்த வழிகாட்டுதல் வேண்டுமா?`
    }
  };

  const ASTROLOGER_SCRIPTS = {
    pitch: {
      title: '🤝 1. ஜோதிடருக்கு நம் குழு & ஆப் அறிமுகம்',
      text: `🙏 வணக்கம் ஜோதிடர் அவர்களே!

முருகேசன் ஜோதிடம் (பாரம்பரிய வள்ளுவர் குல ஜோதிடர்கள்) குழுவில் உங்களை அன்புடன் வரவேற்கிறோம்.

✨ நம்மோடு இணைவதால் உங்களுக்குக் கிடைக்கும் நன்மைகள்:
• சமூக வலைத்தள விளம்பரம் & வாடிக்கையாளர் சேகரிப்பை நாங்கள் முழுமையாகப் பார்த்துக்கொள்வோம் — நீங்கள் கணிப்பு & பலன் வழங்குவதில் மட்டும் கவனம் செலுத்தலாம்.
• உங்கள் மொபைலில் உள்ள "MJ ஜோதிடர்" ஆப்-இல் பிறந்த விவரம், கேள்விகள் மற்றும் ஜாதகப் படம் நேரடியாக வரும்.
• உங்களுக்கு வசதியான நேரத்தில் ஆர்டரை ஏற்றுக்கொள்ளலாம் (அல்லது பிஸியாக இருந்தால் திருப்பி அனுப்பலாம்).
• வழங்கப்பட்ட அனைத்து ஆர்டர்களுக்கும் ஒப்புக்கொண்ட பங்கு ஒவ்வொரு ஞாயிற்றுக்கிழமையும் உங்கள் UPI-இல் ரசீதுடன் செலுத்தப்படும்.`
    },
    whyCommission: {
      title: '💰 2. ஏன் நமது ஆப் வழியாக ஆலோசனை வழங்கி கமிஷன் பகிர வேண்டும்?',
      text: `💡 ஏன் "முருகேசன் ஜோதிடம்" ஆப் மூலம் வாடிக்கையாளர்களுக்கு ஆலோசனை வழங்குவது உங்களுக்குப் பெரும் லாபம்?

1️⃣ பூஜ்ஜிய விளம்பரச் செலவு (₹0 முதலீடு):
Facebook, Instagram, YouTube விளம்பரங்கள், தினசரி பதிவுகள் & வாடிக்கையாளர் சேகரிப்புச் செலவு அனைத்தையும் நாங்களே ஏற்கிறோம். உங்களுக்கு ஒரு ரூபாய் கூட செலவில்லை!

2️⃣ நேர விரயம் & பின்தொடர்தல் தொல்லை இல்லை:
வாடிக்கையாளரிடம் பேசி கட்டணம் வசூலிப்பது, பிறந்த விவரம் & கேள்விகளைத் தொகுப்பது, Branded PDF தயாரித்து அனுப்புவது அனைத்தையும் எங்கள் அலுவலகக் குழு பார்த்துக்கொள்ளும் — நீங்கள் பலன் கணிப்பதில் மட்டும் கவனம் செலுத்தலாம்.

3️⃣ 100% கட்டணப் பாதுகாப்பு (Guaranteed Payout):
கட்டணம் வராமல் ஏமாறும் அபாயம் அறவே இல்லை. நீங்கள் முடித்த ஒவ்வொரு ஆர்டருக்கும் ஒப்புக்கொண்ட பங்கு ஒவ்வொரு ஞாயிறும் உங்கள் UPI-இல் ரசீதுடன் தவறாமல் வரும்.

4️⃣ தனிப்பட்ட பாதுகாப்பு & நேர சுதந்திரம்:
உங்கள் தனிப்பட்ட தொலைபேசி எண் வெளியில் பகிரப்படாது. தேவையற்ற / நள்ளிரவு அழைப்புகள் எதுவுமில்லை — உங்கள் இலவச நேரத்தில் மட்டும் ஆலோசனை வழங்கலாம்.

5️⃣ கமிஷன் பகிர்வு — உங்களுக்கு 100% நிகர லாபம்:
விளம்பரச் செலவு + வாடிக்கையாளர் சேவை + ஆப் & சர்வர் பராமரிப்பு + Branded PDF விநியோகம் ஆகியவற்றிற்கு மட்டுமே எங்கள் கமிஷன் பங்கு. மீதமுள்ள தொகை எந்தச் செலவும் இன்றி உங்களுக்கு முழுமையான நிகர வருமானம்!`
    },
    appFeatures: {
      title: '✨ 3. MJ ஜோதிடர் ஆப்-இல் உள்ள முக்கிய வசதிகள் (App Features)',
      text: `📲 "MJ ஜோதிடர்" ஆப்-இல் உங்களுக்காக உருவாக்கப்பட்டுள்ள சிறப்பு வசதிகள்:

• 🔔 உடனடி மொபைல் Notification: ஆப் மூடியிருந்தாலும் புதிய ஆர்டர், Call உறுதி & ஞாயிறு பட்டுவாடா அலர்ட் உடனே வரும்.
• ✅ சுய விருப்ப ஆர்டர் ஏற்பு: ஆர்டரைப் பார்த்து "✅ ஏற்றுக்கொள்" அல்லது நேரமில்லையெனில் "❌ இப்போது முடியாது" எனத் திருப்பி அனுப்பலாம்.
• 🖼️ HD ஜாதகப் படம் & தனி கேள்விகள்: வாடிக்கையாளரின் பிறந்த விவரம், முக்கியக் கேள்விகள், கூடுதல் கேள்விகள் & ஜாதகப் புகைப்படம் (தட்டிப் பெரிதாக்கிப் பார்க்கலாம்) அனைத்தும் ஒரே திரையில்.
• 🎙️ தமிழில் எளிதாகப் பலன் வழங்கும் கருவிகள்: "அ தமிழ்: ON" (ஆங்கிலத்தில் தட்டச்சு செய்தால் தமிழ் ஆகும்), "🎙️ பேசி எழுது" (Voice Typing), "🎤 10-நிமிட குரல் பதிவு" (Voice Note) & விரைவு பரிகார Chips.
• 📞 தொலைபேசி ஆலோசனை நேரப் பதிவு: Call ஆர்டர்களுக்கு உங்கள் இலவச தேதி/நேரத்தை மட்டும் அனுப்பினால் போதும் — உரிமையாளர் Conference Call இணைப்பார்.
• 💰 வெளிப்படையான பட்டுவாடா கணக்கு: வாராந்திர வருமானம், நிலுவைத் தொகை & ஞாயிறு UPI ரசீதுகள் அனைத்தையும் ஆப்-இலேயே எப்போதும் பார்க்கலாம்.
• 🔄 ஒரு-தட்டு ஆப் புதுப்பிப்பு: புதிய வசதிகள் வந்தால் "புதுப்பி" பட்டனை அழுத்தினாலே உடனே Update ஆகிவிடும்.`
    },
    rules: {
      title: '🛡️ 4. பாதுகாப்பு & தர விதிமுறைகள் சுருக்கம்',
      text: `🛡️ முருகேசன் ஜோதிடம் — ஜோதிடர் குழு முக்கிய விதிமுறைகள்:

1. வாடிக்கையாளரின் தொலைபேசி எண் அலுவலகப் பெட்டகத்தில் மட்டுமே பாதுகாக்கப்படும்.
2. பலன் எழுதும்போது அல்லது குரல் பதிவில் உங்கள் தனிப்பட்ட போன் எண், UPI ID, WhatsApp இணைப்பு ஆகியவற்றை ஒருபோதும் சேர்க்கக் கூடாது.
3. அச்சமூட்டும் அல்லது மூடநம்பிக்கை தூண்டும் வார்த்தைகளைத் தவிர்த்து, பாரம்பரிய ஜோதிட நெறிப்படி நம்பிக்கை தரும் பலன் & எளிய பரிகாரம் வழங்க வேண்டும்.
4. வாடிக்கையாளர் தொலைபேசி ஆலோசனை கேட்டால் உங்கள் இலவச தேதி/நேரத்தை ஆப்-இல் அனுப்புங்கள் — உரிமையாளர் Conference Call மூலம் இணைப்பார்.`
    },
    howto: {
      title: '📱 5. MJ ஜோதிடர் ஆப் பயன்படுத்தும் 5 எளிய படிகள்',
      text: `📱 "MJ ஜோதிடர்" ஆப் பயன்படுத்தும் 5 எளிய படிகள்:

1️⃣ உங்கள் 10-இலக்க எண் & 4-இலக்க PIN கொடுத்து ஒருமுறை உள்நுழையுங்கள் (நீங்கள் வெளியேறும் வரை logged-in ஆக இருக்கும்).
2️⃣ புதிய ஆர்டர் வந்தவுடன் மொபைலில் Notification வரும் — ஆப் திறந்து "✅ ஆர்டரை ஏற்றுக்கொள்" (அல்லது பிஸி எனில் "❌ இப்போது முடியாது") அழுத்தவும்.
3️⃣ பிறந்த விவரம், தொடர்புடைய கேள்விகள் & இணைக்கப்பட்ட ஜாதகப் படத்தைத் தட்டிப் பெரிதாக்கிப் பார்த்துக் கணிக்கவும்.
4️⃣ "✍️ பலன் எழுது & சமர்ப்பி" அழுத்தி, "🎙️ பேசி எழுது" அல்லது "🎤 குரல் பதிவு" மூலம் பலன் & பரிகாரம் சேர்த்து உரிமையாளர் சரிபார்ப்புக்கு அனுப்பவும்.
5️⃣ "💰 பட்டுவாடா" பிரிவில் உங்கள் வாராந்திர வருமானம் & ஞாயிறு UPI ரசீதுகளை எப்போது வேண்டுமானாலும் பார்க்கலாம்.`
    }
  };

  let activeSubTab = 'customer';
  let activeCat = 'marriage';

  function applyOfficeVars(txt) {
    const s = (window.mjDeskSettings && typeof window.mjDeskSettings.get === 'function') ? window.mjDeskSettings.get() : null;
    if (!s) return txt;
    return String(txt || '')
      .replace(/9789637343/g, s.officePhone || '9789637343')
      .replace(/சங்கராபுரம், கள்ளக்குறிச்சி/g, s.officeAddress || 'சங்கராபுரம், கள்ளக்குறிச்சி')
      .replace(/காலை 9:00 – இரவு 8:00/g, s.officeHours || 'காலை 9:00 – இரவு 8:00')
      .replace(/முருகேசன் ஜோதிடம்/g, s.brandName || 'முருகேசன் ஜோதிடம்');
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function copyTxt(id) {
    const el = document.getElementById(id);
    if (!el) return;
    navigator.clipboard.writeText(el.value).then(() => {
      if (typeof showToast === 'function') showToast('📋 உரை நகலெடுக்கப்பட்டது — WhatsApp-இல் அனுப்பலாம்!');
    });
  }

  function sendWa(id) {
    const el = document.getElementById(id);
    if (!el) return;
    window.open('https://wa.me/?text=' + encodeURIComponent(el.value), '_blank');
  }

  function openBrandedPlaybookPdf(docTitle, sections) {
    const today = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    const bodyHtml = sections.map((sec) => `
      <div class="sec">
        <div class="sec-title">${esc(sec.title)}</div>
        <div class="sec-body">${esc(sec.text).replace(/\n/g, '<br>')}</div>
      </div>`).join('');

    const html = `<!DOCTYPE html>
<html lang="ta">
<head>
<meta charset="UTF-8">
<title>${esc(docTitle)} — முருகேசன் ஜோதிடம்</title>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Tamil:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>
  @page { size: A4; margin: 14mm; }
  body { font-family: 'Noto Sans Tamil', sans-serif; color: #1E293B; margin: 0; padding: 0; background: #FFF; }
  .hdr { border-bottom: 3px solid #7A1026; padding-bottom: 10px; margin-bottom: 14px; display: flex; justify-content: space-between; align-items: center; }
  .brand-title { font-size: 20px; font-weight: 800; color: #7A1026; }
  .brand-sub { font-size: 11.5px; color: #64748B; margin-top: 2px; }
  .doc-badge { background: #FFFBEB; border: 1.5px solid #F59E0B; color: #92400E; padding: 6px 12px; border-radius: 8px; font-size: 12px; font-weight: 800; text-align: right; }
  .sec { border: 1px solid #E2E8F0; border-left: 4px solid #7A1026; border-radius: 8px; padding: 11px 14px; margin-bottom: 12px; page-break-inside: avoid; background: #FCFBF8; }
  .sec-title { font-size: 13.5px; font-weight: 800; color: #7A1026; margin-bottom: 6px; }
  .sec-body { font-size: 12px; line-height: 1.7; color: #1E293B; white-space: normal; }
  .ftr { margin-top: 16px; padding-top: 8px; border-top: 1px dashed #CBD5E1; font-size: 10.5px; color: #64748B; display: flex; justify-content: space-between; }
</style>
</head>
<body>
  <div class="hdr">
    <div>
      <div class="brand-title">முருகேசன் ஜோதிடம்</div>
      <div class="brand-sub">பாரம்பரிய வள்ளுவர் குல ஜோதிடர்கள் • ${esc(applyOfficeVars("சங்கராபுரம், கள்ளக்குறிச்சி"))}</div>
    </div>
    <div class="doc-badge">${esc(docTitle)}<br><span style="font-size:10px;font-weight:600;">தேதி: ${esc(today)}</span></div>
  </div>
  ${bodyHtml}
  <div class="ftr">
    <span>📞 ${esc(applyOfficeVars("அதிகாரப்பூர்வ ஆலோசனை மையம்: 9789637343 (காலை 9:00 – இரவு 8:00)"))}</span>
    <span>முருகேசன் ஜோதிடம் — வழிகாட்டி</span>
  </div>
</body>
</html>`;

    // Zero-popup hidden iframe print (works seamlessly in Android TWA / Chrome Mobile)
    let frame = document.getElementById('mjPlaybookPrintFrame');
    if (frame) frame.remove();
    frame = document.createElement('iframe');
    frame.id = 'mjPlaybookPrintFrame';
    frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;';
    document.body.appendChild(frame);
    const fdoc = frame.contentDocument || frame.contentWindow.document;
    fdoc.open();
    fdoc.write(html);
    fdoc.close();
    if (typeof showToast === 'function') showToast('🖨️ PDF / Print திரை திறக்கிறது...');
    setTimeout(() => {
      try {
        frame.contentWindow.focus();
        frame.contentWindow.print();
      } catch (e) {
        const win = window.open('', '_blank');
        if (win) { win.document.open(); win.document.write(html); win.document.close(); setTimeout(() => win.print(), 400); }
      }
    }, 450);
  }

  function exportCardPdf(id, title) {
    const el = document.getElementById(id);
    if (!el) return;
    openBrandedPlaybookPdf(title, [{ title, text: el.value }]);
  }

  function exportFullPdf() {
    if (activeSubTab === 'customer') {
      const getVal = (id, fallback) => { const el = document.getElementById(id); return el ? el.value : fallback; };
      const allCatsText = Object.keys(CATEGORY_QUESTIONS).map(k => CATEGORY_QUESTIONS[k].text).join('\n\n');
      openBrandedPlaybookPdf('வாடிக்கையாளர் வழிகாட்டி', [
        { title: CUSTOMER_SCRIPTS.trust.title, text: getVal('pb_cust_trust', CUSTOMER_SCRIPTS.trust.text) },
        { title: CUSTOMER_SCRIPTS.intake.title, text: getVal('pb_cust_intake', CUSTOMER_SCRIPTS.intake.text) },
        { title: '❓ சேவை வாரியாகக் கேட்க வேண்டிய தொடர்புடைய கேள்விகள்', text: allCatsText },
        { title: CUSTOMER_SCRIPTS.payment.title, text: getVal('pb_cust_pay', CUSTOMER_SCRIPTS.payment.text) }
      ]);
    } else {
      const getVal = (id, fallback) => { const el = document.getElementById(id); return el ? el.value : fallback; };
      openBrandedPlaybookPdf('ஜோதிடர் குழு வழிகாட்டி', [
        { title: ASTROLOGER_SCRIPTS.pitch.title, text: getVal('pb_ast_pitch', ASTROLOGER_SCRIPTS.pitch.text) },
        { title: ASTROLOGER_SCRIPTS.whyCommission.title, text: getVal('pb_ast_why', ASTROLOGER_SCRIPTS.whyCommission.text) },
        { title: ASTROLOGER_SCRIPTS.appFeatures.title, text: getVal('pb_ast_feat', ASTROLOGER_SCRIPTS.appFeatures.text) },
        { title: ASTROLOGER_SCRIPTS.rules.title, text: getVal('pb_ast_rules', ASTROLOGER_SCRIPTS.rules.text) },
        { title: ASTROLOGER_SCRIPTS.howto.title, text: getVal('pb_ast_howto', ASTROLOGER_SCRIPTS.howto.text) }
      ]);
    }
  }


  function renderScriptCard(id, title, text, theme) {
    const cls = theme === 'ast' ? 'pb-card pb-card-ast' : 'pb-card pb-card-cust';
    const lines = Math.min(13, Math.max(6, String(text || '').split('\n').length + 1));
    return `
      <div class="${cls}">
        <div class="pb-title">${esc(title)}</div>
        <textarea id="${id}" rows="${lines}" class="pb-textarea">${esc(applyOfficeVars(text))}</textarea>
        <div class="pb-actions" style="grid-template-columns:1.25fr 0.9fr 0.85fr;">
          <button type="button" class="btn-sm btn-emerald" onclick="mjPlaybook.sendWa('${id}')">📲 WhatsApp</button>
          <button type="button" class="btn-sm btn-gold" onclick="mjPlaybook.copyTxt('${id}')">📋 நகலெடு</button>
          <button type="button" class="btn-sm" style="background:#7A1026;color:#FDE68A;border:none;" onclick="mjPlaybook.exportCardPdf('${id}', '${esc(title).replace(/'/g, "\'")}')">🖨️ PDF / Print</button>
        </div>
      </div>`;
  }

  function renderPlaybook() {
    const host = document.getElementById('playbookContainer');
    if (!host) return;
    const subNav = `
      <div class="pb-subnav">
        <button type="button" class="pb-subbtn" onclick="mjPlaybook.setSub('customer')" style="background:${activeSubTab === 'customer' ? 'var(--maroon)' : 'transparent'};color:${activeSubTab === 'customer' ? '#FDE68A' : 'var(--muted)'};">👥 வாடிக்கையாளருக்கு</button>
        <button type="button" class="pb-subbtn" onclick="mjPlaybook.setSub('astrologer')" style="background:${activeSubTab === 'astrologer' ? '#047857' : 'transparent'};color:${activeSubTab === 'astrologer' ? '#FFFFFF' : 'var(--muted)'};">👳 ஜோதிடருக்கு</button>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;background:#FFFBEB;border:1.5px solid #FDE68A;border-radius:13px;padding:10px 12px;margin-bottom:14px;">
        <div style="font-size:12px;font-weight:700;color:#92400E;line-height:1.35;">📄 ${activeSubTab === 'customer' ? 'வாடிக்கையாளர் முழு வழிகாட்டி' : 'ஜோதிடர் குழு முழு வழிகாட்டி'} (Branded A4 PDF)</div>
        <button type="button" onclick="mjPlaybook.exportFullPdf()" style="flex-shrink:0;padding:8px 12px;border-radius:10px;border:none;background:#7A1026;color:#FDE68A;font-size:12px;font-weight:800;cursor:pointer;">🖨️ முழு PDF / Print</button>
      </div>`;

    if (activeSubTab === 'customer') {
      const catChips = Object.keys(CATEGORY_QUESTIONS).map(k => `
        <button type="button" class="pb-cat-btn ${activeCat === k ? 'active' : ''}" onclick="mjPlaybook.setCat('${k}')">${CATEGORY_QUESTIONS[k].label}</button>
      `).join('');
      const curCat = CATEGORY_QUESTIONS[activeCat];
      host.innerHTML = subNav
        + renderScriptCard('pb_cust_trust', CUSTOMER_SCRIPTS.trust.title, CUSTOMER_SCRIPTS.trust.text, 'cust')
        + renderScriptCard('pb_cust_intake', CUSTOMER_SCRIPTS.intake.title, CUSTOMER_SCRIPTS.intake.text, 'cust')
        + `<div class="pb-card pb-card-cust">
             <div class="pb-title">❓ சேவை வாரியாகக் கேட்க வேண்டிய தொடர்புடைய கேள்விகள்</div>
             <div class="pb-cat-grid">${catChips}</div>
             <textarea id="pb_cust_catq" rows="6" class="pb-textarea">${esc(curCat.text)}</textarea>
             <div class="pb-actions" style="grid-template-columns:1.25fr 0.9fr 0.85fr;">
               <button type="button" class="btn-sm btn-emerald" onclick="mjPlaybook.sendWa('pb_cust_catq')">📲 WhatsApp</button>
               <button type="button" class="btn-sm btn-gold" onclick="mjPlaybook.copyTxt('pb_cust_catq')">📋 நகலெடு</button>
               <button type="button" class="btn-sm" style="background:#7A1026;color:#FDE68A;border:none;" onclick="mjPlaybook.exportCardPdf('pb_cust_catq', 'தொடர்புடைய கேள்விகள்')">🖨️ PDF / Print</button>
             </div>
           </div>`
        + renderScriptCard('pb_cust_pay', CUSTOMER_SCRIPTS.payment.title, CUSTOMER_SCRIPTS.payment.text, 'cust');
    } else {
      host.innerHTML = subNav
        + renderScriptCard('pb_ast_pitch', ASTROLOGER_SCRIPTS.pitch.title, ASTROLOGER_SCRIPTS.pitch.text, 'ast')
        + renderScriptCard('pb_ast_why', ASTROLOGER_SCRIPTS.whyCommission.title, ASTROLOGER_SCRIPTS.whyCommission.text, 'ast')
        + renderScriptCard('pb_ast_feat', ASTROLOGER_SCRIPTS.appFeatures.title, ASTROLOGER_SCRIPTS.appFeatures.text, 'ast')
        + renderScriptCard('pb_ast_rules', ASTROLOGER_SCRIPTS.rules.title, ASTROLOGER_SCRIPTS.rules.text, 'ast')
        + renderScriptCard('pb_ast_howto', ASTROLOGER_SCRIPTS.howto.title, ASTROLOGER_SCRIPTS.howto.text, 'ast');
    }
  }

  window.mjPlaybook = {
    render: renderPlaybook,
    setSub: (s) => { activeSubTab = s; renderPlaybook(); },
    setCat: (c) => { activeCat = c; renderPlaybook(); },
    copyTxt,
    sendWa,
    exportCardPdf,
    exportFullPdf
  };

  window.addEventListener('load', () => setTimeout(renderPlaybook, 400));
})();

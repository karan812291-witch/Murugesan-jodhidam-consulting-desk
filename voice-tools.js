/* ============================================================================
   Murugesan Consulting Desk — Tamil Voice Typing (STT) & Voice Note Recorder
   v1.5 Enterprise Audio Module (Zero External Storage Cost — Opus 16kbps)
   ============================================================================ */
(function () {
  if (window.mjVoice) return;

  let activeRecog = null;
  let activeBtn = null;
  let mediaRecorder = null;
  let audioChunks = [];
  let recTimerInterval = null;
  let recSeconds = 0;
  const MAX_REC_SECONDS = 600; // 10 mins max (~600KB at 8kbps Opus — safe for Firestore 1MB doc limit)

  function fmtSec(s) {
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  // --------------------------------------------------------------------------
  // 1. TAMIL VOICE TYPING (Speech-to-Text via Web Speech API ta-IN)
  // --------------------------------------------------------------------------
  function stopVoiceTyping() {
    if (activeRecog) {
      try { activeRecog.stop(); } catch (e) {}
      activeRecog = null;
    }
    if (activeBtn) {
      activeBtn.textContent = '🎙️ பேசி எழுது';
      activeBtn.style.background = '#FFFFFF';
      activeBtn.style.color = '#5C0B1B';
      activeBtn.style.borderColor = '#CBD5E1';
      activeBtn = null;
    }
  }

  function toggleVoiceTyping(targetId, btnEl) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      if (typeof showToast === 'function') showToast('இந்த உலாவியில் தமிழ் Voice Typing ஆதரவில்லை (Chrome பயன்படுத்தவும்).');
      return;
    }
    if (activeRecog && activeBtn === btnEl) {
      stopVoiceTyping();
      return;
    }
    stopVoiceTyping();

    const target = document.getElementById(targetId);
    if (!target) return;

    const recog = new SpeechRec();
    recog.lang = 'ta-IN';
    recog.continuous = true;
    recog.interimResults = false;

    activeRecog = recog;
    activeBtn = btnEl;
    btnEl.textContent = '🔴 கேட்கிறது... (நிறுத்து)';
    btnEl.style.background = '#DC2626';
    btnEl.style.color = '#FFFFFF';
    btnEl.style.borderColor = '#DC2626';

    recog.onresult = function (ev) {
      let spoken = '';
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        if (ev.results[i].isFinal) {
          spoken += ev.results[i][0].transcript + ' ';
        }
      }
      if (spoken.trim()) {
        const cur = target.value;
        target.value = (cur && !/\s$/.test(cur) ? cur + ' ' : cur) + spoken.trim() + ' ';
        target.dispatchEvent(new Event('input', { bubbles: true }));
      }
    };

    recog.onerror = function (ev) {
      if (ev.error === 'not-allowed') {
        if (typeof showToast === 'function') showToast('மைக்ரோஃபோன் அனுமதி (Microphone Permission) வழங்கவும்.');
      }
      stopVoiceTyping();
    };

    recog.onend = function () {
      stopVoiceTyping();
    };

    try {
      recog.start();
    } catch (e) {
      stopVoiceTyping();
    }
  }

  // --------------------------------------------------------------------------
  // 2. VOICE NOTE RECORDER (16kbps Opus/WebM compressed Base64)
  // --------------------------------------------------------------------------
  async function toggleAudioRecord(uiIds, onSaved) {
    const btn = document.getElementById(uiIds.btnId);
    const statusEl = document.getElementById(uiIds.statusId);
    const playerWrap = document.getElementById(uiIds.playerWrapId);

    // Stop if already recording
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop();
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (typeof showToast === 'function') showToast('இந்த சாதனத்தில் குரல் பதிவு ஆதரவில்லை.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      let mime = 'audio/webm;codecs=opus';
      if (!MediaRecorder.isTypeSupported(mime)) {
        mime = MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm'
          : (MediaRecorder.isTypeSupported('audio/mp4') ? 'audio/mp4' : '');
      }
      const opts = mime ? { mimeType: mime, audioBitsPerSecond: 8000 } : { audioBitsPerSecond: 8000 };
      mediaRecorder = new MediaRecorder(stream, opts);
      audioChunks = [];
      recSeconds = 0;

      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) audioChunks.push(e.data);
      };

      mediaRecorder.onstop = () => {
        clearInterval(recTimerInterval);
        stream.getTracks().forEach(t => t.stop());
        if (btn) {
          btn.textContent = '🎤 புதிய குரல் பதிவு';
          btn.style.background = '#5C0B1B';
          btn.style.color = '#FFFFFF';
        }
        const finalMime = mediaRecorder.mimeType || mime || 'audio/webm';
        const blob = new Blob(audioChunks, { type: finalMime });
        if (blob.size > 720 * 1024) {
          if (typeof showToast === 'function') showToast('குரல் பதிவு 720KB-ஐ விட அதிகம். தயவுசெய்து 10 நிமிடத்திற்குள் பதிவு செய்யவும்.');
          return;
        }
        const reader = new FileReader();
        reader.onloadend = () => {
          const dataUrl = reader.result;
          const durStr = fmtSec(recSeconds);
          if (statusEl) statusEl.textContent = '✅ பதிவு தயார் (' + durStr + ')';
          renderAudioPlayer(playerWrap, dataUrl, durStr, finalMime, onSaved);
          if (typeof onSaved === 'function') onSaved({ dataUrl, duration: durStr, mime: finalMime });
        };
        reader.readAsDataURL(blob);
      };

      mediaRecorder.start(500);
      if (btn) {
        btn.textContent = '⏹️ பதிவை நிறுத்து';
        btn.style.background = '#DC2626';
        btn.style.color = '#FFFFFF';
      }
      if (statusEl) statusEl.textContent = '🔴 பதிவு ஆகிறது... 00:00 / 10:00';
      recTimerInterval = setInterval(() => {
        recSeconds++;
        if (statusEl) statusEl.textContent = '🔴 பதிவு ஆகிறது... ' + fmtSec(recSeconds) + ' / 10:00';
        if (recSeconds >= MAX_REC_SECONDS && mediaRecorder && mediaRecorder.state === 'recording') {
          mediaRecorder.stop();
        }
      }, 1000);
    } catch (e) {
      if (typeof showToast === 'function') showToast('மைக்ரோஃபோன் அனுமதி தேவை: ' + (e.message || e.name));
    }
  }

  function renderAudioPlayer(wrapEl, dataUrl, duration, mime, onClear) {
    if (!wrapEl) return;
    if (!dataUrl) {
      wrapEl.innerHTML = '<div style="font-size:12px;color:#64748B;">இதுவரை குரல் பதிவு எதுவுமில்லை.</div>';
      return;
    }
    wrapEl.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:8px;">
        <div style="font-size:12px;font-weight:700;color:#047857;">🎧 குரல் பதிவு (${duration || 'Audio'})</div>
        <audio controls src="${dataUrl}" style="width:100%;height:38px;"></audio>
      </div>
    `;
  }

  async function shareAudioNote(dataUrl, orderId, mime) {
    if (!dataUrl) {
      if (typeof showToast === 'function') showToast('பகிர குரல் பதிவு இல்லை.');
      return;
    }
    try {
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      const ext = (mime || blob.type || '').includes('mp4') ? 'm4a' : 'webm';
      const filename = `Murugesan_Jodhidam_${orderId || 'Voice'}.${ext}`;
      const file = new File([blob], filename, { type: blob.type || 'audio/webm' });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: 'முருகேசன் ஜோதிடம் — குரல் பலன் (' + orderId + ')',
          text: 'முருகேசன் ஜோதிடம் அதிகாரப்பூர்வ குரல் பலன் — ஆர்டர்: ' + orderId,
          files: [file]
        });
        return;
      }
      // Fallback: direct download so user can attach in WhatsApp
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      a.click();
      if (typeof showToast === 'function') showToast('📥 குரல் கோப்பு பதிவிறக்கம் ஆனது — WhatsApp-இல் அனுப்பலாம்!');
    } catch (e) {
      if (e.name !== 'AbortError' && typeof showToast === 'function') {
        showToast('பகிர்வு தோல்வி: ' + (e.message || e.name));
      }
    }
  }

  window.mjVoice = {
    toggleVoiceTyping,
    stopVoiceTyping,
    toggleAudioRecord,
    renderAudioPlayer,
    shareAudioNote
  };
})();

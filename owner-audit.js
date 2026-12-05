/* ============================================================================
   Murugesan Consulting Desk — Tamper-Proof Owner Audit Log (v1.38)
   Append-only log in desk_audit_logs (Readable ONLY by Owner; zero edit/delete)
   ============================================================================ */
(function () {
  if (window.mjOwnerAudit) return;

  let activeFilter = 'all';
  let cachedLogs = [];

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  async function log(action, summary, meta) {
    try {
      if (typeof db === 'undefined') return;
      const u = (typeof auth !== 'undefined' && auth.currentUser) ? auth.currentUser : null;
      const role = (typeof state !== 'undefined' && state.currentRole) ? state.currentRole : 'unknown';
      const actorName = (typeof state !== 'undefined' && state.currentManagerName) ? state.currentManagerName : (u ? u.email : 'Unknown');
      await db.collection('desk_audit_logs').add({
        action: String(action || 'event'),
        summary: String(summary || ''),
        meta: meta || {},
        actorRole: role,
        actorName: actorName,
        actorEmail: u ? (u.email || '') : '',
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        clientIso: new Date().toISOString()
      });
    } catch (e) {
      // Never block main workflow if audit write fails
      console.warn('Audit log skipped:', e);
    }
  }

  function ensureModal() {
    if (document.getElementById('modalOwnerAudit')) return;
    const div = document.createElement('div');
    div.className = 'modal-backdrop';
    div.id = 'modalOwnerAudit';
    div.innerHTML = `
      <div class="modal-sheet" style="max-width:580px;max-height:92vh;">
        <div class="modal-head">
          <h2>🕵️ உரிமையாளர் தணிக்கை (Owner Audit Log)</h2>
          <button class="modal-close" onclick="closeModal('modalOwnerAudit')">×</button>
        </div>
        <div class="modal-body" id="ownerAuditBody" style="gap:10px;"></div>
        <div class="modal-foot">
          <button type="button" class="btn-sm btn-outline" onclick="mjOwnerAudit.refresh()">🔄 புதுப்பி</button>
          <button type="button" class="btn-sm btn-primary" onclick="closeModal('modalOwnerAudit')">மூடு</button>
        </div>
      </div>`;
    document.body.appendChild(div);
  }

  function fmtTime(doc) {
    try {
      const d = doc.createdAt && typeof doc.createdAt.toDate === 'function' ? doc.createdAt.toDate() : new Date(doc.clientIso || Date.now());
      return d.toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: true });
    } catch (e) { return ''; }
  }

  function badgeInfo(action) {
    if (action.includes('delete')) return { bg: '#FEF2F2', cl: '#B91C1C', icon: '🔴' };
    if (action.includes('paid') || action.includes('payout')) return { bg: '#ECFDF5', cl: '#047857', icon: '💰' };
    if (action.includes('settings')) return { bg: '#FFFBEB', cl: '#B45309', icon: '⚙️' };
    return { bg: '#EFF6FF', cl: '#1D4ED8', icon: '📋' };
  }

  function renderList() {
    const body = document.getElementById('ownerAuditBody');
    if (!body) return;

    const filtered = cachedLogs.filter(x => {
      if (activeFilter === 'alerts') return x.action.includes('delete') || x.action.includes('settings');
      if (activeFilter === 'money') return x.action.includes('paid') || x.action.includes('payout') || x.action === 'order_created';
      if (activeFilter === 'partner') return x.actorRole !== 'owner';
      return true;
    });

    const pills = [
      { id: 'all', lbl: 'அனைத்தும் (' + cachedLogs.length + ')' },
      { id: 'partner', lbl: '👔 Partner மட்டும்' },
      { id: 'alerts', lbl: '🔴 நீக்கம் / அமைப்பு' },
      { id: 'money', lbl: '💰 கட்டணம் / ஆர்டர்' }
    ].map(p => `
      <button type="button" onclick="mjOwnerAudit.setFilter('${p.id}')" style="padding:7px 6px;border-radius:10px;border:none;font-size:11px;font-weight:800;cursor:pointer;background:${activeFilter === p.id ? 'var(--maroon)' : 'transparent'};color:${activeFilter === p.id ? '#FDE68A' : '#475569'};">${p.lbl}</button>
    `).join('');

    const rowsHtml = filtered.length ? filtered.map(x => {
      const b = badgeInfo(x.action);
      const actorBadge = x.actorRole === 'owner'
        ? '<span style="padding:2px 7px;border-radius:999px;background:#FEF3C7;color:#92400E;font-size:10.5px;font-weight:800;">👑 Owner</span>'
        : '<span style="padding:2px 7px;border-radius:999px;background:#DBEAFE;color:#1E40AF;font-size:10.5px;font-weight:800;">👔 ' + esc(x.actorName) + '</span>';
      return `
        <div style="padding:10px 12px;border-radius:12px;background:#FFFFFF;border:1px solid #E2E8F0;border-left:4px solid ${b.cl};">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:4px;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <span>${b.icon}</span>
              ${actorBadge}
            </div>
            <span style="font-size:10.5px;color:#64748B;font-weight:600;">${esc(fmtTime(x))}</span>
          </div>
          <div style="font-size:12.5px;font-weight:700;color:#0F172A;line-height:1.45;">${esc(x.summary)}</div>
        </div>`;
    }).join('') : `<div style="padding:24px;text-align:center;color:#64748B;font-size:13px;">இந்தப் பிரிவில் பதிவுகள் எதுவுமில்லை.</div>`;

    body.innerHTML = `
      <div style="padding:10px 12px;border-radius:11px;background:#ECFDF5;border:1px solid #A7F3D0;font-size:11.5px;color:#065F46;line-height:1.45;">
        🔒 <strong>அழிக்க முடியாத பதிவு (Tamper-Proof):</strong> இங்கு பதிவாகும் எந்த ஆர்டர், கட்டணம் அல்லது நீக்கப் பதிவையும் யாராலும் திருத்தவோ அழிக்கவோ முடியாது. உரிமையாளருக்கு மட்டுமே தெரியும்!
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;background:#F1F5F9;padding:4px;border-radius:12px;">${pills}</div>
      <div style="display:flex;flex-direction:column;gap:8px;">${rowsHtml}</div>
    `;
  }

  async function refresh() {
    const body = document.getElementById('ownerAuditBody');
    if (body) body.innerHTML = '<div style="padding:24px;text-align:center;color:#64748B;">தணிக்கை பதிவுகள் ஏற்றப்படுகிறது...</div>';
    try {
      const snap = await db.collection('desk_audit_logs').orderBy('createdAt', 'desc').limit(100).get();
      cachedLogs = snap.docs.map(d => Object.assign({ id: d.id }, d.data()));
      renderList();
    } catch (e) {
      if (body) body.innerHTML = '<div style="padding:16px;color:#DC2626;font-size:12.5px;">தணிக்கை பதிவுகளைப் படிக்க முடியவில்லை: ' + esc(e.message || e.code) + ' (Firestore Rules Publish செய்ததை உறுதிசெய்யவும்)</div>';
    }
  }

  function openAudit() {
    if (typeof state !== 'undefined' && state.currentRole !== 'owner') {
      if (typeof showToast === 'function') showToast('உரிமையாளருக்கு மட்டுமே அனுமதி உள்ளது.');
      return;
    }
    ensureModal();
    if (typeof openModal === 'function') openModal('modalOwnerAudit');
    refresh();
  }

  window.mjOwnerAudit = {
    log,
    open: openAudit,
    refresh,
    setFilter: (f) => { activeFilter = f; renderList(); }
  };
})();

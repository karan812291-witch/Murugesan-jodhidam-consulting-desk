/* ============================================================================
   Murugesan Consulting Desk — Social Media & Astrologer Trust Analytics (v1.38)
   Pure-SVG Donut Chart, Bar Graph, 7-Day Trend, Astrologer Ranking & Trust Score
   ============================================================================ */
(function () {
  if (window.mjDeskAnalytics) return;

  const PLATFORMS = [
    { key: 'Instagram',       label: '📸 Instagram',       color: '#E1306C', bg: '#FDF2F8' },
    { key: 'Facebook',        label: '📘 Facebook',        color: '#1877F2', bg: '#EFF6FF' },
    { key: 'YouTube',         label: '▶️ YouTube',         color: '#DC2626', bg: '#FEF2F2' },
    { key: 'WhatsApp Direct', label: '💬 WhatsApp Direct', color: '#10B981', bg: '#ECFDF5' },
    { key: 'Public App',      label: '📱 Public App',      color: '#D97706', bg: '#FFFBEB' }
  ];

  const ASTRO_COLORS = ['#047857', '#7A1026', '#1D4ED8', '#D97706', '#7C3AED', '#0891B2', '#BE185D', '#475569'];

  let activeSection = 'social'; // 'social' | 'astrologers'
  let activeRange = 'all';

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function toDateObj(ts) {
    if (!ts) return null;
    if (typeof ts.toDate === 'function') return ts.toDate();
    const d = new Date(ts);
    return isNaN(d.getTime()) ? null : d;
  }

  function getFilteredOrders() {
    if (typeof state === 'undefined' || !Array.isArray(state.publicOrders)) return [];
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const sevenDaysAgo = new Date(startOfToday.getTime() - 6 * 86400000);

    return state.publicOrders.filter(o => {
      const priv = (state.privateOrders && state.privateOrders[o.id]) || {};
      if (priv.isDeleted || o.status === 'cancelled') return false;
      const d = toDateObj(o.createdAt || priv.createdAt);
      if (activeRange === 'all') return true;
      if (!d) return false;
      if (activeRange === 'today') return d >= startOfToday;
      if (activeRange === '7d') return d >= sevenDaysAgo;
      if (activeRange === 'month') return d >= startOfMonth;
      return true;
    }).map(o => {
      const priv = (state.privateOrders && state.privateOrders[o.id]) || {};
      return {
        id: o.id,
        astrologerId: o.astrologerId || '',
        status: o.status || 'assigned',
        source: priv.leadSource || 'WhatsApp Direct',
        fee: Number(o.fee) || 0,
        ownerAmount: Number(o.ownerAmount) || 0,
        service: o.service || 'முழு ஜாதகப் பலன்',
        date: toDateObj(o.createdAt || priv.createdAt)
      };
    });
  }

  function buildDonutSvg(rows, total, centerSub) {
    const r = 56, cx = 74, cy = 74, sw = 20;
    const circ = 2 * Math.PI * r;
    if (!total) {
      return `<svg width="148" height="148" viewBox="0 0 148 148">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#E2E8F0" stroke-width="${sw}" />
        <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="#94A3B8">0</text>
      </svg>`;
    }
    let offset = 0;
    const slices = rows.filter(x => x.count > 0).map(x => {
      const len = (x.count / total) * circ;
      const dash = `${len.toFixed(2)} ${(circ - len).toFixed(2)}`;
      const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${x.color}" stroke-width="${sw}" stroke-dasharray="${dash}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})" />`;
      offset += len;
      return el;
    }).join('');
    return `<svg width="148" height="148" viewBox="0 0 148 148">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#F1F5F9" stroke-width="${sw}" />
      ${slices}
      <text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="22" font-weight="800" fill="#0F172A">${total}</text>
      <text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748B">${esc(centerSub || 'ஆர்டர்கள்')}</text>
    </svg>`;
  }

  function build7DayTrendHtml(allOrders) {
    const now = new Date();
    const today0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d0 = new Date(today0.getTime() - i * 86400000);
      const d1 = new Date(d0.getTime() + 86400000);
      const cnt = allOrders.filter(o => o.date && o.date >= d0 && o.date < d1).length;
      const lbl = d0.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
      days.push({ lbl, cnt });
    }
    const maxCnt = Math.max(1, ...days.map(d => d.cnt));
    return `
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end;height:108px;padding-top:14px;">
        ${days.map(d => {
          const h = Math.max(8, Math.round((d.cnt / maxCnt) * 72));
          return `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;">
            <span style="font-size:11px;font-weight:800;color:${d.cnt > 0 ? '#7A1026' : '#94A3B8'};">${d.cnt}</span>
            <div style="width:100%;max-width:28px;height:${h}px;border-radius:7px 7px 3px 3px;background:${d.cnt > 0 ? 'linear-gradient(180deg,#F59E0B,#7A1026)' : '#E2E8F0'};"></div>
            <span style="font-size:9.5px;color:#64748B;font-weight:600;white-space:nowrap;">${d.lbl}</span>
          </div>`;
        }).join('')}
      </div>`;
  }

  function computeAstroStats(orders) {
    const astros = (typeof state !== 'undefined' && Array.isArray(state.astrologers)) ? state.astrologers : [];
    const acceptedStatuses = ['accepted', 'in_progress', 'review', 'delivered'];
    return astros.map((a, idx) => {
      const mine = orders.filter(o => o.astrologerId === a.id);
      const accepted = mine.filter(o => acceptedStatuses.includes(o.status)).length;
      const delivered = mine.filter(o => o.status === 'delivered').length;
      const declined = mine.filter(o => o.status === 'declined').length;
      const pending = mine.filter(o => o.status === 'assigned').length;
      const decided = accepted + declined;
      const acceptRate = decided > 0 ? Math.round((accepted / decided) * 100) : (mine.length > 0 ? 100 : 0);
      const rev = mine.filter(o => o.status === 'delivered').reduce((s, o) => s + o.fee, 0);
      const comm = mine.filter(o => o.status === 'delivered').reduce((s, o) => s + o.ownerAmount, 0);
      let trustLabel = '⚪ புதியவர்';
      let trustBg = '#F1F5F9', trustCl = '#475569';
      if (decided > 0 || delivered > 0) {
        if (acceptRate >= 80 && accepted >= 1) {
          trustLabel = '⭐ மிக நம்பகமானவர்'; trustBg = '#ECFDF5'; trustCl = '#047857';
        } else if (acceptRate >= 50) {
          trustLabel = '🟡 சராசரி'; trustBg = '#FFFBEB'; trustCl = '#B45309';
        } else {
          trustLabel = '🔴 கவனம் தேவை'; trustBg = '#FEF2F2'; trustCl = '#B91C1C';
        }
      }
      return {
        id: a.id,
        name: a.name || 'ஜோதிடர்',
        code: a.code || 'AST',
        photoDataUrl: a.photoDataUrl || '',
        color: ASTRO_COLORS[idx % ASTRO_COLORS.length],
        total: mine.length,
        count: accepted,
        accepted,
        delivered,
        declined,
        pending,
        acceptRate,
        rev,
        comm,
        trustLabel,
        trustBg,
        trustCl
      };
    }).sort((a, b) => b.accepted - a.accepted || b.delivered - a.delivered || b.acceptRate - a.acceptRate);
  }

  function ensureModal() {
    if (document.getElementById('modalDeskAnalytics')) return;
    const div = document.createElement('div');
    div.className = 'modal-backdrop';
    div.id = 'modalDeskAnalytics';
    div.innerHTML = `
      <div class="modal-sheet" style="max-width:580px;max-height:92vh;">
        <div class="modal-head">
          <h2>📊 வணிக & ஜோதிடர் பகுப்பாய்வு (Analytics)</h2>
          <button class="modal-close" onclick="closeModal('modalDeskAnalytics')">×</button>
        </div>
        <div class="modal-body" id="deskAnalyticsBody" style="gap:12px;"></div>
        <div class="modal-foot">
          <button type="button" class="btn-sm btn-outline" onclick="closeModal('modalDeskAnalytics')">மூடு</button>
        </div>
      </div>`;
    document.body.appendChild(div);
  }

  function getFilteredOrdersForTrend() {
    if (typeof state === 'undefined' || !Array.isArray(state.publicOrders)) return [];
    return state.publicOrders.filter(o => {
      const priv = (state.privateOrders && state.privateOrders[o.id]) || {};
      return !priv.isDeleted && o.status !== 'cancelled';
    }).map(o => {
      const priv = (state.privateOrders && state.privateOrders[o.id]) || {};
      return { date: toDateObj(o.createdAt || priv.createdAt) };
    });
  }

  function render() {
    const body = document.getElementById('deskAnalyticsBody');
    if (!body) return;

    const orders = getFilteredOrders();

    const sectionNav = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;background:#FFFFFF;padding:5px;border-radius:14px;border:1.5px solid #E8DFD1;">
        <button type="button" onclick="mjDeskAnalytics.setSection('social')" style="padding:10px 6px;border-radius:10px;border:none;font-size:12.5px;font-weight:800;cursor:pointer;background:${activeSection === 'social' ? 'var(--maroon)' : 'transparent'};color:${activeSection === 'social' ? '#FDE68A' : '#475569'};">📱 சமூக வலைத்தளம்</button>
        <button type="button" onclick="mjDeskAnalytics.setSection('astrologers')" style="padding:10px 6px;border-radius:10px;border:none;font-size:12.5px;font-weight:800;cursor:pointer;background:${activeSection === 'astrologers' ? '#047857' : 'transparent'};color:${activeSection === 'astrologers' ? '#FFFFFF' : '#475569'};">👳 ஜோதிடர் செயல்திறன்</button>
      </div>`;

    const rangePills = [
      { id: 'all', lbl: 'அனைத்தும்' },
      { id: 'month', lbl: 'இந்த மாதம்' },
      { id: '7d', lbl: '7 நாட்கள்' },
      { id: 'today', lbl: 'இன்று' }
    ].map(r => `
      <button type="button" onclick="mjDeskAnalytics.setRange('${r.id}')" style="padding:7px 6px;border-radius:10px;border:none;font-size:11.5px;font-weight:800;cursor:pointer;background:${activeRange === r.id ? 'var(--maroon)' : 'transparent'};color:${activeRange === r.id ? '#FDE68A' : '#475569'};">${r.lbl}</button>
    `).join('');

    if (activeSection === 'astrologers') {
      const stats = computeAstroStats(orders);
      const totalAccepted = stats.reduce((s, a) => s + a.accepted, 0);
      const maxAcc = Math.max(1, ...stats.map(a => a.accepted));
      const topAst = stats[0] && stats[0].accepted > 0 ? stats[0] : null;
      const lowAst = stats.length > 1 ? stats.slice().reverse().find(a => a.total > 0 && a.id !== (topAst && topAst.id)) : null;

      const topBanner = topAst ? `
        <div style="padding:12px 14px;border-radius:14px;background:linear-gradient(135deg,#064E3B,#047857);color:#FFFFFF;box-shadow:0 6px 18px rgba(4,120,87,0.22);">
          <div style="font-size:11px;font-weight:700;color:#A7F3D0;">🏆 அதிக ஆர்டர் ஏற்று நம்பகமாகச் செயல்படுபவர்</div>
          <div style="font-size:17px;font-weight:800;margin-top:3px;">🥇 ${esc(topAst.name)} (${esc(topAst.code)}) — ${topAst.accepted} ஏற்றவை</div>
          <div style="font-size:12px;color:#ECFDF5;margin-top:4px;">முடித்தவை: <strong>${topAst.delivered}</strong> • ஏற்பு விகிதம்: <strong>${topAst.acceptRate}%</strong> • கமிஷன் லாபம்: <strong>₹${topAst.comm.toLocaleString('en-IN')}</strong></div>
        </div>` : `
        <div style="padding:14px;border-radius:14px;background:#F8FAFC;border:1px dashed #CBD5E1;text-align:center;color:#64748B;font-size:13px;">
          இந்தக் காலக்கட்டத்தில் ஜோதிடர்கள் ஏற்றுக்கொண்ட ஆர்டர்கள் இல்லை.
        </div>`;

      const lowBanner = lowAst ? `
        <div style="padding:10px 12px;border-radius:12px;background:#FFFBEB;border:1px solid #FDE68A;font-size:12px;color:#92400E;">
          📉 குறைவான ஏற்பு: <strong>${esc(lowAst.name)}</strong> — ஏற்றவை: <strong>${lowAst.accepted}</strong>, மறுத்தவை: <strong>${lowAst.declined}</strong> (${lowAst.acceptRate}%)
        </div>` : '';

      const legendHtml = stats.map((a, idx) => {
        const pct = totalAccepted ? Math.round((a.accepted / totalAccepted) * 100) : 0;
        return `<div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;padding:3px 0;">
          <span style="display:flex;align-items:center;gap:6px;font-weight:700;color:#334155;">
            <span style="width:10px;height:10px;border-radius:50%;background:${a.color};display:inline-block;"></span>
            #${idx + 1} ${esc(a.name)}
          </span>
          <span style="font-weight:800;color:#0F172A;">${a.accepted} (${pct}%)</span>
        </div>`;
      }).join('');

      const barsHtml = stats.map((a, idx) => {
        const medal = idx === 0 ? '🥇' : (idx === 1 ? '🥈' : (idx === 2 ? '🥉' : '#' + (idx + 1)));
        const barW = a.accepted ? Math.max(8, Math.round((a.accepted / maxAcc) * 100)) : 0;
        return `
          <div style="padding:10px 11px;border-radius:12px;background:#FAF8F4;border:1px solid #E8DFD1;margin-bottom:9px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:5px;flex-wrap:wrap;">
              <span style="font-size:13px;font-weight:800;color:#0F172A;">${medal} ${esc(a.name)} <span style="font-size:11px;color:#64748B;">(${esc(a.code)})</span></span>
              <span style="font-size:10.5px;font-weight:800;padding:2px 8px;border-radius:999px;background:${a.trustBg};color:${a.trustCl};">${a.trustLabel} (${a.acceptRate}%)</span>
            </div>
            <div style="width:100%;height:11px;border-radius:999px;background:#E2E8F0;overflow:hidden;margin-bottom:6px;">
              <div style="width:${barW}%;height:100%;border-radius:999px;background:${a.color};transition:width 0.35s ease;"></div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;font-size:11.5px;color:#475569;font-weight:700;">
              <span>✅ ஏற்றவை: <strong style="color:#047857;">${a.accepted}</strong></span>
              <span>📦 முடித்தவை: <strong>${a.delivered}</strong></span>
              <span>❌ மறுத்தவை: <strong style="color:${a.declined > 0 ? '#DC2626' : '#64748B'};">${a.declined}</strong></span>
              <span>💰 வசூல்: <strong>₹${a.rev.toLocaleString('en-IN')}</strong></span>
            </div>
          </div>`;
      }).join('');

      body.innerHTML = `
        ${sectionNav}
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;background:#F1F5F9;padding:4px;border-radius:12px;">${rangePills}</div>
        ${topBanner}
        ${lowBanner}
        <div style="padding:14px;border-radius:14px;background:#FFFFFF;border:1px solid #E2E8F0;">
          <div style="font-size:13px;font-weight:800;color:#065F46;margin-bottom:10px;">🍩 ஜோதிடர் வாரியான ஆர்டர் பங்கு (Share Map)</div>
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;justify-content:center;">
            ${buildDonutSvg(stats, totalAccepted, 'ஏற்றவை')}
            <div style="flex:1;min-width:155px;">${legendHtml || '<span style="color:#94A3B8;font-size:12px;">ஜோதிடர்கள் இல்லை</span>'}</div>
          </div>
        </div>
        <div style="padding:14px;border-radius:14px;background:#FFFFFF;border:1px solid #E2E8F0;">
          <div style="font-size:13px;font-weight:800;color:#065F46;margin-bottom:10px;">📊 யார் அதிகம் / யார் குறைவு & நம்பகத்தன்மை (Trust Ranking)</div>
          ${barsHtml || '<span style="color:#94A3B8;font-size:12px;">தரவு இல்லை</span>'}
        </div>
      `;
      return;
    }

    // SOCIAL MEDIA SECTION
    const totalOrders = orders.length;
    const totalRev = orders.reduce((s, o) => s + o.fee, 0);
    const totalComm = orders.reduce((s, o) => s + o.ownerAmount, 0);

    const statsMap = {};
    PLATFORMS.forEach(p => { statsMap[p.key] = { ...p, count: 0, rev: 0, comm: 0 }; });
    orders.forEach(o => {
      const k = statsMap[o.source] ? o.source : 'WhatsApp Direct';
      statsMap[k].count += 1;
      statsMap[k].rev += o.fee;
      statsMap[k].comm += o.ownerAmount;
    });
    const rows = Object.values(statsMap).sort((a, b) => b.count - a.count || b.rev - a.rev);
    const maxCount = Math.max(1, ...rows.map(r => r.count));
    const winner = rows[0] && rows[0].count > 0 ? rows[0] : null;

    const svcMap = {};
    orders.forEach(o => { svcMap[o.service] = (svcMap[o.service] || 0) + 1; });
    const topServices = Object.entries(svcMap).sort((a, b) => b[1] - a[1]).slice(0, 5);

    const winnerBanner = winner ? `
      <div style="padding:12px 14px;border-radius:14px;background:linear-gradient(135deg,#064E3B,#047857);color:#FFFFFF;box-shadow:0 6px 18px rgba(4,120,87,0.22);">
        <div style="font-size:11px;font-weight:700;color:#A7F3D0;">🏆 அதிக வாடிக்கையாளர்கள் தரும் சிறந்த தளம்</div>
        <div style="font-size:17px;font-weight:800;margin-top:3px;">${winner.label} — ${winner.count} வாடிக்கையாளர்கள் (${Math.round((winner.count / totalOrders) * 100)}%)</div>
        <div style="font-size:12px;color:#ECFDF5;margin-top:4px;">மொத்த வசூல்: <strong>₹${winner.rev.toLocaleString('en-IN')}</strong> • உங்கள் கமிஷன்: <strong>₹${winner.comm.toLocaleString('en-IN')}</strong></div>
      </div>` : `
      <div style="padding:14px;border-radius:14px;background:#F8FAFC;border:1px dashed #CBD5E1;text-align:center;color:#64748B;font-size:13px;">
        இந்தக் காலக்கட்டத்தில் ஆர்டர்கள் எதுவும் இல்லை. புதிய ஆர்டர்கள் பதிவானவுடன் Graph தானாகத் தோன்றும்!
      </div>`;

    const barsHtml = rows.map(r => {
      const pct = totalOrders ? Math.round((r.count / totalOrders) * 100) : 0;
      const barW = r.count ? Math.max(8, Math.round((r.count / maxCount) * 100)) : 0;
      return `
        <div style="margin-bottom:11px;">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12.5px;margin-bottom:4px;">
            <span style="font-weight:800;color:#1E293B;">${r.label}</span>
            <span style="font-weight:800;color:${r.color};">${r.count} பேர் (${pct}%) • ₹${r.rev.toLocaleString('en-IN')}</span>
          </div>
          <div style="width:100%;height:11px;border-radius:999px;background:#F1F5F9;overflow:hidden;">
            <div style="width:${barW}%;height:100%;border-radius:999px;background:${r.color};transition:width 0.35s ease;"></div>
          </div>
        </div>`;
    }).join('');

    const legendHtml = rows.map(r => {
      const pct = totalOrders ? Math.round((r.count / totalOrders) * 100) : 0;
      return `<div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;padding:3px 0;">
        <span style="display:flex;align-items:center;gap:6px;font-weight:700;color:#334155;">
          <span style="width:10px;height:10px;border-radius:50%;background:${r.color};display:inline-block;"></span>
          ${esc(r.key)}
        </span>
        <span style="font-weight:800;color:#0F172A;">${r.count} (${pct}%)</span>
      </div>`;
    }).join('');

    const svcHtml = topServices.length ? topServices.map(([name, cnt]) => `
      <span style="padding:5px 10px;border-radius:999px;background:#FFFBEB;border:1px solid #FDE68A;color:#92400E;font-size:11.5px;font-weight:700;">🔮 ${esc(name)}: <strong>${cnt}</strong></span>
    `).join('') : '<span style="font-size:12px;color:#94A3B8;">தரவு இல்லை</span>';

    body.innerHTML = `
      ${sectionNav}
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;background:#F1F5F9;padding:4px;border-radius:12px;">${rangePills}</div>
      ${winnerBanner}
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center;">
        <div style="padding:10px 6px;border-radius:12px;background:#FAF8F4;border:1px solid #E8DFD1;">
          <div style="font-size:18px;font-weight:800;color:var(--maroon);">${totalOrders}</div>
          <div style="font-size:10.5px;color:#64748B;font-weight:700;">மொத்த ஆர்டர்</div>
        </div>
        <div style="padding:10px 6px;border-radius:12px;background:#FAF8F4;border:1px solid #E8DFD1;">
          <div style="font-size:17px;font-weight:800;color:#047857;">₹${totalRev.toLocaleString('en-IN')}</div>
          <div style="font-size:10.5px;color:#64748B;font-weight:700;">மொத்த வசூல்</div>
        </div>
        <div style="padding:10px 6px;border-radius:12px;background:#FAF8F4;border:1px solid #E8DFD1;">
          <div style="font-size:17px;font-weight:800;color:#B45309;">₹${totalComm.toLocaleString('en-IN')}</div>
          <div style="font-size:10.5px;color:#64748B;font-weight:700;">கமிஷன் லாபம்</div>
        </div>
      </div>
      <div style="padding:14px;border-radius:14px;background:#FFFFFF;border:1px solid #E2E8F0;">
        <div style="font-size:13px;font-weight:800;color:var(--maroon);margin-bottom:10px;">🍩 தளம் வாரியான பங்கு (Share Map)</div>
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;justify-content:center;">
          ${buildDonutSvg(rows, totalOrders, 'ஆர்டர்கள்')}
          <div style="flex:1;min-width:155px;">${legendHtml}</div>
        </div>
      </div>
      <div style="padding:14px;border-radius:14px;background:#FFFFFF;border:1px solid #E2E8F0;">
        <div style="font-size:13px;font-weight:800;color:var(--maroon);margin-bottom:10px;">📊 தளம் வாரியான ஒப்பீடு (Bar Graph)</div>
        ${barsHtml}
      </div>
      <div style="padding:14px;border-radius:14px;background:#FFFFFF;border:1px solid #E2E8F0;">
        <div style="font-size:13px;font-weight:800;color:var(--maroon);margin-bottom:4px;">📈 கடந்த 7 நாட்கள் ஆர்டர் போக்கு</div>
        ${build7DayTrendHtml(getFilteredOrdersForTrend())}
      </div>
      <div style="padding:14px;border-radius:14px;background:#FFFFFF;border:1px solid #E2E8F0;">
        <div style="font-size:13px;font-weight:800;color:var(--maroon);margin-bottom:8px;">🔮 அதிகம் கேட்கப்படும் சேவைகள்</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">${svcHtml}</div>
      </div>
    `;
  }

  function openAnalytics(initialSection) {
    activeSection = initialSection || 'social';
    ensureModal();
    render();
    if (typeof openModal === 'function') openModal('modalDeskAnalytics');
  }

  window.mjDeskAnalytics = {
    open: openAnalytics,
    setSection: (s) => { activeSection = s; render(); },
    setRange: (r) => { activeRange = r; render(); },
    render
  };
})();

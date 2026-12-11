/* Settle demo: the practice dashboard. Sample patients only; nothing here is saved. */
(() => {
  'use strict';

  const IMG = { hand: 'img/raised_hand.png', tooth: 'img/tooth.png' };
  const LEVELS = ['Not flagged', 'A little nervous', 'Very nervous'];
  const DATA = [
    { id: 'priya', time: '09:00', name: 'Priya Nair', av: 'sage', visit: 'Check-up', visitLong: 'check-up with Dr [Name]', lvl: 0, streak: 31, walk: 'check-up',
      worries: [], helps: [{ text: 'Explain each step' }], updated: '28 November' },
    { id: 'sam', time: '10:30', name: 'Sam Okafor', av: 'lilac', visit: 'Check-up and filling', visitLong: 'check-up and filling with Dr [Name]', lvl: 2, streak: 14, walk: 'filling',
      worries: ['Needles', 'The drill sound', 'Not feeling in control'],
      helps: [{ text: 'Stop signal: raises left hand', stop: true }, { text: 'Explain each step' }, { text: 'Extra time booked' }], updated: '3 December' },
    { id: 'ewa', time: '11:45', name: 'Ewa Kowalska', av: 'peach', visit: 'Scale and polish', visitLong: 'scale and polish with the hygienist', lvl: 1, streak: 6, walk: 'scale and polish',
      worries: ['Gagging', 'Being judged'], helps: [{ text: 'Regular breaks' }, { text: 'Headphones' }], updated: '1 December' },
    { id: 'tom', time: '14:00', name: 'Tom Whitfield', av: 'sky', visit: 'Extraction', visitLong: 'extraction with Dr [Name]', lvl: 2, streak: 2, walk: 'extraction',
      worries: ['Pain', 'Needles'], helps: [{ text: 'Stop signal: says “pause”', stop: true }, { text: 'Fewer details' }], updated: '6 December' },
    { id: 'aisha', time: '15:30', name: 'Aisha Rahman', av: 'sand', visit: 'Check-up', visitLong: 'check-up with Dr [Name]', lvl: 0, streak: 22, walk: 'check-up',
      worries: [], helps: [], updated: '20 November' }
  ];
  const REQS = [
    { id: 'r1', name: 'Grace Mensah', av: 'peach', detail: 'Something hurts. Mornings, with extra time.' },
    { id: 'r2', name: 'Daniel Price', av: 'sky', detail: 'Hygienist visit. Any time.' }
  ];
  const ZONES = ['None', 'Top left', 'Top front', 'Top right', 'Bottom left', 'Bottom front', 'Bottom right'];
  const KEY_OF = { 'Top left': 'UL', 'Top front': 'UF', 'Top right': 'UR', 'Bottom left': 'LL', 'Bottom front': 'LF', 'Bottom right': 'LR' };

  const S = { sel: 'sam', sent: {}, focus: { sam: 'Bottom left' }, offered: {} };

  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const first = (n) => n.split(' ')[0];
  const initials = (n) => n.split(' ').map((w) => w.charAt(0)).join('');
  const meter = (lvl) => `<span class="meter" aria-hidden="true">${[0, 1, 2].map((i) => `<span${i <= lvl ? ' class="on"' : ''}></span>`).join('')}</span>`;

  const render = () => {
    const cur = DATA.find((p) => p.id === S.sel);
    const name = first(cur.name);
    const sent = !!S.sent[cur.id];
    const focus = S.focus[cur.id] || 'None';
    const open = REQS.filter((r) => !S.offered[r.id]).length;
    const very = DATA.filter((p) => p.lvl === 2).length, little = DATA.filter((p) => p.lvl === 1).length;

    document.getElementById('db-main').innerHTML = `
<div class="db-title-row">
  <h1 class="db-title">Today</h1>
  <p class="meta" style="font-size: 15px">${DATA.length} patients. ${very} very nervous, ${little} a little nervous.</p>
</div>

<div class="db-row">
  <section class="db-card db-list" aria-label="Today’s patients">
    ${DATA.map((p) => `<button class="pt" data-action="select" data-value="${p.id}" aria-pressed="${p.id === S.sel}">
      <span class="pt-time">${p.time}</span>
      <span class="av ${p.av}" aria-hidden="true">${initials(p.name)}</span>
      <span class="pt-text"><span class="pt-name">${esc(p.name)}</span><span class="pt-visit">${esc(p.visit)}</span></span>
      <span class="level">${LEVELS[p.lvl]}${meter(p.lvl)}</span>
    </button>`).join('')}
  </section>

  <section class="db-card db-detail" aria-label="Patient details">
    <div class="db-detail-head">
      <div class="db-who">
        <span class="av lg ${cur.av}" aria-hidden="true">${initials(cur.name)}</span>
        <div class="head" style="gap: 4px"><h2 class="db-name">${esc(cur.name)}</h2><p class="meta" style="font-size: 16px">${cur.time}, ${esc(cur.visitLong)}</p></div>
      </div>
      <span class="level-chip">${meter(cur.lvl)}<span>${LEVELS[cur.lvl]}</span></span>
    </div>

    <div class="db-sec db-two">
      <div class="head" style="gap: 10px">
        <h3 class="db-h3">Worried about</h3>
        ${cur.worries.length ? `<ul class="db-ul">${cur.worries.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>` : '<p class="meta" style="font-size: 16px">Nothing flagged</p>'}
      </div>
      <div class="head" style="gap: 10px">
        <h3 class="db-h3">What helps</h3>
        ${cur.helps.length ? `<ul class="db-ul">${cur.helps.map((h) => `<li>${h.stop ? `<img src="${IMG.hand}" alt="" width="22" height="22">` : ''}<span>${esc(h.text)}</span></li>`).join('')}</ul>` : '<p class="meta" style="font-size: 16px">No preferences set</p>'}
      </div>
      <p class="db-cap">Updated by ${esc(name)} in the app on ${cur.updated}.</p>
    </div>

    <div class="db-sec db-flex">
      <span class="round52"><img src="${IMG.tooth}" alt="" width="36" height="36"></span>
      <div class="head" style="flex: 1 1 240px; gap: 4px">
        <h3 class="db-h3">Before the visit</h3>
        <p style="font-size: 16px; line-height: 1.45">${sent ? `Sent today. ${esc(name)} will find it under Getting ready.` : `${esc(name)} hasn’t been sent the ${cur.walk} walkthrough yet.`}</p>
      </div>
      <button class="btn-sm lift" data-action="send-walk"${sent ? ' disabled' : ''}>${sent ? 'Walkthrough sent' : `Send ${cur.walk} walkthrough`}</button>
    </div>

    <div class="db-sec db-flex" style="gap: 18px 32px">
      <div class="db-model">
        ${SettleTeeth.svg({ small: true, focus: KEY_OF[focus] || null, label: `Mouth map. Focus area: ${focus.toLowerCase()}.` })}
        <div class="sides"><span>Patient’s left</span><span>Patient’s right</span></div>
      </div>
      <div class="head" style="flex: 1 1 320px; gap: 12px">
        <div class="head" style="gap: 4px">
          <h3 class="db-h3">Brushing focus after this visit</h3>
          <p class="meta" style="font-size: 15px">${focus === 'None' ? `${esc(name)}’s brushing coach gives every area the same time.` : `Shows in ${esc(name)}’s brushing coach as an orange outline on the ${focus.toLowerCase()}.`}</p>
        </div>
        <div class="chips">${ZONES.map((z) => `<button class="zone-pill lift" data-action="focus" data-value="${z}" aria-pressed="${z === focus}">${z}</button>`).join('')}</div>
        <p class="db-cap">Brushing streak: ${cur.streak} days, self-reported in the app.</p>
      </div>
    </div>
  </section>
</div>

<div class="db-row">
  <section class="db-card db-req" aria-label="Appointment requests">
    <div class="section-head" style="align-items: baseline; padding-bottom: 12px">
      <h2 class="h2 sm">Appointment requests</h2>
      <span class="meta">${open ? `${open} waiting` : 'All answered'}</span>
    </div>
    ${REQS.map((r) => {
      const done = !!S.offered[r.id];
      return `<div class="req">
      <span class="av ${r.av}" aria-hidden="true">${initials(r.name)}</span>
      <div class="req-text"><span style="font-size: 16px; font-weight: 650">${esc(r.name)}</span><span class="meta">${esc(r.detail)}</span></div>
      <button class="btn-sm quiet lift" data-action="offer" data-value="${r.id}"${done ? ' disabled' : ''}>${done ? 'Time offered' : 'Offer a time'}</button>
    </div>`;
    }).join('')}
  </section>

  <section class="db-card db-report" aria-label="Missed appointments">
    <div class="head" style="gap: 4px">
      <h2 class="h2 sm">Missed appointments this month</h2>
      <p class="meta">Fills in after 30 days of pilot data. Patients using the app are compared with everyone else at the practice.</p>
    </div>
    <div class="kv-grid">
      <div class="kv"><span class="k">Patients using the app</span><span class="v">—</span></div>
      <div class="kv"><span class="k">Everyone else</span><span class="v">—</span></div>
      <div class="kv"><span class="k">Chair time recovered</span><span class="v">—</span></div>
    </div>
  </section>
</div>`;
  };

  const ACTIONS = {
    select: (v) => { S.sel = v; },
    'send-walk': () => { S.sent[S.sel] = true; },
    focus: (v) => { S.focus[S.sel] = v; },
    offer: (v) => { S.offered[v] = true; }
  };
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el || !has(ACTIONS, el.dataset.action)) return;
    ACTIONS[el.dataset.action](el.dataset.value);
    render();
  });
  render();
})();

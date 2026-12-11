/* Settle demo: the patient app.
   No build step. Each screen is a template function, state lives in S, and the choices someone makes
   (profile, checklist, streak) are saved in localStorage so a reload keeps the demo where it was. */
(() => {
  'use strict';

  const IMG = {
    tooth: 'img/tooth.png', brush: 'img/toothbrush.png', hand: 'img/raised_hand.png', exhale: 'img/face_exhaling.png',
    hyacinth: 'img/hyacinth.png', chat: 'img/speech_balloon.png', drop: 'img/droplet.png', bubbles: 'img/bubbles.png',
    bulb: 'img/light_bulb.png', calendar: 'img/spiral_calendar.png', check: 'img/check_mark_button.png', sun: 'img/sun.png'
  };

  // Phosphor Icons (MIT): duotone pairs for the tab bar, plain paths for small marks.
  const ICON = {
    home: ['M216,120v96H152V152H104v64H40V120a8,8,0,0,1,2.34-5.66l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,216,120Z', 'M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z'],
    prepare: ['M216,64V192H104V64Z', 'M224,128a8,8,0,0,1-8,8H104a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM104,72H216a8,8,0,0,0,0-16H104a8,8,0,0,0,0,16ZM216,184H104a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16ZM43.58,55.16,48,52.94V104a8,8,0,0,0,16,0V40a8,8,0,0,0-11.58-7.16l-16,8a8,8,0,0,0,7.16,14.32ZM79.77,156.72a23.73,23.73,0,0,0-9.6-15.95,24.86,24.86,0,0,0-34.11,4.7,23.63,23.63,0,0,0-3.57,6.46,8,8,0,1,0,15,5.47,7.84,7.84,0,0,1,1.18-2.13,8.76,8.76,0,0,1,12-1.59A7.91,7.91,0,0,1,63.93,159a7.64,7.64,0,0,1-1.57,5.78,1,1,0,0,0-.08.11L33.59,203.21A8,8,0,0,0,40,216H72a8,8,0,0,0,0-16H56l19.08-25.53A23.47,23.47,0,0,0,79.77,156.72Z'],
    calm: ['M120,96a24,24,0,1,1,24-24A24,24,0,0,1,120,96Zm88-16a24,24,0,1,0,24,24A24,24,0,0,0,208,80Zm-56,80a24,24,0,1,0,24,24A24,24,0,0,0,152,160Z', 'M184,184a32,32,0,0,1-32,32c-13.7,0-26.95-8.93-31.5-21.22a8,8,0,0,1,15-5.56C137.74,195.27,145,200,152,200a16,16,0,0,0,0-32H40a8,8,0,0,1,0-16H152A32,32,0,0,1,184,184Zm-64-80a32,32,0,0,0,0-64c-13.7,0-26.95,8.93-31.5,21.22a8,8,0,0,0,15,5.56C105.74,60.73,113,56,120,56a16,16,0,0,1,0,32H24a8,8,0,0,0,0,16Zm88-32c-13.7,0-26.95,8.93-31.5,21.22a8,8,0,0,0,15,5.56C193.74,92.73,201,88,208,88a16,16,0,0,1,0,32H32a8,8,0,0,0,0,16H208a32,32,0,0,0,0-64Z'],
    brush: ['M216,79.76c.07,71.42-23.48,128.23-44,142.78a8,8,0,0,1-12.52-6C158,196.31,152,160,128,160s-30,36.31-31.51,56.53a8,8,0,0,1-12.52,6C63.48,208,39.93,151.18,40,79.76A47.94,47.94,0,0,1,88,32h80A47.94,47.94,0,0,1,216,79.76Z', 'M171,71.42,149.54,80,171,88.57A8,8,0,1,1,165,103.42L128,88.61,91,103.42A8,8,0,1,1,85,88.57L106.46,80,85,71.42A8,8,0,1,1,91,56.57l37,14.81,37-14.81A8,8,0,1,1,171,71.42Zm53,8.33c0,42.72-8,75.4-14.7,95.28-8.72,25.8-20.62,45.49-32.64,54a15.69,15.69,0,0,1-15.95,1.41,16.09,16.09,0,0,1-9.18-13.36C150.68,205.58,146.48,168,128,168s-22.68,37.59-23.53,49.11a16.09,16.09,0,0,1-16,14.9,15.67,15.67,0,0,1-9.13-2.95c-12-8.53-23.92-28.22-32.64-54C40,155.15,32,122.47,32,79.75A56,56,0,0,1,88,24h80A56,56,0,0,1,224,79.75Zm-16,0A40,40,0,0,0,168,40H88A40,40,0,0,0,48,79.76c0,40.55,7.51,71.4,13.85,90.14,11.05,32.66,23,43.37,26.61,46C91.57,174.67,105.59,152,128,152s36.45,22.71,39.49,63.94h0c3.6-2.59,15.57-13.26,26.66-46C200.49,151.16,208,120.31,208,79.76Z'],
    profile: ['M224,128a95.76,95.76,0,0,1-31.8,71.37A72,72,0,0,0,128,160a40,40,0,1,0-40-40,40,40,0,0,0,40,40,72,72,0,0,0-64.2,39.37h0A96,96,0,1,1,224,128Z', 'M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z'],
    check: 'M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z',
    caretRight: 'M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z',
    caretLeft: 'M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z'
  };

  const KEY = 'settle-demo-v1';
  const SAVED = ['watched', 'breathed', 'brushedToday', 'signal', 'fears', 'helps', 'reason', 'time', 'extraTime'];
  const DEFAULTS = {
    watched: false, breathed: false, brushedToday: false, signal: 'Raise left hand',
    fears: { 'Needles': true, 'The drill sound': true, 'Not feeling in control': true },
    helps: { 'Explain each step': true, 'Extra time': true },
    reason: 'Check-up', time: 'Mornings', extraTime: true
  };
  const pick = (v) => { const out = {}; SAVED.forEach((k) => { if (v && k in v) out[k] = v[k]; }); return out; };
  const load = () => { try { return pick(JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { return {}; } };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(pick(S))); } catch (e) { /* private browsing: carry on unsaved */ } };
  const S = Object.assign({ screen: 'home', step: 0, elapsed: 0, running: false, sent: false }, JSON.parse(JSON.stringify(DEFAULTS)), load());

  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const count = (o) => Object.keys(o).filter((k) => o[k]).length;
  const mark = (d, cls) => `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="${d}"></path></svg>`;
  const duo = ([a, b]) => `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="${a}" opacity="0.2"></path><path d="${b}"></path></svg>`;
  const streak = () => 14 + (S.brushedToday ? 1 : 0);
  const chip = (action, label, on) => `<button class="chip press" data-action="${action}" data-value="${esc(label)}" aria-pressed="${on}">${on ? mark(ICON.check) : ''}<span>${esc(label)}</span></button>`;

  /* ── Home ── */
  const home = () => {
    const shared = count(S.fears) + count(S.helps) + 1; // + the stop signal
    const rows = [
      { href: '#profile', img: IMG.hand, tint: '#FFF1E7', title: 'Share what helps you', done: true, meta: `Done. ${shared} things shared` },
      { href: '#prepare', img: IMG.tooth, tint: '#F4EFFA', title: 'What happens in a filling', done: S.watched, meta: S.watched ? 'Done. Read it again any time' : 'Five short steps' },
      { href: '#calm', img: IMG.exhale, tint: '#FFF4DC', title: 'Try the breathing once', done: S.breathed, meta: S.breathed ? 'Done. It works in the chair too' : 'Takes two minutes' }
    ];
    const done = rows.filter((r) => r.done).length;
    return `
<div class="home-head">
  <div class="head" style="gap: 4px"><p class="lead">[Practice name]</p><h1 class="title-xl">Good morning, Sam</h1></div>
  <a class="avatar-btn press" href="#profile" aria-label="Your profile">S</a>
</div>
<section class="visit" aria-label="Your next visit">
  <img class="visit-art float" src="${IMG.tooth}" alt="" width="104" height="104">
  <div class="visit-when"><p class="visit-label">Next visit, in 10 days</p><p class="visit-date">Thursday<br>17 December</p></div>
  <p class="visit-desc">10:30 with Dr [Name]. A check-up and a small filling, about 30 minutes.</p>
  <div class="visit-actions">
    <a class="btn-light press" href="#prepare">See what happens</a>
    <a class="btn-ghost-dark press" href="#book">Change time</a>
  </div>
</section>
<section class="section">
  <div class="section-head">
    <h2 class="h2">Getting ready</h2>
    <div class="progress"><span>${done} of 3 done</span><span class="progress-bars" aria-hidden="true">${[0, 1, 2].map((i) => `<span${i < done ? ' class="on"' : ''}></span>`).join('')}</span></div>
  </div>
  <div class="card list">
    ${rows.map((r) => `<a class="row press" href="${r.href}">
      <span class="plate" style="background: ${r.tint}"><img src="${r.img}" alt="" width="34" height="34"></span>
      <span class="row-text"><span class="row-title">${r.title}</span><span class="row-meta">${r.meta}</span></span>
      ${r.done ? `<span class="tick" aria-hidden="true">${mark(ICON.check)}</span>` : mark(ICON.caretRight, 'chev')}
    </a>`).join('')}
  </div>
</section>
<section class="card brush-card">
  <span class="plate" style="background: #FDECF1"><img src="${IMG.brush}" alt="" width="34" height="34"></span>
  <span class="row-text"><span class="row-title">Brushing</span><span class="row-meta">${streak()} days in a row</span></span>
  <a class="btn-soft press" href="#brush">Brush now</a>
</section>`;
  };

  /* ── Prepare ── */
  const STEPS = [
    { title: 'A chat first', min: 2, img: IMG.chat, body: 'Dr [Name] goes over the plan and agrees your stop signal with you. Nothing starts until you say you’re ready.', feel: 'Nothing physical. A good moment to ask anything.' },
    { title: 'Numbing the area', min: 5, img: IMG.drop, body: 'Numbing gel goes on your gum first. Then the anaesthetic is given slowly, next to the tooth.', feel: 'A short pinch, then your lip and cheek feel thick and heavy.' },
    { title: 'Clearing the decay', min: 10, img: IMG.bubbles, body: 'The decayed part is removed with a small drill and a spray of water, while a suction tube keeps your mouth dry.', feel: 'Noise, vibration and water. Pressure is normal, pain is not. Raise your hand and they stop.' },
    { title: 'Placing the filling', min: 10, img: IMG.bulb, body: 'The filling is pressed in and shaped to fit. A blue light sets a white filling hard in a few seconds.', feel: 'Gentle pressing. No drilling in this part.' },
    { title: 'Checking your bite', min: 3, img: IMG.tooth, body: 'You bite on thin coloured paper so any high spots can be smoothed, then the filling is polished.', feel: 'A light buzz from the polisher. The numbness wears off over a few hours.' }
  ];
  const LAST_STEP = STEPS.length - 1;
  const prepare = () => {
    const i = S.step, st = STEPS[i], last = i === LAST_STEP;
    const left = STEPS.slice(i).reduce((a, x) => a + x.min, 0);
    const next = last ? '' : STEPS[i + 1].title;
    return `
<div class="head">
  <h1 class="title">Your filling, step by step</h1>
  <p class="sub">A back tooth, lower left. About 30 minutes, and you can stop at any point.</p>
</div>
<div class="timeline">
  <div class="timeline-bar" aria-hidden="true">${STEPS.map((x, k) => `<span class="${k < i ? 'past' : k === i ? 'now' : ''}"></span>`).join('')}</div>
  <div class="timeline-cap"><span>${i === 0 ? '30 minutes in total' : `${left} minutes from here`}</span><span>Noisy part: step 3</span></div>
</div>
<div class="media">
  <span class="media-chip left">Step ${i + 1} of 5</span>
  <span class="media-chip right">${st.min} min</span>
  <span class="pop" aria-hidden="true"><img class="float" src="${st.img}" alt="" width="116" height="116"></span>
</div>
<div class="head" style="gap: 6px"><h2 class="step-title">${st.title}</h2><p class="step-body">${st.body}</p></div>
<div class="feel"><p class="feel-label">What you may feel</p><p class="feel-text">${st.feel}</p></div>
<div class="actions">
  ${i > 0 ? '<button class="btn-white press" data-action="step-back">Back</button>' : ''}
  ${last ? '<a class="btn press" href="#calm">Try the breathing</a>'
    : `<button class="btn press" data-action="step-next">Next: ${next.charAt(0).toLowerCase() + next.slice(1)}</button>`}
</div>`;
  };

  /* ── Calm ── */
  const calm = () => `
<div class="head">
  <h1 class="title">Breathe with the circle</h1>
  <p class="sub">Four seconds in through your nose, six seconds out through your mouth.</p>
</div>
<div class="orb-wrap" aria-hidden="true">
  <div class="orb o1"></div>
  <div class="orb o2"></div>
  <div class="orb o3"><img src="${IMG.hyacinth}" alt="" width="96" height="96"></div>
</div>
<div class="cue" aria-hidden="true"><p class="cue-in">Breathe in</p><p class="cue-out">Breathe out</p><p class="cue-still">In for four, out for six</p></div>
<section class="stop-card">
  <img src="${IMG.hand}" alt="" width="56" height="56">
  <div class="head" style="gap: 3px">
    <p class="stop-title">Your stop signal</p>
    <p class="stop-text">${S.signal === 'Raise left hand' ? 'Raise your left hand' : 'Say “pause”'} and Dr [Name] will stop straight away.</p>
  </div>
</section>`;

  /* ── Brushing coach ── */
  const ORDER = SettleTeeth.order;
  const NAMES = { UL: 'Top left', UF: 'Top front', UR: 'Top right', LR: 'Bottom right', LF: 'Bottom front', LL: 'Bottom left' };
  // Point the handle away from the teeth for each area.
  const TURN = {
    UL: 'translate(-50%, -50%) scaleX(-1)', LL: 'translate(-50%, -50%) scaleX(-1)',
    UR: 'translate(-50%, -50%)', LR: 'translate(-50%, -50%)',
    UF: 'translate(-50%, -50%) rotate(-135deg)', LF: 'translate(-50%, -50%) rotate(45deg)'
  };
  const brushInfo = () => {
    const finished = S.elapsed >= 120, started = S.running || S.elapsed > 0;
    const zi = Math.min(5, Math.floor(S.elapsed / 20));
    const remain = 120 - S.elapsed;
    return {
      finished, started, zi, at: ORDER[started ? zi : 0],
      clock: `${Math.floor(remain / 60)}:${String(remain % 60).padStart(2, '0')}`,
      zone: finished ? 'All six areas done' : started ? NAMES[ORDER[zi]] + (S.running ? '' : ', paused') : 'Starts top left',
      sub: finished ? `Done. That makes ${streak()} days in a row.`
        : started ? 'Brush the dark area. It moves every 20 seconds, with a buzz.'
        : `Morning session. ${streak()} days in a row so far.`,
      btn: finished ? 'Brush again' : S.running ? 'Pause' : started ? 'Carry on' : 'Start'
    };
  };
  const week = () => ['T', 'W', 'T', 'F', 'S', 'S', 'Today'].map((d, i) => {
    const today = i === 6, am = today ? S.brushedToday : true, pm = !today;
    return `<div class="day${today ? ' today' : ''}">${d}<span class="dots"><span class="dot${am ? ' on' : ''}"></span><span class="dot${pm ? ' on' : ''}"></span></span></div>`;
  }).join('');
  const brush = () => {
    const b = brushInfo(), a = SettleTeeth.anchors[b.at];
    return `
<div class="brush-head">
  <div class="head" style="flex: 1; gap: 6px"><h1 class="title">Brushing</h1><p class="sub" id="br-sub">${b.sub}</p></div>
  <img src="${IMG.sun}" alt="" width="56" height="56">
</div>
<div class="head" style="gap: 2px">
  <div class="model" id="br-model">
    ${SettleTeeth.svg({ glow: true, focus: 'LL', label: 'Mouth map' })}
    <div class="model-centre"><p class="clock" id="br-clock">${b.clock}</p><p class="zone-now" id="br-zone">${b.zone}</p></div>
    <div class="brush-move" id="br-brush" aria-hidden="true" style="left: ${a[0]}; top: ${a[1]}; transform: ${TURN[b.at]}"${b.finished ? ' hidden' : ''}><img id="br-brush-img" class="${S.running ? 'wiggle' : 'rest'}" src="${IMG.brush}" alt="" width="50" height="50"></div>
  </div>
  <div class="sides"><span>Your left</span><span>Your right</span></div>
</div>
<div class="actions">
  <button class="btn press" id="br-toggle" data-action="brush-toggle" style="flex: 2 1 0">${b.btn}</button>
  <button class="btn-white press" data-action="brush-skip" style="flex: 1 1 0; min-width: 0; min-height: 54px">Next area</button>
</div>
<section class="card week">
  <div class="week-head"><h2>Last 7 days</h2><span>Morning and evening</span></div>
  <div class="week-grid" id="br-week" aria-hidden="true">${week()}</div>
</section>
<section class="card note">
  <svg width="34" height="18" viewBox="0 0 34 18" aria-hidden="true"><path d="M 9 9 H 25" fill="none" stroke="#CF6E37" stroke-width="16" stroke-linecap="round"></path><path d="M 9 9 H 25" fill="none" stroke="#DCD6E4" stroke-width="10" stroke-linecap="round"></path></svg>
  <p>Dr [Name] asked for a little longer on the bottom left, shown with an orange outline.</p>
</section>`;
  };
  // Update the brushing screen in place, so the timer ticks and the brush glides without a redraw.
  const syncBrush = () => {
    if (S.screen !== 'brush') return;
    const $ = (id) => document.getElementById(id);
    const model = $('br-model');
    if (!model) return;
    const b = brushInfo();
    $('br-sub').textContent = b.sub;
    $('br-clock').textContent = b.clock;
    $('br-zone').textContent = b.zone;
    $('br-toggle').textContent = b.btn;
    $('br-week').innerHTML = week();
    const svg = model.querySelector('svg');
    svg.setAttribute('aria-label', `Mouth map. ${b.finished ? 'All areas brushed.' : b.started ? `Now brushing ${NAMES[ORDER[b.zi]].toLowerCase()}.` : 'Not started.'} Bottom left has an orange outline for extra care.`);
    ORDER.forEach((z, i) => {
      const st = b.finished ? 'done' : !b.started ? 'todo' : i === b.zi ? 'active' : i < b.zi ? 'done' : 'todo';
      svg.querySelector(`.zone[data-zone="${z}"]`).setAttribute('data-state', st);
      const glow = svg.querySelector(`.glow[data-zone="${z}"]`);
      if (glow) glow.classList.toggle('on', st === 'active');
    });
    const br = $('br-brush'), a = SettleTeeth.anchors[b.at];
    br.hidden = b.finished;
    br.style.left = a[0];
    br.style.top = a[1];
    br.style.transform = TURN[b.at];
    $('br-brush-img').className = S.running ? 'wiggle' : 'rest';
  };
  const buzz = (pattern) => { try { if (navigator.vibrate) navigator.vibrate(pattern); } catch (e) { /* not supported */ } };
  const finishBrushing = () => { S.elapsed = 120; S.running = false; S.brushedToday = true; save(); buzz([70, 60, 70]); };
  setInterval(() => {
    if (!S.running) return;
    S.elapsed += 1;
    if (S.elapsed >= 120) finishBrushing();
    else if (S.elapsed % 20 === 0) buzz(80);
    syncBrush();
  }, 1000);

  /* ── Profile ── */
  const FEARS = ['Needles', 'The drill sound', 'Pain', 'Gagging', 'Not feeling in control', 'Being judged'];
  const HELPS = ['Explain each step', 'Extra time', 'Regular breaks', 'Headphones', 'Fewer details'];
  const SIGNALS = ['Raise left hand', 'Say “pause”'];
  const profile = () => `
<div class="head">
  <h1 class="title">What your dentist knows</h1>
  <p class="sub">Dr [Name] reads this before every visit, so you never have to explain in the chair.</p>
</div>
<section class="card stop-pick">
  <div class="stop-pick-head">
    <span class="round-plate"><img src="${IMG.hand}" alt="" width="42" height="42"></span>
    <div class="head" style="gap: 2px"><h2 class="h3">Your stop signal</h2><p class="meta">Dr [Name] stops straight away when you give it.</p></div>
  </div>
  <div class="seg">${SIGNALS.map((s) => `<button class="press" data-action="signal" data-value="${esc(s)}" aria-pressed="${S.signal === s}">${esc(s)}</button>`).join('')}</div>
</section>
<section class="section tight"><h2 class="h2 sm">What worries me</h2><div class="chips">${FEARS.map((x) => chip('fear', x, !!S.fears[x])).join('')}</div></section>
<section class="section tight"><h2 class="h2 sm">What helps me</h2><div class="chips">${HELPS.map((x) => chip('help', x, !!S.helps[x])).join('')}</div></section>
<div class="demo-links"><a href="dashboard.html">Open the practice dashboard</a><button data-action="reset">Reset the demo</button></div>`;

  /* ── Request a time ── */
  const REASONS = ['Check-up', 'Hygienist', 'Something hurts'];
  const TIMES = ['Mornings', 'Afternoons', 'Any time'];
  const REASON_TEXT = { 'Check-up': 'a check-up', 'Hygienist': 'a hygienist visit', 'Something hurts': 'an appointment because something hurts' };
  const TIME_TEXT = { 'Mornings': 'in the morning', 'Afternoons': 'in the afternoon', 'Any time': 'at any time' };
  const book = () => `
<a class="back press" href="#home">${mark(ICON.caretLeft)}Home</a>
<div class="book-head">
  <div class="head"><h1 class="title">Request a time</h1><p class="sub">[Practice name] texts you to confirm. Your profile goes with the request.</p></div>
  <img class="float" src="${IMG.calendar}" alt="" width="68" height="68">
</div>
${S.sent ? `
<section class="card success">
  <img class="float" src="${IMG.check}" alt="" width="88" height="88">
  <h2>Request sent</h2>
  <p>You asked for ${REASON_TEXT[S.reason]} ${TIME_TEXT[S.time]}${S.extraTime ? ', with extra time' : ''}. [Practice name] will text you to confirm.</p>
  <a class="btn-soft press" href="#home" style="margin-top: 6px">Back to home</a>
</section>` : `
<section class="section tight"><h2 class="h2 sm">What it’s for</h2><div class="chips">${REASONS.map((x) => chip('reason', x, S.reason === x)).join('')}</div></section>
<section class="section tight"><h2 class="h2 sm">When suits you</h2><div class="chips">${TIMES.map((x) => chip('time', x, S.time === x)).join('')}</div></section>
<button class="switch-row press" role="switch" aria-checked="${S.extraTime}" data-action="extra">
  <span class="row-text"><span class="row-title" style="font-size: 16px; font-weight: 650">Book extra time</span><span class="row-meta">Because I’m nervous</span></span>
  <span class="track" aria-hidden="true"><span></span></span>
</button>
<button class="btn press" data-action="send">Send request</button>`}`;

  /* ── Navigation ── */
  const VIEWS = { home, prepare, calm, brush, profile, book };
  const TABS = [['home', 'Home'], ['prepare', 'Prepare'], ['calm', 'Calm'], ['brush', 'Brush'], ['profile', 'Profile']];
  const phone = document.getElementById('phone');
  const screenEl = document.getElementById('screen');
  const tabEl = document.getElementById('tabbar');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const tabbar = () => {
    const active = S.screen === 'book' ? 'home' : S.screen;
    return TABS.map(([id, label]) => `<a class="tab press" href="#${id}"${id === active ? ' aria-current="page"' : ''}>${duo(ICON[id])}<span>${label}</span></a>`).join('');
  };
  const render = (keepScroll) => {
    const top = keepScroll ? screenEl.scrollTop : 0;
    const dark = S.screen === 'calm';
    phone.classList.toggle('is-dark', dark);
    if (themeMeta) themeMeta.setAttribute('content', dark ? '#261B33' : '#F6F3FA');
    screenEl.innerHTML = VIEWS[S.screen]();
    tabEl.innerHTML = tabbar();
    screenEl.scrollTop = top;
  };
  const route = () => {
    const id = location.hash.slice(1);
    S.screen = has(VIEWS, id) ? id : 'home';
    if (S.screen === 'calm' && !S.breathed) { S.breathed = true; save(); }
    if (S.screen !== 'book') S.sent = false;
    render(false);
  };

  const ACTIONS = {
    'step-next': () => { S.step = Math.min(LAST_STEP, S.step + 1); if (S.step === LAST_STEP) { S.watched = true; save(); } render(false); },
    'step-back': () => { S.step = Math.max(0, S.step - 1); render(false); },
    'brush-toggle': () => { if (S.elapsed >= 120) { S.elapsed = 0; S.running = true; } else { S.running = !S.running; } syncBrush(); },
    'brush-skip': () => {
      if (S.elapsed >= 120) return;
      const next = (Math.min(5, Math.floor(S.elapsed / 20)) + 1) * 20;
      if (next >= 120) finishBrushing(); else { S.elapsed = next; S.running = true; buzz(60); }
      syncBrush();
    },
    signal: (d) => { S.signal = d.value; save(); render(true); },
    fear: (d) => { S.fears[d.value] = !S.fears[d.value]; save(); render(true); },
    help: (d) => { S.helps[d.value] = !S.helps[d.value]; save(); render(true); },
    reason: (d) => { S.reason = d.value; save(); render(true); },
    time: (d) => { S.time = d.value; save(); render(true); },
    extra: (d, el) => { S.extraTime = !S.extraTime; save(); el.setAttribute('aria-checked', String(S.extraTime)); },
    send: () => { S.sent = true; render(false); },
    reset: () => { try { localStorage.removeItem(KEY); } catch (e) { /* nothing saved */ } location.hash = '#home'; location.reload(); }
  };
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el || !has(ACTIONS, el.dataset.action)) return;
    e.preventDefault();
    ACTIONS[el.dataset.action](el.dataset, el);
  });
  window.addEventListener('hashchange', route);
  route();

  // Offline support once the app has been opened over https (or on this computer).
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname))) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => { /* runs fine without it */ }); });
  }
})();

/* ── Inject SVG gradient defs ── */
document.body.insertAdjacentHTML('afterbegin', `
<svg width="0" height="0" style="position:absolute">
  <defs>
    <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#b8aee8"/>
      <stop offset="50%" stop-color="#f0a6ca"/>
      <stop offset="100%" stop-color="#93c9b8"/>
    </linearGradient>
  </defs>
</svg>`);

/* ── State ── */
const STATE_KEY = 'placement_roadmap_v2';
let state = {};
try { state = JSON.parse(localStorage.getItem(STATE_KEY) || '{}'); } catch(_) {}

function saveState() {
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

/* ── Background: Stars ── */
const starsEl = document.getElementById('stars');
for (let i = 0; i < 130; i++) {
  const s = document.createElement('div');
  s.className = 'star';
  const size = Math.random() * 2.2 + 0.5;
  s.style.cssText = `
    left:${Math.random()*100}%;
    top:${Math.random()*100}%;
    width:${size}px;height:${size}px;
    --dur:${2+Math.random()*4}s;
    --delay:${Math.random()*5}s;
  `;
  starsEl.appendChild(s);
}

/* ── Background: Fireflies ── */
const ffEl = document.getElementById('fireflies');
for (let i = 0; i < 22; i++) {
  const f = document.createElement('div');
  f.className = 'firefly';
  f.style.cssText = `
    left:${5+Math.random()*90}%;
    top:${20+Math.random()*70}%;
    --dur:${4+Math.random()*6}s;
    --delay:${Math.random()*6}s;
    --dx1:${-30+Math.random()*60}px;
    --dy1:${-40+Math.random()*30}px;
    --dx2:${-30+Math.random()*60}px;
    --dy2:${20+Math.random()*40}px;
  `;
  ffEl.appendChild(f);
}

/* ── Build Tasks Index ── */
function makeTaskId(phaseIdx, weekIdx, section, taskIdx) {
  return `${phaseIdx}_${weekIdx}_${section}_${taskIdx}`;
}

function getAllTaskIds() {
  const ids = [];
  PHASES.forEach((ph, pi) => {
    ph.weeks.forEach((wk, wi) => {
      wk.dsa.forEach((_, ti) => ids.push(makeTaskId(pi, wi, 'd', ti)));
      wk.core.forEach((_, ti) => ids.push(makeTaskId(pi, wi, 'c', ti)));
    });
  });
  return ids;
}

function getDoneIds() {
  return Object.keys(state).filter(k => state[k]);
}

/* ── Render Checklist ── */
function renderChecklist(items, phaseIdx, weekIdx, section) {
  return items.map((text, ti) => {
    const id = makeTaskId(phaseIdx, weekIdx, section, ti);
    const done = !!state[id];
    return `
      <li class="${done ? 'done' : ''}" data-id="${id}">
        <span class="check-box">
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4L3.5 6.5L9 1" stroke="#0d0f1a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
        ${text}
      </li>`;
  }).join('');
}

/* ── Render Week Card ── */
function renderWeek(wk, pi, wi, phaseColor) {
  const allIds = [
    ...wk.dsa.map((_,ti) => makeTaskId(pi, wi, 'd', ti)),
    ...wk.core.map((_,ti) => makeTaskId(pi, wi, 'c', ti))
  ];
  const doneCount = allIds.filter(id => state[id]).length;
  const pct = allIds.length ? Math.round(doneCount / allIds.length * 100) : 0;

  return `
    <div class="week-card">
      <div class="week-header">
        <div>
          <div class="week-label">${wk.label}</div>
          <div class="week-date">${wk.date}</div>
        </div>
        <span class="week-chip" style="background:${wk.chipColor.bg};color:${wk.chipColor.color}">${wk.chip}</span>
      </div>
      <div class="week-body">
        <div class="week-section-label">⚡ DSA Problems</div>
        <ul class="checklist">${renderChecklist(wk.dsa, pi, wi, 'd')}</ul>
        <div class="week-section-label">📚 Core Subjects</div>
        <ul class="checklist">${renderChecklist(wk.core, pi, wi, 'c')}</ul>
        <div class="week-mini-progress">
          <div class="week-mini-fill" style="width:${pct}%;background:${phaseColor};opacity:0.8;"></div>
        </div>
      </div>
    </div>`;
}

/* ── Render Phase ── */
function renderPhase(ph, pi) {
  const allIds = [];
  ph.weeks.forEach((wk, wi) => {
    wk.dsa.forEach((_,ti) => allIds.push(makeTaskId(pi, wi, 'd', ti)));
    wk.core.forEach((_,ti) => allIds.push(makeTaskId(pi, wi, 'c', ti)));
  });
  const doneCount = allIds.filter(id => state[id]).length;
  const pct = allIds.length ? Math.round(doneCount / allIds.length * 100) : 0;

  const weeksHTML = ph.weeks.map((wk, wi) => renderWeek(wk, pi, wi, ph.color)).join('');

  return `
    <div class="phase-block">
      <div class="phase-header">
        <div class="phase-dot" style="background:${ph.color};color:${ph.color}"></div>
        <h2 class="phase-title">${ph.title}</h2>
        <span class="phase-subtitle">${ph.subtitle} · ${pct}%</span>
      </div>
      <div class="phase-progress-bar">
        <div class="phase-progress-fill" style="width:${pct}%;background:linear-gradient(90deg,${ph.color}88,${ph.color})"></div>
      </div>
      <div class="weeks-grid">${weeksHTML}</div>
    </div>`;
}

/* ── Render DSA Table ── */
function renderDSATable() {
  const statusMap = {
    strong: ['status-strong', 'Strong ✓'],
    mod:    ['status-mod',    'Moderate'],
    basic:  ['status-basic',  'Basic'],
    none:   ['status-none',   'Not Started']
  };

  const rows = DSA_SUMMARY.map(r => {
    const [cls, label] = statusMap[r.status];
    const gap = r.target - r.done;
    const barPct = Math.round(r.done / r.target * 100);
    return `
      <tr>
        <td>${r.topic}</td>
        <td><span class="badge-status ${cls}">${label}</span></td>
        <td>${r.done}</td>
        <td>${r.target}</td>
        <td style="min-width:80px">
          <div style="background:rgba(255,255,255,0.06);border-radius:999px;height:4px;overflow:hidden">
            <div style="width:${barPct}%;height:100%;background:#93c9b8;border-radius:999px;transition:width 1s"></div>
          </div>
        </td>
        <td style="color:#f0a6ca">${gap}</td>
      </tr>`;
  }).join('');

  return `
    <div class="section-wrap">
      <h2 class="section-title">📊 DSA Coverage at a Glance</h2>
      <div class="dsa-table-wrap">
        <table>
          <thead>
            <tr>
              <th>Topic</th><th>Status</th><th>Done</th><th>Target</th><th>Progress</th><th>Gap</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>`;
}

/* ── Full Render ── */
function renderAll() {
  const phasesSection = document.getElementById('phases-section');
  phasesSection.innerHTML = PHASES.map((ph, pi) => renderPhase(ph, pi)).join('');
  phasesSection.insertAdjacentHTML('afterend', renderDSATable());
  updateGlobalStats();
  bindCheckboxes();
}

/* ── Update global stats ── */
function updateGlobalStats() {
  const allIds = getAllTaskIds();
  const doneIds = getDoneIds();
  const total = allIds.length;
  const done = doneIds.length;
  const pct = total ? Math.round(done / total * 100) : 0;

  document.getElementById('globalPct').textContent = pct + '%';
  document.getElementById('doneCount').textContent = done;
  document.getElementById('totalCount').textContent = total;

  const circumference = 2 * Math.PI * 56;
  const offset = circumference - (pct / 100) * circumference;
  document.getElementById('globalRing').style.strokeDashoffset = offset;

  // Days left (from May 20 to July 31)
  const vacStart = new Date('2026-05-20');
  const vacEnd = new Date('2026-07-31');
  const now = new Date();
  if (now < vacStart) {
    const daysToStart = Math.ceil((vacStart - now) / 86400000);
    document.getElementById('daysLeft').textContent = `${daysToStart}d to go`;
  } else if (now <= vacEnd) {
    const daysLeft = Math.ceil((vacEnd - now) / 86400000);
    document.getElementById('daysLeft').textContent = daysLeft;
  } else {
    document.getElementById('daysLeft').textContent = '0';
  }
}

/* ── Bind clicks ── */
function bindCheckboxes() {
  document.querySelectorAll('.checklist li').forEach(li => {
    li.addEventListener('click', () => {
      const id = li.dataset.id;
      state[id] = !state[id];
      saveState();
      // re-render only changed item
      li.classList.toggle('done', state[id]);
      // update week mini progress
      updateWeekProgress(li);
      // update phase progress
      updatePhaseProgress(id);
      updateGlobalStats();
    });
  });
}

function updateWeekProgress(li) {
  const card = li.closest('.week-card');
  if (!card) return;
  const allLi = card.querySelectorAll('.checklist li');
  const doneLi = card.querySelectorAll('.checklist li.done');
  const pct = allLi.length ? Math.round(doneLi.length / allLi.length * 100) : 0;
  const fill = card.querySelector('.week-mini-fill');
  if (fill) fill.style.width = pct + '%';
}

function updatePhaseProgress(id) {
  // find phase index from id
  const pi = parseInt(id.split('_')[0]);
  const ph = PHASES[pi];
  if (!ph) return;

  const phaseBlock = document.querySelectorAll('.phase-block')[pi];
  if (!phaseBlock) return;

  const allIds = [];
  ph.weeks.forEach((wk, wi) => {
    wk.dsa.forEach((_,ti) => allIds.push(makeTaskId(pi, wi, 'd', ti)));
    wk.core.forEach((_,ti) => allIds.push(makeTaskId(pi, wi, 'c', ti)));
  });
  const doneCount = allIds.filter(id => state[id]).length;
  const pct = allIds.length ? Math.round(doneCount / allIds.length * 100) : 0;

  const fill = phaseBlock.querySelector('.phase-progress-fill');
  if (fill) fill.style.width = pct + '%';

  const subtitle = phaseBlock.querySelector('.phase-subtitle');
  if (subtitle) subtitle.textContent = `${ph.subtitle} · ${pct}%`;
}

/* ── Init ── */
renderAll();

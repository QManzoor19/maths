// MathLearn — main app
const STORAGE_KEY = 'mathlearn.v1';
const state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      // migrate older saves
      s.bestScores = s.bestScores || { speed: 0, survival: 0, matchTimeMs: null };
      s.gameScores = s.gameScores || { snake: 0, twentyfour: 0, eqbuilder: 0, ttsprint: null, nonogram: 0, balancer: 0, primetree: 0 };
      // backfill new game keys
      ['snake','twentyfour','eqbuilder','nonogram','balancer','primetree'].forEach(k => { if (s.gameScores[k] === undefined) s.gameScores[k] = 0; });
      if (s.gameScores.ttsprint === undefined) s.gameScores.ttsprint = null;
      s.aiKey = s.aiKey || '';
      s.aiModel = s.aiModel || 'claude-sonnet-4-6';
      s.activeMode = s.activeMode || 'mixed';
      s.lessonLayout = s.lessonLayout || 'editorial';
      s.deepDives = s.deepDives || {};
      s.deepDiveScale = s.deepDiveScale || 1;
      s.topicMasters = s.topicMasters || {};
      return s;
    }
  } catch (e) {}
  return {
    completed: {}, xp: 0, streak: 0, lastDay: null,
    activeTopic: 'all', theme: 'classic', activeMode: 'mixed',
    lessonLayout: 'editorial',
    bestScores: { speed: 0, survival: 0, matchTimeMs: null },
    gameScores: { snake: 0, twentyfour: 0, eqbuilder: 0, ttsprint: null, nonogram: 0, balancer: 0, primetree: 0 },
    aiKey: '',
    aiModel: 'claude-sonnet-4-6',
    deepDives: {},
    deepDiveScale: 1,
    topicMasters: {}
  };
}
function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }

// ---------- Helpers ----------
function normalize(s) {
  return String(s).trim().toLowerCase().replace(/\s+/g, '').replace(/[≤]/g, '<=').replace(/[≥]/g, '>=');
}
function checkAnswer(user, accepted) {
  const u = normalize(user);
  const list = Array.isArray(accepted) ? accepted : [accepted];
  return list.some(a => normalize(a) === u);
}
function renderMath(container) {
  if (window.renderMathInElement) {
    window.renderMathInElement(container, {
      delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
      throwOnError: false
    });
  }
}
function mdLite(text) {
  return String(text)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>');
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function escapeHtml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

// Available lessons (not stubs) — for practice pool
function activeLessons(topicKey) {
  return LESSONS.filter(l => !l.status && (topicKey === 'all' || l.topic === topicKey));
}
function problemPool(topicKey) {
  const pool = [];
  activeLessons(topicKey).forEach(l => {
    l.problems.forEach((p, i) => pool.push({ ...p, lessonId: l.id, idx: i, lessonTitle: l.title, topic: l.topic }));
  });
  return pool;
}

// ---------- Toast ----------
function toast(msg, ms = 2200) {
  let t = document.querySelector('.toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('show'), ms);
}

// ---------- Tabs ----------
document.getElementById('tabs').addEventListener('click', (e) => {
  if (!e.target.matches('.tab-btn')) return;
  setTab(e.target.dataset.tab);
});
function setTab(name) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
  document.querySelectorAll('.panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + name));
  if (name === 'practice') renderPractice();
  if (name === 'games') renderGames();
  if (name === 'reference') renderReference();
  if (name === 'progress') renderProgress();
  if (name === 'syllabus') renderSyllabus();
  if (name === 'path') renderPath();
}

// ---------- Path ----------
function renderPath() {
  // Restore panel structure if openLesson wiped it
  let container = document.getElementById('path-view');
  if (!container) {
    const panel = document.getElementById('panel-path');
    panel.innerHTML = `<h2 class="section-title">Your Path</h2>
      <p class="section-sub">Work through the curriculum, chapter by chapter.</p>
      <div id="path-view"></div>`;
    container = document.getElementById('path-view');
  }

  state.syllabusLevel = state.syllabusLevel || 'all';
  const filterFn = state.syllabusLevel === 'all'
    ? () => true
    : (l) => l.level === state.syllabusLevel;

  const levelCounts = { all: LESSONS.length };
  Object.keys(LEVELS).forEach(k => { levelCounts[k] = LESSONS.filter(l => l.level === k).length; });

  let html = `<div class="level-filter-row">
    <div class="level-filter-label">Level</div>
    <div class="level-filter">
      <button class="level-pill ${state.syllabusLevel === 'all' ? 'active' : ''}" data-level="all">
        <span class="lp-name">All levels</span><span class="lp-count">${levelCounts.all}</span>
      </button>
      ${Object.keys(LEVELS).sort((a,b) => LEVELS[a].order - LEVELS[b].order).map(k => `
        <button class="level-pill ${state.syllabusLevel === k ? 'active' : ''}" data-level="${k}" style="--lvl:${LEVELS[k].color}">
          <span class="lp-tag">${LEVELS[k].short}</span>
          <span class="lp-name">${LEVELS[k].name}</span>
          <span class="lp-count">${levelCounts[k]}</span>
        </button>
      `).join('')}
    </div>
  </div>`;

  Object.keys(TOPICS).forEach((topicKey, ti) => {
    const topic = TOPICS[topicKey];
    const lessons = LESSONS.filter(l => l.topic === topicKey && filterFn(l));
    if (!lessons.length) return;
    const ready = lessons.filter(l => !l.status);
    const coming = lessons.filter(l => l.status === 'coming');
    const doneCount = ready.filter(l => state.completed[l.id]).length;
    const meta = [];
    if (ready.length) meta.push(`${doneCount}/${ready.length} done`);
    if (coming.length) meta.push(`${coming.length} coming`);

    const hasCurated = !!(window.TOPIC_MASTERS && window.TOPIC_MASTERS[topicKey]);
    const hasAiCached = !!(state.topicMasters && state.topicMasters[topicKey]);
    const masterButtons = [];
    if (hasCurated) {
      masterButtons.push(`<button class="master-btn master-curated" data-master-topic="${topicKey}" data-master-source="curated" title="Read the hand-written all-levels guide">📖 Read full guide</button>`);
    }
    masterButtons.push(`<button class="master-btn master-ai" data-master-topic="${topicKey}" data-master-source="ai" title="Generate an AI-written guide on this topic">${hasAiCached ? '✦ Continue AI guide' : '✦ Generate AI guide'}</button>`);
    html += `<div class="topic-group" style="--topic-color:${topic.color}">
      <div class="topic-header">
        <span class="syllabus-num">CH ${String(ti + 1).padStart(2, '0')}</span>
        <span class="syllabus-icon" style="background:${topic.color}22;color:${topic.color};border-color:${topic.color}66">${topic.icon}</span>
        <h3 class="syllabus-name">${topic.name}</h3>
        <span class="syllabus-meta">${meta.join(' · ')}</span>
        <div class="master-btn-group">${masterButtons.join('')}</div>
      </div>
      <p class="topic-desc">${topic.desc}</p>
      <div class="lesson-grid">
        ${lessons.map((l, li) => lessonCardHtml(l, ti + 1, li + 1)).join('')}
      </div>
    </div>`;
  });
  container.innerHTML = html;

  container.querySelectorAll('.level-pill').forEach(b => b.addEventListener('click', () => {
    state.syllabusLevel = b.dataset.level;
    saveState();
    renderPath();
  }));
  container.querySelectorAll('.lesson-card').forEach(card => {
    card.addEventListener('click', () => {
      if (card.classList.contains('coming')) showComingSoon(card.dataset.lesson);
      else openLesson(card.dataset.lesson);
    });
  });
  container.querySelectorAll('[data-master-topic]').forEach(b => b.addEventListener('click', (e) => {
    e.stopPropagation();
    openTopicMaster(b.dataset.masterTopic, b.dataset.masterSource || 'auto');
  }));
  updateHeader();
}
function lessonCardHtml(l, chapterNum, lessonNum) {
  const isComing = l.status === 'coming';
  const done = state.completed[l.id];
  const klass = ['lesson-card'];
  if (done) klass.push('done');
  if (isComing) klass.push('coming');
  const lvl = LEVELS[l.level];
  const lvlBadge = lvl ? `<span class="lvl-badge" style="background:${lvl.color}22;color:${lvl.color};border-color:${lvl.color}55">${lvl.short}</span>` : '';
  const code = isComing ? '◌ Coming' : `${chapterNum}.${String(lessonNum).padStart(2, '0')}`;
  return `<div class="${klass.join(' ')}" data-lesson="${l.id}">
    <div class="lesson-card-top">
      <span class="lesson-num">${code}</span>
      ${lvlBadge}
    </div>
    <h4>${l.title}</h4>
    <p>${l.summary}</p>
  </div>`;
}
function showComingSoon(lessonId) {
  const lesson = LESSONS.find(l => l.id === lessonId);
  if (!lesson) return;
  const topic = TOPICS[lesson.topic];
  openModal({
    title: `${lesson.title} · coming soon`,
    body: `<p>This lesson is part of the <strong>${topic.name}</strong> skeleton — full content is on the way.</p>
      <p style="color:var(--muted)">In the meantime, you can get a taste via the AI tutor.</p>`,
    actions: [
      { label: 'Ask AI to teach me this', primary: true, onClick: () => {
        closeModal();
        openAIModal({
          contextLabel: lesson.title,
          prefillPrompt: `Teach me "${lesson.title}" (${topic.name}) from scratch. Start with intuition, then examples, then 3 practice problems with solutions.`
        });
      }},
      { label: 'Close', onClick: closeModal }
    ]
  });
}

// ---------- Lesson view ----------
const LESSON_LAYOUTS = {
  editorial: { name: 'Editorial', icon: '◰', desc: 'Magazine column, serif' },
  cards:     { name: 'Cards',     icon: '▦', desc: 'Modular sections' },
  siderail:  { name: 'Side-rail', icon: '▥', desc: 'TOC + numbered' }
};

function openLesson(lessonId) {
  const lesson = LESSONS.find(l => l.id === lessonId);
  if (!lesson || lesson.status === 'coming') return;
  const layout = state.lessonLayout || 'editorial';
  const panel = document.getElementById('panel-path');
  const topic = TOPICS[lesson.topic];
  const lvl = LEVELS[lesson.level];

  // Layout switcher (top-right)
  const switcherHtml = `<div class="layout-switcher" role="group" aria-label="Lesson layout">
    ${Object.keys(LESSON_LAYOUTS).map(k => `
      <button class="ls-btn ${layout === k ? 'active' : ''}" data-layout="${k}" title="${LESSON_LAYOUTS[k].name} — ${LESSON_LAYOUTS[k].desc}" aria-label="${LESSON_LAYOUTS[k].name}">${LESSON_LAYOUTS[k].icon}</button>
    `).join('')}
  </div>`;

  let html = `<div class="lesson-toolbar">
    <button class="back-btn">← Back to path</button>
    ${switcherHtml}
  </div>
  <div class="lesson-view layout-${layout}" data-lesson-id="${lesson.id}">`;

  // Build content blocks per layout
  if (layout === 'siderail') {
    html += renderSiderailLesson(lesson, topic, lvl);
  } else if (layout === 'cards') {
    html += renderCardsLesson(lesson, topic, lvl);
  } else {
    html += renderEditorialLesson(lesson, topic, lvl);
  }
  html += `</div>`;
  panel.innerHTML = html;

  const widgetContainer = panel.querySelector('.widget-container');
  if (widgetContainer && window.Visuals && Visuals[widgetContainer.dataset.visual]) {
    Visuals[widgetContainer.dataset.visual](widgetContainer);
  }

  panel.querySelector('.back-btn').addEventListener('click', () => renderPath());
  panel.querySelectorAll('[data-master-lesson]').forEach(b => b.addEventListener('click', () => {
    openLessonMaster(b.dataset.masterLesson);
  }));
  panel.querySelectorAll('.resource-ai').forEach(b => b.addEventListener('click', () => {
    openAIModal({ contextLabel: b.dataset.aiLabel, prefillPrompt: b.dataset.aiPrompt });
  }));
  const ddMount = panel.querySelector('[data-dd-mount]');
  if (ddMount) renderDeepDive(lesson, ddMount);
  panel.querySelectorAll('.ls-btn').forEach(b => b.addEventListener('click', () => {
    state.lessonLayout = b.dataset.layout;
    saveState();
    openLesson(lessonId);
  }));
  panel.querySelectorAll('[data-action="check"]').forEach(btn => btn.addEventListener('click', handleCheck));
  panel.querySelectorAll('[data-action="reveal"]').forEach(btn => btn.addEventListener('click', handleReveal));
  panel.querySelectorAll('.problem-input').forEach(inp => inp.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') inp.closest('.problem-block').querySelector('[data-action="check"]').click();
  }));
  const cb = document.getElementById('complete-btn');
  if (cb) cb.addEventListener('click', () => {
    state.completed[lesson.id] = true;
    state.xp += 10;
    bumpStreak();
    saveState();
    toast('Lesson complete · +10 XP');
    renderPath();
    setTab('path');
  });
  // Side-rail TOC click + scroll spy
  if (layout === 'siderail') setupSiderailNav();
  renderMath(panel);
  // Smooth scroll lesson into view
  window.scrollTo({ top: 0, behavior: 'instant' });
}

// ---------- Lesson master (curated, full-page view) ----------
function openLessonMaster(lessonId) {
  const lesson = LESSONS.find(l => l.id === lessonId);
  if (!lesson) return;
  const master = (window.LESSON_MASTERS || {})[lessonId];
  if (!master) return;
  const topic = TOPICS[lesson.topic];
  const lvl = LEVELS[lesson.level];

  const panel = document.getElementById('panel-path');
  panel.innerHTML = `
    <div class="lesson-toolbar">
      <button class="back-btn" id="lm-back">← Back to lesson</button>
      <div class="layout-switcher" role="group" aria-label="Text size">
        <button class="dd-size-btn ls-btn" id="lm-size-down" title="Smaller text">A−</button>
        <button class="dd-size-btn ls-btn" id="lm-size-up" title="Larger text">A+</button>
      </div>
    </div>
    <article class="lm-article">
      <div class="lm-meta">
        ${topic ? `<span class="meta-pill" style="background:${topic.color}22;color:${topic.color};border-color:${topic.color}55">${topic.icon} ${topic.name}</span>` : ''}
        ${lvl ? `<span class="meta-pill" style="background:${lvl.color}22;color:${lvl.color};border-color:${lvl.color}55">${lvl.short} · ${lvl.name}</span>` : ''}
        <span class="meta-pill curated-pill">📖 Curated full guide</span>
      </div>
      <div class="lm-kicker">Full guide · every level</div>
      <h1 class="lm-title">${lesson.title}</h1>
      <p class="lm-deck">${lesson.summary}</p>
      <div class="lm-body" id="lm-body">${aiMd(master)}</div>
      <div class="lm-foot">
        <button class="btn-ghost" id="lm-back-bottom">← Back to the ${lesson.title} lesson</button>
      </div>
    </article>
  `;
  panel.querySelector('#lm-back').addEventListener('click', () => openLesson(lessonId));
  panel.querySelector('#lm-back-bottom').addEventListener('click', () => openLesson(lessonId));
  panel.querySelector('#lm-size-down').addEventListener('click', () => bumpDeepDiveScale(-0.1, document.getElementById('lm-body').parentNode));
  panel.querySelector('#lm-size-up').addEventListener('click', () => bumpDeepDiveScale(0.1, document.getElementById('lm-body').parentNode));
  // Apply persisted scale to the body
  const body = document.getElementById('lm-body');
  if (body) body.style.fontSize = ((state.deepDiveScale || 1) * 16).toFixed(1) + 'px';
  renderMath(panel);
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function lessonMasterCTA(lesson) {
  if (!window.LESSON_MASTERS || !window.LESSON_MASTERS[lesson.id]) return '';
  return `<button type="button" class="lm-cta" data-master-lesson="${lesson.id}">
    <div class="lm-cta-icon">📖</div>
    <div class="lm-cta-text">
      <div class="lm-cta-title">Full guide available for <em>${lesson.title}</em></div>
      <div class="lm-cta-sub">Hand-written, all levels (Foundation → University). No AI required.</div>
    </div>
    <span class="lm-cta-arrow">Open full guide →</span>
  </button>`;
}

// ---------- Deep dive ("learn everything" — curated where available, AI-generated otherwise) ----------
function applyDeepDiveScale(mount) {
  const scale = state.deepDiveScale || 1;
  const body = mount.querySelector('.dd-body, .dd-streaming');
  if (body) body.style.fontSize = (14.5 * scale).toFixed(1) + 'px';
}
function bumpDeepDiveScale(delta, mount) {
  const cur = state.deepDiveScale || 1;
  const next = Math.max(0.85, Math.min(1.6, +(cur + delta).toFixed(2)));
  state.deepDiveScale = next;
  saveState();
  applyDeepDiveScale(mount);
}

function renderDeepDive(lesson, mount) {
  if (!mount) return;
  // Curated lesson masters open in their own full-page view — they're not inlined here.
  // The deep-dive section is for AI-generated content only.
  const cached = state.deepDives && state.deepDives[lesson.id];
  if (cached) renderDeepDiveContent(lesson, mount, cached, 'ai');
  else renderDeepDiveTrigger(lesson, mount);
}

function renderDeepDiveTrigger(lesson, mount) {
  const hasKey = !!state.aiKey;
  mount.innerHTML = `<div class="dd-trigger">
    <div class="dd-trigger-head">
      <div class="dd-trigger-icon">🌌</div>
      <div>
        <h3>Learn everything about <em>${lesson.title}</em></h3>
        <p>Generate a comprehensive guide: deep intuition, full theory, advanced cases, common pitfalls, real-world applications, and a longer set of practice problems with worked solutions.</p>
      </div>
    </div>
    <div class="dd-trigger-foot">
      <button class="btn-primary dd-go" id="dd-go">${hasKey ? '✦ Generate deep dive' : '✦ Set up AI to begin'}</button>
      <span class="dd-hint">${hasKey ? 'Streams from Claude · 15–30 s · cached for next visit' : 'Click to add your Anthropic API key first'}</span>
    </div>
  </div>`;
  document.getElementById('dd-go').addEventListener('click', () => {
    if (!state.aiKey) { openAIModal({ contextLabel: lesson.title }); return; }
    generateDeepDive(lesson, mount);
  });
}

async function generateDeepDive(lesson, mount) {
  mount.innerHTML = `<div class="dd-loading">
    <div class="dd-loading-head">
      <span class="ai-typing"><span></span><span></span><span></span></span>
      <span>Generating deep dive on <strong>${lesson.title}</strong>…</span>
      <div class="dd-size-group" role="group" aria-label="Text size">
        <button class="dd-size-btn" id="dd-size-down-loading" title="Smaller text">A−</button>
        <button class="dd-size-btn" id="dd-size-up-loading" title="Larger text">A+</button>
      </div>
      <button class="btn-ghost dd-cancel" id="dd-cancel">Cancel</button>
    </div>
    <div class="dd-body dd-streaming" id="dd-stream"></div>
  </div>`;
  applyDeepDiveScale(mount);
  document.getElementById('dd-size-down-loading').addEventListener('click', () => bumpDeepDiveScale(-0.1, mount));
  document.getElementById('dd-size-up-loading').addEventListener('click', () => bumpDeepDiveScale(0.1, mount));
  let cancelled = false;
  document.getElementById('dd-cancel').addEventListener('click', () => {
    cancelled = true;
    renderDeepDiveTrigger(lesson, mount);
  });
  const streamEl = document.getElementById('dd-stream');

  const prompt = `Write a comprehensive deep-dive guide on the topic: "${lesson.title}".

Structure the response with markdown headings (##) for each section, in this order:

## Intuition
Explain the core idea in plain language, with an analogy or two. Why does this exist?

## Core theory
The formal rules and definitions. Use proper notation with KaTeX ($...$ for inline, $$...$$ for display math).

## Worked examples
3 examples at increasing difficulty, with full step-by-step solutions.

## Common pitfalls
3-4 typical mistakes learners make, with the fix for each.

## Real-world applications
Where this actually shows up — concrete examples from physics, engineering, finance, computer science, daily life, etc.

## Connections to other math
Briefly: how this topic links to other areas of mathematics, and what comes next when you go deeper.

## Practice problems
6 problems of varying difficulty, each followed by a "*Solution:*" section with detailed work.

Be thorough but readable — aim for someone who genuinely wants to master this. Use **bold** for key terms, bullet lists where they help, and short paragraphs. Don't be padding or repetitive.`;

  let buffer = '';
  try {
    await callClaude(prompt, lesson.title, (_chunk, full) => {
      if (cancelled) return;
      buffer = full;
      streamEl.innerHTML = aiMd(buffer);
      streamEl.scrollTop = streamEl.scrollHeight;
    });
    if (cancelled) return;
    state.deepDives = state.deepDives || {};
    state.deepDives[lesson.id] = buffer;
    saveState();
    renderDeepDiveContent(lesson, mount, buffer);
  } catch (err) {
    if (cancelled) return;
    mount.innerHTML = `<div class="dd-error">
      <strong>Could not generate.</strong> ${err.message || err}
      <div style="margin-top:10px"><button class="btn-ghost" id="dd-retry">Try again</button></div>
    </div>`;
    document.getElementById('dd-retry').addEventListener('click', () => renderDeepDiveTrigger(lesson, mount));
  }
}

function renderDeepDiveContent(lesson, mount, content, source) {
  const isCurated = source === 'curated';
  const titleIcon = isCurated ? '📖' : '🌌';
  const titleLabel = isCurated ? 'Full guide' : 'Deep dive';
  const badge = isCurated
    ? '<span class="dd-source curated">CURATED</span>'
    : '<span class="dd-source ai">AI</span>';
  const tail = isCurated ? '' : `<button class="btn-ghost dd-regen" id="dd-regen" title="Regenerate">↻</button>`;
  mount.innerHTML = `<div class="dd-content">
    <div class="dd-header">
      <div class="dd-title">${titleIcon} ${titleLabel} · <em>${lesson.title}</em> ${badge}</div>
      <div class="dd-actions">
        <div class="dd-size-group" role="group" aria-label="Text size">
          <button class="dd-size-btn" id="dd-size-down" title="Smaller text">A−</button>
          <button class="dd-size-btn" id="dd-size-up" title="Larger text">A+</button>
        </div>
        <button class="btn-ghost dd-collapse" id="dd-collapse">Collapse</button>
        ${tail}
      </div>
    </div>
    <div class="dd-body" id="dd-body">${aiMd(content)}</div>
  </div>`;
  renderMath(mount);
  applyDeepDiveScale(mount);
  let collapsed = false;
  document.getElementById('dd-collapse').addEventListener('click', () => {
    collapsed = !collapsed;
    document.getElementById('dd-body').style.display = collapsed ? 'none' : '';
    document.getElementById('dd-collapse').textContent = collapsed ? 'Expand' : 'Collapse';
  });
  document.getElementById('dd-size-down').addEventListener('click', () => bumpDeepDiveScale(-0.1, mount));
  document.getElementById('dd-size-up').addEventListener('click', () => bumpDeepDiveScale(0.1, mount));
  if (!isCurated) {
    document.getElementById('dd-regen').addEventListener('click', () => {
      if (!confirm('Regenerate the deep dive? The current cached version will be replaced.')) return;
      generateDeepDive(lesson, mount);
    });
  }
}

// ---------- Topic master (all-levels learning view) ----------
function openTopicMaster(topicKey, source) {
  const topic = TOPICS[topicKey];
  if (!topic) return;
  source = source || 'auto';
  const kicker = source === 'curated' ? 'Curated guide · every level'
              : source === 'ai'       ? 'AI guide · every level'
                                       : 'Master · every level';
  const panel = document.getElementById('panel-path');
  panel.innerHTML = `
    <div class="lesson-toolbar">
      <button class="back-btn">← Back to path</button>
      <div class="tm-toolbar-meta">${kicker}</div>
    </div>
    <div class="topic-master-view" data-topic="${topicKey}">
      <div class="tm-header">
        <span class="syllabus-icon tm-icon" style="background:${topic.color}22;color:${topic.color};border-color:${topic.color}66">${topic.icon}</span>
        <div class="tm-header-text">
          <div class="tm-kicker">${kicker}</div>
          <h2 class="tm-title">${topic.name}</h2>
          <p class="tm-sub">${topic.desc}</p>
        </div>
      </div>
      <div class="topic-master-mount" id="tm-mount"></div>
    </div>
  `;
  panel.querySelector('.back-btn').addEventListener('click', () => renderPath());
  renderTopicMaster(topicKey, document.getElementById('tm-mount'), source);
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderTopicMaster(topicKey, mount, source) {
  source = source || 'auto';
  // Explicit curated request
  if (source === 'curated' && window.TOPIC_MASTERS && window.TOPIC_MASTERS[topicKey]) {
    renderTopicMasterContent(topicKey, mount, window.TOPIC_MASTERS[topicKey], 'curated');
    return;
  }
  // Explicit AI request — show cached AI or trigger generation
  if (source === 'ai') {
    const cached = state.topicMasters && state.topicMasters[topicKey];
    if (cached) renderTopicMasterContent(topicKey, mount, cached, 'ai');
    else renderTopicMasterTrigger(topicKey, mount);
    return;
  }
  // 'auto' fallback: prefer curated, then AI cache, then trigger
  if (window.TOPIC_MASTERS && window.TOPIC_MASTERS[topicKey]) {
    renderTopicMasterContent(topicKey, mount, window.TOPIC_MASTERS[topicKey], 'curated');
    return;
  }
  const cached = state.topicMasters && state.topicMasters[topicKey];
  if (cached) renderTopicMasterContent(topicKey, mount, cached, 'ai');
  else renderTopicMasterTrigger(topicKey, mount);
}

function renderTopicMasterTrigger(topicKey, mount) {
  const topic = TOPICS[topicKey];
  const hasKey = !!state.aiKey;
  const topicLessons = LESSONS.filter(l => l.topic === topicKey);
  const levels = [...new Set(topicLessons.map(l => l.level).filter(Boolean))];
  const levelChips = levels.sort((a,b) => (LEVELS[a]?.order || 99) - (LEVELS[b]?.order || 99))
    .map(k => `<span class="tm-level-chip" style="background:${LEVELS[k].color}22;color:${LEVELS[k].color};border-color:${LEVELS[k].color}55">${LEVELS[k].short} · ${LEVELS[k].name}</span>`).join('');
  mount.innerHTML = `<div class="dd-trigger">
    <div class="dd-trigger-head">
      <div class="dd-trigger-icon">🎓</div>
      <div>
        <h3>Master all of <em>${topic.name}</em></h3>
        <p>Generate one comprehensive guide that takes you through ${topic.name} at every level — from the basics through university. Each level includes intuition, formal theory, worked examples, and practice problems.</p>
      </div>
    </div>
    ${levelChips ? `<div class="tm-levels">${levelChips}</div>` : ''}
    <div class="dd-trigger-foot">
      <button class="btn-primary" id="tm-go">${hasKey ? '✦ Generate master guide' : '✦ Set up AI to begin'}</button>
      <span class="dd-hint">${hasKey ? 'Long-form · ~30–60 s · cached forever' : 'Click to add your Anthropic API key first'}</span>
    </div>
  </div>`;
  document.getElementById('tm-go').addEventListener('click', () => {
    if (!state.aiKey) { openAIModal({ contextLabel: topic.name }); return; }
    generateTopicMaster(topicKey, mount);
  });
}

async function generateTopicMaster(topicKey, mount) {
  const topic = TOPICS[topicKey];
  const topicLessons = LESSONS.filter(l => l.topic === topicKey);
  const subtopics = topicLessons.map(l => `- ${l.title}${LEVELS[l.level] ? ' (' + LEVELS[l.level].short + ')' : ''}`).join('\n');

  mount.innerHTML = `<div class="dd-loading">
    <div class="dd-loading-head">
      <span class="ai-typing"><span></span><span></span><span></span></span>
      <span>Building master guide on <strong>${topic.name}</strong>…</span>
      <div class="dd-size-group" role="group" aria-label="Text size">
        <button class="dd-size-btn" id="tm-size-down-loading" title="Smaller">A−</button>
        <button class="dd-size-btn" id="tm-size-up-loading" title="Larger">A+</button>
      </div>
      <button class="btn-ghost dd-cancel" id="tm-cancel">Cancel</button>
    </div>
    <div class="dd-body dd-streaming" id="tm-stream"></div>
  </div>`;
  applyDeepDiveScale(mount);
  let cancelled = false;
  document.getElementById('tm-cancel').addEventListener('click', () => {
    cancelled = true;
    renderTopicMasterTrigger(topicKey, mount);
  });
  document.getElementById('tm-size-down-loading').addEventListener('click', () => bumpDeepDiveScale(-0.1, mount));
  document.getElementById('tm-size-up-loading').addEventListener('click', () => bumpDeepDiveScale(0.1, mount));
  const streamEl = document.getElementById('tm-stream');

  const prompt = `Write a comprehensive end-to-end learning guide on the mathematics topic of "${topic.name}".

Cover ALL levels from foundation through university, structured progressively. Use this exact section structure (markdown ## headings):

## Level 1 — Foundation
The very basics of ${topic.name} — what a complete beginner needs.

## Level 2 — Intermediate
Building on Level 1 with school-level depth.

## Level 3 — A-Level Pure (pre-university)
Standard pre-university treatment with more rigor.

## Level 4 — A-Level Further / Advanced
Further techniques, harder cases, deeper theory.

## Level 5 — University and beyond
Where this leads — generalizations, formal proofs, applications.

## How to actually learn this
A concrete ordered study plan that a learner can follow over the next 1–2 weeks.

For each level (1–5), include:
- A 1-paragraph intro that sets the scene
- Key concepts in **bold** with intuition
- Important formulas/theorems using KaTeX ($...$ for inline, $$...$$ for display math)
- 1–2 worked examples with step-by-step solutions
- 2 practice problems followed by a "*Solution:*" walkthrough each

Reference: the curriculum currently covers these subtopics under ${topic.name}:
${subtopics || '(building the curriculum)'}

Go beyond these — fill gaps and include advanced material. Be thorough but readable. Use short paragraphs. Don't pad. Aim to be genuinely useful for someone who wants to master ${topic.name} from scratch through to university level.`;

  let buffer = '';
  try {
    await callClaude(prompt, topic.name, (chunk, full) => {
      if (cancelled) return;
      buffer = full;
      streamEl.innerHTML = aiMd(buffer);
      streamEl.scrollTop = streamEl.scrollHeight;
    }, 4096);
    if (cancelled) return;
    state.topicMasters = state.topicMasters || {};
    state.topicMasters[topicKey] = buffer;
    saveState();
    renderTopicMasterContent(topicKey, mount, buffer);
  } catch (err) {
    if (cancelled) return;
    mount.innerHTML = `<div class="dd-error">
      <strong>Could not generate.</strong> ${err.message || err}
      <div style="margin-top:10px"><button class="btn-ghost" id="tm-retry">Try again</button></div>
    </div>`;
    document.getElementById('tm-retry').addEventListener('click', () => renderTopicMasterTrigger(topicKey, mount));
  }
}

function renderTopicMasterContent(topicKey, mount, content, source) {
  const topic = TOPICS[topicKey];
  const isCurated = source === 'curated';
  const sourceBadge = isCurated
    ? '<span class="tm-source curated">📖 Curated</span>'
    : '<span class="tm-source ai">✦ AI-generated</span>';
  const regenBtn = isCurated
    ? ''
    : `<button class="btn-ghost" id="tm-regen" title="Regenerate">↻</button>`;
  mount.innerHTML = `<div class="dd-content">
    <div class="dd-header">
      <div class="dd-title">🎓 Master · <em>${topic.name}</em> ${sourceBadge}</div>
      <div class="dd-actions">
        <div class="dd-size-group" role="group" aria-label="Text size">
          <button class="dd-size-btn" id="tm-size-down" title="Smaller">A−</button>
          <button class="dd-size-btn" id="tm-size-up" title="Larger">A+</button>
        </div>
        <button class="btn-ghost" id="tm-collapse">Collapse</button>
        ${regenBtn}
      </div>
    </div>
    <div class="dd-body" id="tm-body">${aiMd(content)}</div>
  </div>`;
  renderMath(mount);
  applyDeepDiveScale(mount);
  let collapsed = false;
  document.getElementById('tm-collapse').addEventListener('click', () => {
    collapsed = !collapsed;
    document.getElementById('tm-body').style.display = collapsed ? 'none' : '';
    document.getElementById('tm-collapse').textContent = collapsed ? 'Expand' : 'Collapse';
  });
  if (!isCurated) {
    document.getElementById('tm-regen').addEventListener('click', () => {
      if (!confirm('Regenerate the master guide? The current cached version will be replaced.')) return;
      generateTopicMaster(topicKey, mount);
    });
  }
  document.getElementById('tm-size-down').addEventListener('click', () => bumpDeepDiveScale(-0.1, mount));
  document.getElementById('tm-size-up').addEventListener('click', () => bumpDeepDiveScale(0.1, mount));
}

function buildResources(lesson) {
  const q = encodeURIComponent(lesson.title);
  const links = (window.LESSON_LINKS && window.LESSON_LINKS[lesson.id]) || {};
  const direct = (target) => !!links[target];

  const base = [
    {
      name: 'Ask AI to teach this',
      desc: 'Get a custom explanation in the in-app chat',
      tag: '✦', tagBg: 'linear-gradient(135deg, var(--accent), var(--accent-2))', tagColor: 'var(--on-accent)',
      isAI: true,
      aiPrompt: `Teach me "${lesson.title}" in depth. Start with intuition, then a worked example, then 3 practice problems with full solutions.`
    },
    {
      name: 'Khan Academy',
      desc: direct('khan') ? `Direct: ${lesson.title} unit` : 'Search Khan Academy for this topic',
      tag: 'KA', tagBg: '#14bf96', tagColor: '#fff',
      direct: direct('khan'),
      url: links.khan || `https://www.khanacademy.org/search?page_search_query=${q}`
    },
    {
      name: '3Blue1Brown',
      desc: direct('threeb1b') ? 'Specific video for this topic' : 'Animated intuition videos on YouTube',
      tag: '3B1B', tagBg: '#1c758a', tagColor: '#fff',
      direct: direct('threeb1b'),
      url: links.threeb1b || `https://www.youtube.com/results?search_query=3blue1brown+${q}`
    },
    {
      name: 'Math is Fun',
      desc: direct('mif') ? `Direct: ${lesson.title} page` : 'Search Math is Fun for this topic',
      tag: 'MIF', tagBg: '#ff9f1c', tagColor: '#fff',
      direct: direct('mif'),
      url: links.mif || `https://www.mathsisfun.com/search/search.html?query=${q}`
    },
    {
      name: 'Wikipedia',
      desc: direct('wiki') ? 'Reference article' : 'Search Wikipedia',
      tag: 'W', tagBg: '#202122', tagColor: '#fff',
      direct: direct('wiki'),
      url: links.wiki || `https://en.wikipedia.org/wiki/Special:Search?search=${q}`
    },
    {
      name: 'Better Explained',
      desc: direct('be') ? 'Article on this topic' : 'Search betterexplained.com via Google',
      tag: 'BE', tagBg: '#3a7bd5', tagColor: '#fff',
      direct: direct('be'),
      url: links.be || `https://www.google.com/search?q=site:betterexplained.com+${q}`
    }
  ];
  if (lesson.resources && lesson.resources.length) {
    return [base[0], ...lesson.resources, ...base.slice(1)];
  }
  return base;
}

function resourcesHtml(lesson) {
  const r = buildResources(lesson);
  return `<div class="resource-grid">
    ${r.map(res => res.isAI
      ? `<button type="button" class="resource-card resource-ai" data-ai-prompt="${escapeHtml(res.aiPrompt)}" data-ai-label="${escapeHtml(lesson.title)}">
          <span class="resource-tag" style="background:${res.tagBg};color:${res.tagColor}">${res.tag}</span>
          <div class="resource-text">
            <div class="resource-name">${res.name}</div>
            <div class="resource-desc">${res.desc}</div>
          </div>
          <span class="resource-arrow">→</span>
        </button>`
      : `<a class="resource-card ${res.direct ? 'is-direct' : ''}" href="${res.url}" target="_blank" rel="noopener noreferrer">
          <span class="resource-tag" style="background:${res.tagBg};color:${res.tagColor}">${res.tag}</span>
          <div class="resource-text">
            <div class="resource-name">${res.name}${res.direct ? ' <span class="resource-direct">direct</span>' : ''}</div>
            <div class="resource-desc">${res.desc}</div>
          </div>
          <span class="resource-arrow">↗</span>
        </a>`
    ).join('')}
  </div>`;
}

function lessonMetaBar(lesson, topic, lvl) {
  const lvlBadge = lvl ? `<span class="meta-pill" style="background:${lvl.color}22;color:${lvl.color};border-color:${lvl.color}55">${lvl.short} · ${lvl.name}</span>` : '';
  const topicBadge = `<span class="meta-pill" style="background:${topic.color}22;color:${topic.color};border-color:${topic.color}55">${topic.icon} ${topic.name}</span>`;
  return `<div class="lesson-meta">${topicBadge}${lvlBadge}</div>`;
}

function renderEditorialLesson(lesson, topic, lvl) {
  let html = `<article class="ed-article">
    ${lessonMetaBar(lesson, topic, lvl)}
    <h2 class="ed-title">${lesson.title}</h2>
    <p class="ed-deck">${lesson.summary}</p>
    ${lessonMasterCTA(lesson)}`;
  if (lesson.visual) {
    html += `<figure class="ed-figure">
      <div class="widget-container" data-visual="${lesson.visual}"></div>
      <figcaption>${lesson.visualCaption || ''}</figcaption>
    </figure>`;
  }
  (lesson.sections || []).forEach((sec, i) => {
    html += `<section class="ed-section ${i === 0 ? 'first' : ''}">
      <h3 class="ed-heading">${sec.heading}</h3>
      <div class="ed-body"><p>${mdLite(sec.body)}</p></div>
    </section>`;
  });
  if ((lesson.problems || []).length) {
    html += `<section class="ed-practice">
      <div class="ed-practice-head">
        <span class="ed-practice-rule"></span>
        <h3>Try it</h3>
        <span class="ed-practice-rule"></span>
      </div>
      ${lesson.problems.map((p, i) => problemHtml(lesson.id, i, p)).join('')}
      <div class="ed-finish">
        <button class="lesson-complete-btn" id="complete-btn">${state.completed[lesson.id] ? '✓ Completed · mark again' : 'Mark lesson complete · +10 XP'}</button>
      </div>
    </section>`;
  }
  html += `<section class="ed-deep-dive"><div class="deep-dive-mount" data-dd-mount></div></section>`;
  html += `<section class="ed-resources">
    <div class="ed-practice-head">
      <span class="ed-practice-rule"></span>
      <h3>Go deeper</h3>
      <span class="ed-practice-rule"></span>
    </div>
    <p class="ed-resources-sub">Outside the app — pre-filtered for this lesson.</p>
    ${resourcesHtml(lesson)}
  </section>`;
  html += `</article>`;
  return html;
}

function renderCardsLesson(lesson, topic, lvl) {
  let html = `<div class="cards-header">
    ${lessonMetaBar(lesson, topic, lvl)}
    <h2 class="cards-title">${lesson.title}</h2>
    <p class="cards-deck">${lesson.summary}</p>
    ${lessonMasterCTA(lesson)}
  </div>`;
  if (lesson.visual) {
    html += `<div class="card-block card-visual">
      <div class="card-tag">Interactive</div>
      <div class="widget-container" data-visual="${lesson.visual}"></div>
      <div class="card-caption">${lesson.visualCaption || ''}</div>
    </div>`;
  }
  (lesson.sections || []).forEach((sec, i) => {
    html += `<div class="card-block">
      <div class="card-num">${String(i + 1).padStart(2, '0')}</div>
      <h3 class="card-heading">${sec.heading}</h3>
      <div class="card-body"><p>${mdLite(sec.body)}</p></div>
    </div>`;
  });
  if ((lesson.problems || []).length) {
    html += `<div class="card-block card-practice">
      <div class="card-tag">Practice</div>
      <h3 class="card-heading">Test yourself</h3>
      ${lesson.problems.map((p, i) => problemHtml(lesson.id, i, p)).join('')}
      <button class="lesson-complete-btn" id="complete-btn">${state.completed[lesson.id] ? '✓ Completed · mark again' : 'Mark lesson complete · +10 XP'}</button>
    </div>`;
  }
  html += `<div class="card-block card-deep-dive"><div class="deep-dive-mount" data-dd-mount></div></div>`;
  html += `<div class="card-block card-resources">
    <div class="card-tag">External</div>
    <h3 class="card-heading">Go deeper</h3>
    ${resourcesHtml(lesson)}
  </div>`;
  return html;
}

function renderSiderailLesson(lesson, topic, lvl) {
  const sections = (lesson.sections || []);
  const tocItems = [];
  if (lesson.visual) tocItems.push({ id: 'sec-visual', label: 'Visual' });
  sections.forEach((s, i) => tocItems.push({ id: `sec-${i}`, label: s.heading }));
  if ((lesson.problems || []).length) tocItems.push({ id: 'sec-practice', label: 'Practice' });
  tocItems.push({ id: 'sec-deepdive', label: 'Learn everything' });
  tocItems.push({ id: 'sec-resources', label: 'Go deeper' });

  let html = `<div class="rail-wrap">
    <aside class="rail-toc">
      <div class="rail-meta">
        <div class="rail-code">${(lesson.id || '').toUpperCase()}</div>
        ${lvl ? `<div class="rail-level" style="color:${lvl.color}">${lvl.short} · ${lvl.name}</div>` : ''}
        <div class="rail-topic" style="color:${topic.color}">${topic.icon} ${topic.name}</div>
      </div>
      <div class="rail-toc-title">Contents</div>
      <ol class="rail-toc-list">
        ${tocItems.map((t, i) => `<li><a href="#${t.id}" data-target="${t.id}"><span class="rail-num">${String(i + 1).padStart(2, '0')}</span><span>${t.label}</span></a></li>`).join('')}
      </ol>
    </aside>
    <div class="rail-main">
      <h2 class="rail-title">${lesson.title}</h2>
      <p class="rail-deck">${lesson.summary}</p>
      ${lessonMasterCTA(lesson)}`;
  if (lesson.visual) {
    html += `<section class="rail-section" id="sec-visual">
      <div class="rail-section-num">00</div>
      <h3 class="rail-heading">Visual</h3>
      <div class="widget-container" data-visual="${lesson.visual}"></div>
      <div class="rail-caption">${lesson.visualCaption || ''}</div>
    </section>`;
  }
  sections.forEach((sec, i) => {
    html += `<section class="rail-section" id="sec-${i}">
      <div class="rail-section-num">${String(i + 1).padStart(2, '0')}</div>
      <h3 class="rail-heading">${sec.heading}</h3>
      <div class="rail-body"><p>${mdLite(sec.body)}</p></div>
    </section>`;
  });
  if ((lesson.problems || []).length) {
    html += `<section class="rail-section" id="sec-practice">
      <div class="rail-section-num">→</div>
      <h3 class="rail-heading">Practice</h3>
      ${lesson.problems.map((p, i) => problemHtml(lesson.id, i, p)).join('')}
      <button class="lesson-complete-btn" id="complete-btn">${state.completed[lesson.id] ? '✓ Completed · mark again' : 'Mark lesson complete · +10 XP'}</button>
    </section>`;
  }
  html += `<section class="rail-section" id="sec-deepdive">
    <div class="rail-section-num">🌌</div>
    <h3 class="rail-heading">Learn everything</h3>
    <div class="deep-dive-mount" data-dd-mount></div>
  </section>`;
  html += `<section class="rail-section" id="sec-resources">
    <div class="rail-section-num">★</div>
    <h3 class="rail-heading">Go deeper</h3>
    ${resourcesHtml(lesson)}
  </section>`;
  html += `</div></div>`;
  return html;
}

function setupSiderailNav() {
  const links = document.querySelectorAll('.rail-toc-list a');
  links.forEach(a => a.addEventListener('click', (e) => {
    e.preventDefault();
    const t = document.getElementById(a.dataset.target);
    if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  const sections = Array.from(document.querySelectorAll('.rail-section'));
  if (!('IntersectionObserver' in window) || !sections.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.toggle('active', l.dataset.target === entry.target.id));
      }
    });
  }, { rootMargin: '-30% 0px -55% 0px' });
  sections.forEach(s => obs.observe(s));
}
function problemHtml(lessonId, idx, p) {
  return `<div class="problem-block" data-lesson="${lessonId}" data-idx="${idx}">
    <div class="problem-q">${mdLite(p.q)}</div>
    <input class="problem-input" placeholder="Your answer" autocomplete="off" />
    <button class="check-btn" data-action="check">Check</button>
    <button class="reveal-btn" data-action="reveal">Show steps</button>
    <div class="feedback"></div>
    <div class="steps-box">${(p.steps || []).map(s => `<div class="step">• ${mdLite(s)}</div>`).join('')}</div>
  </div>`;
}
function handleCheck(e) {
  const block = e.target.closest('.problem-block');
  const lesson = LESSONS.find(l => l.id === block.dataset.lesson);
  const problem = lesson.problems[+block.dataset.idx];
  const input = block.querySelector('.problem-input');
  const feedback = block.querySelector('.feedback');
  if (!input.value.trim()) { feedback.textContent = ''; return; }
  if (checkAnswer(input.value, problem.answer)) {
    feedback.textContent = '✓ Correct!';
    feedback.className = 'feedback ok';
    if (!block.dataset.scored) {
      block.dataset.scored = '1';
      state.xp += 2;
      saveState();
      updateHeader();
    }
  } else {
    feedback.textContent = '✗ Not quite — try again or tap "Show steps".';
    feedback.className = 'feedback bad';
  }
}
function handleReveal(e) {
  const block = e.target.closest('.problem-block');
  const box = block.querySelector('.steps-box');
  box.classList.toggle('shown');
  if (box.classList.contains('shown')) renderMath(box);
}

// ---------- Practice ----------
const MODES = [
  { id: 'mixed',     name: 'Mixed',     icon: '✻',  desc: 'Random problems, work at your own pace.' },
  { id: 'speed',     name: 'Speed Run', icon: '⏱',  desc: 'Solve as many as you can in 60 seconds.' },
  { id: 'survival',  name: 'Survival',  icon: '❤',  desc: 'One wrong answer ends the run.' },
  { id: 'match',     name: 'Match',     icon: '⇄',  desc: 'Pair each problem with its answer.' },
  { id: 'flashcards',name: 'Flashcards',icon: '⌬',  desc: 'Review concepts — flip, rate, repeat.' }
];
function renderPractice() {
  const panel = document.getElementById('panel-practice');
  const sub = panel.querySelector('.section-sub');
  sub.textContent = MODES.find(m => m.id === state.activeMode)?.desc || '';

  // Mode tabs
  const picker = document.getElementById('topic-picker');
  picker.innerHTML = `
    <div class="mode-tabs">
      ${MODES.map(m => `<button class="mode-tab ${state.activeMode === m.id ? 'active' : ''}" data-mode="${m.id}">${m.icon} ${m.name}</button>`).join('')}
    </div>
    <div class="topic-pills">
      ${['all', ...Object.keys(TOPICS)].filter(t => t === 'all' || activeLessons(t).length).map(t =>
        `<button class="topic-pill ${state.activeTopic === t ? 'active' : ''}" data-t="${t}">${t === 'all' ? 'All topics' : TOPICS[t].icon + ' ' + TOPICS[t].name}</button>`
      ).join('')}
    </div>`;
  picker.querySelectorAll('.mode-tab').forEach(b => b.addEventListener('click', () => {
    state.activeMode = b.dataset.mode;
    saveState();
    renderPractice();
  }));
  picker.querySelectorAll('.topic-pill').forEach(p => p.addEventListener('click', () => {
    state.activeTopic = p.dataset.t;
    saveState();
    renderPractice();
  }));

  const view = document.getElementById('practice-view');
  const pool = problemPool(state.activeTopic);
  if (!pool.length) {
    view.innerHTML = `<div class="empty-state"><p>No problems in this topic yet — more content is coming.</p>
      <button class="btn-primary" data-ai-for="${state.activeTopic}">Ask AI for practice</button></div>`;
    view.querySelector('[data-ai-for]')?.addEventListener('click', () => {
      const topic = state.activeTopic === 'all' ? 'math basics' : TOPICS[state.activeTopic]?.name || 'math';
      openAIModal({
        contextLabel: topic,
        prefillPrompt: `Give me 5 beginner-level practice problems on ${topic}, with full step-by-step solutions after each.`
      });
    });
    return;
  }

  switch (state.activeMode) {
    case 'mixed':      renderMixed(view, pool); break;
    case 'speed':      renderSpeedRun(view, pool); break;
    case 'survival':   renderSurvival(view, pool); break;
    case 'match':      renderMatch(view, pool); break;
    case 'flashcards': renderFlashcards(view, pool); break;
  }
}

// Mode: MIXED
function renderMixed(view, pool) {
  const picks = shuffle(pool).slice(0, 8);
  view.innerHTML = `<div class="mode-body">` + picks.map(p => `
    <div class="problem-block" data-lesson="${p.lessonId}" data-idx="${p.idx}">
      <div class="problem-q"><span class="q-tag">${p.lessonTitle}</span><br>${mdLite(p.q)}</div>
      <input class="problem-input" placeholder="Your answer" autocomplete="off" />
      <button class="check-btn" data-action="check">Check</button>
      <button class="reveal-btn" data-action="reveal">Show steps</button>
      <div class="feedback"></div>
      <div class="steps-box">${(p.steps || []).map(s => `<div class="step">• ${mdLite(s)}</div>`).join('')}</div>
    </div>
  `).join('') + `<div class="mode-footer"><button class="btn-ghost" id="shuffle-btn">🎲 New batch</button></div></div>`;
  view.querySelectorAll('[data-action="check"]').forEach(btn => btn.addEventListener('click', handleCheck));
  view.querySelectorAll('[data-action="reveal"]').forEach(btn => btn.addEventListener('click', handleReveal));
  view.querySelectorAll('.problem-input').forEach(inp => inp.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') inp.closest('.problem-block').querySelector('[data-action="check"]').click();
  }));
  document.getElementById('shuffle-btn').addEventListener('click', renderPractice);
  renderMath(view);
}

// Mode: SPEED RUN
let speedTimer = null;
function renderSpeedRun(view, pool) {
  view.innerHTML = `<div class="mode-body speed-start">
    <div class="mode-card">
      <div class="mode-card-icon">⏱</div>
      <h3>Speed Run</h3>
      <p>60 seconds. As many correct as you can. Personal best: <strong>${state.bestScores.speed}</strong></p>
      <button class="btn-primary" id="speed-start">Start run</button>
    </div>
  </div>`;
  document.getElementById('speed-start').addEventListener('click', () => startSpeedRun(view, pool));
}
function startSpeedRun(view, pool) {
  let score = 0, timeLeft = 60;
  let current = null;
  const shuffled = shuffle(pool);
  let i = 0;

  function nextProblem() {
    if (i >= shuffled.length) { i = 0; shuffled.sort(() => Math.random() - 0.5); }
    current = shuffled[i++];
    document.getElementById('sr-q').innerHTML = mdLite(current.q);
    document.getElementById('sr-tag').textContent = current.lessonTitle;
    const input = document.getElementById('sr-input');
    input.value = '';
    input.focus();
    document.getElementById('sr-feedback').textContent = '';
    renderMath(document.getElementById('sr-q'));
  }

  view.innerHTML = `<div class="mode-body speed-run">
    <div class="speed-hud">
      <div class="hud-timer" id="sr-time">60</div>
      <div class="hud-score">Score: <strong id="sr-score">0</strong></div>
      <button class="btn-ghost" id="sr-stop">Stop</button>
    </div>
    <div class="speed-card">
      <div class="q-tag" id="sr-tag"></div>
      <div class="speed-q" id="sr-q"></div>
      <input class="problem-input" id="sr-input" placeholder="Answer" autocomplete="off" />
      <div class="feedback" id="sr-feedback"></div>
      <div style="color:var(--muted);font-size:12px;margin-top:10px">Enter to submit · wrong answer ≠ penalty, just try again</div>
    </div>
  </div>`;
  nextProblem();

  const input = document.getElementById('sr-input');
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    if (!input.value.trim()) return;
    if (checkAnswer(input.value, current.answer)) {
      score++;
      document.getElementById('sr-score').textContent = score;
      flash(document.getElementById('sr-feedback'), '✓', 'ok');
      nextProblem();
    } else {
      flash(document.getElementById('sr-feedback'), '✗ try again', 'bad');
      input.select();
    }
  });

  document.getElementById('sr-stop').addEventListener('click', () => endSpeedRun(score, view, pool));

  clearInterval(speedTimer);
  speedTimer = setInterval(() => {
    timeLeft--;
    const el = document.getElementById('sr-time');
    if (!el) { clearInterval(speedTimer); return; }
    el.textContent = timeLeft;
    if (timeLeft <= 10) el.classList.add('urgent');
    if (timeLeft <= 0) { clearInterval(speedTimer); endSpeedRun(score, view, pool); }
  }, 1000);
}
function endSpeedRun(score, view, pool) {
  clearInterval(speedTimer);
  const isBest = score > state.bestScores.speed;
  if (isBest) { state.bestScores.speed = score; state.xp += score; saveState(); updateHeader(); }
  view.innerHTML = `<div class="mode-body"><div class="mode-card result-card">
    <div class="mode-card-icon">⏱</div>
    <h3>${isBest ? 'New best!' : 'Time\'s up'}</h3>
    <div class="big-score">${score}</div>
    <p style="color:var(--muted)">problems solved in 60s · best: <strong>${state.bestScores.speed}</strong>${isBest ? ' · +' + score + ' XP' : ''}</p>
    <div style="display:flex;gap:8px;justify-content:center;margin-top:14px">
      <button class="btn-primary" id="sr-again">Run again</button>
      <button class="btn-ghost" id="sr-back">Back</button>
    </div>
  </div></div>`;
  document.getElementById('sr-again').addEventListener('click', () => startSpeedRun(view, pool));
  document.getElementById('sr-back').addEventListener('click', () => renderPractice());
}

// Mode: SURVIVAL
function renderSurvival(view, pool) {
  view.innerHTML = `<div class="mode-body">
    <div class="mode-card">
      <div class="mode-card-icon">❤</div>
      <h3>Survival</h3>
      <p>One life. One wrong answer ends the run. Longest streak: <strong>${state.bestScores.survival}</strong></p>
      <button class="btn-primary" id="surv-start">Start</button>
    </div>
  </div>`;
  document.getElementById('surv-start').addEventListener('click', () => startSurvival(view, pool));
}
function startSurvival(view, pool) {
  let streak = 0;
  let current = null;
  const shuffled = shuffle(pool);
  let i = 0;
  function nextProblem() {
    if (i >= shuffled.length) { i = 0; shuffled.sort(() => Math.random() - 0.5); }
    current = shuffled[i++];
    document.getElementById('surv-q').innerHTML = mdLite(current.q);
    document.getElementById('surv-tag').textContent = current.lessonTitle;
    const input = document.getElementById('surv-input');
    input.value = '';
    input.focus();
    document.getElementById('surv-feedback').textContent = '';
    renderMath(document.getElementById('surv-q'));
  }
  view.innerHTML = `<div class="mode-body">
    <div class="speed-hud">
      <div class="hud-streak">❤ <strong id="surv-streak">0</strong></div>
      <div class="hud-score">Best: <strong>${state.bestScores.survival}</strong></div>
      <button class="btn-ghost" id="surv-stop">Quit</button>
    </div>
    <div class="speed-card">
      <div class="q-tag" id="surv-tag"></div>
      <div class="speed-q" id="surv-q"></div>
      <input class="problem-input" id="surv-input" placeholder="Answer" autocomplete="off" />
      <div class="feedback" id="surv-feedback"></div>
    </div>
  </div>`;
  nextProblem();
  const input = document.getElementById('surv-input');
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    if (!input.value.trim()) return;
    if (checkAnswer(input.value, current.answer)) {
      streak++;
      document.getElementById('surv-streak').textContent = streak;
      flash(document.getElementById('surv-feedback'), '✓ keep going', 'ok');
      setTimeout(nextProblem, 300);
    } else {
      endSurvival(streak, current, view, pool);
    }
  });
  document.getElementById('surv-stop').addEventListener('click', () => endSurvival(streak, null, view, pool));
}
function endSurvival(streak, failedOn, view, pool) {
  const isBest = streak > state.bestScores.survival;
  if (isBest) { state.bestScores.survival = streak; state.xp += streak * 2; saveState(); updateHeader(); }
  view.innerHTML = `<div class="mode-body"><div class="mode-card result-card">
    <div class="mode-card-icon">${isBest ? '🏆' : '💔'}</div>
    <h3>${isBest ? 'New longest streak!' : 'Run over'}</h3>
    <div class="big-score">${streak}</div>
    <p style="color:var(--muted)">correct in a row · best: <strong>${state.bestScores.survival}</strong></p>
    ${failedOn ? `<div class="mode-card" style="margin-top:14px;text-align:left">
      <div class="q-tag">tripped on</div>
      <div style="margin-top:6px">${mdLite(failedOn.q)}</div>
      <div style="margin-top:8px;color:var(--ok);font-size:13px">answer: ${Array.isArray(failedOn.answer) ? failedOn.answer[0] : failedOn.answer}</div>
    </div>` : ''}
    <div style="display:flex;gap:8px;justify-content:center;margin-top:14px">
      <button class="btn-primary" id="surv-again">Try again</button>
      <button class="btn-ghost" id="surv-back">Back</button>
    </div>
  </div></div>`;
  if (failedOn) renderMath(view);
  document.getElementById('surv-again').addEventListener('click', () => startSurvival(view, pool));
  document.getElementById('surv-back').addEventListener('click', () => renderPractice());
}

// Mode: MATCH
function renderMatch(view, pool) {
  const count = Math.min(5, pool.length);
  const picks = shuffle(pool).slice(0, count);
  const answers = picks.map(p => Array.isArray(p.answer) ? p.answer[0] : p.answer);
  const shuffledAnswers = shuffle(answers.map((a, i) => ({ a, origIdx: i })));
  const startTime = Date.now();
  let selectedQ = null;
  let matched = 0;

  view.innerHTML = `<div class="mode-body">
    <div class="speed-hud">
      <div>🔗 Match <strong>${count}</strong> pairs</div>
      <div id="match-timer">0.0s</div>
      <button class="btn-ghost" id="match-back">Back</button>
    </div>
    <div class="match-grid">
      <div class="match-col">
        <div class="match-col-title">Problems</div>
        ${picks.map((p, i) => `<button class="match-item match-q" data-qi="${i}">${mdLite(p.q)}</button>`).join('')}
      </div>
      <div class="match-col">
        <div class="match-col-title">Answers</div>
        ${shuffledAnswers.map((x, i) => `<button class="match-item match-a" data-ai="${x.origIdx}">${escapeHtml(x.a)}</button>`).join('')}
      </div>
    </div>
    <div id="match-msg" style="text-align:center;margin-top:18px;min-height:22px"></div>
  </div>`;
  renderMath(view);

  const timerEl = document.getElementById('match-timer');
  const timer = setInterval(() => {
    if (!document.body.contains(timerEl)) { clearInterval(timer); return; }
    const s = ((Date.now() - startTime) / 1000).toFixed(1);
    timerEl.textContent = s + 's';
  }, 100);

  document.getElementById('match-back').addEventListener('click', () => { clearInterval(timer); renderPractice(); });

  view.querySelectorAll('.match-q').forEach(btn => btn.addEventListener('click', () => {
    if (btn.classList.contains('locked')) return;
    view.querySelectorAll('.match-q').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedQ = +btn.dataset.qi;
  }));
  view.querySelectorAll('.match-a').forEach(btn => btn.addEventListener('click', () => {
    if (btn.classList.contains('locked')) return;
    if (selectedQ === null) { flash(document.getElementById('match-msg'), 'Pick a problem first.', 'bad'); return; }
    const pickedAnswer = +btn.dataset.ai;
    const qBtn = view.querySelector(`.match-q[data-qi="${selectedQ}"]`);
    if (pickedAnswer === selectedQ) {
      btn.classList.add('locked', 'ok');
      qBtn.classList.add('locked', 'ok');
      qBtn.classList.remove('selected');
      matched++;
      selectedQ = null;
      if (matched === count) {
        clearInterval(timer);
        const elapsed = Date.now() - startTime;
        const isBest = !state.bestScores.matchTimeMs || elapsed < state.bestScores.matchTimeMs;
        if (isBest) { state.bestScores.matchTimeMs = elapsed; state.xp += 10; saveState(); updateHeader(); }
        document.getElementById('match-msg').innerHTML = `<span style="color:var(--ok);font-weight:600">✓ All matched in ${(elapsed/1000).toFixed(1)}s${isBest ? ' · new best!' : ''}</span>`;
        setTimeout(() => {
          view.insertAdjacentHTML('beforeend', `<div style="text-align:center;margin-top:16px"><button class="btn-primary" id="match-again">Play again</button></div>`);
          document.getElementById('match-again').addEventListener('click', () => renderPractice());
        }, 400);
      }
    } else {
      btn.classList.add('wrong');
      qBtn.classList.add('wrong');
      setTimeout(() => { btn.classList.remove('wrong'); qBtn.classList.remove('wrong', 'selected'); }, 500);
      selectedQ = null;
      flash(document.getElementById('match-msg'), '✗ not a match', 'bad');
    }
  }));
}

// Mode: FLASHCARDS
function renderFlashcards(view, pool) {
  const deck = shuffle(pool);
  let idx = 0;
  let flipped = false;
  let again = [];

  function currentCard() {
    if (idx >= deck.length) {
      if (again.length) {
        deck.push(...again);
        again = [];
      } else {
        return null;
      }
    }
    return deck[idx];
  }
  function renderCard() {
    const c = currentCard();
    if (!c) {
      view.innerHTML = `<div class="mode-body"><div class="mode-card result-card">
        <div class="mode-card-icon">🎉</div>
        <h3>Deck cleared</h3>
        <p>You marked every card as easy.</p>
        <div style="display:flex;gap:8px;justify-content:center;margin-top:14px">
          <button class="btn-primary" id="fc-restart">New deck</button>
          <button class="btn-ghost" id="fc-back">Back</button>
        </div>
      </div></div>`;
      document.getElementById('fc-restart').addEventListener('click', () => renderFlashcards(view, pool));
      document.getElementById('fc-back').addEventListener('click', () => renderPractice());
      return;
    }
    flipped = false;
    const answer = Array.isArray(c.answer) ? c.answer[0] : c.answer;
    const progress = deck.length - idx - again.length;
    view.innerHTML = `<div class="mode-body">
      <div class="speed-hud">
        <div>🎴 Card <strong>${idx + 1}</strong> / ${deck.length + again.length}</div>
        <div>To review: <strong>${again.length}</strong></div>
        <button class="btn-ghost" id="fc-quit">Back</button>
      </div>
      <div class="flashcard" id="flashcard">
        <div class="flashcard-inner">
          <div class="flashcard-face flashcard-front">
            <div class="q-tag">${c.lessonTitle}</div>
            <div class="flashcard-q" id="fc-q">${mdLite(c.q)}</div>
            <div style="color:var(--muted);font-size:13px;margin-top:auto">click card to reveal</div>
          </div>
          <div class="flashcard-face flashcard-back">
            <div class="q-tag">answer</div>
            <div class="flashcard-a">${escapeHtml(answer)}</div>
            ${c.steps && c.steps.length ? `<div class="flashcard-steps">${c.steps.map(s => '• ' + mdLite(s)).join('<br>')}</div>` : ''}
          </div>
        </div>
      </div>
      <div class="fc-actions" id="fc-actions" style="display:none">
        <button class="btn-again" id="fc-again">↻ Again</button>
        <button class="btn-primary" id="fc-easy">✓ Got it</button>
      </div>
    </div>`;
    renderMath(view);
    const card = document.getElementById('flashcard');
    card.addEventListener('click', () => {
      if (flipped) return;
      card.classList.add('flipped');
      flipped = true;
      document.getElementById('fc-actions').style.display = 'flex';
      renderMath(card);
    });
    document.getElementById('fc-quit').addEventListener('click', () => renderPractice());
    document.getElementById('fc-again').addEventListener('click', () => { again.push(c); idx++; renderCard(); });
    document.getElementById('fc-easy').addEventListener('click', () => { idx++; renderCard(); });
  }
  renderCard();
}

function flash(el, text, cls) {
  if (!el) return;
  el.textContent = text;
  el.className = 'feedback ' + (cls || '');
  clearTimeout(flash._t);
  flash._t = setTimeout(() => { el.textContent = ''; el.className = 'feedback'; }, 900);
}

// ---------- Syllabus ----------
function renderSyllabus() {
  const view = document.getElementById('syllabus-view');
  state.syllabusLevel = state.syllabusLevel || 'all';
  const filterFn = state.syllabusLevel === 'all'
    ? () => true
    : (l) => l.level === state.syllabusLevel;

  const filtered = LESSONS.filter(filterFn);
  const totalLessons = filtered.length;
  const ready = filtered.filter(l => !l.status).length;
  const coming = filtered.filter(l => l.status === 'coming').length;
  const done = filtered.filter(l => state.completed[l.id]).length;

  // Per-level counts for the filter pills
  const levelCounts = { all: LESSONS.length };
  Object.keys(LEVELS).forEach(k => { levelCounts[k] = LESSONS.filter(l => l.level === k).length; });

  let html = `<div class="syllabus-overview">
    <div class="syllabus-stat"><div class="ss-label">Chapters</div><div class="ss-num">${Object.keys(TOPICS).length}</div></div>
    <div class="syllabus-stat"><div class="ss-label">Lessons${state.syllabusLevel !== 'all' ? ' (filtered)' : ''}</div><div class="ss-num">${totalLessons}</div></div>
    <div class="syllabus-stat"><div class="ss-label">Ready now</div><div class="ss-num">${ready}</div></div>
    <div class="syllabus-stat"><div class="ss-label">Coming soon</div><div class="ss-num">${coming}</div></div>
    <div class="syllabus-stat"><div class="ss-label">Completed</div><div class="ss-num">${done}</div></div>
  </div>

  <div class="level-filter-row">
    <div class="level-filter-label">Level</div>
    <div class="level-filter">
      <button class="level-pill ${state.syllabusLevel === 'all' ? 'active' : ''}" data-level="all">
        <span class="lp-name">All levels</span><span class="lp-count">${levelCounts.all}</span>
      </button>
      ${Object.keys(LEVELS).sort((a,b) => LEVELS[a].order - LEVELS[b].order).map(k => `
        <button class="level-pill ${state.syllabusLevel === k ? 'active' : ''}" data-level="${k}" style="--lvl:${LEVELS[k].color}">
          <span class="lp-tag">${LEVELS[k].short}</span>
          <span class="lp-name">${LEVELS[k].name}</span>
          <span class="lp-count">${levelCounts[k]}</span>
        </button>
      `).join('')}
    </div>
  </div>

  ${state.syllabusLevel !== 'all' ? `<div class="level-desc"><span style="color:${LEVELS[state.syllabusLevel].color}">${LEVELS[state.syllabusLevel].short}</span> · ${LEVELS[state.syllabusLevel].desc}</div>` : ''}

  <div class="syllabus-actions">
    <button class="btn-ghost" id="syll-expand-all">Expand all</button>
    <button class="btn-ghost" id="syll-collapse-all">Collapse all</button>
    <button class="btn-primary" id="syll-ai">✦ Ask AI for the full path</button>
  </div>`;

  Object.keys(TOPICS).forEach((topicKey, ti) => {
    const topic = TOPICS[topicKey];
    const lessons = LESSONS.filter(l => l.topic === topicKey && filterFn(l));
    if (!lessons.length) return;
    const readyL = lessons.filter(l => !l.status);
    const comingL = lessons.filter(l => l.status === 'coming');
    const doneL = readyL.filter(l => state.completed[l.id]).length;
    const meta = [];
    if (readyL.length) meta.push(`${doneL}/${readyL.length} done`);
    if (comingL.length) meta.push(`${comingL.length} coming`);

    html += `<details class="syllabus-chapter" ${state.syllabusLevel !== 'all' || ti < 2 ? 'open' : ''} style="--topic-color:${topic.color}">
      <summary class="syllabus-chapter-head">
        <span class="syllabus-num">CH ${String(ti + 1).padStart(2, '0')}</span>
        <span class="syllabus-icon" style="background:${topic.color}22;color:${topic.color};border-color:${topic.color}66">${topic.icon}</span>
        <span class="syllabus-name">${topic.name}</span>
        <span class="syllabus-meta">${meta.join(' · ')}</span>
        <span class="syllabus-caret">▾</span>
      </summary>
      <p class="syllabus-chapter-desc">${topic.desc}</p>
      <ol class="syllabus-list">
        ${lessons.map((l, li) => syllabusItemHtml(l, ti + 1, li + 1)).join('')}
      </ol>
    </details>`;
  });
  view.innerHTML = html;

  view.querySelectorAll('.level-pill').forEach(b => b.addEventListener('click', () => {
    state.syllabusLevel = b.dataset.level;
    saveState();
    renderSyllabus();
  }));
  view.querySelectorAll('.syllabus-item').forEach(el => {
    el.addEventListener('click', () => {
      const id = el.dataset.lesson;
      const lesson = LESSONS.find(l => l.id === id);
      if (!lesson) return;
      if (lesson.status === 'coming') showComingSoon(id);
      else { setTab('path'); openLesson(id); }
    });
  });
  document.getElementById('syll-expand-all').addEventListener('click', () => {
    view.querySelectorAll('details.syllabus-chapter').forEach(d => d.open = true);
  });
  document.getElementById('syll-collapse-all').addEventListener('click', () => {
    view.querySelectorAll('details.syllabus-chapter').forEach(d => d.open = false);
  });
  document.getElementById('syll-ai').addEventListener('click', () => {
    const lvlName = state.syllabusLevel === 'all' ? 'all levels (Foundation through University)' : LEVELS[state.syllabusLevel].name;
    openAIModal({
      contextLabel: 'full curriculum · ' + lvlName,
      prefillPrompt: `I'm self-teaching the full math curriculum, currently focusing on ${lvlName}. The syllabus covers: arithmetic, algebra (incl. partial fractions, binomial), functions, geometry, coordinate geometry, trigonometry (incl. circular measure & R-form), logs/series/complex numbers, probability & statistics, calculus, further calculus (incl. differential equations), vectors & linear algebra, numerical methods, discrete math, number theory, multivariable calculus, and real analysis. Build me a study plan with weekly checkpoints, and tell me which topics depend on which.`
    });
  });
}
function syllabusItemHtml(l, chapterNum, lessonNum) {
  const done = state.completed[l.id];
  const coming = l.status === 'coming';
  const status = done ? 'done' : coming ? 'coming' : 'ready';
  const icon = done ? '✓' : coming ? '◌' : '○';
  const lvl = LEVELS[l.level];
  const lvlBadge = lvl ? `<span class="lvl-badge" style="background:${lvl.color}22;color:${lvl.color};border-color:${lvl.color}55" title="${lvl.name}">${lvl.short}</span>` : '';
  return `<li class="syllabus-item ${status}" data-lesson="${l.id}">
    <span class="syllabus-item-num">${chapterNum}.${String(lessonNum).padStart(2, '0')}</span>
    <span class="syllabus-item-status">${icon}</span>
    <div class="syllabus-item-text">
      <div class="syllabus-item-title">${l.title} ${lvlBadge}</div>
      <div class="syllabus-item-summary">${l.summary}</div>
    </div>
    <span class="syllabus-item-action">${coming ? 'Ask AI →' : 'Open →'}</span>
  </li>`;
}

// ---------- Games ----------
const GAMES = [
  { id: 'snake',      name: 'Number Snake',          icon: '🐍', tag: 'Action',  desc: 'Eat numbers that match the rule. Avoid the rest. Avoid yourself.', best: () => state.gameScores.snake + ' length' },
  { id: 'twentyfour', name: '24',                    icon: '24', tag: 'Puzzle',  desc: 'Use all four numbers exactly once with +, −, ×, ÷ to make 24.',     best: () => state.gameScores.twentyfour + ' solved' },
  { id: 'eqbuilder',  name: 'Equation Builder',      icon: '∑',  tag: 'Creative',desc: 'Click tiles to build an expression that equals the target.',       best: () => state.gameScores.eqbuilder + ' XP' },
  { id: 'ttsprint',   name: 'Times Table Sprint',    icon: '✕',  tag: 'Drill',   desc: 'Clear a multiplication table as fast as you can.',                  best: () => state.gameScores.ttsprint ? (state.gameScores.ttsprint / 1000).toFixed(1) + 's' : '—' },
  { id: 'nonogram',   name: 'Number Nonograms',      icon: '▦',  tag: 'Logic',   desc: 'Solve a grid using arithmetic clues — deduction + arithmetic.',     best: () => state.gameScores.nonogram + ' solved' },
  { id: 'balancer',   name: 'Equation Balancer',     icon: '⚖',  tag: 'Logic',   desc: 'Place numbers and operators so both sides of the equation match.',   best: () => state.gameScores.balancer + ' solved' },
  { id: 'primetree',  name: 'Prime Factor Tree',     icon: '🌳', tag: 'Logic',   desc: 'Break a number into its primes by branching, one split at a time.', best: () => state.gameScores.primetree + ' solved' }
];

function renderGames() {
  const view = document.getElementById('games-view');
  view.innerHTML = `<div class="games-grid">
    ${GAMES.map(g => `
      <div class="game-card" data-game="${g.id}">
        <div class="game-icon">${g.icon}</div>
        <h3 class="game-title">${g.name}</h3>
        <p class="game-desc">${g.desc}</p>
        <div class="game-meta">Best: <strong>${g.best()}</strong></div>
        <div class="game-play">Play →</div>
      </div>
    `).join('')}
  </div>`;
  view.querySelectorAll('.game-card').forEach(c => c.addEventListener('click', () => launchGame(c.dataset.game)));
}

function launchGame(id) {
  const view = document.getElementById('games-view');
  view.innerHTML = `<button class="back-btn" id="games-back">← All games</button><div id="game-mount" class="game-mount"></div>`;
  document.getElementById('games-back').addEventListener('click', () => renderGames());
  const mount = document.getElementById('game-mount');
  if (id === 'snake')      gameSnake(mount);
  if (id === 'twentyfour') game24(mount);
  if (id === 'eqbuilder')  gameEqBuilder(mount);
  if (id === 'ttsprint')   gameTimesTable(mount);
  if (id === 'nonogram')   gameNonogram(mount);
  if (id === 'balancer')   gameBalancer(mount);
  if (id === 'primetree')  gamePrimeTree(mount);
}

// --- Number Snake ---
function gameSnake(mount) {
  const COLS = 22, ROWS = 16, CELL = 22;
  const W = COLS * CELL, H = ROWS * CELL;
  const RULES = [
    { label: 'even numbers',         test: n => n % 2 === 0,                       gen: () => Math.floor(Math.random() * 50) + 1 },
    { label: 'odd numbers',          test: n => n % 2 === 1,                       gen: () => Math.floor(Math.random() * 50) + 1 },
    { label: 'multiples of 3',       test: n => n % 3 === 0 && n > 0,              gen: () => Math.floor(Math.random() * 30) + 1 },
    { label: 'multiples of 5',       test: n => n % 5 === 0 && n > 0,              gen: () => Math.floor(Math.random() * 60) + 1 },
    { label: 'prime numbers',        test: n => { if (n < 2) return false; for (let i=2;i*i<=n;i++) if(n%i===0) return false; return true; }, gen: () => Math.floor(Math.random() * 40) + 2 },
    { label: 'perfect squares',      test: n => Number.isInteger(Math.sqrt(n)) && n > 0, gen: () => Math.floor(Math.random() * 100) + 1 },
    { label: 'numbers > 20',         test: n => n > 20,                            gen: () => Math.floor(Math.random() * 40) + 1 },
    { label: 'numbers < 10',         test: n => n < 10 && n > 0,                   gen: () => Math.floor(Math.random() * 20) + 1 }
  ];
  let rule = RULES[Math.floor(Math.random() * RULES.length)];
  let snake = [{ x: 6, y: 8 }, { x: 5, y: 8 }, { x: 4, y: 8 }];
  let dir = { x: 1, y: 0 }, nextDir = dir;
  let foods = [];
  let score = 0, alive = true;
  let tickMs = 140;
  let loopId = null;

  mount.innerHTML = `<div class="game-shell">
    <div class="game-hud">
      <div class="game-hud-rule">Eat: <strong id="snake-rule">${rule.label}</strong></div>
      <div class="game-hud-score">Length: <strong id="snake-score">${snake.length}</strong> · Best: <strong>${state.gameScores.snake}</strong></div>
      <button class="btn-ghost" id="snake-restart">↻ Restart</button>
    </div>
    <canvas id="snake-canvas" width="${W}" height="${H}" tabindex="0"></canvas>
    <div class="game-hint">Arrow keys / WASD. Eat <em id="snake-rule-2">${rule.label}</em>. Anything else = game over.</div>
    <div id="snake-msg" class="game-msg"></div>
  </div>`;
  const canvas = mount.querySelector('#snake-canvas');
  const ctx = canvas.getContext('2d');
  canvas.focus();

  function spawnFoods() {
    foods = [];
    const cells = new Set(snake.map(s => s.x + ',' + s.y));
    const total = 6;
    while (foods.length < total) {
      const x = Math.floor(Math.random() * COLS);
      const y = Math.floor(Math.random() * ROWS);
      const k = x + ',' + y;
      if (cells.has(k) || foods.some(f => f.x === x && f.y === y)) continue;
      let n;
      const wantsCorrect = Math.random() < 0.5 || foods.filter(f => rule.test(f.n)).length === 0 && foods.length === total - 1;
      if (wantsCorrect) {
        do { n = rule.gen(); } while (!rule.test(n));
      } else {
        do { n = Math.floor(Math.random() * 60) + 1; } while (rule.test(n));
      }
      foods.push({ x, y, n });
    }
  }
  spawnFoods();

  function draw() {
    const cs = getComputedStyle(document.body);
    const bg = cs.getPropertyValue('--bg').trim() || '#0b1220';
    const panel = cs.getPropertyValue('--panel').trim();
    const accent = cs.getPropertyValue('--accent').trim();
    const accent2 = cs.getPropertyValue('--accent-2').trim();
    const danger = cs.getPropertyValue('--danger').trim();
    const muted = cs.getPropertyValue('--muted').trim();
    const text = cs.getPropertyValue('--text').trim();

    ctx.fillStyle = panel;
    ctx.fillRect(0, 0, W, H);
    // grid
    ctx.strokeStyle = bg;
    ctx.lineWidth = 1;
    for (let x = 0; x <= COLS; x++) { ctx.beginPath(); ctx.moveTo(x * CELL, 0); ctx.lineTo(x * CELL, H); ctx.stroke(); }
    for (let y = 0; y <= ROWS; y++) { ctx.beginPath(); ctx.moveTo(0, y * CELL); ctx.lineTo(W, y * CELL); ctx.stroke(); }
    // foods
    foods.forEach(f => {
      const correct = rule.test(f.n);
      ctx.fillStyle = correct ? accent2 : danger;
      ctx.beginPath();
      ctx.arc(f.x * CELL + CELL / 2, f.y * CELL + CELL / 2, CELL / 2 - 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = bg;
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(f.n, f.x * CELL + CELL / 2, f.y * CELL + CELL / 2);
    });
    // snake
    snake.forEach((s, i) => {
      ctx.fillStyle = i === 0 ? accent : accent;
      ctx.globalAlpha = i === 0 ? 1 : Math.max(0.4, 1 - i * 0.04);
      ctx.fillRect(s.x * CELL + 1, s.y * CELL + 1, CELL - 2, CELL - 2);
    });
    ctx.globalAlpha = 1;
  }

  function step() {
    if (!alive) return;
    dir = nextDir;
    const head = { x: (snake[0].x + dir.x + COLS) % COLS, y: (snake[0].y + dir.y + ROWS) % ROWS };
    if (snake.some(s => s.x === head.x && s.y === head.y)) {
      gameOver('Bit yourself.');
      return;
    }
    snake.unshift(head);
    const eatenIdx = foods.findIndex(f => f.x === head.x && f.y === head.y);
    if (eatenIdx >= 0) {
      const f = foods[eatenIdx];
      if (rule.test(f.n)) {
        score++;
        document.getElementById('snake-score').textContent = snake.length;
        // replace eaten food
        foods.splice(eatenIdx, 1);
        spawnReplacement();
        if (score % 5 === 0) tickMs = Math.max(70, tickMs - 8);
        // Periodically rotate rule for variety
        if (score > 0 && score % 8 === 0) {
          rule = RULES[Math.floor(Math.random() * RULES.length)];
          document.getElementById('snake-rule').textContent = rule.label;
          document.getElementById('snake-rule-2').textContent = rule.label;
          spawnFoods();
        }
        clearInterval(loopId);
        loopId = setInterval(() => { step(); draw(); }, tickMs);
      } else {
        gameOver(`Ate ${f.n}, not in "${rule.label}".`);
        return;
      }
    } else {
      snake.pop();
    }
  }
  function spawnReplacement() {
    const cells = new Set(snake.map(s => s.x + ',' + s.y).concat(foods.map(f => f.x + ',' + f.y)));
    let tries = 0;
    while (tries++ < 100) {
      const x = Math.floor(Math.random() * COLS);
      const y = Math.floor(Math.random() * ROWS);
      const k = x + ',' + y;
      if (cells.has(k)) continue;
      let n;
      const wantsCorrect = Math.random() < 0.5;
      if (wantsCorrect) { do { n = rule.gen(); } while (!rule.test(n)); }
      else { do { n = Math.floor(Math.random() * 60) + 1; } while (rule.test(n)); }
      foods.push({ x, y, n });
      return;
    }
  }

  function gameOver(reason) {
    alive = false;
    clearInterval(loopId);
    const isBest = snake.length > state.gameScores.snake;
    if (isBest) { state.gameScores.snake = snake.length; state.xp += snake.length; saveState(); updateHeader(); }
    const msg = document.getElementById('snake-msg');
    msg.innerHTML = `<div class="game-result">
      <div class="result-line">${reason}</div>
      <div class="result-big">Length ${snake.length}${isBest ? ' · new best!' : ''}</div>
      <button class="btn-primary" id="snake-again">Play again</button>
    </div>`;
    document.getElementById('snake-again').addEventListener('click', () => gameSnake(mount));
  }

  document.addEventListener('keydown', snakeKey);
  function snakeKey(e) {
    if (!document.body.contains(canvas)) { document.removeEventListener('keydown', snakeKey); return; }
    const k = e.key.toLowerCase();
    if ((k === 'arrowup'    || k === 'w') && dir.y !== 1)  nextDir = { x: 0, y: -1 };
    if ((k === 'arrowdown'  || k === 's') && dir.y !== -1) nextDir = { x: 0, y: 1 };
    if ((k === 'arrowleft'  || k === 'a') && dir.x !== 1)  nextDir = { x: -1, y: 0 };
    if ((k === 'arrowright' || k === 'd') && dir.x !== -1) nextDir = { x: 1, y: 0 };
    if (['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k)) e.preventDefault();
  }

  document.getElementById('snake-restart').addEventListener('click', () => { clearInterval(loopId); gameSnake(mount); });

  draw();
  loopId = setInterval(() => { step(); draw(); }, tickMs);
}

// --- 24 Game ---
const TWENTYFOUR_HANDS = [
  [3,3,8,8], [1,3,4,6], [2,3,5,12], [4,4,7,7], [3,8,3,8], [1,5,5,5], [2,2,11,11], [3,7,3,7],
  [1,2,7,7], [2,3,8,9], [4,4,4,4], [5,5,5,1], [6,6,6,6], [3,4,8,12], [2,6,7,9], [3,5,7,12],
  [1,4,5,6], [2,4,5,6], [3,3,4,11], [4,5,5,6], [1,2,3,4], [2,3,4,5], [3,4,5,6], [4,5,6,7],
  [1,1,4,4], [2,2,2,3], [3,4,4,4], [4,6,6,6]
];
function game24(mount) {
  let solved = state.gameScores.twentyfour;
  let hand = nextHand();
  function nextHand() {
    const h = TWENTYFOUR_HANDS[Math.floor(Math.random() * TWENTYFOUR_HANDS.length)];
    return shuffle(h);
  }
  function render() {
    mount.innerHTML = `<div class="game-shell">
      <div class="game-hud">
        <div class="game-hud-rule">Make <strong>24</strong> using all four numbers exactly once</div>
        <div class="game-hud-score">Solved: <strong id="g24-solved">${solved}</strong></div>
      </div>
      <div class="g24-numbers">
        ${hand.map(n => `<div class="g24-num">${n}</div>`).join('')}
      </div>
      <input class="g24-input" id="g24-input" placeholder="e.g. (3+3)*(8-4)" autocomplete="off" autofocus />
      <div class="g24-keys">
        ${['+','−','×','÷','(',')'].map(k => `<button class="g24-key" data-k="${k}">${k}</button>`).join('')}
        <button class="g24-key g24-back" data-k="back">⌫</button>
      </div>
      <div id="g24-feedback" class="game-msg"></div>
      <div class="g24-actions">
        <button class="btn-primary" id="g24-check">Check</button>
        <button class="btn-ghost" id="g24-skip">Skip</button>
        <button class="btn-ghost" id="g24-hint">Hint</button>
      </div>
    </div>`;
    const inp = document.getElementById('g24-input');
    inp.focus();
    mount.querySelectorAll('.g24-key').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.k;
      if (k === 'back') inp.value = inp.value.slice(0, -1);
      else inp.value += k;
      inp.focus();
    }));
    document.getElementById('g24-check').addEventListener('click', check);
    document.getElementById('g24-skip').addEventListener('click', () => { hand = nextHand(); render(); });
    document.getElementById('g24-hint').addEventListener('click', () => { document.getElementById('g24-feedback').innerHTML = `<span style="color:var(--muted)">Try ${hint(hand)}</span>`; });
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
  }
  function check() {
    const inp = document.getElementById('g24-input');
    const fb = document.getElementById('g24-feedback');
    const expr = inp.value.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
    if (!/^[\d+\-*/()\s.]+$/.test(expr)) { fb.innerHTML = '<span style="color:var(--danger)">Only digits and + − × ÷ ( )</span>'; return; }
    // Verify uses each hand number exactly once
    const nums = expr.match(/\d+/g) || [];
    const sortedHand = [...hand].sort((a,b) => a-b).join(',');
    const sortedNums = [...nums.map(Number)].sort((a,b) => a-b).join(',');
    if (sortedHand !== sortedNums) { fb.innerHTML = '<span style="color:var(--danger)">Use each number exactly once.</span>'; return; }
    let val;
    try { val = Function('"use strict";return (' + expr + ')')(); } catch (e) { fb.innerHTML = '<span style="color:var(--danger)">Couldn\'t evaluate.</span>'; return; }
    if (Math.abs(val - 24) < 0.0001) {
      solved++;
      state.gameScores.twentyfour = solved;
      state.xp += 5;
      saveState();
      updateHeader();
      fb.innerHTML = `<span style="color:var(--ok)">✓ ${expr} = 24!</span>`;
      setTimeout(() => { hand = nextHand(); render(); }, 900);
    } else {
      fb.innerHTML = `<span style="color:var(--danger)">${expr} = ${(+val.toFixed(2))}, not 24.</span>`;
    }
  }
  function hint(h) {
    // try a few simple hint patterns
    return `${h[0]} + ${h[1]} + ${h[2]} + ${h[3]} = ${h.reduce((a,b)=>a+b,0)} (use that as a starting point)`;
  }
  render();
}

// --- Equation Builder ---
function gameEqBuilder(mount) {
  let target, tiles, used, score = state.gameScores.eqbuilder;
  function newRound() {
    target = Math.floor(Math.random() * 90) + 10;
    const digits = [];
    for (let i = 0; i < 6; i++) digits.push(Math.floor(Math.random() * 9) + 1);
    const ops = ['+','−','×','÷'];
    for (let i = 0; i < 4; i++) digits.push(ops[Math.floor(Math.random() * ops.length)]);
    digits.push('(', ')');
    tiles = shuffle(digits.map((v, i) => ({ v, id: i })));
    used = [];
    render();
  }
  function render() {
    mount.innerHTML = `<div class="game-shell">
      <div class="game-hud">
        <div class="game-hud-rule">Target: <strong style="font-size:24px;color:var(--accent)">${target}</strong></div>
        <div class="game-hud-score">Solved: <strong>${score}</strong></div>
        <button class="btn-ghost" id="eb-skip">Skip</button>
      </div>
      <div class="eb-expr" id="eb-expr">${used.length ? used.map(t => `<span class="eb-used" data-id="${t.id}">${t.v}</span>`).join('') : '<span style="color:var(--muted)">Click tiles below to build…</span>'}</div>
      <div class="eb-readout" id="eb-readout"></div>
      <div class="eb-tiles">
        ${tiles.map(t => `<button class="eb-tile ${used.find(u => u.id === t.id) ? 'spent' : ''}" data-id="${t.id}" ${used.find(u => u.id === t.id) ? 'disabled' : ''}>${t.v}</button>`).join('')}
      </div>
      <div id="eb-feedback" class="game-msg"></div>
      <div class="eb-actions">
        <button class="btn-primary" id="eb-check">Check</button>
        <button class="btn-ghost" id="eb-clear">Clear</button>
        <button class="btn-ghost" id="eb-shuffle">New target</button>
      </div>
    </div>`;
    mount.querySelectorAll('.eb-tile').forEach(b => b.addEventListener('click', () => {
      const id = +b.dataset.id;
      const t = tiles.find(x => x.id === id);
      if (!t || used.find(u => u.id === id)) return;
      used.push(t);
      render();
    }));
    mount.querySelectorAll('.eb-used').forEach(s => s.addEventListener('click', () => {
      const id = +s.dataset.id;
      used = used.filter(u => u.id !== id);
      render();
    }));
    document.getElementById('eb-check').addEventListener('click', check);
    document.getElementById('eb-clear').addEventListener('click', () => { used = []; render(); });
    document.getElementById('eb-skip').addEventListener('click', newRound);
    document.getElementById('eb-shuffle').addEventListener('click', newRound);
    // Live readout
    const readout = document.getElementById('eb-readout');
    if (used.length) {
      try {
        const v = evalExpr(used);
        readout.textContent = `= ${typeof v === 'number' ? (+v.toFixed(2)) : '?'}`;
      } catch (e) { readout.textContent = '...'; }
    }
  }
  function evalExpr(arr) {
    const expr = arr.map(t => t.v).join('').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
    return Function('"use strict";return (' + expr + ')')();
  }
  function check() {
    const fb = document.getElementById('eb-feedback');
    if (used.length < 3) { fb.innerHTML = '<span style="color:var(--danger)">Use at least 3 tiles.</span>'; return; }
    let v;
    try { v = evalExpr(used); } catch (e) { fb.innerHTML = '<span style="color:var(--danger)">Invalid expression.</span>'; return; }
    if (typeof v !== 'number' || Number.isNaN(v)) { fb.innerHTML = '<span style="color:var(--danger)">Invalid expression.</span>'; return; }
    if (Math.abs(v - target) < 0.0001) {
      score += used.length;
      state.gameScores.eqbuilder = score;
      state.xp += used.length;
      saveState();
      updateHeader();
      fb.innerHTML = `<span style="color:var(--ok)">✓ +${used.length} XP!</span>`;
      setTimeout(newRound, 900);
    } else {
      fb.innerHTML = `<span style="color:var(--danger)">= ${(+v.toFixed(2))}, want ${target}.</span>`;
    }
  }
  newRound();
}

// --- Times Table Sprint ---
function gameTimesTable(mount) {
  let table = 7;
  function pickerScreen() {
    mount.innerHTML = `<div class="game-shell">
      <h3 style="margin:0 0 10px;text-align:center">Times Table Sprint</h3>
      <p style="color:var(--muted);text-align:center;margin:0 0 20px">Pick a multiplier — clear all 12 questions as fast as possible.</p>
      <div class="tt-picker">
        ${[2,3,4,5,6,7,8,9,10,11,12].map(n => `<button class="tt-pick" data-n="${n}">×${n}</button>`).join('')}
      </div>
      <div style="text-align:center;margin-top:20px;color:var(--muted);font-size:13px">Best time: <strong style="color:var(--accent)">${state.gameScores.ttsprint ? (state.gameScores.ttsprint / 1000).toFixed(1) + 's' : '—'}</strong></div>
    </div>`;
    mount.querySelectorAll('.tt-pick').forEach(b => b.addEventListener('click', () => { table = +b.dataset.n; runScreen(); }));
  }
  function runScreen() {
    const order = shuffle([1,2,3,4,5,6,7,8,9,10,11,12]);
    let i = 0, startTime = Date.now(), wrong = 0, lastWrong = false;
    function renderQ() {
      if (i >= order.length) { return finish(Date.now() - startTime); }
      const m = order[i];
      mount.innerHTML = `<div class="game-shell">
        <div class="game-hud">
          <div class="game-hud-rule">Times table: <strong>×${table}</strong></div>
          <div class="game-hud-score">${i + 1} / 12 · <span id="tt-time">0.0s</span></div>
          <button class="btn-ghost" id="tt-quit">Quit</button>
        </div>
        <div class="tt-question">${m} × ${table} = ?</div>
        <input class="problem-input tt-input" id="tt-input" placeholder="answer" autocomplete="off" autofocus />
        <div class="game-hint">${wrong ? `<span style="color:var(--danger)">${wrong} wrong attempts</span>` : 'Hit Enter after each answer'}</div>
      </div>`;
      const inp = document.getElementById('tt-input');
      inp.focus();
      inp.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter') return;
        const v = parseInt(inp.value, 10);
        if (v === m * table) { i++; lastWrong = false; renderQ(); }
        else { wrong++; lastWrong = true; inp.classList.add('shake'); inp.value = ''; setTimeout(() => inp.classList.remove('shake'), 400); }
      });
      document.getElementById('tt-quit').addEventListener('click', pickerScreen);
    }
    const timerEl = () => mount.querySelector('#tt-time');
    const tk = setInterval(() => {
      const el = timerEl();
      if (!el) { clearInterval(tk); return; }
      el.textContent = ((Date.now() - startTime) / 1000).toFixed(1) + 's';
    }, 100);
    renderQ();
    function finish(elapsed) {
      clearInterval(tk);
      const isBest = !state.gameScores.ttsprint || elapsed < state.gameScores.ttsprint;
      if (isBest) { state.gameScores.ttsprint = elapsed; state.xp += 15; saveState(); updateHeader(); }
      mount.innerHTML = `<div class="game-shell game-result-shell">
        <div class="game-icon" style="font-size:60px">${isBest ? '🏆' : '✓'}</div>
        <h3 style="margin:0 0 6px">${isBest ? 'New best!' : 'Cleared'}</h3>
        <div class="result-big">${(elapsed / 1000).toFixed(1)}s</div>
        <p style="color:var(--muted);margin:6px 0 0">×${table} table · ${wrong} wrong attempts${isBest ? ' · +15 XP' : ''}</p>
        <div style="display:flex;gap:8px;justify-content:center;margin-top:18px">
          <button class="btn-primary" id="tt-again">Run again</button>
          <button class="btn-ghost" id="tt-pick">Different table</button>
        </div>
      </div>`;
      document.getElementById('tt-again').addEventListener('click', runScreen);
      document.getElementById('tt-pick').addEventListener('click', pickerScreen);
    }
  }
  pickerScreen();
}

// --- Number Nonograms ---
// Hand-crafted 5x5 puzzles. Clues are arithmetic expressions evaluating to filled-cell counts per row/column.
const NONO_PUZZLES = [
  // Each cell row, 1 = filled, 0 = empty
  { name: 'Heart',   grid: [[0,1,0,1,0],[1,1,1,1,1],[1,1,1,1,1],[0,1,1,1,0],[0,0,1,0,0]] },
  { name: 'Plus',    grid: [[0,0,1,0,0],[0,0,1,0,0],[1,1,1,1,1],[0,0,1,0,0],[0,0,1,0,0]] },
  { name: 'Diamond', grid: [[0,0,1,0,0],[0,1,1,1,0],[1,1,1,1,1],[0,1,1,1,0],[0,0,1,0,0]] },
  { name: 'Letter T',grid: [[1,1,1,1,1],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0]] },
  { name: 'Frame',   grid: [[1,1,1,1,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,1,1,1,1]] },
  { name: 'Steps',   grid: [[1,0,0,0,0],[1,1,0,0,0],[1,1,1,0,0],[1,1,1,1,0],[1,1,1,1,1]] },
  { name: 'Smile',   grid: [[0,1,0,1,0],[0,1,0,1,0],[0,0,0,0,0],[1,0,0,0,1],[0,1,1,1,0]] }
];
function arithExpressionFor(n) {
  // Random arithmetic expression that evaluates to n (n in 0..5).
  if (n === 0) return '0';
  const tries = [
    () => `${n}`,
    () => n >= 2 ? `${n - 1}+1` : `${n}`,
    () => n >= 2 ? `${n + 1}-1` : `${n}`,
    () => n === 4 ? `2×2` : `${n}`,
    () => n === 4 ? `8÷2` : `${n}`,
    () => n === 6 ? `2×3` : `${n}`,
    () => n === 3 ? `1+1+1` : `${n}`,
    () => n === 5 ? `2+3` : `${n}`
  ];
  for (let i = 0; i < 10; i++) {
    const e = tries[Math.floor(Math.random() * tries.length)]();
    if (e !== `${n}`) return e;
  }
  return `${n}`;
}
function gameNonogram(mount) {
  const puzzle = NONO_PUZZLES[Math.floor(Math.random() * NONO_PUZZLES.length)];
  const target = puzzle.grid;
  const N = 5;
  const rowSums = target.map(r => r.reduce((a,b) => a+b, 0));
  const colSums = []; for (let c = 0; c < N; c++) { let s = 0; for (let r = 0; r < N; r++) s += target[r][c]; colSums.push(s); }
  const rowClues = rowSums.map(arithExpressionFor);
  const colClues = colSums.map(arithExpressionFor);
  const grid = Array.from({ length: N }, () => Array(N).fill(0)); // 0=empty, 1=filled, 2=marked-empty

  function render() {
    const rowHits = grid.map(r => r.filter(c => c === 1).length);
    const colHits = []; for (let c = 0; c < N; c++) { let s = 0; for (let r = 0; r < N; r++) if (grid[r][c] === 1) s++; colHits.push(s); }
    mount.innerHTML = `<div class="game-shell">
      <div class="game-hud">
        <div class="game-hud-rule">Puzzle: <strong>${puzzle.name}</strong></div>
        <div class="game-hud-score">Solved: <strong>${state.gameScores.nonogram}</strong></div>
        <button class="btn-ghost" id="nono-restart">↻ Reset</button>
      </div>
      <div class="nono-board">
        <div class="nono-corner"></div>
        ${colClues.map((c, i) => `<div class="nono-clue ${colHits[i] === colSums[i] ? 'hit' : ''}">${c}</div>`).join('')}
        ${grid.map((row, r) => `
          <div class="nono-clue nono-clue-row ${rowHits[r] === rowSums[r] ? 'hit' : ''}">${rowClues[r]}</div>
          ${row.map((cell, c) => `<button class="nono-cell ${cell === 1 ? 'fill' : cell === 2 ? 'mark' : ''}" data-r="${r}" data-c="${c}"></button>`).join('')}
        `).join('')}
      </div>
      <div class="game-hint">Click to fill · right-click (or shift-click) to mark empty. Each clue evaluates to the number of filled cells in that row/column.</div>
      <div id="nono-feedback" class="game-msg"></div>
      <div class="eb-actions">
        <button class="btn-primary" id="nono-check">Check</button>
        <button class="btn-ghost" id="nono-new">New puzzle</button>
      </div>
    </div>`;
    mount.querySelectorAll('.nono-cell').forEach(b => {
      b.addEventListener('click', (e) => {
        const r = +b.dataset.r, c = +b.dataset.c;
        if (e.shiftKey) grid[r][c] = grid[r][c] === 2 ? 0 : 2;
        else grid[r][c] = grid[r][c] === 1 ? 0 : 1;
        render();
      });
      b.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        const r = +b.dataset.r, c = +b.dataset.c;
        grid[r][c] = grid[r][c] === 2 ? 0 : 2;
        render();
      });
    });
    document.getElementById('nono-restart').addEventListener('click', () => { for (let r=0;r<N;r++) for (let c=0;c<N;c++) grid[r][c] = 0; render(); });
    document.getElementById('nono-new').addEventListener('click', () => gameNonogram(mount));
    document.getElementById('nono-check').addEventListener('click', check);
  }
  function check() {
    const fb = document.getElementById('nono-feedback');
    let ok = true;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      if ((grid[r][c] === 1) !== (target[r][c] === 1)) { ok = false; break; }
    }
    if (ok) {
      state.gameScores.nonogram++;
      state.xp += 10;
      saveState();
      updateHeader();
      fb.innerHTML = `<span style="color:var(--ok)">✓ Solved! +10 XP</span>`;
      setTimeout(() => gameNonogram(mount), 1200);
    } else {
      // Check if at least row/col counts match (close)
      const rowHits = grid.map(r => r.filter(c => c === 1).length);
      const colHits = []; for (let c = 0; c < N; c++) { let s = 0; for (let r = 0; r < N; r++) if (grid[r][c] === 1) s++; colHits.push(s); }
      const rowOK = rowHits.every((h, i) => h === rowSums[i]);
      const colOK = colHits.every((h, i) => h === colSums[i]);
      if (rowOK && colOK) {
        // Counts match but pattern is different — accept it as a valid alternate solution
        state.gameScores.nonogram++;
        state.xp += 8;
        saveState();
        updateHeader();
        fb.innerHTML = `<span style="color:var(--ok)">✓ Counts match (alternate solution). +8 XP</span>`;
        setTimeout(() => gameNonogram(mount), 1200);
      } else {
        fb.innerHTML = `<span style="color:var(--danger)">Not yet. Row counts ${rowOK ? '✓' : '✗'} · Column counts ${colOK ? '✓' : '✗'}.</span>`;
      }
    }
  }
  render();
}

// --- Equation Balancer ---
function gameBalancer(mount) {
  let solved = state.gameScores.balancer;
  let template, slots, tilePool, placed;
  function newRound() {
    // Generate a balanced equation, blank out random tiles
    const a = 1 + Math.floor(Math.random() * 9);
    const b = 1 + Math.floor(Math.random() * 9);
    const c = 1 + Math.floor(Math.random() * 9);
    const ops = ['+','−','×'];
    const op1 = ops[Math.floor(Math.random() * ops.length)];
    const op2 = ops[Math.floor(Math.random() * ops.length)];
    // left = a op1 b, find right = result; render as right = c op2 ?
    function ev(x, op, y) { return op === '+' ? x+y : op === '−' ? x-y : x*y; }
    const lhs = ev(a, op1, b);
    // Find a third number d such that lhs = c op2 d
    let d;
    if (op2 === '+') d = lhs - c;
    else if (op2 === '−') d = c - lhs;
    else { if (c === 0 || lhs % c !== 0) return newRound(); d = lhs / c; }
    if (d <= 0 || d > 30 || !Number.isInteger(d)) return newRound();
    const tokens = [String(a), op1, String(b), '=', String(c), op2, String(d)];
    // Choose 2 slots to blank out (one number from each side)
    const numIdx = [0, 2, 4, 6];
    const blanks = shuffle(numIdx).slice(0, 2);
    template = tokens.map((t, i) => blanks.includes(i) ? null : t);
    slots = blanks.slice().sort();
    placed = {}; // slot index -> tile id
    // Tile pool: include the right answers + distractors
    const correctValues = blanks.map(i => tokens[i]);
    const distract = [];
    while (distract.length < 4) {
      const v = String(1 + Math.floor(Math.random() * 9));
      if (!correctValues.includes(v) && !distract.includes(v)) distract.push(v);
    }
    tilePool = shuffle([...correctValues, ...distract]).map((v, i) => ({ id: i, v }));
    render();
  }
  function render() {
    const eqHtml = template.map((t, i) => {
      if (t === null) {
        const placedId = placed[i];
        if (placedId !== undefined) {
          const tile = tilePool.find(x => x.id === placedId);
          return `<button class="bal-slot filled" data-slot="${i}">${tile.v}</button>`;
        }
        return `<button class="bal-slot empty" data-slot="${i}">?</button>`;
      }
      if (t === '=') return `<span class="bal-eq">=</span>`;
      if (['+','−','×','÷'].includes(t)) return `<span class="bal-op">${t}</span>`;
      return `<span class="bal-num">${t}</span>`;
    }).join('');
    const usedIds = Object.values(placed);
    const tilesHtml = tilePool.map(t => `<button class="bal-tile ${usedIds.includes(t.id) ? 'used' : ''}" data-id="${t.id}" ${usedIds.includes(t.id) ? 'disabled' : ''}>${t.v}</button>`).join('');
    mount.innerHTML = `<div class="game-shell">
      <div class="game-hud">
        <div class="game-hud-rule">Balance the equation</div>
        <div class="game-hud-score">Solved: <strong>${solved}</strong></div>
        <button class="btn-ghost" id="bal-skip">Skip</button>
      </div>
      <div class="bal-equation">${eqHtml}</div>
      <div class="bal-pool">${tilesHtml}</div>
      <div id="bal-feedback" class="game-msg"></div>
      <div class="eb-actions">
        <button class="btn-primary" id="bal-check">Check</button>
        <button class="btn-ghost" id="bal-clear">Clear</button>
      </div>
    </div>`;
    let activeSlot = null;
    mount.querySelectorAll('.bal-slot').forEach(s => s.addEventListener('click', () => {
      // Click a filled slot to remove
      const idx = +s.dataset.slot;
      if (placed[idx] !== undefined) { delete placed[idx]; render(); return; }
      mount.querySelectorAll('.bal-slot').forEach(x => x.classList.remove('active'));
      s.classList.add('active');
      activeSlot = idx;
    }));
    mount.querySelectorAll('.bal-tile').forEach(t => t.addEventListener('click', () => {
      const id = +t.dataset.id;
      if (Object.values(placed).includes(id)) return;
      // Find first empty slot if no active
      if (activeSlot === null) {
        const firstEmpty = slots.find(s => placed[s] === undefined);
        if (firstEmpty === undefined) return;
        activeSlot = firstEmpty;
      }
      placed[activeSlot] = id;
      activeSlot = null;
      render();
    }));
    document.getElementById('bal-check').addEventListener('click', check);
    document.getElementById('bal-clear').addEventListener('click', () => { placed = {}; render(); });
    document.getElementById('bal-skip').addEventListener('click', newRound);
  }
  function check() {
    const fb = document.getElementById('bal-feedback');
    if (Object.keys(placed).length !== slots.length) { fb.innerHTML = '<span style="color:var(--danger)">Fill all blanks first.</span>'; return; }
    const filled = template.map((t, i) => {
      if (t !== null) return t;
      return tilePool.find(x => x.id === placed[i]).v;
    });
    const expr = filled.join('').replace(/×/g, '*').replace(/−/g, '-').replace(/÷/g, '/');
    const [lhsExpr, rhsExpr] = expr.split('=');
    let lhs, rhs;
    try { lhs = Function('"use strict";return (' + lhsExpr + ')')(); rhs = Function('"use strict";return (' + rhsExpr + ')')(); }
    catch (e) { fb.innerHTML = '<span style="color:var(--danger)">Invalid.</span>'; return; }
    if (Math.abs(lhs - rhs) < 0.0001) {
      solved++;
      state.gameScores.balancer = solved;
      state.xp += 6;
      saveState();
      updateHeader();
      fb.innerHTML = `<span style="color:var(--ok)">✓ ${lhsExpr.replace(/\*/g,'×').replace(/-/g,'−')} = ${rhsExpr.replace(/\*/g,'×').replace(/-/g,'−')} · +6 XP</span>`;
      setTimeout(newRound, 1100);
    } else {
      fb.innerHTML = `<span style="color:var(--danger)">${lhs} ≠ ${rhs}. Keep adjusting.</span>`;
    }
  }
  newRound();
}

// --- Prime Factor Tree ---
function gamePrimeTree(mount) {
  let solved = state.gameScores.primetree;
  let root, splitting; // splitting = the node being split
  function isPrime(n) { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; }
  function newRound() {
    const candidates = [12, 18, 24, 30, 36, 40, 48, 56, 60, 72, 84, 90, 96, 108, 120, 144, 180, 210, 240];
    const n = candidates[Math.floor(Math.random() * candidates.length)];
    root = { n, children: null };
    splitting = null;
    render();
  }
  function leafNodes(node, list = []) {
    if (!node.children) list.push(node);
    else node.children.forEach(c => leafNodes(c, list));
    return list;
  }
  function isComplete(node) {
    if (!node.children) return isPrime(node.n);
    return node.children.every(isComplete);
  }
  function primeFactors(node, list = []) {
    if (!node.children) { if (isPrime(node.n)) list.push(node.n); }
    else node.children.forEach(c => primeFactors(c, list));
    return list;
  }
  function nodeHtml(node, isRoot) {
    const prime = isPrime(node.n);
    const isLeaf = !node.children;
    const klass = ['pt-node'];
    if (isLeaf && prime) klass.push('prime');
    if (isLeaf && !prime) klass.push('composite');
    if (splitting === node) klass.push('splitting');
    const num = `<button class="${klass.join(' ')}" data-num>${node.n}</button>`;
    if (isLeaf) return `<div class="pt-cell">${num}</div>`;
    return `<div class="pt-cell">
      ${num}
      <div class="pt-children">
        ${node.children.map(c => `<div class="pt-branch">${nodeHtml(c, false)}</div>`).join('')}
      </div>
    </div>`;
  }
  function render() {
    const complete = isComplete(root);
    const factors = primeFactors(root);
    factors.sort((a, b) => a - b);
    const grouped = {};
    factors.forEach(f => { grouped[f] = (grouped[f] || 0) + 1; });
    const factorStr = Object.keys(grouped).map(p => grouped[p] > 1 ? `${p}<sup>${grouped[p]}</sup>` : `${p}`).join(' × ');
    mount.innerHTML = `<div class="game-shell">
      <div class="game-hud">
        <div class="game-hud-rule">Break <strong>${root.n}</strong> into primes</div>
        <div class="game-hud-score">Solved: <strong>${solved}</strong></div>
        <button class="btn-ghost" id="pt-new">New number</button>
      </div>
      <div class="pt-tree">${treeWrapper(root)}</div>
      <div class="pt-factor-line">${complete ? `<span style="color:var(--ok)">✓ ${root.n} = ${factorStr} · +12 XP</span>` : factors.length ? `<span style="color:var(--muted)">primes so far: ${factors.join(' · ')}</span>` : '<span style="color:var(--muted)">click a non-prime number, then enter two factors that multiply to it</span>'}</div>
      <div id="pt-controls"></div>
    </div>`;
    function treeWrapper(node) {
      return `<div class="pt-tree-inner">${nodeHtml(node, true)}</div>`;
    }
    mount.querySelectorAll('.pt-node').forEach(b => {
      b.addEventListener('click', () => {
        const n = +b.textContent;
        // Find the node by reference (walk tree)
        const node = findNodeByElement(root, b);
        if (!node) return;
        if (node.children) return;
        if (isPrime(node.n)) return;
        splitting = node;
        showSplitInput(node);
      });
    });
    document.getElementById('pt-new').addEventListener('click', () => {
      if (complete) { solved++; state.gameScores.primetree = solved; state.xp += 12; saveState(); updateHeader(); }
      newRound();
    });
    if (complete && !window._ptCelebrated) {
      window._ptCelebrated = true;
      solved++;
      state.gameScores.primetree = solved;
      state.xp += 12;
      saveState();
      updateHeader();
      setTimeout(() => { window._ptCelebrated = false; newRound(); }, 1500);
    }
  }
  function findNodeByElement(node, el) {
    // Walk DOM up the parent chain to find the matching cell, then find by number traversal
    // Simpler: rebuild path from element nesting
    // Approach: number on button matches; find the first composite leaf with that number
    const target = +el.textContent;
    function walk(n) {
      if (!n.children && n.n === target) return n;
      if (n.children) {
        for (const c of n.children) {
          const f = walk(c);
          if (f) return f;
        }
      }
      return null;
    }
    return walk(node);
  }
  function showSplitInput(node) {
    const ctrl = document.getElementById('pt-controls');
    ctrl.innerHTML = `<div class="pt-split">
      <span style="color:var(--muted)">Split <strong style="color:var(--accent)">${node.n}</strong> into:</span>
      <input class="problem-input" id="pt-a" type="number" min="2" placeholder="a" autofocus />
      <span class="bal-op">×</span>
      <input class="problem-input" id="pt-b" type="number" min="2" placeholder="b" />
      <button class="btn-primary" id="pt-go">Split</button>
      <button class="btn-ghost" id="pt-cancel">Cancel</button>
      <div id="pt-split-msg" class="game-msg"></div>
    </div>`;
    setTimeout(() => document.getElementById('pt-a').focus(), 0);
    document.getElementById('pt-go').addEventListener('click', applySplit);
    document.getElementById('pt-cancel').addEventListener('click', () => { splitting = null; render(); });
    [document.getElementById('pt-a'), document.getElementById('pt-b')].forEach(i => i.addEventListener('keydown', (e) => { if (e.key === 'Enter') applySplit(); }));
    function applySplit() {
      const a = parseInt(document.getElementById('pt-a').value, 10);
      const b = parseInt(document.getElementById('pt-b').value, 10);
      const msg = document.getElementById('pt-split-msg');
      if (!a || !b || a < 2 || b < 2) { msg.innerHTML = '<span style="color:var(--danger)">Both factors must be ≥ 2.</span>'; return; }
      if (a * b !== node.n) { msg.innerHTML = `<span style="color:var(--danger)">${a} × ${b} = ${a*b}, not ${node.n}.</span>`; return; }
      node.children = [{ n: a, children: null }, { n: b, children: null }];
      splitting = null;
      render();
    }
  }
  newRound();
}

// ---------- Reference ----------
function renderReference() {
  const view = document.getElementById('reference-view');
  let html = '';
  REFERENCE.forEach(sec => {
    html += `<div class="topic-group"><h3>${sec.section}</h3>
      <table class="ref-table"><thead><tr><th>Concept</th><th>Formula</th></tr></thead><tbody>
      ${sec.rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}
      </tbody></table></div>`;
  });
  view.innerHTML = html;
  renderMath(view);
}

// ---------- Progress ----------
function renderProgress() {
  const view = document.getElementById('progress-view');
  const total = LESSONS.filter(l => !l.status).length;
  const done = Object.keys(state.completed).filter(k => state.completed[k]).length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  const comingTotal = LESSONS.filter(l => l.status === 'coming').length;

  const byTopic = {};
  LESSONS.forEach(l => {
    byTopic[l.topic] ||= { total: 0, done: 0, coming: 0 };
    if (l.status === 'coming') byTopic[l.topic].coming++;
    else {
      byTopic[l.topic].total++;
      if (state.completed[l.id]) byTopic[l.topic].done++;
    }
  });

  view.innerHTML = `
    <div class="progress-grid">
      <div class="progress-card"><h4>Lessons done</h4><div class="big-num">${done}/${total}</div></div>
      <div class="progress-card"><h4>Overall</h4><div class="big-num">${pct}%</div></div>
      <div class="progress-card"><h4>XP earned</h4><div class="big-num">${state.xp}</div></div>
      <div class="progress-card"><h4>Streak (days)</h4><div class="big-num">${state.streak}</div></div>
      <div class="progress-card"><h4>Speed best</h4><div class="big-num">${state.bestScores.speed}</div><div style="font-size:11px;color:var(--muted)">per 60s</div></div>
      <div class="progress-card"><h4>Survival best</h4><div class="big-num">${state.bestScores.survival}</div><div style="font-size:11px;color:var(--muted)">streak</div></div>
      <div class="progress-card"><h4>Match best</h4><div class="big-num">${state.bestScores.matchTimeMs ? (state.bestScores.matchTimeMs / 1000).toFixed(1) + 's' : '—'}</div></div>
      <div class="progress-card"><h4>Coming soon</h4><div class="big-num">${comingTotal}</div><div style="font-size:11px;color:var(--muted)">lessons in skeleton</div></div>
    </div>
    <div style="margin-top:24px">
      <h3 style="margin:0 0 12px;font-size:16px">By topic</h3>
      ${Object.keys(TOPICS).map(t => {
        const b = byTopic[t] || { total: 0, done: 0, coming: 0 };
        const p = b.total ? (b.done / b.total) * 100 : 0;
        return `<div class="topic-progress">
          <div class="topic-progress-header">
            <span>${TOPICS[t].icon} ${TOPICS[t].name}</span>
            <span style="color:var(--muted)">${b.total ? b.done + '/' + b.total : b.coming + ' coming'}</span>
          </div>
          <div class="topic-progress-bar"><div style="width:${p}%;background:${TOPICS[t].color}"></div></div>
        </div>`;
      }).join('')}
    </div>`;
}

// ---------- Streak & header ----------
function bumpStreak() {
  const today = new Date().toDateString();
  const yday = new Date(Date.now() - 86400000).toDateString();
  if (state.lastDay === today) return;
  if (state.lastDay === yday) state.streak++;
  else state.streak = 1;
  state.lastDay = today;
}
function updateHeader() {
  const activeTotal = LESSONS.filter(l => !l.status).length;
  document.getElementById('stat-streak').textContent = state.streak;
  document.getElementById('stat-xp').textContent = state.xp;
  document.getElementById('stat-done').textContent = Object.keys(state.completed).filter(k => state.completed[k]).length;
  document.getElementById('stat-total').textContent = activeTotal;
  const pct = activeTotal ? (Object.keys(state.completed).filter(k => state.completed[k]).length / activeTotal) * 100 : 0;
  document.getElementById('progress-fill').style.width = pct + '%';
}

// ---------- Modal (generic) ----------
function openModal({ title, body, actions }) {
  const existing = document.querySelector('.modal');
  if (existing) existing.remove();
  const m = document.createElement('div');
  m.className = 'modal';
  m.innerHTML = `<div class="modal-backdrop"></div>
    <div class="modal-content">
      <button class="modal-close" aria-label="Close">×</button>
      <h2>${title}</h2>
      <div class="modal-body">${body || ''}</div>
      ${actions && actions.length ? `<div class="modal-actions"></div>` : ''}
    </div>`;
  document.body.appendChild(m);
  m.querySelector('.modal-backdrop').addEventListener('click', closeModal);
  m.querySelector('.modal-close').addEventListener('click', closeModal);
  if (actions) {
    const bar = m.querySelector('.modal-actions');
    actions.forEach(a => {
      const b = document.createElement('button');
      b.className = a.primary ? 'btn-primary' : 'btn-ghost';
      b.textContent = a.label;
      b.addEventListener('click', a.onClick);
      bar.appendChild(b);
    });
  }
  requestAnimationFrame(() => m.classList.add('open'));
  renderMath(m);
}
function closeModal() {
  const m = document.querySelector('.modal');
  if (!m) return;
  m.classList.remove('open');
  setTimeout(() => m.remove(), 180);
}

// ---------- AI button + modal ----------
function currentContext() {
  // Returns a descriptor of what the user is looking at for prompt generation
  const openLessonEl = document.querySelector('.lesson-view');
  if (openLessonEl) {
    const id = openLessonEl.dataset.lessonId;
    const lesson = LESSONS.find(l => l.id === id);
    if (lesson) return { kind: 'lesson', lesson };
  }
  const activeTab = document.querySelector('.tab-btn.active')?.dataset.tab;
  if (activeTab === 'practice' && state.activeTopic !== 'all') {
    return { kind: 'topic', topic: TOPICS[state.activeTopic], topicKey: state.activeTopic };
  }
  return { kind: 'general' };
}
function buildPrompts(ctx) {
  if (ctx.kind === 'lesson') {
    const L = ctx.lesson;
    return [
      { label: 'Explain step by step', desc: 'Plain-language walkthrough', p: `Explain "${L.title}" step by step. Start with intuition, then a worked example, then why it matters.` },
      { label: 'Like I\'m 12', desc: 'Simplest possible', p: `Teach me "${L.title}" like I'm 12 years old. Use analogies.` },
      { label: 'Harder problems', desc: '5 fresh problems', p: `Give me 5 fresh practice problems on "${L.title}" at an intermediate level, with step-by-step solutions after each.` },
      { label: 'Real-world use', desc: 'Where this shows up', p: `Where does "${L.title}" actually show up in the real world? Give 3 concrete examples.` },
      { label: 'Common pitfalls', desc: 'Mistakes to avoid', p: `What are the most common mistakes people make when learning "${L.title}"? For each, show the mistake and the fix.` },
      { label: 'Visual way', desc: 'Diagrams & intuition', p: `Describe "${L.title}" visually. What diagrams or mental pictures help it click?` }
    ];
  }
  if (ctx.kind === 'topic') {
    const name = ctx.topic.name;
    return [
      { label: `Teach ${name}`, desc: 'Full mini-course', p: `Teach me the basics of ${name} from scratch. Structure it as 5 bite-sized lessons with one worked example per lesson.` },
      { label: '10-question quiz', desc: 'Test my knowledge', p: `Quiz me on the basics of ${name}. Give me 10 multiple-choice questions one at a time; I'll answer, then you mark and explain.` },
      { label: 'Where do I start?', desc: 'Learning path', p: `I'm a complete beginner. What's the right order to learn ${name}? Give a 5-step path with what to master at each.` },
      { label: 'Cheat sheet', desc: 'Formulas & rules', p: `Give me a clean cheat sheet of all the essential formulas and rules in ${name}.` },
      { label: 'Explain intuition', desc: 'Why it exists', p: `What's the intuition behind ${name}? Why does it exist, and what problem does it solve?` }
    ];
  }
  return [
    { label: 'Plan my learning', desc: 'Personalized path', p: `I want to teach myself the basics of math (arithmetic through intro calculus). Give me a 30-day plan, 20 minutes per day.` },
    { label: 'Daily problem', desc: "Today's challenge", p: `Give me one interesting math problem to solve today. Start it at an intermediate level; I'll say if I need it harder or easier.` },
    { label: 'Concept connections', desc: 'How topics link', p: `How do arithmetic, algebra, geometry, and calculus fit together? Show me the big picture.` },
    { label: 'Quiz me', desc: 'Mixed questions', p: `Quiz me on basic math. Start with 5 mixed questions across arithmetic and algebra. I'll answer, you grade.` },
    { label: 'Teach something fun', desc: 'Surprise me', p: `Teach me something fun or surprising in math that most people don't know.` }
  ];
}
// Streaming Claude API call. onChunk receives each delta text.
async function callClaude(prompt, contextLabel, onChunk, maxTokens) {
  if (!state.aiKey) throw new Error('No API key set.');
  const sys = `You are a friendly, patient math tutor inside a self-teaching app called MathLearn. Use plain language. When you write math, use $...$ for inline LaTeX and $$...$$ for display math (KaTeX-compatible — escape with \\sqrt, \\frac, etc.). Use **bold** for key terms and short bullet lists when helpful. Keep responses focused — don't pad. Current context: ${contextLabel || 'general'}.`;
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': state.aiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
      'content-type': 'application/json'
    },
    body: JSON.stringify({
      model: state.aiModel || 'claude-sonnet-4-6',
      max_tokens: maxTokens || 2048,
      stream: true,
      system: sys,
      messages: [{ role: 'user', content: prompt }]
    })
  });
  if (!res.ok) {
    let detail = '';
    try { detail = (await res.text()).slice(0, 240); } catch (e) {}
    throw new Error(`API ${res.status}: ${detail || res.statusText}`);
  }
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buf = '';
  let full = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    const lines = buf.split('\n');
    buf = lines.pop() || '';
    for (const line of lines) {
      if (!line.startsWith('data:')) continue;
      const data = line.slice(5).trim();
      if (!data || data === '[DONE]') continue;
      try {
        const ev = JSON.parse(data);
        if (ev.type === 'content_block_delta' && ev.delta && ev.delta.type === 'text_delta') {
          full += ev.delta.text;
          onChunk(ev.delta.text, full);
        }
      } catch (e) {}
    }
  }
  return full;
}

// Lightweight markdown → HTML for AI responses. KaTeX is rendered after by renderMath.
function aiMd(md) {
  let s = String(md);
  // Protect math spans so we don't escape inside them
  const mathBlocks = [];
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => { mathBlocks.push('$$' + m + '$$'); return ` ${mathBlocks.length - 1} `; });
  s = s.replace(/\$([^\n$]+?)\$/g, (_, m) => { mathBlocks.push('$' + m + '$'); return ` ${mathBlocks.length - 1} `; });
  // Escape HTML
  s = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // Code blocks
  s = s.replace(/```(\w*)\n?([\s\S]*?)```/g, (_, lang, code) => `<pre class="ai-code"><code>${code.replace(/\n$/, '')}</code></pre>`);
  // Inline code
  s = s.replace(/`([^`\n]+)`/g, '<code>$1</code>');
  // Headings
  s = s.replace(/^###\s+(.+)$/gm, '<h4>$1</h4>');
  s = s.replace(/^##\s+(.+)$/gm, '<h3>$1</h3>');
  s = s.replace(/^#\s+(.+)$/gm, '<h2>$1</h2>');
  // Bold + italic
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\b_(.+?)_\b/g, '<em>$1</em>');
  // Bullet lists
  s = s.replace(/^[\-*•]\s+(.+)$/gm, '<li>$1</li>');
  s = s.replace(/(<li>[\s\S]+?<\/li>\n?)+/g, m => '<ul>' + m + '</ul>');
  // Numbered lists
  s = s.replace(/^\d+\.\s+(.+)$/gm, '<li class="ol">$1</li>');
  s = s.replace(/(<li class="ol">[\s\S]+?<\/li>\n?)+/g, m => '<ol>' + m.replace(/ class="ol"/g, '') + '</ol>');
  // Paragraphs from blank lines
  s = s.split(/\n{2,}/).map(p => {
    const t = p.trim();
    if (!t) return '';
    if (/^<(h\d|ul|ol|pre|blockquote)/i.test(t)) return t;
    return '<p>' + t.replace(/\n/g, '<br>') + '</p>';
  }).join('');
  // Restore math
  s = s.replace(/ (\d+) /g, (_, i) => mathBlocks[+i]);
  return s;
}

function openAIModal({ contextLabel, prefillPrompt } = {}) {
  const ctx = currentContext();
  const label = contextLabel || (ctx.kind === 'lesson' ? ctx.lesson.title : ctx.kind === 'topic' ? ctx.topic.name : 'general');
  const prompts = buildPrompts(ctx);

  const existing = document.querySelector('.modal');
  if (existing) existing.remove();
  const m = document.createElement('div');
  m.className = 'modal ai-modal';
  m.innerHTML = `<div class="modal-backdrop"></div>
    <div class="modal-content ai-modal-content" id="ai-modal-content">
      <div class="ai-header">
        <div class="ai-header-icon">✦</div>
        <div class="ai-header-text">
          <h2>Ask Claude</h2>
          <p class="ai-context">About <strong>${label}</strong></p>
        </div>
        <button class="ai-settings-btn" id="ai-settings-btn" aria-label="Settings" title="Settings">⚙</button>
        <button class="ai-close" aria-label="Close">×</button>
      </div>
      <div class="ai-body" id="ai-body"></div>
    </div>`;
  document.body.appendChild(m);

  const close = () => closeModal();
  m.querySelector('.modal-backdrop').addEventListener('click', close);
  m.querySelector('.ai-close').addEventListener('click', close);
  m.querySelector('#ai-settings-btn').addEventListener('click', () => renderAISettings(label, prompts));

  // Initial render
  if (!state.aiKey) renderAISetup(label, prompts);
  else renderAICompose(label, prompts, prefillPrompt);

  requestAnimationFrame(() => m.classList.add('open'));
}

function renderAISetup(label, prompts) {
  const body = document.getElementById('ai-body');
  body.innerHTML = `<div class="ai-setup">
    <div class="ai-setup-icon">🔑</div>
    <h3>Activate the AI tutor</h3>
    <p>Paste your <strong>Anthropic API key</strong> below to enable live tutoring inside the app. Your key stays in this browser — it's only sent to <code>api.anthropic.com</code> when you ask a question.</p>
    <div class="ai-setup-input">
      <input type="password" id="ai-key-input" class="ai-key-field" placeholder="sk-ant-api03-…" autocomplete="off" spellcheck="false" />
      <button class="ai-btn-primary" id="ai-key-save">Activate</button>
    </div>
    <div class="ai-setup-hint" id="ai-setup-hint"></div>
    <a class="ai-setup-link" href="https://console.anthropic.com/settings/keys" target="_blank" rel="noopener">Don't have a key? Get one from console.anthropic.com →</a>
    <div class="ai-setup-foot">
      Cost-friendly tip: by default we use <strong>Claude Sonnet 4.6</strong>. Switch to Haiku in ⚙ settings for faster + cheaper responses.
    </div>
  </div>`;
  const inp = document.getElementById('ai-key-input');
  inp.focus();
  const save = () => {
    const v = inp.value.trim();
    if (!v.startsWith('sk-')) {
      document.getElementById('ai-setup-hint').innerHTML = '<span style="color:var(--danger)">That doesn\'t look like an Anthropic key. They start with <code>sk-ant-</code>.</span>';
      return;
    }
    state.aiKey = v;
    saveState();
    toast('AI activated ✓');
    renderAICompose(label, buildPrompts(currentContext()), '');
  };
  document.getElementById('ai-key-save').addEventListener('click', save);
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') save(); });
}

function renderAISettings(label, prompts) {
  const body = document.getElementById('ai-body');
  const masked = state.aiKey ? state.aiKey.slice(0, 11) + '…' + state.aiKey.slice(-4) : '(not set)';
  body.innerHTML = `<div class="ai-settings-panel">
    <h3>Settings</h3>
    <div class="ai-set-row">
      <label>API key</label>
      <div class="ai-set-key">
        <code>${masked}</code>
        <button class="ai-btn-secondary" id="ai-key-replace">Replace</button>
        <button class="ai-btn-secondary ai-danger" id="ai-key-clear">Sign out</button>
      </div>
    </div>
    <div class="ai-set-row">
      <label>Model</label>
      <select class="ai-model-select" id="ai-model-select">
        <option value="claude-sonnet-4-6" ${state.aiModel === 'claude-sonnet-4-6' ? 'selected' : ''}>Claude Sonnet 4.6 — best for tutoring</option>
        <option value="claude-haiku-4-5-20251001" ${state.aiModel === 'claude-haiku-4-5-20251001' ? 'selected' : ''}>Claude Haiku 4.5 — faster, cheaper</option>
        <option value="claude-opus-4-7" ${state.aiModel === 'claude-opus-4-7' ? 'selected' : ''}>Claude Opus 4.7 — strongest, slower</option>
      </select>
    </div>
    <p class="ai-set-foot">Settings persist in this browser only. Your key never leaves the device except when sending messages directly to Anthropic.</p>
    <div class="ai-set-actions">
      <button class="ai-btn-primary" id="ai-back-from-settings">Back</button>
    </div>
  </div>`;
  document.getElementById('ai-key-replace').addEventListener('click', () => { state.aiKey = ''; saveState(); renderAISetup(label, prompts); });
  document.getElementById('ai-key-clear').addEventListener('click', () => { state.aiKey = ''; saveState(); toast('Signed out.'); renderAISetup(label, prompts); });
  document.getElementById('ai-model-select').addEventListener('change', (e) => { state.aiModel = e.target.value; saveState(); toast('Model set: ' + e.target.value.replace('claude-', '').replace('-20251001', '')); });
  document.getElementById('ai-back-from-settings').addEventListener('click', () => {
    if (state.aiKey) renderAICompose(label, prompts, '');
    else renderAISetup(label, prompts);
  });
}

function renderAICompose(label, prompts, prefill) {
  const body = document.getElementById('ai-body');
  body.innerHTML = `<div class="ai-conversation" id="ai-conversation"></div>
    <div class="ai-compose">
      <textarea class="ai-textarea-big" id="ai-custom-input" placeholder="Ask anything about math — explain a concept, generate practice problems, walk through a worked example…" rows="5">${prefill || ''}</textarea>
      <div class="ai-compose-footer">
        <span class="ai-keyhint"><kbd>Enter</kbd> send  ·  <kbd>⇧</kbd>+<kbd>Enter</kbd> newline  ·  <kbd>Esc</kbd> close</span>
        <div class="ai-compose-actions">
          <button class="ai-btn-secondary" id="ai-copy-only" title="Copy prompt to clipboard">Copy</button>
          <button class="ai-btn-primary" id="ai-send">Send →</button>
        </div>
      </div>
    </div>
    <div class="ai-suggest">
      <div class="ai-suggest-label">Quick starters</div>
      <div class="ai-prompts-chips">
        ${prompts.map((p, i) => `
          <button class="ai-prompt-chip" data-p="${i}">
            <div class="ai-prompt-chip-label">${p.label}</div>
            <div class="ai-prompt-chip-desc">${p.desc}</div>
          </button>
        `).join('')}
      </div>
    </div>`;
  body.querySelectorAll('.ai-prompt-chip').forEach(b => b.addEventListener('click', () => {
    const p = prompts[+b.dataset.p].p;
    document.getElementById('ai-custom-input').value = p;
    document.getElementById('ai-custom-input').focus();
  }));
  const input = document.getElementById('ai-custom-input');
  setTimeout(() => input.focus(), 50);
  const sendBtn = document.getElementById('ai-send');
  sendBtn.addEventListener('click', () => doAISend(label));
  document.getElementById('ai-copy-only').addEventListener('click', () => {
    const text = input.value.trim();
    if (!text) { input.focus(); toast('Write a prompt first.'); return; }
    copyText(text);
    toast('Copied to clipboard.');
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      doAISend(label);
    }
  });
}

async function doAISend(label) {
  const input = document.getElementById('ai-custom-input');
  const sendBtn = document.getElementById('ai-send');
  const conv = document.getElementById('ai-conversation');
  const text = input.value.trim();
  if (!text) { input.focus(); toast('Write a prompt first.'); return; }

  const userBubble = document.createElement('div');
  userBubble.className = 'ai-bubble ai-user';
  userBubble.innerHTML = `<div class="ai-bubble-role">You</div><div class="ai-bubble-text">${aiMd(text)}</div>`;
  conv.appendChild(userBubble);
  renderMath(userBubble);

  const reply = document.createElement('div');
  reply.className = 'ai-bubble ai-assistant';
  reply.innerHTML = `<div class="ai-bubble-role">✦ Claude</div><div class="ai-bubble-text"><span class="ai-typing"><span></span><span></span><span></span></span></div>`;
  conv.appendChild(reply);
  conv.scrollTop = conv.scrollHeight;

  input.value = '';
  sendBtn.disabled = true;
  sendBtn.textContent = '…';

  const replyText = reply.querySelector('.ai-bubble-text');
  let buffer = '';
  try {
    await callClaude(text, label, (chunk, full) => {
      buffer = full;
      replyText.innerHTML = aiMd(buffer);
      conv.scrollTop = conv.scrollHeight;
    });
    replyText.innerHTML = aiMd(buffer);
    renderMath(reply);
  } catch (err) {
    replyText.innerHTML = `<span style="color:var(--danger)">⚠ ${err.message || err}</span>
      <div style="margin-top:6px;color:var(--muted);font-size:12px">If this is a CORS or 403 error, double-check your key. Network errors usually mean offline. 401 = invalid key.</div>`;
  } finally {
    sendBtn.disabled = false;
    sendBtn.textContent = 'Send →';
    conv.scrollTop = conv.scrollHeight;
    input.focus();
  }
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.left = '-9999px';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e2) {}
    ta.remove();
    return true;
  }
}
function sendToAI(prompt) {
  copyText(prompt);
  toast('Prompt copied. Opening Claude…');
  closeModal();
  setTimeout(() => window.open('https://claude.ai/new', '_blank'), 200);
}

// ---------- Theme picker ----------
const THEMES = {
  classic:   { name: 'Classic',   sub: 'cyan / navy' },
  parchment: { name: 'Parchment', sub: 'paper / serif' },
  terminal:  { name: 'Terminal',  sub: 'retro CLI' },
  neon:      { name: 'Neon',      sub: 'cyberpunk glow' },
  minimal:   { name: 'Minimal',   sub: 'Swiss / white' },
  vaporwave: { name: 'Vaporwave', sub: 'pink / cyan dream' },
  blueprint: { name: 'Blueprint', sub: 'drafting paper' },
  newspaper: { name: 'Newspaper', sub: 'broadsheet serif' },
  gameboy:   { name: 'Gameboy',   sub: '4-color pixel' },
  brutalist: { name: 'Brutalist', sub: 'raw / yellow' },
  aurora:    { name: 'Aurora',    sub: 'Linear dev-tool' },
  glass:     { name: 'Glass',     sub: 'iOS liquid' },
  graphite:  { name: 'Graphite',  sub: 'Arc browser' },
  sunset:    { name: 'Sunset',    sub: 'warm pastel' },
  cobalt:    { name: 'Cobalt',    sub: 'electric blue' }
};
function getActiveTab() { return document.querySelector('.tab-btn.active')?.dataset.tab || 'path'; }
function applyTheme(name) {
  if (!THEMES[name]) name = 'classic';
  document.body.dataset.theme = name;
  state.theme = name;
  saveState();
  const pickerName = document.querySelector('.theme-btn .theme-name');
  if (pickerName) pickerName.textContent = THEMES[name].name;
  document.querySelectorAll('.theme-menu button[data-theme]').forEach(b => b.classList.toggle('active', b.dataset.theme === name));
  // Re-render current view so widgets/colors update
  const tab = getActiveTab();
  const openLessonEl = document.querySelector('.lesson-view');
  if (openLessonEl && tab === 'path') openLesson(openLessonEl.dataset.lessonId);
  else setTab(tab);
}
function setupThemePicker() {
  const picker = document.getElementById('theme-picker');
  if (!picker) return;
  const btn = picker.querySelector('.theme-btn');
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    picker.classList.toggle('open');
    btn.setAttribute('aria-expanded', picker.classList.contains('open'));
  });
  picker.querySelectorAll('.theme-menu button[data-theme]').forEach(b => {
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      applyTheme(b.dataset.theme);
      picker.classList.remove('open');
    });
  });
  document.addEventListener('click', (e) => { if (!picker.contains(e.target)) picker.classList.remove('open'); });
}

// ---------- Init ----------
window.addEventListener('DOMContentLoaded', () => {
  document.body.dataset.theme = state.theme || 'classic';
  const pickerName = document.querySelector('.theme-btn .theme-name');
  if (pickerName) pickerName.textContent = (THEMES[state.theme] || THEMES.classic).name;
  document.querySelectorAll('.theme-menu button[data-theme]').forEach(b => b.classList.toggle('active', b.dataset.theme === state.theme));
  renderPath();
  updateHeader();
  setupThemePicker();
  // AI button
  const aiFab = document.getElementById('ai-fab');
  if (aiFab) aiFab.addEventListener('click', () => openAIModal());
  // Escape closes modal
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
});

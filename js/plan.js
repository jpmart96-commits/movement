// ─────────────────────────────────────────────────────────────
// PLAN — js/plan.js
// The day-by-day plan Claude writes from chat, with one checkbox per block.
//
// Source of truth: Supabase table plan_days, one row per date:
//   data    { date, title, sessions:[{ slot, title, note?, blocks:[
//             { id, label, dose, min?, detail?, items:[{ex} | {name, link, clip?}],
//               skills?:["<tree>.<stage>"] } ] }] }     ← Claude writes this
// An item names a library exercise by id ({ ex: "ball-reaction-low" }); the
// app fills in its name, loop clip, lesson link and stages. A block with no
// `skills` gets the stages of its exercises.
//   ticks   { <blockId>: true }                         ← the app writes this
//   history [{ at, note }]                              ← Claude appends a line per change
// Claude only ever touches `data`/`history`, the app only `ticks`, so a plan
// rewritten mid-day keeps what was already ticked (same block id = same tick).
//
// Skill stages come from data/trees.js; their status is one overrides row
// (store_key 'skill_status': { "<tree>.<stage>": "practising" | … }).
// Weights and sets are not logged here: they arrive from Hevy into sessions,
// and the day shows what was imported for it.
//
// Offline: rows are cached in localStorage (pb_plan_days); a tick made
// offline is kept in pb_plan_pending and pushed on the next load.
// ─────────────────────────────────────────────────────────────

const Plan = {
  days: {},          // date → row { date, data, ticks }
  status: {},        // "<tree>.<stage>" → status
  date: null,        // date shown
  loading: false,
  STATUSES: ['not started', 'practising', 'passed', 'maintaining'],

  // ── dates ──
  _key(d) { const z = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); },
  today() { return this._key(new Date()); },
  _shift(date, n) { const d = new Date(date + 'T12:00:00'); d.setDate(d.getDate() + n); return this._key(d); },
  _label(date) {
    const d = new Date(date + 'T12:00:00');
    return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  },

  // ── exercises ──
  // { ex } → { ex, name, clip, link, stages }. Explicit name/clip/link win.
  _item(it) {
    if (!it || !it.ex || typeof exerciseById !== 'function') return it || {};
    const lib = exerciseById(it.ex) || {};
    const link = it.link || (lib.link && !/results\?search_query/.test(lib.link) ? lib.link : null);
    return { ...it, name: it.name || lib.name || it.ex, clip: it.clip || clipForExercise(it.ex), link, stages: lib.stages || [] };
  },
  _items(b) { return (b.items || []).map(it => this._item(it)); },
  _skills(b) {
    if (b.skills && b.skills.length) return b.skills;
    return [...new Set(this._items(b).flatMap(it => it.stages || []))];
  },

  // ── tree lookups ──
  stage(ref) {
    const [tid, sid] = String(ref).split('.');
    const t = (typeof TREES !== 'undefined' ? TREES : []).find(x => x.id === tid);
    if (!t) return null;
    for (const b of t.branches) {
      const s = b.stages.find(x => x.id === sid);
      if (s) return { tree: t, branch: b, stage: s, ref };
    }
    return null;
  },
  statusOf(ref) { return this.status[ref] || 'not started'; },

  // ── storage ──
  _cache() { return DB.get('plan_days') || {}; },
  _saveCache() { DB.set('plan_days', this.days); },
  _pending() { return DB.get('plan_pending') || {}; },

  async load() {
    this.days = this._cache();
    this.status = DB.get('skill_status') || this.status || {};
    if (typeof Auth === 'undefined' || !Auth.isLoggedIn()) return;
    this.loading = true;
    try {
      await this._flushPending();
      const user = await Auth.getUser(); if (!user) return;
      const from = this._shift(this.today(), -21), to = this._shift(this.today(), 21);
      const r = await _authed(`/rest/v1/plan_days?select=date,data,ticks,updated_at&user_id=eq.${user.id}&date=gte.${from}&date=lte.${to}&order=date`, 'GET');
      if (r.ok && Array.isArray(r.data)) {
        const pend = this._pending();
        r.data.forEach(row => {
          const ticks = { ...(row.ticks || {}), ...((pend[row.date] && pend[row.date].ticks) || {}) };
          this.days[row.date] = { date: row.date, data: row.data || {}, ticks };
        });
        this._saveCache();
      }
      const s = await _rest('overrides', 'GET', { eq: { user_id: user.id, store_key: 'skill_status' }, select: 'data' });
      if (s.ok && Array.isArray(s.data) && s.data[0]) { this.status = s.data[0].data || {}; DB.set('skill_status', this.status); }
    } finally { this.loading = false; }
  },

  async _flushPending() {
    const pend = this._pending();
    const dates = Object.keys(pend).filter(k => k !== '_status');
    if (!dates.length && !pend._status) return;
    const user = await Auth.getUser(); if (!user) return;
    for (const date of dates) {
      const r = await _authed(`/rest/v1/plan_days?user_id=eq.${user.id}&date=eq.${date}`, 'PATCH', { ticks: pend[date].ticks }, { Prefer: 'return=minimal' });
      if (r.ok) delete pend[date];
    }
    if (pend._status) {
      const r = await _upsert('overrides', { user_id: user.id, store_key: 'skill_status', data: pend._status }, 'user_id,store_key');
      if (r.ok) delete pend._status;
    }
    DB.set('plan_pending', pend);
  },

  async toggle(date, blockId) {
    const day = this.days[date]; if (!day) return;
    day.ticks = { ...(day.ticks || {}) };
    if (day.ticks[blockId]) delete day.ticks[blockId]; else day.ticks[blockId] = true;
    this._saveCache();
    const pend = this._pending(); pend[date] = { ticks: day.ticks }; DB.set('plan_pending', pend);
    this.render();
    try { await this._flushPending(); } catch (e) { console.warn('Plan tick not pushed yet', e); }
  },

  async setStatus(ref, st) {
    this.status = { ...this.status, [ref]: st };
    DB.set('skill_status', this.status);
    const pend = this._pending(); pend._status = this.status; DB.set('plan_pending', pend);
    this.openStage(ref);
    try { await this._flushPending(); } catch (e) { console.warn('Skill status not pushed yet', e); }
  },

  // ── media ──
  // Clips are private Storage objects: fetched with the user's token, kept
  // in the Cache API so they play offline and don't re-download, then
  // handed to <video>/<img> as blob URLs.
  _blobs: {},
  async media(id, ext) {
    const key = id + '.' + ext;
    if (this._blobs[key]) return this._blobs[key];
    const p = (async () => {
      const user = await Auth.getUser(); if (!user) return null;
      const path = `/storage/v1/object/authenticated/clips/${user.id}/${key}`;
      let res = null, cache = null;
      try { cache = await caches.open('mv-clips-v1'); res = await cache.match(path); } catch {}
      if (!res) {
        const token = await Auth._ensureToken(); if (!token) return null;
        const r = await fetch(SUPABASE_URL + path, { headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + token } });
        if (!r.ok) return null;
        if (cache) { try { await cache.put(path, r.clone()); } catch {} }
        res = r;
      }
      return URL.createObjectURL(await res.blob());
    })();
    this._blobs[key] = p;
    const url = await p; if (!url) delete this._blobs[key];
    return url;
  },
  _ytThumb(link) {
    const m = String(link || '').match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/);
    return m ? `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg` : null;
  },
  // A tile: looping clip, or the YouTube still, or nothing.
  _tile(it, onclick, cls = '') {
    const e = this._esc;
    if (it.clip) return `<button class="pl-tile ${cls}" onclick="${onclick}"><video muted loop playsinline autoplay preload="none" data-clip="${e(it.clip)}"></video><span>${e(it.name)}</span></button>`;
    const th = this._ytThumb(it.link);
    if (th) return `<button class="pl-tile yt ${cls}" onclick="${onclick}"><img loading="lazy" src="${th}" alt=""><i>▶</i><span>${e(it.name)}</span></button>`;
    return '';
  },
  _hydrate(root) {
    (root || document).querySelectorAll('video[data-clip]:not([src])').forEach(async v => {
      const id = v.dataset.clip;
      this.media(id, 'jpg').then(u => { if (u && !v.src) v.poster = u; });
      const u = await this.media(id, 'mp4');
      if (u) { v.src = u; v.play().catch(() => {}); }
    });
  },

  // ── screen ──
  async show(date) {
    this.date = date || this.date || this.today();
    this.render();
    await this.load();
    if (App.screen === 'plan') this.render();
  },
  go(n) { this.date = this._shift(this.date, n); this.render(); },

  _esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); },

  _sessionsLogged(date) {
    const idx = DB.get('session_index') || [];
    return idx.filter(s => String(s.date || '').slice(0, 10) === date);
  },

  render() {
    const el = document.getElementById('plan-body'); if (!el) return;
    const date = this.date || this.today();
    const day = this.days[date];
    const isToday = date === this.today();
    const e = this._esc;
    let h = `<div class="pl-head">
      <button class="pl-nav" onclick="Plan.go(-1)" aria-label="Previous day">‹</button>
      <div class="pl-date"><div class="pl-day">${isToday ? 'Today' : e(this._label(date))}</div>
        <div class="pl-sub">${isToday ? e(this._label(date)) : `<button class="pl-link" onclick="Plan.show(Plan.today())">Back to today</button>`}</div></div>
      <button class="pl-nav" onclick="Plan.go(1)" aria-label="Next day">›</button>
    </div>`;
    h += this._strip(date);
    if (!day) {
      h += `<div class="card pl-empty">${this.loading ? 'Loading…' : 'No plan for this day yet. Ask Claude for one.'}</div>`;
    } else {
      const d = day.data || {};
      const all = (d.sessions || []).flatMap(s => s.blocks || []);
      const done = all.filter(b => day.ticks && day.ticks[b.id]).length;
      h += `<div class="pl-title">${e(d.title || '')}<span class="pl-count">${done}/${all.length}</span></div>`;
      (d.sessions || []).forEach(s => {
        h += `<div class="pl-session"><div class="pl-slot">${e(s.title || s.slot)}</div>`;
        if (s.note) h += `<div class="pl-note">${e(s.note)}</div>`;
        (s.blocks || []).forEach(b => { h += this._block(date, b, day.ticks && day.ticks[b.id]); });
        h += `</div>`;
      });
    }
    const logged = this._sessionsLogged(date);
    if (logged.length) {
      h += `<div class="pl-logged"><div class="pl-slot">Imported</div>` + logged.map(s =>
        `<div class="pl-logrow">${e(s.theme || s.source || 'Session')}${s.duration ? ` · ${Math.round(s.duration)} min` : ''}</div>`).join('') + `</div>`;
    }
    h += `<button class="btn-ghost pl-trees-btn" onclick="Plan.openTrees()">Skill trees</button>`;
    el.innerHTML = h;
    this._hydrate(el);
  },

  _strip(date) {
    // Monday-start week around the shown date, a dot per day with a plan.
    const d = new Date(date + 'T12:00:00');
    const mon = this._shift(date, -((d.getDay() + 6) % 7));
    let h = '<div class="pl-strip">';
    for (let i = 0; i < 7; i++) {
      const k = this._shift(mon, i), day = this.days[k];
      const all = day ? (day.data.sessions || []).flatMap(s => s.blocks || []) : [];
      const done = all.filter(b => day.ticks && day.ticks[b.id]).length;
      const cls = ['pl-chip', k === date ? 'on' : '', k === this.today() ? 'today' : '', all.length && done === all.length ? 'full' : done ? 'part' : ''].join(' ');
      h += `<button class="${cls}" onclick="Plan.show('${k}')"><span>${'MTWTFSS'[i]}</span><b>${+k.slice(8)}</b></button>`;
    }
    return h + '</div>';
  },

  _block(date, b, ticked) {
    const e = this._esc;
    const act = i => `event.stopPropagation();Plan.play('${date}','${e(b.id)}',${i})`;
    const its = this._items(b);
    const tiles = its.map((it, i) => this._tile(it, act(i))).join('');
    const items = its.map((it, i) => (it.clip || this._ytThumb(it.link)) ? '' :
      `<button class="pl-item" onclick="${act(i)}">▶ ${e(it.name)}</button>`).join('');
    const skills = this._skills(b).map(ref => {
      const st = this.stage(ref); if (!st) return '';
      return `<button class="pl-skill st-${this.statusOf(ref).replace(' ', '-')}" onclick="event.stopPropagation();Plan.openStage('${ref}')">${e(st.tree.name)} · ${e(st.stage.id)} ${e(st.stage.name)}</button>`;
    }).join('');
    return `<div class="pl-block${ticked ? ' done' : ''}">
      <button class="pl-check" onclick="Plan.toggle('${date}','${e(b.id)}')" aria-label="${ticked ? 'Untick' : 'Tick'} ${e(b.label)}">${ticked ? '✓' : ''}</button>
      <div class="pl-main">
        <div class="pl-label">${e(b.label)}${b.min ? `<span class="pl-min">${b.min} min</span>` : ''}</div>
        ${b.dose ? `<div class="pl-dose">${e(b.dose)}</div>` : ''}
        ${b.detail ? `<details class="pl-detail"><summary>How</summary><div>${e(b.detail)}</div></details>` : ''}
        ${tiles ? `<div class="pl-tiles">${tiles}</div>` : ''}
        ${items ? `<div class="pl-items">${items}</div>` : ''}
        ${skills ? `<div class="pl-skills">${skills}</div>` : ''}
      </div></div>`;
  },

  play(date, blockId, i) {
    const day = this.days[date]; if (!day) return;
    const b = (day.data.sessions || []).flatMap(s => s.blocks || []).find(x => x.id === blockId);
    const it = b && b.items && b.items[i] && this._item(b.items[i]); if (!it) return;
    if (it.clip) return this.openClip(it.clip, it.name, it.link);
    if (!it.link) return;
    if (/claude\.ai\/artifact/.test(it.link)) { window.open(it.link, '_blank', 'noopener'); return; }
    openIdeaWatch(it.link);
  },

  openClip(id, name, link) {
    const e = this._esc, c = (typeof CLIPS !== 'undefined' && CLIPS[id]) || {};
    const chips = (c.stages || []).map(ref => { const st = this.stage(ref); return st ? `<button class="pl-skill" onclick="Plan.openStage('${ref}')">${e(st.tree.name)} · ${e(st.stage.id)} ${e(st.stage.name)}</button>` : ''; }).join('');
    this._sheet(`<div class="pl-sh-kicker">${e(c.from || 'Clip')}</div><div class="pl-sh-title">${e(name || c.name || id)}</div>
      <video class="pl-big" muted loop playsinline autoplay controls data-clip="${e(id)}"></video>
      ${link ? `<button class="btn-ghost pl-sh-yt" onclick="openIdeaWatch('${e(link)}')">Learn the technique ▶</button>` : ''}
      ${chips ? `<div class="pl-skills">${chips}</div>` : ''}`);
  },

  // Everything that shows one stage: its clips, and the videos of plan
  // blocks that train it (deduplicated, newest plan first).
  _stageMedia(ref) {
    const out = [], seen = new Set();
    if (typeof CLIPS !== 'undefined') Object.entries(CLIPS).forEach(([id, c]) => {
      if ((c.stages || []).includes(ref)) { out.push({ name: c.name, clip: id }); seen.add('c:' + id); }
    });
    if (typeof exercisesForStage === 'function') exercisesForStage(ref).forEach(ex => {
      const it = this._item({ ex: ex.id }), k = it.clip ? 'c:' + it.clip : 'l:' + it.link;
      if (!seen.has(k) && !it.clip && this._ytThumb(it.link)) { seen.add(k); out.push(it); }
    });
    Object.values(this.days).sort((a, b) => a.date < b.date ? 1 : -1).forEach(d => (d.data.sessions || []).forEach(s => (s.blocks || []).forEach(b => {
      if (!this._skills(b).includes(ref)) return;
      this._items(b).forEach(it => {
        const k = it.clip ? 'c:' + it.clip : 'l:' + it.link;
        if (!seen.has(k) && (it.clip || this._ytThumb(it.link))) { seen.add(k); out.push(it); }
      });
    })));
    return out.slice(0, 6);
  },

  // ── stage and tree sheets ──
  _sheet(html) {
    document.getElementById('plan-sheet-body').innerHTML = html;
    document.getElementById('plan-sheet-backdrop').style.display = 'flex';
    this._hydrate(document.getElementById('plan-sheet-body'));
  },
  closeSheet() {
    document.getElementById('plan-sheet-backdrop').style.display = 'none';
    document.getElementById('plan-sheet-body').innerHTML = '';
  },

  _usedBy(ref) {
    return Object.values(this.days).filter(d => (d.data.sessions || []).some(s => (s.blocks || []).some(b => this._skills(b).includes(ref))))
      .map(d => d.date).sort();
  },

  openStage(ref) {
    const st = this.stage(ref); if (!st) return;
    const e = this._esc, cur = this.statusOf(ref);
    const rows = st.branch.stages.map(s => {
      const r = st.tree.id + '.' + s.id;
      const media = this._stageMedia(r).map(it => this._tile(it, it.clip ? `Plan.openClip('${e(it.clip)}','${e(it.name)}','${e(it.link || '')}')` : `openIdeaWatch('${e(it.link)}')`, 'sm')).join('');
      return `<div class="pl-st-row${r === ref ? ' on' : ''} st-${this.statusOf(r).replace(' ', '-')}">
        <button class="pl-st-head" onclick="Plan.openStage('${r}')"><b>${e(s.id)}</b><span>${e(s.name)}<small>${e(s.pass)}</small></span><i>${e(this.statusOf(r))}</i></button>
        ${media ? `<div class="pl-tiles row">${media}</div>` : `<a class="pl-st-search" href="https://www.youtube.com/results?search_query=${encodeURIComponent(s.name + ' tutorial')}" target="_blank" rel="noopener noreferrer">No clip yet · search ↗</a>`}
      </div>`;
    }).join('');
    const used = this._usedBy(ref);
    this._sheet(`
      <div class="pl-sh-kicker">${e(st.tree.name)} · ${e(st.branch.name)}</div>
      <div class="pl-sh-title">${e(st.stage.id)} ${e(st.stage.name)}</div>
      <div class="pl-sh-grid">
        <div><span>Passed when</span>${e(st.stage.pass)}</div>
        <div><span>Needs</span>${e(st.stage.needs)}</div>
        <div><span>ETA</span>${e(st.stage.eta)}</div>
        <div><span>Unlocks</span>${e(st.stage.unlocks)}</div>
      </div>
      <div class="pl-sh-status">${this.STATUSES.map(s => `<button class="${s === cur ? 'on' : ''}" onclick="Plan.setStatus('${ref}','${s}')">${s}</button>`).join('')}</div>
      <a class="btn-ghost pl-sh-yt" href="https://www.youtube.com/results?search_query=${encodeURIComponent(st.stage.name + ' tutorial')}" target="_blank" rel="noopener noreferrer">Search a tutorial ↗</a>
      ${used.length ? `<div class="pl-sh-h">In the plan</div><div class="pl-sh-used">${used.map(d => `<button onclick="Plan.closeSheet();Plan.show('${d}')">${e(this._label(d))}</button>`).join('')}</div>` : ''}
      <div class="pl-sh-h">${e(st.branch.name)} — every stage</div>${rows}`);
    const el = document.getElementById('plan-sheet-body');
    this._hydrate(el);
    el.querySelector('.pl-st-row.on')?.scrollIntoView?.({ block: 'nearest' });
  },

  openTrees() {
    const e = this._esc;
    const list = (typeof TREES !== 'undefined' ? TREES : []).map(t => {
      const refs = t.branches.flatMap(b => b.stages.map(s => t.id + '.' + s.id));
      const prac = refs.filter(r => this.statusOf(r) === 'practising');
      const passed = refs.filter(r => ['passed', 'maintaining'].includes(this.statusOf(r))).length;
      return `<div class="pl-tree"><div class="pl-tree-h"><b>${e(t.name)}</b><span>${passed}/${refs.length} passed</span></div>
        ${t.branches.map(b => `<div class="pl-branch"><button class="pl-branch-h" onclick="Plan.openStage('${t.id}.${b.stages[0].id}')">${e(b.id)} · ${e(b.name)} ›</button><div class="pl-dots">${
          b.stages.map(s => { const r = t.id + '.' + s.id; return `<button class="pl-dot st-${this.statusOf(r).replace(' ', '-')}" title="${e(s.name)}" onclick="Plan.openStage('${r}')">${e(s.id)}</button>`; }).join('')
        }</div></div>`).join('')}
        ${prac.length ? `<div class="pl-prac">Practising: ${prac.map(r => e(this.stage(r).stage.name)).join(', ')}</div>` : ''}</div>`;
    }).join('');
    this._sheet(`<div class="pl-sh-title">Skill trees</div>
      <div class="pl-legend"><i class="st-practising"></i>practising <i class="st-passed"></i>passed <i class="st-maintaining"></i>maintaining</div>${list}`);
  },
};

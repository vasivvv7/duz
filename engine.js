/* Oyunun qaydaları. Eyni mühərrik iki yerdə işləyir: bir telefonda birbaşa,
   onlaynda isə yalnız otaq sahibinin telefonunda (qalanlara hazır vəziyyət gedir).
   act(G, a) vəziyyəti yerində dəyişir, dəyişiklik olubsa true qaytarır. */
(() => {
const SPIN_MS = 4300, MAX = 14;
const HUES = ['#ffd23f', '#ff7a59', '#7ad7f0', '#c5a3ff', '#8ee28b', '#ff9ecb', '#f4f1e4', '#ffb14a', '#69c7a4', '#b9c6ff', '#e6e36a', '#ff8f8f', '#9be7e0', '#d9b48f'];

/* ---------- kartlar ---------- */
const CARDS = {};
function parse(pack, kind, text) {
  return text.trim().split('\n').map((line, i) => {
    const m = /^([123])(p?)(?:t(\d+))?\|(.+)$/.exec(line.trim());
    if (!m) throw new Error('Kart xətası: ' + pack + ' ' + line);
    const c = { id: KEY[pack] + (kind === 't' ? 'd' : kind === 'd' ? 'c' : 'x') + i, pack, kind, lvl: +m[1], near: !!m[2], timer: +m[3] || 0, text: m[4] };
    CARDS[c.id] = c; return c;
  });
}
const KEY = { yungul: 'y', dostlar: 'o', cutluk: 'u', aile: 'i', baki: 'b', adult: 'a', pen: 'p', qpen: 'q' }, DECK = {};
for (const [id, p] of Object.entries(PACKS)) DECK[id] = { t: parse(id, 't', p.t), d: parse(id, 'd', p.d) };
const PEN = parse('pen', 'p', PENALTIES), PENA = parse('qpen', 'p', PENALTIES_ADULT);

const pick = a => a[Math.floor(Math.random() * a.length)];
const by = (G, id) => G.players.find(p => p.id === id);
const here = G => G.players.filter(p => p.on !== false);
const voters = G => here(G).filter(p => p.id !== G.target);

function maxLevel(G) {
  if (G.cfg.heat) return 3;
  const rounds = G.turn / Math.max(2, G.players.length);
  return rounds < 1 ? 1 : rounds < 2.5 ? 2 : 3;
}
function drawFrom(G, pool) {
  let free = pool.filter(c => !G.used.includes(c.id));
  if (!free.length) { const ids = new Set(pool.map(c => c.id)); G.used = G.used.filter(x => !ids.has(x)); free = pool; }
  // Yuxarı səviyyə açılanda oyun yavaş-yavaş ora çəkilir.
  const w = free.map(c => c.lvl === maxLevel(G) ? 3 : c.lvl === maxLevel(G) - 1 ? 2 : 1);
  let r = Math.random() * w.reduce((a, b) => a + b, 0);
  const c = free[w.findIndex(x => (r -= x) < 0)] || free[0];
  G.used.push(c.id);
  return c;
}
function setCard(G, c, kind, extra = {}) {
  const others = here(G).filter(p => p.id !== G.target);
  const x = others.length ? pick(others).name : 'Yanındakı';
  G.card = { kind, pack: c ? c.pack : '', lvl: c ? c.lvl : 0, timer: c ? c.timer : 0, text: c ? c.text.split('{x}').join(x) : '', ...extra };
  G.deadline = 0;
}
function draw(G, kind) {
  const L = maxLevel(G), ok = c => c.lvl <= L && (G.cfg.near || !c.near);
  if (kind === 'p') {
    const pool = (G.cfg.adult && (G.cfg.adult === 2 || Math.random() < .6) ? PENA : PEN).filter(c => G.cfg.near || !c.near);
    return setCard(G, drawFrom(G, pool), 'p');
  }
  const normal = G.cfg.packs.filter(p => DECK[p] && p !== 'adult');
  const hot = G.cfg.adult && (G.cfg.adult === 2 || !normal.length || Math.random() < .75);
  const packs = hot ? ['adult'] : normal.length ? normal : ['yungul'];
  setCard(G, drawFrom(G, DECK[pick(packs)][kind].filter(ok)), kind);
}

/* ---------- oyun ---------- */
const freshPlayer = (id, name, i) => ({ id, name, c: i % HUES.length, score: 0, truths: 0, dares: 0, refused: 0, doubts: 0, turns: 0, streak: 0, on: true });
const cleanName = s => String(s || '').replace(/\s+/g, ' ').trim().slice(0, 14);

function newGame(mode, cfg, players = []) {
  return { mode, phase: 'lobby', cfg: { packs: ['yungul', 'dostlar'], adult: 0, heat: 0, near: mode === 'local', ...cfg },
    players, turn: 0, target: null, spin: null, card: null, answer: '', votes: {}, result: null, swapped: false, deadline: 0,
    used: [], anonUsed: [], kicked: [] };
}
function toTable(G) { Object.assign(G, { phase: 'table', card: null, answer: '', votes: {}, result: null, swapped: false, deadline: 0 }); }
function finishVote(G) {
  const v = Object.values(G.votes), no = v.filter(x => !x).length, yes = v.length - no, p = by(G, G.target);
  const ok = yes >= no;
  G.result = { ok, yes, no };
  settle(G, p, ok);
  G.phase = 'result';
}
function settle(G, p, ok) {
  if (G.card.kind === 't') { p.truths++; if (ok) p.score += 1; else p.doubts++; }
  else if (ok) { p.dares++; p.score += 2; } else if (G.mode === 'local') p.refused++; else p.doubts++;
}
function checkVotes(G) {
  if (G.phase !== 'vote') return;
  const vs = voters(G);
  if (vs.length && vs.every(p => p.id in G.votes)) finishVote(G);
}
function penalty(G) { G.phase = 'penalty'; G.answer = ''; G.result = null; draw(G, 'p'); }

/** a.from — kim göndərib (onlayn), a.host — otaq sahibidir. Lokal oyunda hər şeyə icazə var. */
function act(G, a, anon = []) {
  const local = G.mode === 'local', host = local || a.host, mine = local || a.from === G.target;
  const p = by(G, G.target);
  switch (a.t) {
    case 'cfg': if (!host || G.phase !== 'lobby') return false; Object.assign(G.cfg, a.cfg); return true;
    case 'start':
      if (!host || G.phase !== 'lobby' || here(G).length < 2) return false;
      G.turn = 0; G.target = null;
      G.players = G.players.map(q => ({ ...freshPlayer(q.id, q.name, 0), c: q.c, on: q.on }));
      toTable(G); return true;
    case 'spin': {
      if (G.phase !== 'table' || here(G).length < 2) return false;
      let c = here(G).filter(q => q.id !== G.target);
      const min = Math.min(...c.map(q => q.turns)); // heç kim uzun müddət kənarda qalmasın
      c = c.filter(q => q.turns <= min + 1);
      const t = pick(c);
      G.spin = { from: G.spin ? G.spin.to : 0, i: G.players.indexOf(t), n: G.players.length, laps: 4 + Math.floor(Math.random() * 3), at: Date.now() };
      const ang = 360 * G.spin.i / G.spin.n, base = Math.floor(G.spin.from / 360) * 360;
      G.spin.to = base + 360 * G.spin.laps + ang;
      G.target = t.id; G.phase = 'spin'; G.turn++; t.turns++; return true;
    }
    case 'landed': if (!host || G.phase !== 'spin') return false; G.phase = 'choose'; return true;
    case 'pick': {
      if (!mine || G.phase !== 'choose') return false;
      let k = a.k === 'r' ? pick(['t', 'd']) : a.k === 't' ? 't' : 'd';
      if (k === 't' && p.streak >= 2) k = 'd';
      p.streak = k === 't' ? p.streak + 1 : 0;
      const q = k === 't' && anon.find(x => x.to === G.target && !G.anonUsed.includes(x.id));
      if (q) { G.anonUsed.push(q.id); setCard(G, null, 't', { text: q.text, anon: true }); } else draw(G, k);
      G.phase = 'card'; return true;
    }
    case 'swap': if (!mine || G.phase !== 'card' || G.swapped) return false; G.swapped = true; draw(G, G.card.kind); return true;
    case 'timer': if (!mine || !G.card || !G.card.timer || G.deadline) return false; G.deadline = Date.now() + G.card.timer * 1000; return true;
    case 'done':
      if (!mine || G.phase !== 'card') return false;
      if (local) { settle(G, p, true); toTable(G); return true; }
      G.answer = String(a.text || '').trim().slice(0, 300); G.votes = {}; G.deadline = 0; G.phase = 'vote'; return true;
    case 'lie': if (!local || G.phase !== 'card') return false; settle(G, p, false); penalty(G); return true;
    case 'refuse': if (!mine || G.phase !== 'card') return false; p.refused++; penalty(G); return true;
    case 'vote':
      if (G.phase !== 'vote' || a.from === G.target || !by(G, a.from)) return false;
      G.votes[a.from] = !!a.y; checkVotes(G); return true;
    case 'closevote': if (!host || G.phase !== 'vote') return false; finishVote(G); return true;
    case 'next':
      if (G.phase !== 'result' || !(mine || host)) return false;
      if (G.result.ok) toTable(G); else penalty(G); return true;
    case 'paid': if (!mine && !host || G.phase !== 'penalty') return false; toTable(G); return true;
    case 'dodge': if (!mine || G.phase !== 'penalty') return false; p.score = Math.max(0, p.score - 1); p.refused++; toTable(G); return true;
    case 'skip': if (!host || !['spin', 'choose', 'card', 'vote', 'penalty'].includes(G.phase)) return false; toTable(G); return true;
    case 'end': if (!host || G.phase === 'lobby') return false; toTable(G); G.phase = G.turn ? 'final' : 'lobby'; return true;
    case 'again': if (!host) return false; toTable(G); G.phase = 'lobby'; G.spin = null; return true;
    case 'kick': {
      if (!host || a.id === a.from) return false;
      const i = G.players.findIndex(q => q.id === a.id); if (i < 0) return false;
      G.players.splice(i, 1); G.kicked.push(a.id);
      G.spin = null;
      if (G.target === a.id) { G.target = null; if (G.phase !== 'lobby' && G.phase !== 'final') toTable(G); }
      else checkVotes(G);
      return true;
    }
  }
  return false;
}

/** Otağa giriş. Eyni adlı, bağlantısı qopmuş oyunçu öz yerinə qayıdır. */
function join(G, id, rawName) {
  const name = cleanName(rawName) || 'Qonaq';
  if (G.kicked.includes(id)) return false;
  const old = by(G, id);
  if (old) { if (old.on) return false; old.on = true; return true; }
  const ghost = G.players.find(p => !p.on && p.name === name);
  if (ghost) { if (G.target === ghost.id) G.target = id; delete G.votes[ghost.id]; ghost.id = id; ghost.on = true; return true; }
  if (G.players.length >= MAX) return false;
  let n = name, k = 2; while (G.players.some(p => p.name === n)) n = name.slice(0, 12) + ' ' + k++;
  const used = G.players.map(p => p.c);
  let c = 0; while (used.includes(c)) c++;
  G.players.push(freshPlayer(id, n, c));
  const min = Math.min(...G.players.slice(0, -1).map(p => p.turns), Infinity);
  if (isFinite(min)) G.players[G.players.length - 1].turns = min;
  return true;
}

/** Final titulları: hər titul bir adama, mümkünsə hərəyə fərqli. */
function titles(G) {
  const out = [], taken = new Set();
  const give = (name, note, f) => {
    const best = G.players.filter(p => f(p) > 0 && !taken.has(p.id)).sort((a, b) => f(b) - f(a) || b.score - a.score)[0];
    if (best) { taken.add(best.id); out.push({ name, note: note(f(best)), p: best }); }
  };
  give('Ən cəsarətli', n => n + ' cəsarət', p => p.dares);
  give('Ən yalançı', n => n + ' dəfə inanmadılar', p => p.doubts);
  give('Ən qorxaq', n => n + ' imtina', p => p.refused);
  give('Ən açıq ürək', n => n + ' doğruluq', p => p.truths);
  return out;
}

window.Engine = { act, join, newGame, freshPlayer, cleanName, titles, checkVotes, maxLevel, by, here, voters, DECK, CARDS, HUES, SPIN_MS, MAX };
})();

/* Ekranlar və onlayn otaq məntiqi. */
(() => {
const E = Engine, $ = s => document.querySelector(s), app = $('#app'), sheet = $('#sheet');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const load = (k, d) => { try { return JSON.parse(localStorage.getItem('duz.' + k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem('duz.' + k, JSON.stringify(v)); } catch {} };
const sess = (k, v) => { try { if (v === undefined) return JSON.parse(sessionStorage.getItem('duz.' + k)); v === null ? sessionStorage.removeItem('duz.' + k) : sessionStorage.setItem('duz.' + k, JSON.stringify(v)); } catch { return null; } };

let view = 'home', G = null, room = null, anon = [];
let names = load('names', []), cfg = Object.assign({ packs: ['yungul', 'dostlar'], adult: 0, heat: 0 }, load('cfg', {}));
let myName = load('me', ''), sound = load('sound', true), joinErr = '', invited = '';
const total = id => E.DECK[id].t.length + E.DECK[id].d.length;
const color = p => E.HUES[(+p.c || 0) % E.HUES.length];

/* ---------- səs ---------- */
let ac;
function beep(f, d = .05, v = .08, type = 'triangle') {
  if (!sound) return;
  try {
    ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(v, ac.currentTime); g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + d);
    o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + d);
  } catch {}
}
const buzz = p => { try { navigator.vibrate?.(p); } catch {} };
let toastT; function toast(s) { const t = $('#toast'); t.textContent = s; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }

/* ---------- rəsm ---------- */
const BOTTLE = `<svg viewBox="0 0 90 260" aria-hidden="true"><path fill="#1c8a5f" d="M36 34h18v46c0 16 24 24 24 54v98c0 13-7 20-20 20H32c-13 0-20-7-20-20v-98c0-30 24-38 24-54z"/><path fill="#ffd23f" d="M32 8c0-3 2-5 5-5h16c3 0 5 2 5 5v26H32z"/><path fill="#d9a514" d="M32 26h26v8H32z"/><path fill="#fbf1d9" d="M12 134h66v96H12z"/><path fill="#7ad3f0" d="M12 134h9v96h-9z"/><path fill="#ff6242" d="M69 134h9v96h-9z"/><path fill="none" stroke="#7be0b3" stroke-width="5" stroke-linecap="round" d="M42 46v38c0 12-15 19-19 36"/><text transform="translate(45 182) rotate(-90)" text-anchor="middle" dy=".3em" textLength="84" lengthAdjust="spacingAndGlyphs" font-family="Onest,sans-serif" font-weight="900" font-size="25" fill="#14221e">vasivvv</text></svg>`;
const I = { back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>', menu: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>',
  micoff: '<svg viewBox="0 0 24 24"><path d="M9 9V6a3 3 0 016 0v5M15 14a3 3 0 01-6-1M5 11a7 7 0 0011 5.7M19 11a7 7 0 01-.5 2.6M12 18v3M4 4l16 16"/></svg>' };
const icon = (k, act, label) => `<button class="icon" data-a="${act}" aria-label="${label}">${I[k]}</button>`;
const btn = (label, act, cls = '', extra = '') => `<button class="btn ${cls}" data-a="${act}" ${extra}>${label}</button>`;

/* ---------- adsız sayğac ----------
   Yalnız hadisənin adı gedir: oyunçu adları, cavablar və otaq kodu heç vaxt göndərilmir.
   every=1 hər dəfə sayılır, əks halda eyni adam 8 saatda bir dəfə. Nəticə: duz-panel/stat */
const STAT = { oynadi: 'Oyuna qoşuldu', 'oyun-bir': 'Oyun: bir telefonda', 'oyun-onlayn': 'Oyun: onlayn', 'oyun-18': 'Oyun: 18+ açıq', bitdi: 'Oyun nəticəyə çatdı', otaq: 'Onlayn otaq açıldı', 'qaldi-1': '1 dəqiqə qaldı', 'qaldi-5': '5 dəqiqə qaldı', 'qaldi-15': '15 dəqiqə qaldı', 'qaldi-30': '30 dəqiqə qaldı' };
const stat = (n, every) => { try { window.goatcounter?.count?.({ path: 'duz-' + n, title: STAT[n], event: true, referrer: '', no_session: !!every }); } catch {} };
let played = false, stayed = 0; const marks = [1, 5, 15, 30];

/* ---------- göndərmə ---------- */
const amHost = () => !!G && (G.mode === 'local' || (room && G.hostId === room.me));
const mine = () => G.mode === 'local' || G.target === room.me;
function changed() {
  if (G.mode === 'local') save('local', G);
  else sess('room', { code: room.code, name: myName, G, t: Date.now() });
  if (amHost() && G.used.length) save('used', G.used);
  if (!played && !['lobby', 'final'].includes(G.phase) && (G.mode === 'local' || E.by(G, room.me))) { played = true; stat('oynadi'); }
}
function apply(a) {
  if (!E.act(G, a, anon)) return false;
  if (room) { G.v++; beat(); }
  if (a.t === 'start') { stat(G.mode === 'local' ? 'oyun-bir' : 'oyun-onlayn', 1); if (G.cfg.adult) stat('oyun-18', 1); }
  if (a.t === 'end' && G.phase === 'final') stat('bitdi', 1);
  changed(); render(); return true;
}
function go(a) {
  if (!G) return;
  if (amHost()) return apply({ ...a, from: room ? room.me : null, host: true });
  const m = { k: 'a', a, from: room.me, n: G.turn, ph: G.phase }, v = G.v, r = room;
  r.wire.send(m).then(ok => { if (!ok) toast('Bağlantı yoxdur, bir az gözlə'); });
  setTimeout(() => { if (room === r && G && G.v === v) r.wire.send(m); }, 1800);
}

/* ---------- otaq ---------- */
function openRoom(code, name, creating) {
  closeRoom();
  myName = E.cleanName(name) || 'Qonaq'; save('me', myName);
  const me = sess('id') || [...crypto.getRandomValues(new Uint8Array(6))].map(x => x.toString(16).padStart(2, '0')).join('');
  sess('id', me);
  const old = sess('room');
  anon = []; G = null; joinErr = '';
  room = { code, me, seen: {}, beatAt: 0, lastBeat: Date.now(), helloAt: 0, pingAt: 0, onSince: 0, talking: new Set() };
  room.voice = newVoice(room);
  if (creating) {
    G = E.newGame('online', { ...cfg, near: false }); Object.assign(G, { hostId: me, ep: 1, v: 1, used: load('used', []) });
    E.join(G, me, myName);
  } else if (old && old.code === code && old.G && old.G.hostId === me && Date.now() - old.t < 36e5) G = old.G;
  room.wire = new Wire(code, onMessage, () => { if (room) { room.lastBeat = Date.now(); render(); } });
  history.replaceState(null, '', '#' + code);
  if (G) changed();
  view = 'game'; render();
}
function closeRoom() { if (room) { room.voice.destroy(); room.wire.close(); room = null; } }
function newVoice(r) {
  const nameOf = id => (G && E.by(G, id)?.name) || 'Dostun';
  return new Voice({
    me: r.me, send: m => r.wire?.send(m), allowed: id => !!G && G.players.some(p => p.id === id),
    onChange: () => { if (room === r) render(); },
    onLevel: (id, on) => { if (on) r.talking.add(id); else r.talking.delete(id); if (room === r) paintTalk(); },
    onFail: id => toast(nameOf(id) + ' ilə səs qurulmadı. Şəbəkə buna icazə vermir, Wi-Fi-ı yoxlayın'),
    onJoin: id => { if (!r.voice.on) toast(nameOf(id) + ' səsli danışıqdadır. Mikrofona bas, qoşul'); else beep(620, .12); },
  });
}
const paintTalk = () => app.querySelectorAll('[data-pid]').forEach(e => e.classList.toggle('talk', !!room && room.talking.has(e.dataset.pid)));
function leaveRoom(msg) {
  const r = room;
  r?.voice.destroy();
  if (r && G) {
    if (amHost()) {
      const next = E.here(G).find(p => p.id !== r.me), self = E.by(G, r.me);
      if (next && self) {
        if (G.target === r.me && !['lobby', 'final'].includes(G.phase)) E.act(G, { t: 'skip', host: true });
        self.on = false; G.hostId = next.id; G.ep++; G.v++; if (G.phase === 'lobby') G.players = G.players.filter(p => p.id !== r.me);
        E.checkVotes(G); r.wire.send({ k: 's', now: Date.now(), G });
      }
    } else r.wire.send({ k: 'b', from: r.me });
  }
  room = null; G = null; sess('room', null); history.replaceState(null, '', location.pathname);
  if (r) setTimeout(() => r.wire.close(), 600);
  view = 'home'; closeSheet(); render(); if (msg) toast(msg);
}
function beat() { room.beatAt = Date.now(); room.wire.send({ k: 's', now: Date.now(), G }); }
const validState = g => g && Array.isArray(g.players) && g.players.length <= E.MAX && g.players.every(p => p && typeof p.id === 'string') && g.cfg && Array.isArray(g.cfg.packs) && Array.isArray(g.used) && Array.isArray(g.kicked) && Array.isArray(g.anonUsed) && g.votes && typeof g.phase === 'string';
function onMessage(m) {
  if (!room) return;
  const now = Date.now(), from = typeof m.from === 'string' ? m.from.slice(0, 40) : '';
  if (m.k === 's' && validState(m.G)) {
    const g = m.G;
    if (G && g.ep < G.ep) { if (amHost() && now - room.beatAt > 500) beat(); return; }
    const newer = !G || g.ep > G.ep || (g.hostId === G.hostId ? g.v > G.v : g.hostId < G.hostId);
    if (newer) {
      const off = now - m.now;
      if (g.spin) g.spin.at += off;
      if (g.deadline) g.deadline += off;
      if (g.kicked.includes(room.me)) { G = null; return leaveRoom('Otaq sahibi səni çıxartdı'); }
      const prev = G; G = g;
      if (!prev || prev.phase !== g.phase || prev.target !== g.target) cue();
      changed(); render();
    }
    if (g.hostId === G.hostId) room.lastBeat = now;
    return;
  }
  if (m.k === 'v') return room.voice.signal(m);
  if (m.k === 'q') {
    if (typeof m.text === 'string' && typeof m.id === 'string' && typeof m.to === 'string' && anon.length < 200 && !anon.some(x => x.id === m.id))
      anon.push({ id: m.id.slice(0, 20), to: m.to.slice(0, 40), text: m.text.slice(0, 160) });
    return;
  }
  if (!amHost() || !from || from === room.me) return;
  if (m.k !== 'b') room.seen[from] = now;
  if (m.k === 'h' || m.k === 'p') {
    const p = E.by(G, from);
    if ((m.k === 'h' || (p && !p.on)) && E.join(G, from, m.name)) { G.v++; beat(); changed(); render(); beep(660, .12); }
    else if (m.k === 'h' && now - room.beatAt > 400) beat();
  } else if (m.k === 'b') {
    const p = E.by(G, from); if (!p) return;
    if (G.phase === 'lobby') G.players = G.players.filter(q => q !== p); else { p.on = false; E.checkVotes(G); }
    G.v++; beat(); changed(); render();
  } else if (m.k === 'a' && m.a && m.n === G.turn && m.ph === G.phase) apply({ ...m.a, from, host: false });
}

let lastTick = Date.now();
function tick() {
  const now = Date.now(), gap = now - lastTick; lastTick = now;
  if (!document.hidden && marks.length && (stayed += Math.min(gap, 1000)) > marks[0] * 6e4) stat('qaldi-' + marks.shift());
  if (G && G.phase === 'spin' && amHost() && now > G.spin.at + E.SPIN_MS) { apply({ t: 'landed', host: true }); cue(); }
  const c = $('[data-clock]');
  if (c && G && G.deadline) {
    const s = Math.max(0, Math.ceil((G.deadline - now) / 1000));
    if (c.textContent !== String(s)) { c.textContent = s; if (s <= 5) beep(s ? 700 : 1100, s ? .08 : .5, .1); if (!s) buzz([200, 80, 200]); }
  }
  if (!room) return;
  if (gap > 4000) { room.lastBeat = now; for (const k in room.seen) room.seen[k] = now; room.wire.wake(); }
  if (!room.wire.online) { room.onSince = 0; return; }
  room.onSince ||= now;
  if (amHost()) {
    if (now - room.beatAt > 4000) beat();
    let ch = false;
    for (const p of G.players) {
      if (p.id === room.me) { if (!p.on) { p.on = true; ch = true; } continue; }
      room.seen[p.id] ??= now;
      if (p.on && now - room.seen[p.id] > 17000) { p.on = false; ch = true; }
    }
    if (ch) { E.checkVotes(G); G.v++; beat(); changed(); render(); }
    return;
  }
  const inGame = G && E.by(G, room.me);
  if (!inGame) {
    if (now - room.helloAt > 1800) { room.helloAt = now; room.wire.send({ k: 'h', from: room.me, name: myName }); }
    if (!G && now - room.onSince > 11000) { closeRoom(); joinErr = invited ? 'Otaq hələ açıq deyil. Dostun oyunu açıq saxlasın, sonra yenidən yoxla.' : 'Bu kodla açıq otaq tapılmadı. Kodu yoxla, otağı açan oyunda olsun.'; view = invited ? 'invite' : 'join'; render(); }
    return;
  }
  if (now - room.pingAt > 5000) { room.pingAt = now; room.wire.send({ k: 'p', from: room.me, name: myName }); }
  // Otaq sahibi itibsə, növbəti oyunçu oyunu olduğu yerdən davam etdirir.
  const line = G.players.filter(p => p.on && p.id !== G.hostId).findIndex(p => p.id === room.me);
  if (now - room.lastBeat > 11000 + Math.max(0, line) * 4000) {
    const oldHost = E.by(G, G.hostId); if (oldHost) oldHost.on = false;
    G.hostId = room.me; G.ep++; G.v++; room.seen = {}; E.checkVotes(G); beat(); changed(); render();
  }
}
setInterval(tick, 250);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { if (room) { room.lastBeat = Date.now(); room.wire.wake(); room.voice.wake(); } awake(); } });
let lock; async function awake() { try { if (G && view === 'game' && (!lock || lock.released)) lock = await navigator.wakeLock?.request('screen'); } catch {} }

function cue() {
  if (!G) return;
  if (G.phase === 'spin') {
    let t = 0, d = 55; const id = G.spin.at;
    while (t < E.SPIN_MS - 300) { setTimeout(() => G && G.phase === 'spin' && G.spin.at === id && beep(300, .03, .05), t); t += d; d *= 1.09; }
  }
  if (G.phase === 'choose') { beep(520, .1); setTimeout(() => beep(780, .2), 110); if (mine()) buzz(120); }
}

/* ---------- ekranlar ---------- */
const tone = t => { document.body.dataset.tone = t; const c = { felt: '#0e3b32', wine: '#4b0d24', truth: '#7ad3f0', dare: '#ff6242', sun: '#ffd23f' }[t]; $('meta[name=theme-color]').content = c; document.documentElement.style.background = c; };
const baseTone = () => (G ? G.cfg : cfg).adult ? 'wine' : 'felt';

function home() {
  tone('felt');
  return `<div class="home" style="display:contents"><h1><span class="t1">Düz,</span><span class="t2">ya cürət?</span></h1><div class="art">${BOTTLE}</div>
  <div class="sec">${load('local', null)?.phase && load('local').phase !== 'lobby' ? btn('Yarımçıq oyuna davam et', 'resume') : ''}
  <button class="mode main" data-a="local"><b>Bir telefonda</b><span>Hamı bir yerdədir, internet lazım deyil</span></button>
  <button class="mode" data-a="online"><b>Hərə öz telefonunda</b><span>Otaq aç, dostlarına link at</span></button>
  <button class="link" data-a="rules">Necə oynanılır?</button></div></div>`;
}
function settings(c) {
  const kids = c.packs.includes('aile');
  return `<div class="hot"><button data-a="adult" aria-pressed="${!!c.adult}"><span class="big">18+</span><span class="tx">${total('adult')} kart: ən böyük paket. ${c.adult ? 'Açıqdır.' : 'Yalnız böyüklər üçün.'}</span><span class="sw"></span></button>
  ${c.adult ? `<div class="seg"><button data-a="mix" data-v="1" aria-pressed="${c.adult === 1}">Qarışıq, çoxu 18+</button><button data-a="mix" data-v="2" aria-pressed="${c.adult === 2}">Yalnız 18+</button></div>` : ''}</div>
  ${c.adult === 2 ? '' : `<div class="sec"><h2>Paketlər</h2>${Object.entries(PACKS).filter(([id]) => id !== 'adult').map(([id, p]) => `<button class="pack" data-a="pack" data-v="${id}" aria-pressed="${c.packs.includes(id)}"><div><b>${p.name}</b><span>${p.note}, ${total(id)} kart</span></div><span class="sw"></span></button>`).join('')}${kids && c.adult ? '' : ''}</div>`}
  <div class="sec"><h2>Qızışma</h2><div class="seg"><button data-a="heat" data-v="0" aria-pressed="${!c.heat}">Yavaş-yavaş</button><button data-a="heat" data-v="1" aria-pressed="${!!c.heat}">Birbaşa od</button></div></div>`;
}
function setup() {
  tone(baseTone());
  return `<div class="top">${icon('back', 'home', 'Geri')}<b>Bir telefonda</b><span style="width:44px"></span></div>
  <div class="sec"><h2>Kim oynayır?</h2><form class="row" data-f="add"><input class="field" id="nm" maxlength="14" placeholder="Ad yaz" autocomplete="off" enterkeyhint="done" aria-label="Oyunçunun adı"><button class="btn main" style="flex:none;width:auto;min-height:52px">Əlavə et</button></form>
  <div class="names">${names.map((n, i) => `<button class="name" style="--c:${E.HUES[i % E.HUES.length]}" data-a="del" data-v="${i}" aria-label="${esc(n)} adını sil">${esc(n)}<i aria-hidden="true">×</i></button>`).join('') || '<span class="dim">Ən azı 2 nəfər lazımdır.</span>'}</div></div>
  ${settings(cfg)}<div class="grow"></div>${btn(names.length < 2 ? 'Ən azı 2 ad yaz' : 'Başla', 'startlocal', 'main', names.length < 2 ? 'disabled' : '')}`;
}
/* Dəvət linki: adı yadda olan birbaşa otağa düşür, yeni gələn yalnız adını yazır. */
function openInvite(code, name) {
  invited = code; joinErr = '';
  if (name && name !== 'Qonaq') { openRoom(code, name, false); awake(); } else view = 'invite';
}
function inviteView() {
  return `<div class="top">${icon('back', 'home', 'Geri')}<span></span></div>
  <form class="mid" data-f="invite"><h2 class="who">Səni oyuna çağırırlar</h2><div class="sec"><h2>Adın</h2><input class="field" id="me" maxlength="14" value="${esc(myName === 'Qonaq' ? '' : myName)}" placeholder="Ad yaz" autocomplete="given-name" enterkeyhint="go" aria-label="Adın"></div>
  ${joinErr ? `<p role="alert"><b>${esc(joinErr)}</b></p>` : ''}<button class="btn main">${joinErr ? 'Yenidən yoxla' : 'Oyuna qoşul'}</button></form>`;
}
function joinView() {
  tone('felt');
  const code = cleanCode(location.hash.slice(1));
  return `<div class="top">${icon('back', 'home', 'Geri')}<b>Hərə öz telefonunda</b><span style="width:44px"></span></div>
  <div class="mid"><div class="sec"><h2>Adın</h2><input class="field" id="me" maxlength="14" value="${esc(myName)}" placeholder="Ad yaz" autocomplete="off" aria-label="Adın"></div>
  <form class="sec" data-f="join"><h2>Dostunun otağına gir</h2><input class="field code" id="code" maxlength="${CODE_LEN}" value="${esc(code)}" placeholder="KODUN" autocapitalize="characters" autocomplete="off" spellcheck="false" aria-label="Otaq kodu">
  ${joinErr ? `<p role="alert"><b>${esc(joinErr)}</b></p>` : ''}<button class="btn main">Otağa gir</button></form>
  <div class="sec"><h2>Və ya özün aç</h2>${btn('Yeni otaq aç', 'create')}</div></div>`;
}
const micState = () => { const v = room.voice; return !v.on ? ['micoff', 'Səsli danışığa qoşul', ''] : !v.mic ? ['micoff', 'Mikrofonsuz dinləyirsən', 'listen'] : v.muted ? ['micoff', 'Mikrofonu aç', 'muted'] : ['mic', 'Mikrofonu bağla', 'live']; };
function topbar(title) {
  const m = room && micState();
  return `<div class="top"><b>${title}</b><span class="tools">${m ? `<button class="icon mic ${m[2]}" data-a="mic" data-pid="${esc(room.me)}" aria-label="${m[1]}">${I[m[0]]}</button>` : ''}${icon('menu', 'menu', 'Menyu')}</span></div>`;
}
const inVoice = p => room && room.voice.has(p.id) ? `<span class="vm" role="img" aria-label="${room.voice.isMuted(p.id) ? 'səsdədir, mikrofonu bağlıdır' : 'səsdədir'}">${I[room.voice.isMuted(p.id) ? 'micoff' : 'mic']}</span>` : '';
function voiceBox() {
  const v = room.voice, n = G.players.filter(p => v.has(p.id)).length;
  return `<div class="sec"><h2>Səsli danışıq</h2>${v.on ? `<div class="row">${v.mic ? btn(v.muted ? 'Mikrofonu aç' : 'Mikrofonu bağla', 'mic') : ''}${btn('Səsdən çıx', 'voiceoff')}</div><p class="dim small">${v.mic ? n + ' nəfər səsdədir.' : 'Mikrofona icazə yoxdur, yalnız dinləyirsən. Brauzerin ayarında icazə ver, sonra yenidən qoşul.'}</p>` : `${btn(v.busy ? 'Qoşulur…' : 'Səsə qoşul', 'mic', '', v.busy ? 'disabled' : '')}<p class="dim small">${n ? n + ' nəfər artıq səsdədir.' : 'Oyun boyu bir-birinizi eşidin. Ən yaxşısı qulaqlıqladır.'}</p>`}</div>`;
}
function chips(kick) { return `<div class="names">${G.players.map(p => { const k = kick && amHost() && p.id !== room.me; return `<${k ? `button data-a="kick" data-v="${esc(p.id)}" aria-label="${esc(p.name)} adlı oyunçunu çıxart"` : 'span'} class="name ${p.on ? '' : 'off'}" data-pid="${esc(p.id)}" style="--c:${color(p)}">${inVoice(p)}${esc(p.name)}${p.id === room.me ? ' (sən)' : ''}${k ? '<i aria-hidden="true">×</i>' : ''}</${k ? 'button' : 'span'}>`; }).join('')}</div>`; }
function lobby() {
  tone(baseTone());
  const n = E.here(G).length, hostName = E.by(G, G.hostId)?.name;
  const c = G.cfg, desc = [c.adult && '18+', ...(c.adult === 2 ? [] : c.packs.map(x => PACKS[x]?.name))].filter(Boolean).join(', ');
  return topbar('Otaq') + `<div class="sec"><h2>Dostunu çağır</h2>${btn('Dəvət linki göndər', 'share', 'main')}${btn('Linki kopyala', 'copylink')}<p class="dim small">Linkə basan birbaşa bu otağa düşür. Kodla da girmək olar: <b style="letter-spacing:.12em;color:var(--fg)">${esc(room.code)}</b></p></div>
  <div class="sec"><h2>${n} nəfər otaqdadır</h2>${chips(true)}</div>
  ${voiceBox()}
  ${amHost() ? settings(c) + `<div class="sec"><h2>Haradasınız?</h2><div class="seg"><button data-a="near" data-v="0" aria-pressed="${!c.near}">Uzaqdayıq</button><button data-a="near" data-v="1" aria-pressed="${!!c.near}">Bir yerdəyik</button></div><p class="dim small">${c.near ? 'Toxunma və bir yerdə olmaq tələb edən kartlar da çıxır.' : 'Yalnız uzaqdan edilə bilən kartlar çıxır. Səsli danışığı açın və ya video zənglə oynayın.'}</p></div><div class="grow"></div>${btn(n < 2 ? 'Dostlarını gözləyirik' : 'Başla', 'start', 'main', n < 2 ? 'disabled' : '')}`
    : `<div class="sec"><h2>Seçilib</h2><p class="dim">${esc(desc)}. ${c.heat ? 'Birbaşa od.' : 'Yavaş-yavaş qızışır.'}</p></div><div class="grow"></div><p class="center dim">${esc(hostName)} oyunu başladacaq.</p>`}`;
}
function table() {
  const n = G.players.length, R = 41, w = n > 10 ? 58 : n > 7 ? 72 : 92, f = n > 10 ? 12 : n > 7 ? 13 : 14;
  return `<div class="table" style="--w:${w}px;--f:${f}px"><div class="disc"></div><div class="bottle" style="transform:rotate(${G.spin ? +G.spin.to || 0 : 0}deg)">${BOTTLE}</div>
  ${G.players.map((p, i) => { const a = 2 * Math.PI * i / n; return `<div class="seat ${p.on ? '' : 'off'} ${G.phase === 'choose' && p.id === G.target ? 'hit' : ''}" data-pid="${esc(p.id)}" style="--c:${color(p)};left:${(50 + R * Math.sin(a)).toFixed(2)}%;top:${(50 - (R + 3) * Math.cos(a)).toFixed(2)}%">${inVoice(p)}${esc(p.name)}</div>`; }).join('')}</div>`;
}
const secret = () => room && E.here(G).length > 1 ? btn('Gizli sual yaz', 'anon') : '';
const skipBtn = () => room && amHost() && !mine() ? '<button class="link" data-a="skip">Bu növbəni keç</button>' : '';
const KIND = { t: 'Doğruluq', d: 'Cəsarət', p: 'Cəza' };
function card() {
  const c = G.card, l = c.text.length;
  return `<div class="card"><header><span>${KIND[c.kind]}</span>${c.anon ? '<span class="chip">Gizli sual</span>' : c.pack === 'adult' || c.pack === 'qpen' ? '<span class="chip">18+</span>' : `<span>${esc(PACKS[c.pack]?.name || '')}</span>`}</header><p class="${l > 130 ? 'l' : l > 75 ? 'm' : ''}">${esc(c.text)}</p>
  ${c.timer ? G.deadline ? `<div class="count" data-clock role="timer"></div>` : mine() ? btn(c.timer + ' saniyəni başlat', 'timer') : `<div class="count">${+c.timer}</div>` : ''}</div>`;
}
function game() {
  if (!G) { tone('felt'); return `<div class="top">${icon('back', 'leave', 'Geri')}<span></span></div><div class="mid center"><h2 class="who">${esc(room.code)}</h2><p class="dim">${room.wire.online ? 'Otaq axtarılır…' : 'Qoşulur…'}</p></div>`; }
  if (room && !E.by(G, room.me)) return `<div class="mid center"><h2>${G.players.length >= E.MAX ? 'Otaq doludur' : 'Otağa girirsən…'}</h2>${btn('Çıx', 'leave')}</div>`;
  if (room && G.cfg.adult && !load('adult', false)) { tone('wine'); return `<div class="mid"><h2 class="who">Bu otaq 18+</h2><p>Burada cinsəlliyə dair açıq suallar var. Girmək üçün 18 yaşın tamam olmalıdır.</p>${btn('18 yaşım var', 'adultok', 'main')}${btn('Çıx', 'leave')}</div>`; }
  const p = E.by(G, G.target), nm = p ? esc(p.name) : '', me = mine(), net = room && !room.wire.online ? '<div class="net">Bağlantı kəsildi, yenidən qoşulur…</div>' : '';
  switch (G.phase) {
    case 'lobby': return net + lobby();
    case 'table': case 'spin': {
      tone(baseTone()); const s = G.phase === 'spin';
      return topbar(s ? 'Fırlanır…' : G.turn ? G.turn + 1 + '. növbə' : 'Kimdən başlayırıq?') + net + `<div class="mid">${table()}</div>${E.here(G).length < 2 ? '<p class="center dim">Davam etmək üçün ən azı 2 nəfər lazımdır.</p>' : btn('Butulkanı fırlat', 'spin', 'main', s ? 'disabled' : '')}${secret()}`;
    }
    case 'choose':
      tone(baseTone());
      if (!me) return topbar('Seçim') + net + `<div class="mid">${table()}<h2 class="who center">${nm} seçir…</h2></div>${secret()}${skipBtn()}`;
      return topbar(room ? 'Sənin növbəndir' : 'Telefonu götür') + net + `<h2 class="who">${nm}</h2><div class="choose"><button class="T" data-a="pick" data-v="t" ${p.streak >= 2 ? 'disabled' : ''}>Doğruluq${p.streak >= 2 ? '<small>İki dəfə dalbadal seçmisən, indi cəsarət vaxtıdır</small>' : ''}</button><button class="D" data-a="pick" data-v="d">Cəsarət</button><button class="R" data-a="pick" data-v="r">Bəxtimə</button></div>`;
    case 'card': {
      const t = G.card.kind === 't'; tone(t ? 'truth' : 'dare');
      if (!me) return topbar(nm) + net + `<div class="mid">${card()}<p class="center"><b>${nm} ${t ? 'cavab verir…' : 'edir…'}</b></p></div>${skipBtn()}`;
      return topbar(nm) + net + `<div class="mid">${card()}</div>${room && t ? '<textarea class="field" id="ans" maxlength="300" placeholder="Cavabını yaz, ya da səslə de" aria-label="Cavabın"></textarea>' : ''}
      ${btn(t ? 'Cavab verdim' : 'Etdim', 'done', 'main')}<div class="row">${!room ? btn(t ? 'Yalan dedi' : 'Alınmadı', 'lie') : ''}${btn('İmtina', 'refuse')}</div>${G.swapped ? '' : '<button class="link" data-a="swap">Kartı dəyiş (bir dəfə)</button>'}`;
    }
    case 'vote': {
      const t = G.card.kind === 't'; tone(t ? 'truth' : 'dare');
      const vs = E.voters(G), got = vs.filter(v => v.id in G.votes).length, voted = room.me in G.votes;
      return topbar(nm) + net + `<div class="mid"><p class="dim"><b>${esc(G.card.text)}</b></p><div class="quote">${G.answer ? esc(G.answer) : t ? nm + ' səslə cavab verdi.' : nm + ' “etdim” deyir.'}</div><h2 style="font-size:34px">${me ? 'Dostların qərar verir' : t ? 'İnanırsan?' : 'Etdi?'}</h2><p class="dim">${got} / ${vs.length} səs</p></div>
      ${me ? '' : voted ? '<p class="center"><b>Səsin qeydə alındı.</b></p>' : `<div class="row">${btn(t ? 'İnanıram' : 'Etdi', 'vote', 'main', 'data-v="1"')}${btn(t ? 'Yalandır' : 'Etmədi', 'vote', '', 'data-v="0"')}</div>`}${amHost() && got < vs.length ? '<button class="link" data-a="closevote">Gözləmə, nəticəni göstər</button>' : ''}`;
    }
    case 'result': {
      const r = G.result, t = G.card.kind === 't'; tone(r.ok ? 'felt' : 'sun'); if (r.ok) tone(baseTone());
      return topbar(nm) + net + `<div class="mid"><h2 class="who">${r.ok ? (t ? 'İnandılar' : 'Halal olsun') : (t ? 'İnanmadılar' : 'Sayılmır')}</h2><p style="font-size:20px"><b>${r.yes} lehinə, ${r.no} əleyhinə.</b> ${r.ok ? `${nm} +${t ? 1 : 2} xal alır.` : `${nm} cəza kartı çəkir.`}</p>${scores()}</div>${me || amHost() ? btn(r.ok ? 'Davam' : 'Cəza kartını aç', 'next', 'main') : `<p class="center dim">${nm} davam edəcək.</p>`}${secret()}`;
    }
    case 'penalty':
      tone('sun');
      return topbar(nm) + net + `<div class="mid">${card()}${me ? '' : `<p class="center"><b>${nm} cəzasını çəkir…</b></p>`}</div>${me ? btn('Cəzamı çəkdim', 'paid', 'main') + btn('Bundan da qaçıram (−1 xal)', 'dodge') : amHost() ? btn('Çəkdi, davam', 'paid', 'main') : ''}`;
    case 'final': {
      tone(baseTone());
      return topbar('Final') + net + `<ul class="titles">${E.titles(G).map(x => `<li><span class="dim">${x.name}, ${x.note}</span><div class="big" style="color:${color(x.p)}">${esc(x.p.name)}</div></li>`).join('') || '<li>Heç kim heç nə etmədi.</li>'}</ul>${scores()}<div class="grow"></div>${btn('Şəkli paylaş', 'img', 'main')}${amHost() ? btn('Yenidən oyna', 'again') : ''}${btn(room ? 'Otaqdan çıx' : 'Ana səhifə', 'leave')}`;
    }
  }
  return '';
}
const scores = () => `<div>${[...G.players].sort((a, b) => b.score - a.score).map(p => `<div class="score" style="--c:${color(p)}"><s></s>${esc(p.name)}<b>${+p.score}</b></div>`).join('')}</div>`;

let lastHtml = '', anim;
function render() {
  const html = { home, setup, join: joinView, invite: inviteView, game }[view]();
  if (html === lastHtml) return;
  const act = document.activeElement, keep = [...app.querySelectorAll('input[id],textarea[id]')].map(e => [e.id, e.value]), fid = app.contains(act) ? act.id : '', sel = fid && act.selectionStart;
  const y = scrollY, same = render.key === view + (G?.phase || '') + (G?.turn || 0);
  lastHtml = html; app.innerHTML = html;
  for (const [id, v] of keep) { const e = document.getElementById(id); if (e && same) e.value = v; }
  if (fid && same) { const e = document.getElementById(fid); if (e) { e.focus(); try { e.setSelectionRange(sel, sel); } catch {} } }
  render.key = view + (G?.phase || '') + (G?.turn || 0);
  paintTalk();
  if (!same) scrollTo(0, 0); else scrollTo(0, y);
  if (same) app.querySelector('.card')?.style.setProperty('animation', 'none');
  if (view === 'game' && G?.phase === 'spin') {
    const b = $('.bottle'), quiet = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!quiet) { anim = b.animate([{ transform: `rotate(${+G.spin.from}deg)` }, { transform: `rotate(${+G.spin.to}deg)` }], { duration: E.SPIN_MS - 250, easing: 'cubic-bezier(.13,.72,.1,1)', fill: 'forwards' }); anim.currentTime = Math.max(0, Date.now() - G.spin.at); }
  }
  tick();
}

/* ---------- aşağı pəncərə ---------- */
function openSheet(html) { sheet.innerHTML = `<div class="in">${html}</div>`; if (!sheet.open) sheet.showModal(); }
function closeSheet() { if (sheet.open) sheet.close(); }
sheet.addEventListener('click', e => { if (e.target === sheet) closeSheet(); });
const rules = () => openSheet(`<h2>Necə oynanılır?</h2><ul><li>Butulka kimi göstərsə, o, doğruluq və ya cəsarət seçir.</li><li>Doğruluq 1 xal, cəsarət 2 xaldır.</li><li>İmtina edən və ya yalanı tutulan cəza kartı çəkir.</li><li>Dalbadal iki doğruluqdan sonra cəsarət gəlir.</li><li>Onlaynda dostlar cavaba inanıb-inanmadığına səs verir və gizli sual yaza bilir.</li></ul><p><b>Hər kartı keçmək olar.</b> Başqasına toxunmaq tələb edən kart yalnız o adam razıdırsa oynanılır.</p><p>Səsli danışıqda telefonlar birbaşa bağlanır, səs yazılmır.</p>${btn('Aydındır', 'close', 'main')}`);

function setCfg(patch) {
  cfg = { ...cfg, ...patch }; delete cfg.near; save('cfg', cfg);
  if (view === 'game' && G) go({ t: 'cfg', cfg: patch }); else render();
}
const curCfg = () => view === 'game' && G ? G.cfg : cfg;
const enableAdult = () => { save('adult', true); setCfg({ adult: 1, packs: curCfg().packs.filter(p => p !== 'aile') }); };

const inviteUrl = () => location.origin + location.pathname + '#' + room.code;
const A = {
  home() { joinErr = ''; invited = ''; if (location.hash) history.replaceState(null, '', location.pathname); view = 'home'; render(); },
  local() { view = 'setup'; render(); }, online() { view = 'join'; render(); },
  rules, close: closeSheet,
  resume() { G = load('local', null); view = 'game'; render(); awake(); },
  del(v) { names.splice(+v, 1); save('names', names); render(); },
  adult() { if (curCfg().adult) setCfg({ adult: 0 }); else if (load('adult', false)) enableAdult(); else openSheet(`<h2>Hamının 18 yaşı var?</h2><p>Bu paketdə cinsəlliyə dair açıq suallar və cəsarətlər var. Hər kartı keçmək olar, toxunma yalnız razılıqla.</p>${btn('Hə, hamı 18+', 'adultyes', 'main')}${btn('Yox', 'close')}`); },
  adultyes() { closeSheet(); enableAdult(); },
  adultok() { save('adult', true); render(); },
  mix(v) { setCfg({ adult: +v }); }, heat(v) { setCfg({ heat: +v }); }, near(v) { go({ t: 'cfg', cfg: { near: v === '1' } }); },
  pack(v) {
    const c = curCfg(); let packs = c.packs.includes(v) ? c.packs.filter(p => p !== v) : [...c.packs, v];
    if (!packs.length && !c.adult) return toast('Ən azı bir paket açıq qalmalıdır');
    const patch = { packs }; if (v === 'aile' && packs.includes('aile') && c.adult) { patch.adult = 0; toast('Ailə paketi ilə 18+ bir yerdə olmur'); }
    setCfg(patch);
  },
  startlocal() { G = E.newGame('local', { ...cfg, near: true }, names.map((n, i) => E.freshPlayer('p' + i, n, i))); G.used = load('used', []); view = 'game'; apply({ t: 'start' }); awake(); },
  create() { invited = ''; stat('otaq', 1); openRoom(newCode(), $('#me').value, true); awake(); },
  async copylink() {
    const url = inviteUrl();
    try { await navigator.clipboard.writeText(url); toast('Link kopyalandı, dostuna göndər'); } catch { openSheet(`<h2>Linki göndər</h2><p style="overflow-wrap:anywhere;user-select:all">${esc(url)}</p>${btn('Bağla', 'close', 'main')}`); }
  },
  async share() {
    const url = inviteUrl(), text = 'Düz, ya cürət? oynayırıq. Linkə bas, birbaşa otağa düş:';
    if (navigator.share) { try { await navigator.share({ title: 'Düz, ya cürət?', text, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(text + ' ' + url); toast('Link kopyalandı'); } catch { openSheet(`<h2>Linki göndər</h2><p style="overflow-wrap:anywhere;user-select:all">${esc(url)}</p>${btn('Bağla', 'close', 'main')}`); }
  },
  start() { go({ t: 'start' }); },
  spin() { go({ t: 'spin' }); if (amHost()) cue(); },
  pick(v) { beep(440, .1); go({ t: 'pick', k: v }); },
  timer() { go({ t: 'timer' }); }, swap() { go({ t: 'swap' }); }, lie() { go({ t: 'lie' }); }, refuse() { beep(160, .3, .1, 'sawtooth'); go({ t: 'refuse' }); },
  done() { beep(880, .15); go({ t: 'done', text: $('#ans')?.value || '' }); },
  vote(v) { go({ t: 'vote', y: v === '1' }); }, closevote() { go({ t: 'closevote' }); }, next() { go({ t: 'next' }); },
  paid() { go({ t: 'paid' }); }, dodge() { go({ t: 'dodge' }); }, skip() { closeSheet(); go({ t: 'skip' }); }, again() { if (G.mode === 'local') { G = null; view = 'setup'; save('local', null); render(); } else go({ t: 'again' }); },
  end() { closeSheet(); go({ t: 'end' }); },
  leave() { if (room) return leaveRoom(); if (G?.phase === 'final') save('local', null); G = null; closeSheet(); view = 'home'; render(); },
  kick(v) { const p = E.by(G, v); if (p) openSheet(`<h2>${esc(p.name)} otaqdan çıxsın?</h2>${btn('Çıxart', 'kickyes', 'main', `data-v="${esc(v)}"`)}${btn('Qalsın', 'close')}`); },
  kickyes(v) { closeSheet(); go({ t: 'kick', id: v }); },
  sound() { sound = !sound; save('sound', sound); A.menu(); },
  menu() {
    const playing = !['lobby', 'final'].includes(G.phase);
    openSheet(`<h2>${room ? 'Otaq ' + esc(room.code) : 'Oyun'}</h2>${playing ? scores() : ''}${room && playing && amHost() ? `<b>Oyunçular</b>${chips(true)}` : ''}${playing && amHost() ? btn('Oyunu bitir, nəticəyə bax', 'end', 'main') : ''}${room ? (room.voice.on ? btn('Səsli danışıqdan çıx', 'voiceoff') : btn('Səsli danışığa qoşul', 'mic')) + btn('Dəvət linki göndər', 'share') : ''}<div class="row">${btn(sound ? 'Səsi bağla' : 'Səsi aç', 'sound')}${btn('Qaydalar', 'rules')}</div>${btn(room ? 'Otaqdan çıx' : 'Ana səhifə', 'leave')}<button class="link" data-a="close">Oyuna qayıt</button>`);
  },
  anon() {
    const ps = E.here(G).filter(p => p.id !== room.me);
    openSheet(`<h2>Gizli sual</h2><p>Bu adam doğruluq seçəndə sualın qarşısına çıxacaq. Kimin yazdığı göstərilmir.</p><form class="sec" data-f="anon"><select class="field" id="to" aria-label="Kimə">${ps.map(p => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('')}</select><textarea class="field" id="q" maxlength="160" required placeholder="Sualını yaz" aria-label="Sual"></textarea><button class="btn main">Göndər</button></form>${btn('Bağla', 'close')}`);
  },
  async mic() {
    const r = room, v = r?.voice; if (!v || v.busy) return; closeSheet();
    if (v.on) { if (v.mic) { v.toggle(); toast(v.muted ? 'Mikrofon bağlandı' : 'Mikrofon açıqdır'); } else openSheet(`<h2>Yalnız dinləyirsən</h2><p>Mikrofona icazə verilməyib. Brauzerin ayarında bu sayta mikrofon icazəsi ver, səsdən çıx və yenidən qoşul.</p>${btn('Səsdən çıx', 'voiceoff', 'main')}${btn('Dinləməyə davam et', 'close')}`); return; }
    const p = v.join(); render(); const ok = await p; if (room !== r) return; render();
    toast(ok ? 'Səsdəsən, dostların səni eşidir' : 'Mikrofona icazə yoxdur, yalnız dinləyirsən');
  },
  voiceoff() { closeSheet(); room?.voice.leave(); toast('Səsdən çıxdın'); },
  img: shareImage,
};
const F = {
  add() { const e = $('#nm'), n = E.cleanName(e.value); if (!n) return; if (names.length >= E.MAX) return toast('Ən çox ' + E.MAX + ' oyunçu'); if (names.includes(n)) return toast('Bu ad artıq var'); names.push(n); save('names', names); e.value = ''; render(); $('#nm').focus(); },
  invite() { const n = E.cleanName($('#me').value); if (!n) { $('#me').focus(); return toast('Adını yaz'); } openRoom(invited, n, false); awake(); },
  join() { invited = ''; const c = cleanCode($('#code').value); if (c.length !== CODE_LEN) { joinErr = `Kod ${CODE_LEN} hərfdən ibarətdir.`; return render(); } openRoom(c, $('#me').value, false); awake(); },
  async anon() {
    const text = $('#q').value.trim(), to = $('#to').value; if (!text) return;
    const ok = await room.wire.send({ k: 'q', id: Math.random().toString(36).slice(2, 12), to, text });
    if (ok) { closeSheet(); toast('Sual gizlicə göndərildi'); } else toast('Bağlantı yoxdur, bir az gözlə');
  },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a]?.(b.dataset.v); });
document.addEventListener('submit', e => { e.preventDefault(); F[e.target.dataset.f]?.(); });

/* ---------- final şəkli ---------- */
async function shareImage() {
  await document.fonts.load('900 80px Onest', 'Düz ə');
  const cv = document.createElement('canvas'), x = cv.getContext('2d'); cv.width = 1080; cv.height = 1920;
  const fit = (s, size, max, w = 900) => { do x.font = `${w} ${size}px Onest, sans-serif`; while (x.measureText(s).width > max && (size -= 4) > 20); };
  x.fillStyle = G.cfg.adult ? '#4b0d24' : '#0e3b32'; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = '#7ad3f0'; x.font = '900 170px Onest'; x.letterSpacing = '-6px'; x.fillText('Düz,', 80, 250);
  x.fillStyle = '#ff6242'; x.fillText('ya cürət?', 80, 415);
  let y = 590;
  for (const t of E.titles(G)) {
    x.letterSpacing = '0px'; x.fillStyle = 'rgba(251,241,217,.78)'; x.font = '600 42px Onest'; x.fillText(`${t.name}, ${t.note}`, 80, y);
    x.letterSpacing = '-3px'; x.fillStyle = color(t.p); fit(t.p.name, 118, 920); x.fillText(t.p.name, 80, y + 118); y += 262;
  }
  const best = [...G.players].sort((a, b) => b.score - a.score)[0];
  x.letterSpacing = '0px'; x.fillStyle = '#fbf1d9'; x.fillRect(80, 1690, 920, 120); x.fillStyle = '#14221e'; fit(`Birinci: ${best.name}, ${best.score} xal`, 50, 860, 800); x.fillText(`Birinci: ${best.name}, ${best.score} xal`, 112, 1768);
  x.fillStyle = 'rgba(251,241,217,.78)'; x.font = '600 36px Onest'; x.fillText('vasivvv7.github.io/duz', 80, 1868);
  const blob = await new Promise(r => cv.toBlob(r, 'image/png')), file = new File([blob], 'duz-ya-curet.png', { type: 'image/png' });
  if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); toast('Şəkil yükləndi');
}

/* ---------- başlanğıc ---------- */
{
  const code = cleanCode(location.hash.slice(1)), old = sess('room');
  if (code.length === CODE_LEN) { if (old && old.code === code && Date.now() - old.t < 36e5) openRoom(code, old.name, false); else openInvite(code, myName); }
}
addEventListener('hashchange', () => { const c = cleanCode(location.hash.slice(1)); if (c.length === CODE_LEN && c !== room?.code) { if (room) leaveRoom(); history.replaceState(null, '', '#' + c); lastHtml = ''; openInvite(c, myName); render(); } });
render();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
})();

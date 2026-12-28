/* Səsli danışıq: hər telefon qalanlarla birbaşa bağlanır (WebRTC), səs heç bir oyun serverindən keçmir.
   Qoşulma mesajları şifrəli otaq kanalı ilə gedir. Kiçik id-li tərəf təklif (offer) göndərir. */
(() => {
/* TURN (turn.js): bəzi mobil şəbəkələr birbaşa əlaqəyə icazə vermir, onda səs ötürücüdən keçir. */
const ICE = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];
{
  const t = window.TURN || {}, host = String(t.server || '').trim().replace(/^turns?:/, '').replace(/\?.*$/, '');
  if (host && t.username && t.password) ICE.push({ urls: ['turn:' + host, 'turn:' + host + '?transport=tcp'], username: t.username.trim(), credential: t.password.trim() });
}
const rid = () => Math.random().toString(36).slice(2, 10);

class Voice {
  /** o: { me, send(obj), allowed(id), onChange(), onLevel(id, bool), onFail(id), onJoin(id) } */
  constructor(o) {
    Object.assign(this, o, { on: false, busy: false, muted: false, stream: null, sid: '', peers: new Map(), members: new Map(), hereAt: 0 });
    this.timer = setInterval(() => this.tick(), 200);
  }
  get mic() { return !!this.stream; }
  /** Səsdə olanlar (özüm də daxil). */
  has(id) { return id === this.me ? this.on : this.members.has(id); }
  isMuted(id) { return id === this.me ? this.muted || !this.stream : !!this.members.get(id)?.muted; }

  async join() {
    if (this.on || this.busy) return this.mic;
    this.busy = true;
    let stream = null;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); } catch {}
    this.busy = false;
    if (this.dead) { stream?.getTracks().forEach(t => t.stop()); return false; }
    this.stream = stream; this.on = true; this.muted = false; this.sid = rid();
    const tr = stream?.getAudioTracks()[0];
    if (tr) {
      tr.onended = () => { if (this.stream === stream) { this.muted = true; this.here(); this.onChange(); } };
      try {
        this.ac = new (window.AudioContext || window.webkitAudioContext)(); this.ac.resume();
        this.an = this.ac.createAnalyser(); this.an.fftSize = 512; this.ac.createMediaStreamSource(stream).connect(this.an);
      } catch {}
    }
    this.here(); this.onChange();
    return this.mic;
  }
  leave() {
    if (!this.on) return;
    this.send({ k: 'v', t: 'bye', from: this.me });
    this.on = false;
    for (const id of [...this.peers.keys()]) this.drop(id);
    this.stream?.getTracks().forEach(t => t.stop()); this.stream = null;
    this.ac?.close().catch(() => {}); this.ac = this.an = null;
    this.onLevel(this.me, false); this.onChange();
  }
  destroy() { this.leave(); this.dead = true; clearInterval(this.timer); }
  toggle() {
    if (!this.stream) return;
    this.muted = !this.muted; this.stream.getAudioTracks().forEach(t => t.enabled = !this.muted);
    this.here(); this.onChange();
  }
  here() { this.hereAt = Date.now(); this.send({ k: 'v', t: 'here', from: this.me, sid: this.sid, m: this.muted || !this.stream }); }

  /* ---------- bağlantılar ---------- */
  drop(id) {
    const p = this.peers.get(id); if (!p) return;
    this.peers.delete(id); p.pc.onconnectionstatechange = null; p.pc.close();
    p.el.srcObject = null; p.el.remove(); this.onLevel(id, false);
  }
  peer(id, sid) {
    const old = this.peers.get(id), tries = old && old.sid === sid ? old.tries + 1 : 0;
    this.drop(id);
    const pc = new RTCPeerConnection({ iceServers: ICE, bundlePolicy: 'max-bundle' });
    const el = document.createElement('audio'); el.autoplay = true; el.setAttribute('playsinline', ''); document.body.append(el);
    const p = { pc, el, sid, tries, at: Date.now(), cid: rid(), badAt: 0 };
    pc.ontrack = e => { el.srcObject = new MediaStream([e.track]); el.play().catch(() => {}); };
    pc.onconnectionstatechange = () => {
      const s = pc.connectionState;
      if (s === 'connected') { p.ok = true; p.badAt = 0; p.tries = 0; el.play().catch(() => {}); }
      else if (s === 'disconnected' || s === 'failed') p.badAt ||= Date.now();
    };
    this.peers.set(id, p);
    return p;
  }
  /** Bütün ünvanlar yığılana qədər (ən çoxu 2.5 san) gözlə, sonra bir mesajla göndər. */
  gathered(pc) {
    return pc.iceGatheringState === 'complete' ? Promise.resolve() : new Promise(r => {
      const t = setTimeout(r, 2500);
      pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(t); r(); } });
    });
  }
  async call(id, sid) {
    const p = this.peer(id, sid);
    try {
      p.pc.addTransceiver(this.stream?.getAudioTracks()[0] || 'audio', { direction: 'sendrecv' });
      await p.pc.setLocalDescription(); await this.gathered(p.pc);
      if (this.peers.get(id) === p) this.send({ k: 'v', t: 'offer', from: this.me, to: id, sid: this.sid, cid: p.cid, sdp: p.pc.localDescription.sdp });
    } catch (e) { console.warn('səs', e); }
  }
  async answer(id, m) {
    const p = this.peer(id, m.sid); p.cid = m.cid;
    try {
      await p.pc.setRemoteDescription({ type: 'offer', sdp: m.sdp });
      const t = p.pc.getTransceivers()[0]; if (!t) return;
      t.direction = 'sendrecv'; await t.sender.replaceTrack(this.stream?.getAudioTracks()[0] || null);
      await p.pc.setLocalDescription(); await this.gathered(p.pc);
      if (this.peers.get(id) === p) this.send({ k: 'v', t: 'answer', from: this.me, to: id, sid: this.sid, cid: p.cid, sdp: p.pc.localDescription.sdp });
    } catch (e) { console.warn('səs', e); }
  }

  signal(m) {
    const id = typeof m.from === 'string' ? m.from : '';
    if (!id || id === this.me || !this.allowed(id)) return;
    if (m.t === 'bye') { if (this.members.delete(id)) { this.drop(id); this.onChange(); } return; }
    if (m.t === 'here' && typeof m.sid === 'string') {
      const old = this.members.get(id), muted = !!m.m;
      this.members.set(id, { sid: m.sid, muted, seen: Date.now() });
      if (!old) this.onJoin(id);
      if (!old || old.muted !== muted) this.onChange();
      if (!this.on) return;
      if (!old || old.sid !== m.sid) { if (Date.now() - this.hereAt > 500) this.here(); } // yeni gələn məni dərhal görsün
      const p = this.peers.get(id);
      if (this.me < id && (!p || p.sid !== m.sid)) this.call(id, m.sid);
      return;
    }
    if (!this.on || m.to !== this.me || typeof m.sdp !== 'string') return;
    if (m.t === 'offer' && id < this.me) this.answer(id, m);
    else if (m.t === 'answer') {
      const p = this.peers.get(id);
      if (p && p.cid === m.cid && p.pc.signalingState === 'have-local-offer') p.pc.setRemoteDescription({ type: 'answer', sdp: m.sdp }).catch(e => console.warn('səs', e));
    }
  }

  tick() {
    const now = Date.now();
    for (const [id, x] of this.members) if (!this.allowed(id) || now - x.seen > 20000 && this.peers.get(id)?.pc.connectionState !== 'connected') { this.members.delete(id); this.drop(id); this.onChange(); }
    if (!this.on) return;
    if (now - this.hereAt > 5000) this.here();
    for (const [id, p] of this.peers) {
      let lvl = 0;
      try { lvl = p.pc.getReceivers()[0]?.getSynchronizationSources?.()[0]?.audioLevel || 0; } catch {}
      this.talk(id, p, lvl > .02, now);
      const stuck = p.badAt ? now - p.badAt > 5000 : !p.ok && now - p.at > 11000 + p.tries * 4000;
      if (stuck && this.me < id) { if (p.tries >= 2 && !p.told) this.fail(id, p); const x = this.members.get(id); if (x && p.tries < 6) this.call(id, x.sid); }
      else if (!p.ok && now - p.at > 30000 && !p.told) this.fail(id, p);
    }
    if (this.an) {
      const b = this.buf ||= new Uint8Array(512); this.an.getByteTimeDomainData(b);
      let s = 0; for (const v of b) s += (v - 128) ** 2;
      this.talk(this.me, this, !this.muted && Math.sqrt(s / 512) > 3.5, now);
    }
  }
  fail(id, p) { p.told = true; if ((this.told ||= new Set()).has(id)) return; this.told.add(id); this.onFail(id); }
  talk(id, o, loud, now) {
    if (loud) o.loudAt = now;
    const t = !!o.loudAt && now - o.loudAt < 450;
    if (t !== o.talking) { o.talking = t; this.onLevel(id, t); }
  }
  /** Telefon kilidindən qayıdanda səsi yenidən oyat. */
  wake() { if (!this.on) return; this.ac?.resume().catch(() => {}); for (const p of this.peers.values()) p.el.play().catch(() => {}); this.here(); }
}
window.Voice = Voice;
})();

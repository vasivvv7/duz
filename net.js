/* Onlayn otaqlar: serversiz. Mesajlar eyni anda bir neçə açıq MQTT serverindən keçir
   (biri işləməsə, o birilər qalır) və otaq kodundan alınan AES-GCM açarı ilə şifrələnir.
   Serverlər nə mətni, nə də otaq kodunu görür. Heç nə saxlanmır (retain yoxdur). */
(() => {
const BROKERS = [
  'wss://broker.emqx.io:8084/mqtt',
  'wss://broker.hivemq.com:8884/mqtt',
  'wss://test.mosquitto.org:8081/mqtt',
];
const enc = new TextEncoder(), dec = new TextDecoder();
const str = s => { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
const hex = b => [...b].map(x => x.toString(16).padStart(2, '0')).join('');
function packet(type, body) {
  const len = []; let n = body.length;
  do { let d = n % 128; n = Math.floor(n / 128); if (n) d |= 128; len.push(d); } while (n);
  const out = new Uint8Array(1 + len.length + body.length);
  out[0] = type; out.set(len, 1); out.set(body, 1 + len.length);
  return out;
}

/** Bir serverə minimal MQTT 3.1.1 (QoS 0) bağlantısı, özü yenidən qoşulur. */
class Link {
  constructor(url, topic, onData, onChange) {
    Object.assign(this, { url, topic, onData, onChange, ready: false, dead: false, wait: 1000 });
    this.open();
  }
  open() {
    if (this.dead) return;
    clearTimeout(this.retry);
    let ws;
    try { ws = new WebSocket(this.url, 'mqtt'); } catch { return this.again(); }
    this.ws = ws; ws.binaryType = 'arraybuffer';
    let buf = new Uint8Array(0);
    const guard = setTimeout(() => ws.close(), 12000);
    ws.onopen = () => ws.send(packet(0x10, [...str('MQTT'), 4, 2, 0, 40, ...str('dz' + hex(crypto.getRandomValues(new Uint8Array(8))))]));
    ws.onmessage = e => {
      this.seen = Date.now();
      const add = new Uint8Array(e.data), nb = new Uint8Array(buf.length + add.length);
      nb.set(buf); nb.set(add, buf.length); buf = nb;
      for (;;) {
        if (buf.length < 2) break;
        let i = 1, mul = 1, len = 0, b;
        do { if (i >= buf.length) return; b = buf[i++]; len += (b & 127) * mul; mul *= 128; } while (b & 128);
        if (len > 200000) { ws.close(); return; }
        if (buf.length < i + len) break;
        const type = buf[0] >> 4, body = buf.slice(i, i + len);
        buf = buf.slice(i + len);
        if (type === 2) {
          if (body[1] !== 0) { ws.close(); return; }
          ws.send(packet(0x82, [0, 1, ...str(this.topic), 0]));
        } else if (type === 9) {
          clearTimeout(guard); this.ready = true; this.wait = 1000; this.onChange();
          this.ping = setInterval(() => {
            if (Date.now() - this.seen > 50000) return ws.close();
            if (ws.readyState === 1) ws.send(packet(0xc0, []));
          }, 20000);
        } else if (type === 3) {
          this.onData(body.slice(2 + (body[0] << 8 | body[1])));
        }
      }
    };
    ws.onclose = () => {
      clearTimeout(guard); clearInterval(this.ping);
      if (this.ws !== ws) return;
      const was = this.ready; this.ready = false; if (was) this.onChange();
      this.again();
    };
    ws.onerror = () => ws.close();
  }
  again() {
    if (this.dead) return;
    this.retry = setTimeout(() => this.open(), this.wait);
    this.wait = Math.min(this.wait * 1.7, 15000);
  }
  wake() { if (!this.ready && (!this.ws || this.ws.readyState > 1)) { this.wait = 1000; this.open(); } }
  send(data) {
    if (!this.ready || this.ws.readyState !== 1) return false;
    const t = str(this.topic), body = new Uint8Array(t.length + data.length);
    body.set(t); body.set(data, t.length);
    this.ws.send(packet(0x30, body)); return true;
  }
  close() { this.dead = true; clearTimeout(this.retry); clearInterval(this.ping); try { this.ws.close(); } catch {} }
}

window.CODE_LEN = 5;
window.newCode = () => [...crypto.getRandomValues(new Uint8Array(CODE_LEN))].map(x => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[x % 24]).join('');
window.cleanCode = s => String(s || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, CODE_LEN);

/** Otaq kanalı: send(obj) hamıya gedir, onMessage(obj) hər mesajı bir dəfə verir. */
window.Wire = class {
  constructor(code, onMessage, onChange) {
    this.links = []; this.seen = new Set(); this.onMessage = onMessage; this.closed = false;
    this.start(code, onChange).catch(e => { console.error(e); this.failed = true; onChange(); });
  }
  async start(code, onChange) {
    const base = await crypto.subtle.importKey('raw', enc.encode(code), 'PBKDF2', false, ['deriveBits']);
    const bits = new Uint8Array(await crypto.subtle.deriveBits(
      { name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('duz-ya-curet/v1'), iterations: 250000 }, base, 384));
    this.key = await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']);
    if (this.closed) return;
    const topic = 'dzc1/' + hex(bits.slice(32));
    this.links = BROKERS.map(u => new Link(u, topic, d => this.receive(d), onChange));
  }
  get online() { return this.links.some(l => l.ready); }
  async send(obj) {
    if (!this.online) return false;
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, this.key, enc.encode(JSON.stringify(obj))));
    const out = new Uint8Array(12 + ct.length); out.set(iv); out.set(ct, 12);
    return this.links.map(l => l.send(out)).some(Boolean);
  }
  async receive(data) {
    if (data.length < 29) return;
    const id = hex(data.slice(0, 12));
    if (this.seen.has(id)) return;
    this.seen.add(id);
    if (this.seen.size > 600) this.seen = new Set([...this.seen].slice(-300));
    let obj;
    try { obj = JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.slice(0, 12) }, this.key, data.slice(12)))); }
    catch { return; }
    if (!this.closed && obj && typeof obj === 'object') this.onMessage(obj);
  }
  wake() { this.links.forEach(l => l.wake()); }
  close() { this.closed = true; this.links.forEach(l => l.close()); }
};
})();

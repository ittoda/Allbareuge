// All 바르게 서버: 화면 제공 + Pi 로그인 확인 + 계정 저장(Upstash) + Pi 결제 + 사장님 통계 + 테스트넷 A2U
const http = require('http'), https = require('https'), fs = require('fs'), path = require('path');
const PORT = process.env.PORT || 8080;
// 전송량 줄이기: 같은 파일이면 304(다시 안 받음), 글자 파일은 gzip 압축
const _zlib = require('zlib'), _crypto = require('crypto'), _GZ = new Map();
function sendBuf(req, res, buf, type, cache) {
  if (!Buffer.isBuffer(buf)) buf = Buffer.from(String(buf), 'utf8');
  const tag = '"' + _crypto.createHash('md5').update(buf).digest('base64').slice(0, 22) + '"';
  const h = { 'Content-Type': type, 'Cache-Control': cache || 'no-cache', 'ETag': tag, 'Vary': 'Accept-Encoding' };
  if (String(req.headers['if-none-match'] || '').split(/\s*,\s*/).includes(tag)) { res.writeHead(304, h); return res.end() }
  if (/text|javascript|json|svg|xml/.test(type) && buf.length > 1024 && /\bgzip\b/.test(String(req.headers['accept-encoding'] || ''))) {
    let z = _GZ.get(tag); if (!z) { z = _zlib.gzipSync(buf, { level: 9 }); if (_GZ.size > 40) _GZ.clear(); _GZ.set(tag, z) }
    h['Content-Encoding'] = 'gzip'; h['Content-Length'] = z.length; res.writeHead(200, h); return res.end(req.method === 'HEAD' ? undefined : z);
  }
  h['Content-Length'] = buf.length; res.writeHead(200, h); res.end(req.method === 'HEAD' ? undefined : buf);
}

const HTML = 'text/html; charset=utf-8';
const FILES = { '/ev.js': ['ev.js', 'application/javascript; charset=utf-8'], '/': ['index.html', HTML], '/index.html': ['index.html', HTML], '/privacy': ['privacy.html', HTML], '/privacy.html': ['privacy.html', HTML], '/terms': ['terms.html', HTML], '/terms.html': ['terms.html', HTML] };

function upEnv(n) { const k = Object.keys(process.env).find(x => x.replace(/[^a-z]/gi, '').toLowerCase() === n); return k ? String(process.env[k]).trim() : '' }
const IS_TESTNET = !!upEnv('testnet');
const P = 'ab:' + (IS_TESTNET ? 't:' : ''); // 테스트넷 기록은 따로

function piMe(token) { // Pi 서버에 로그인 토큰 확인
  return new Promise(res => {
    const rq = https.request({ host: 'api.minepi.com', path: '/v2/me', headers: { Authorization: 'Bearer ' + token }, timeout: 8000 }, r => {
      let b = ''; r.on('data', d => b += d); r.on('end', () => { try { res(r.statusCode === 200 ? JSON.parse(b) : null) } catch (e) { res(null) } });
    });
    rq.on('error', () => res(null)); rq.on('timeout', () => { rq.destroy(); res(null) }); rq.end();
  });
}
function redis(cmd) { // Upstash Redis (UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN)
  const url = upEnv('upstashredisresturl'), tok = upEnv('upstashredisresttoken'); if (!url || !tok) return Promise.resolve(null);
  return new Promise(res => { const u = new URL(url), body = JSON.stringify(cmd);
    const rq = https.request({ host: u.host, path: u.pathname === '/' ? '/' : u.pathname, method: 'POST', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) }, timeout: 8000 }, r => {
      let b = ''; r.on('data', d => b += d); r.on('end', () => { try { const j = JSON.parse(b); res(j.result === undefined ? null : j.result) } catch (e) { res(null) } }) });
    rq.on('error', () => res(null)); rq.on('timeout', () => { rq.destroy(); res(null) }); rq.end(body) });
}
function redisGetSafe(key) { // GET 실패(네트워크·타임아웃)와 '기록 없음'을 구분해요 → 실패면 {err:1}
  const url = upEnv('upstashredisresturl'), tok = upEnv('upstashredisresttoken'); if (!url || !tok) return Promise.resolve({ err: 1 });
  return new Promise(res => { const u = new URL(url), body = JSON.stringify(['GET', key]);
    const rq = https.request({ host: u.host, path: u.pathname === '/' ? '/' : u.pathname, method: 'POST', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) }, timeout: 8000 }, r => {
      let b = ''; r.on('data', d => b += d); r.on('end', () => { try { const j = JSON.parse(b); if (r.statusCode !== 200 || j.error) return res({ err: 1 }); res({ v: j.result === undefined ? null : j.result }) } catch (e) { res({ err: 1 }) } }) });
    rq.on('error', () => res({ err: 1 })); rq.on('timeout', () => { rq.destroy(); res({ err: 1 }) }); rq.end(body) });
}
function piApi(method, p, data) { // Pi 결제 API (Render 환경변수 PI_API_KEY)
  const key = upEnv('piapikey'); if (!key) return Promise.resolve(null);
  return new Promise(res => { const b = data ? JSON.stringify(data) : '';
    const rq = https.request({ host: 'api.minepi.com', path: '/v2' + p, method, headers: { Authorization: 'Key ' + key, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(b) }, timeout: 10000 }, r => {
      let x = ''; r.on('data', d => x += d); r.on('end', () => { try { res(r.statusCode < 300 ? JSON.parse(x || '{}') : null) } catch (e) { res(null) } }) });
    rq.on('error', () => res(null)); rq.on('timeout', () => { rq.destroy(); res(null) }); rq.end(b) });
}
const kstDay = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
const ME_CACHE = new Map();
async function uidOf(token) {
  if (!token) return null; token = String(token); const c = ME_CACHE.get(token);
  if (c && Date.now() - c.t < 3600e3) { stPi(c.uid); return c.uid }
  const me = await piMe(token); if (!me) return null;
  ME_CACHE.set(token, { uid: me.uid, t: Date.now() }); if (ME_CACHE.size > 5000) ME_CACHE.clear();
  try { await EVT.seen(me.uid, me.username) } catch (e) {}
  if (me.username) redis(['HSET', P + 'names', me.uid, me.username]).catch(() => {});
  stPi(me.uid); return me.uid;
}
// 부모님 가게 상품 (가격 π, 주는 것)
const ITEMS = { b_dream: { pi: 0.1, flag: 'bq_b_dream' }, b_park: { pi: 0.1, flag: 'bq_b_park' }, f_bubble: { pi: 0.1, flag: 'bq_f_bubble' }, f_snow: { pi: 0.1, flag: 'bq_f_snow' }, f_petal: { pi: 0.1, flag: 'bq_f_petal' }, f_star: { pi: 0.1, flag: 'bq_f_star' }, f_heart: { pi: 0.1, flag: 'bq_f_heart' }, f_fire: { pi: 0.1, flag: 'bq_f_fire' }, sun30: { pi: 0.1, tok: 30 }, sun100: { pi: 0.3, tok: 100 }, pets: { pi: 0.5, flag: 'animals' }, plants: { pi: 0.3, flag: 'plants' }, animals: { pi: 0.5, flag: 'animals' }, sea: { pi: 0.5, flag: 'sea' }, space: { pi: 0.5, flag: 'space' }, deco: { pi: 0.3, flag: 'deco' } };
async function grant(uid, item) { const it = ITEMS[item]; if (!it) return false;
  if (it.tok) await redis(['INCRBY', P + 'gt:' + uid, String(it.tok)]); if (it.flag) await redis(['HSET', P + 'gf:' + uid, it.flag, '1']); return true }
async function finishPay(paymentId, txid) {
  const p = await piApi('GET', '/payments/' + encodeURIComponent(paymentId)); if (!p) return false;
  const item = p.metadata && p.metadata.item, it = ITEMS[item]; if (!it || Number(p.amount) < it.pi) return false;
  if (!(p.status && p.status.developer_completed)) { const tx = txid || (p.transaction && p.transaction.txid); if (!tx) return false;
    const c = await piApi('POST', '/payments/' + encodeURIComponent(paymentId) + '/complete', { txid: tx }); if (!c) return false }
  if ((await redis(['SET', P + 'paid:' + paymentId, '1', 'NX', 'EX', '7776000'])) === 'OK') { // 같은 결제로 두 번 주지 않기
    await grant(p.user_uid, item); stIncr('pay'); stIncr('payPi', Number(p.amount) || 0); redis(['HINCRBY', P + 'st:item', item, '1']).catch(() => {}) }
  return true;
}
// ===== 사장님 통계 =====
const STATS_KEY = upEnv('statskey') || 'b8d2f61a';
// 12월 출석·초대 이벤트 (Pi 계정 기준: 어느 아이로든 출석하면 그날 1일)
const EVT = require('./ev_server.js')({ redis, P, statsKey: STATS_KEY, reward: { u: 'sun', a: [300, 100, 500, 300, 100, 50], give: async (uid, n) => { if ((await redis(['INCRBY', P + 'gt:' + uid, String(n)])) == null) throw new Error('save') } }, existed: async uid => !!(Number(await redis(['HEXISTS', P + 'names', uid])) || Number(await redis(['EXISTS', P + 'me:' + uid]))) });
const stIncr = (k, n) => { const d = kstDay(), c = n == null ? 'INCR' : 'INCRBYFLOAT', a = n == null ? [] : [String(n)]; redis([c, P + 'st:' + k + ':' + d, ...a]).catch(() => {}); redis([c, P + 'st:' + k + ':all', ...a]).catch(() => {}) };
const stAdd = (k, v) => { const d = kstDay(); redis(['SADD', P + 'st:' + k + ':' + d, v]).catch(() => {}); return redis(['SADD', P + 'st:' + k + ':all', v]).catch(() => 0) };
const PI_SEEN = new Map();
function stPi(uid) { const d = kstDay(); if (PI_SEEN.get(uid) === d) return; PI_SEEN.set(uid, d); if (PI_SEEN.size > 20000) PI_SEEN.clear(); stAdd('pi', uid) }
// ===== 테스트넷: 앱 → 사용자 테스트 파이 (메인넷 지갑 조건 5명) =====
let PIB = null; function piBackend() { if (PIB) return PIB; try { const m = require('pi-backend'); const B = m.default || m; PIB = new B(upEnv('piapikey'), upEnv('piwalletseed')) } catch (e) { console.log('pi-backend', e.message) } return PIB }

function body(req, max) { return new Promise(res => { let b = ''; req.on('data', d => { b += d; if (b.length > (max || 1e4)) req.destroy() }); req.on('end', () => { try { res(JSON.parse(b || '{}')) } catch (e) { res({}) } }) }) }
const J = (res, code, o) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(o)) };

http.createServer(async (req, res) => {
  const url = req.url.split('?')[0];
  if (url === '/healthz') { res.writeHead(200); return res.end('ok') }
  if (url === '/validation-key.txt') { const key = upEnv('pivalidationkey'); res.writeHead(key ? 200 : 404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end(key || 'Not found') }
  if (req.method === 'POST') {
    if (url === '/auth') { const { token } = await body(req); const me = token ? await piMe(String(token)) : null; return J(res, me ? 200 : 401, me ? { ok: true, uid: me.uid, username: me.username } : { ok: false }) }
    if (url === '/me') { // {token} 불러오기 · {token, data} 저장
      const q = await body(req, 300000); const uid = await uidOf(q.token); if (!uid) return J(res, 401, { ok: false });
      if (q.wipe) { await redis(['DEL', P + 'me:' + uid]); const ks = Array.isArray(q.kids) ? q.kids.slice(0, 10).map(k => String(k || '')).filter(k => /^(_k[a-z0-9]{1,8})?$/.test(k)) : ['']; for (const k of ks) await redis(['HDEL', P + 'attn', uid + ':' + k]).catch(() => {}); return J(res, 200, { ok: true }) } // 보호자가 지운 기록
      if (q.data && typeof q.data === 'object') { const r = await redis(['SET', P + 'me:' + uid, JSON.stringify(q.data).slice(0, 250000)]); return J(res, 200, { ok: r === 'OK' }) }
      const g = await redisGetSafe(P + 'me:' + uid); if (g.err) return J(res, 503, { ok: false, retry: 1 });
      const v = g.v; let data = null; try { data = v ? JSON.parse(v) : null } catch (e) { return J(res, 503, { ok: false, retry: 1 }) }
      return J(res, 200, { ok: true, data });
    }
    if (url === '/att') { // 출석 기록 {token, kid, nm, av} → 이번 달 출석 일수 (아이별)
      const q = await body(req); const uid = await uidOf(q.token); if (!uid) return J(res, 401, { ok: false });
      const kid = /^(_k[a-z0-9]{1,8})?$/.test(String(q.kid || '')) ? String(q.kid || '') : ''; const mem = uid + ':' + kid;
      const d = kstDay(), ym = d.slice(0, 7), K = P + 'attd:' + ym + ':' + mem;
      await redis(['SADD', K, d]); redis(['EXPIRE', K, String(86400 * 70)]).catch(() => {}); EVT.att(uid).catch(() => {});
      const days = Number(await redis(['SCARD', K]) || 0);
      await redis(['ZADD', P + 'att:' + ym, String(days), mem]); redis(['EXPIRE', P + 'att:' + ym, String(86400 * 400)]).catch(() => {});
      const nm = String(q.nm || '').replace(/[<>{}\[\]"'&]/g, '').slice(0, 12), av = String(q.av || '🐣').slice(0, 4);
      redis(['HSET', P + 'attn', mem, JSON.stringify({ n: nm, a: av === '📷' ? '🐣' : av })]).catch(() => {});
      return J(res, 200, { ok: true, days });
    }
    if (url === '/ev') { const q = await body(req); const uid = await uidOf(q.token).catch(() => null); if (q.e) { if (uid && (q.e === 'ck' || q.e === 'login')) stIncr(q.e); res.writeHead(204); return res.end() } res.setHeader('Cache-Control', 'no-store'); return J(res, 200, await EVT.api(uid, q)) } // 12월 이벤트 (+ 통계용 {e:'ck'|'login'})
    if (url === '/attrank') { // 이번 달 출석 순위 상위 20 + 내 순위 (이름은 일부 가림)
      const q = await body(req); const uid = await uidOf(q.token).catch(() => null);
      const ym = kstDay().slice(0, 7), Z = P + 'att:' + ym, today = +kstDay().slice(8, 10);
      const mem = uid ? uid + ':' + (/^(_k[a-z0-9]{1,8})?$/.test(String(q.kid || '')) ? String(q.kid || '') : '') : null;
      const z = await redis(['ZREVRANGE', Z, '0', '19', 'WITHSCORES']) || []; const ids = [], top = [];
      for (let i = 0; i < z.length; i += 2) { ids.push(z[i]); top.push({ s: +z[i + 1] }) }
      const nm = ids.length ? (await redis(['HMGET', P + 'attn', ...ids]) || []) : [];
      const mask = n => { const a = Array.from(String(n || '?')); return a.length <= 1 ? a[0] + '*' : a.length === 2 ? a[0] + '*' : a[0] + '*'.repeat(Math.min(3, a.length - 2)) + a[a.length - 1] };
      top.forEach((x, i) => { let o = {}; try { o = JSON.parse(nm[i] || '{}') } catch (e) {} x.n = mask(o.n); x.a = o.a || '🐣'; x.me = ids[i] === mem; x.full = x.s >= today });
      let me = null; if (mem) { const rk = await redis(['ZREVRANK', Z, mem]); const sc = await redis(['ZSCORE', Z, mem]); if (rk !== null && rk !== undefined) me = { r: +rk + 1, s: +sc } }
      const n = Number(await redis(['ZCARD', Z]) || 0);
      const days = mem ? (await redis(['SMEMBERS', P + 'attd:' + ym + ':' + mem]).catch(() => []) || []) : []; // 이 아이가 이번 달 출석한 날짜 (기기가 바뀌어도 출석 표시 유지)
      if (uid && days.indexOf(kstDay()) >= 0) EVT.att(uid).catch(() => {});
      return J(res, 200, { ok: true, top, me, n, day: today, ym, days });
    }
    if (url === '/claim') { // 결제로 받은 햇살·특별친구·꾸미기 받아 가기
      const q = await body(req); const uid = await uidOf(q.token); if (!uid) return J(res, 401, { ok: false });
      const tok = Number(await redis(['GETDEL', P + 'gt:' + uid]) || 0); const f = await redis(['HGETALL', P + 'gf:' + uid]) || [];
      const o = { ok: true, tok }; for (let i = 0; i < f.length; i += 2) o[f[i]] = +f[i + 1]; return J(res, 200, o);
    }
    if (url === '/pay/approve') {
      const q = await body(req); const uid = await uidOf(q.token);
      const p = q.paymentId ? await piApi('GET', '/payments/' + encodeURIComponent(q.paymentId)) : null; const it = p && ITEMS[p.metadata && p.metadata.item];
      const ok = uid && p && p.user_uid === uid && it && Number(p.amount) >= it.pi && await piApi('POST', '/payments/' + encodeURIComponent(q.paymentId) + '/approve');
      return J(res, ok ? 200 : 400, { ok: !!ok });
    }
    if (url === '/pay/complete' || url === '/pay/incomplete') { const q = await body(req); const ok = q.paymentId ? await finishPay(String(q.paymentId), q.txid && String(q.txid)) : false; return J(res, ok ? 200 : 400, { ok }) }
    if (url === '/ev') { const q = await body(req); const uid = await uidOf(q.token); if (uid && (q.e === 'ck' || q.e === 'login')) stIncr(q.e); res.writeHead(204); return res.end() }
    if (url === '/hit') { const q = await body(req); const dev = String(q.d || '').replace(/[^\w-]/g, '').slice(0, 40);
      if (dev) { const isNew = await stAdd('dev', dev); if (isNew === 1) redis(['HINCRBY', P + 'st:lang', String(q.l || '?').replace(/[^\w-]/g, '').slice(0, 8) || '?', '1']).catch(() => {}) }
      res.writeHead(204); return res.end() }
    if (IS_TESTNET && url === '/a2u') {
      const q = await body(req); const me = q.token ? await piMe(String(q.token)) : null; if (!me) return J(res, 401, { ok: false, why: 'login' });
      if (await redis(['GET', P + 'a2u:' + me.uid])) return J(res, 200, { ok: true, again: true, user: me.username });
      const pi = piBackend(); if (!pi) return J(res, 500, { ok: false, why: 'setup' });
      try { const pid = await pi.createPayment({ amount: 0.01, memo: 'All Bareuge test reward', metadata: { kind: 'a2u-test' }, uid: me.uid });
        const txid = await pi.submitPayment(pid); await pi.completePayment(pid, txid);
        await redis(['SET', P + 'a2u:' + me.uid, txid]); if (me.username) redis(['HSET', P + 'names', me.uid, me.username]).catch(() => {});
        return J(res, 200, { ok: true, user: me.username, txid });
      } catch (e) {
        try { const inc = await pi.getIncompleteServerPayments(); for (const x of inc || []) { try { if (x.transaction && x.transaction.txid) await pi.completePayment(x.identifier, x.transaction.txid); else await pi.cancelPayment(x.identifier) } catch (z) {} } } catch (z) {}
        return J(res, 200, { ok: false, why: 'pay', msg: String((e && e.response && e.response.data && JSON.stringify(e.response.data)) || (e && e.message) || e).slice(0, 300) });
      }
    }
  }
  if (IS_TESTNET && url === '/a2u/count') {
    const k = await redis(['KEYS', P + 'a2u:*']) || []; const ids = k.map(x => x.slice((P + 'a2u:').length));
    const nm = ids.length ? (await redis(['HMGET', P + 'names', ...ids]) || []) : []; const mask = u => { u = String(u || '?'); return u.length <= 2 ? u[0] + '*' : u.slice(0, 2) + '*'.repeat(Math.min(4, u.length - 2)) };
    return J(res, 200, { n: ids.length, names: nm.map(mask), db: !!upEnv('upstashredisresturl') });
  }
  if (IS_TESTNET && (url === '/test' || url === '/testpi.html')) { fs.readFile(path.join(__dirname, 'testpi.html'), (e, b) => { res.writeHead(e ? 404 : 200, { 'Content-Type': HTML, 'Cache-Control': 'no-cache' }); res.end(e ? 'Not found' : b) }); return }
  if (url === '/evadmin') { const h = await EVT.admin(new URL(req.url, 'http://x').searchParams.get('key')); res.writeHead(h ? 200 : 404, { 'Content-Type': HTML, 'Cache-Control': 'no-store' }); return res.end(h || 'Not found') }
  if (url === '/stats') {
    const q = new URL(req.url, 'http://x').searchParams; if (q.get('key') !== STATS_KEY) { res.writeHead(404); return res.end('Not found') }
    const num = async k => Number(await redis(['GET', P + 'st:' + k]) || 0), card = async k => Number(await redis(['SCARD', P + 'st:' + k]) || 0);
    const hash = async k => { const f = await redis(['HGETALL', P + 'st:' + k]) || []; const o = []; for (let i = 0; i < f.length; i += 2) o.push([f[i], +f[i + 1]]); return o.sort((a, b) => b[1] - a[1]) };
    const days = []; for (let i = 0; i < 7; i++) days.push(new Date(Date.now() + 9 * 3600e3 - i * 864e5).toISOString().slice(0, 10));
    const row = async d => [d, await card('dev:' + d), await card('pi:' + d), await num('ck:' + d), await num('pay:' + d), Math.round(await num('payPi:' + d) * 100) / 100];
    const [rows, T, items, langs] = await Promise.all([Promise.all(days.map(row)), row('all'), hash('item'), hash('lang')]);
    const IT = { b_dream: '꿈나라 배경', b_park: '놀이공원 배경', f_bubble: '비눗방울', f_snow: '눈', f_petal: '꽃잎', f_star: '별똥별', f_heart: '하트', f_fire: '불꽃놀이', sun30: '햇살 30', sun100: '햇살 100', pets: '동물(옛)', plants: '식물 모두', animals: '동물 모두', sea: '바다 친구 모두', space: '별·우주 모두', deco: '꾸미기 세트' };
    const td = rows.map(r => '<tr>' + r.map(x => '<td>' + x + '</td>').join('') + '</tr>').join('');
    res.writeHead(200, { 'Content-Type': HTML, 'Cache-Control': 'no-store' });
    return res.end(`<!doctype html><meta name=viewport content="width=device-width,initial-scale=1"><title>All 바르게 통계</title><style>body{font-family:sans-serif;background:#f3fbe9;color:#2e3a2a;padding:16px;line-height:1.6}table{border-collapse:collapse;width:100%;background:#fff;border-radius:12px;overflow:hidden}td,th{padding:7px 6px;border-bottom:1px solid #e6efdc;text-align:center;font-size:14px}th{background:#5cc93a;color:#fff}.c{background:#fff;border-radius:14px;padding:12px 14px;margin:12px 0}.n{color:#889;font-size:12px}</style>
<h2>🌱 All 바르게 통계${IS_TESTNET ? ' (테스트넷)' : ''}</h2>
<div class=c>누적 방문 기기 <b>${T[1]}</b> · 누적 Pi 로그인 <b>${T[2]}</b><br>출석 체크 <b>${T[3]}</b>회 · 파이 결제 <b>${T[4]}</b>건 (<b>${T[5]}</b> π)</div>
<table><tr><th>날짜</th><th>방문</th><th>Pi 로그인</th><th>출석</th><th>결제</th><th>π</th></tr>${td}</table>
<div class=c>많이 산 상품: ${items.length ? items.map(([k, v]) => (IT[k] || k) + ' <b>' + v + '</b>').join(' · ') : '아직 없어요'}</div>
<div class=c>처음 방문한 기기 언어: ${langs.length ? langs.slice(0, 10).map(([k, v]) => k + ' <b>' + v + '</b>').join(' · ') : '아직 없어요'}</div>
<p class=n>한국 시간 기준 · 저장: ${upEnv('upstashredisresturl') ? 'Upstash (계속 유지)' : '저장소 연결 안 됨'}</p>`);
  }
  const f = FILES[url]; if (!f) { res.writeHead(404); return res.end('Not found') }
  fs.readFile(path.join(__dirname, f[0]), (err, buf) => { if (err) { res.writeHead(404); return res.end('Not found') }
    sendBuf(req, res, buf, f[1], 'no-cache') });
}).listen(PORT, () => console.log('allbareuge on', PORT));

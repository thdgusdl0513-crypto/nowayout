/* 구글 Apps Script 웹 앱으로 중계합니다.
   선생님이 여러 분이면 TEACHERS 환경변수에 아래처럼 적습니다(한 줄 JSON).
   [{"id":"1-7","label":"1학년 7반","url":"https://script.google.com/macros/s/.../exec","token":"연동암호"}, ...]
   한 분만 쓰실 때는 GS_URL · GS_TOKEN 만 있어도 됩니다. */

function list() {
  const raw = (process.env.TEACHERS || '').trim();
  let arr = [];
  if (raw) { try { arr = JSON.parse(raw); } catch (e) { arr = []; } }
  if (!Array.isArray(arr)) arr = [];
  arr = arr.filter(t => t && t.url && t.token).map(t => ({
    id: String(t.id || '').trim(), label: String(t.label || t.id || '선생님').trim(),
    url: String(t.url).trim(), token: String(t.token).trim()
  }));
  const u = (process.env.GS_URL || '').trim(), k = (process.env.GS_TOKEN || '').trim();
  if (!arr.length && u && k) arr = [{ id: 'default', label: '우리 반', url: u, token: k }];
  return arr;
}

function pick(id) {
  const arr = list();
  if (!arr.length) return null;
  if (!id) return arr[0];
  return arr.find(t => t.id === String(id).trim()) || null;
}

async function post(target, payload) {
  if (!target) throw new Error('선생님을 고르지 않았거나, 서버 설정(TEACHERS 또는 GS_URL·GS_TOKEN)이 없습니다.');
  const r = await fetch(target.url, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(Object.assign({ token: target.token }, payload)),
    redirect: 'follow'
  });
  const t = await r.text();
  try { return JSON.parse(t); }
  catch (e) { throw new Error('구글 웹 앱 응답을 읽지 못했습니다. (상태 ' + r.status + ') ' + t.slice(0, 120)); }
}

async function get(target, params) {
  if (!target) throw new Error('선생님을 고르지 않았거나, 서버 설정(TEACHERS 또는 GS_URL·GS_TOKEN)이 없습니다.');
  const q = new URLSearchParams(Object.assign({ token: target.token, t: String(Date.now()) }, params));
  const r = await fetch(target.url + (target.url.includes('?') ? '&' : '?') + q.toString(), { redirect: 'follow' });
  const t = await r.text();
  try { return JSON.parse(t); }
  catch (e) { throw new Error('구글 웹 앱 응답을 읽지 못했습니다. (상태 ' + r.status + ') ' + t.slice(0, 120)); }
}

function body(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch (e) { return {}; } }
  return req.body;
}

function send(res, obj, code) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.status(code || 200).end(JSON.stringify(obj));
}

module.exports = { list, pick, post, get, body, send };

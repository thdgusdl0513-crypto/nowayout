const { pick, get, send } = require('./_gs');
module.exports = async (req, res) => {
  const q = req.query || {};
  const id = String(q.id || '').trim(), t = pick(q.t);
  if (!id) return send(res, { ok: false, error: '번호가 없습니다.' }, 400);
  if (!t) return send(res, { ok: false, error: 'Vercel 환경변수 GS_URL·GS_TOKEN 이 아직 없습니다.' }, 500);
  try { send(res, await get(t, { action: 'passData', id: id })); }
  catch (e) { send(res, { ok: false, error: e.message }, 502); }
};

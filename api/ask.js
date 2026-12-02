const { pick, post, body, send } = require('./_gs');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return send(res, { ok: false, error: 'POST만 됩니다.' }, 405);
  const b = body(req), t = pick(b.t);
  if (!t) return send(res, { ok: false, error: 'Vercel 환경변수 GS_URL·GS_TOKEN 이 아직 없습니다.' }, 500);
  delete b.t;
  try { send(res, await post(t, { action: 'passAsk', pass: b })); }
  catch (e) { send(res, { ok: false, error: e.message }, 502); }
};

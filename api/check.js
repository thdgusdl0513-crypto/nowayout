const { list, get, send } = require('./_gs');
/* 설정이 제대로 됐는지 확인하는 점검 창구입니다. 주소·암호는 보여 주지 않습니다. */
module.exports = async (req, res) => {
  const arr = list();
  if (!arr.length) return send(res, { ok: false, error: '환경변수가 없습니다. Vercel → Settings → Environment Variables 에 GS_URL·GS_TOKEN(또는 TEACHERS)을 넣고 Redeploy 하세요.' });
  const out = [];
  for (const t of arr) {
    const row = { id: t.id, label: t.label, url_끝부분: '…' + t.url.slice(-14) };
    try {
      const j = await get(t, { action: 'passReqs' });
      if (j && j.ok) { row.결과 = '연결됨 ✅'; row.기다리는_신청 = (j.reqs || []).length; }
      else { row.결과 = '구글이 거절 ⚠️'; row.이유 = (j && j.error) || '알 수 없음'; }
    } catch (e) { row.결과 = '연결 실패 ⚠️'; row.이유 = e.message; }
    out.push(row);
  }
  send(res, { ok: true, 선생님수: arr.length, 점검: out });
};

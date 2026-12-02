const { list, send } = require('./_gs');
module.exports = async (req, res) => {
  /* 주소와 암호는 빼고 이름만 내보냅니다 */
  send(res, { ok: true, teachers: list().map(t => ({ id: t.id, label: t.label })) });
};

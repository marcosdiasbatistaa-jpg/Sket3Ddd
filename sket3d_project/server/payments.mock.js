const { nanoid } = require('nanoid');
const sessions = {};
async function createPaymentSession({ amount, items }) {
  const sessionId = 'sess_' + nanoid(8);
  const basePix = '00020126330014BR.GOV.BCB.PIX0111063399361135204000053039865802BR5925Ryhan Marcos Dias Batista6009SAO PAULO6214';
  const amountField = `540${String(Math.round(amount*100))}`;
  const suffix = '0510pXTOpznZwU6304A45F';
  const pixPayload = basePix + amountField + suffix;
  sessions[sessionId] = { amount, items, status: 'pending', pixPayload, createdAt: Date.now() };
  return { sessionId, pixPayload, amount };
}
async function checkPaymentStatus(sessionId) {
  const s = sessions[sessionId];
  if (!s) return { status: 'not_found' };
  return { status: s.status, amount: s.amount };
}
async function webhookHandler(body) {
  const { sessionId, event } = body;
  if (!sessions[sessionId]) throw new Error('session not found');
  if (event === 'paid') sessions[sessionId].status = 'paid';
  return sessions[sessionId];
}
module.exports = { createPaymentSession, checkPaymentStatus, webhookHandler };

const express = require('express');
const { createPaymentSession, checkPaymentStatus, webhookHandler } = require('./payments.mock');
const { signedDownloadUrl, validateTokenMiddleware } = require('./downloads');
const path = require('path');
const router = express.Router();
router.post('/payments/create', async (req, res) => {
  const { amount, items } = req.body;
  const session = await createPaymentSession({ amount, items });
  res.json(session);
});
router.get('/payments/status/:sessionId', async (req, res) => {
  const { sessionId } = req.params;
  const s = await checkPaymentStatus(sessionId);
  res.json(s);
});
router.post('/payments/webhook', async (req, res) => {
  try {
    await webhookHandler(req.body);
    res.status(200).send('ok');
  } catch (err) {
    console.error(err);
    res.status(500).send('error');
  }
});
// signed download URL (returns URL with token)
router.get('/downloads/:sessionId/:filename', async (req, res) => {
  const { sessionId, filename } = req.params;
  const url = signedDownloadUrl(sessionId, filename);
  res.json({ url });
});
module.exports = router;

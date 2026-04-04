const express = require('express');
const cors = require('cors');
const twilio = require('twilio');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Twilio Client
const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
const serviceSid = process.env.TWILIO_VERIFY_SERVICE_SID;

// --- Test Route ---
app.get('/', (req, res) => {
  res.send('✅ Rozgar Sathi Backend — LIVE');
});

// --- OTP ENDPOINTS ---
app.post('/api/send-otp', async (req, res) => {
  const { phone } = req.body;
  const fullPhone = phone.startsWith('+') ? phone : `+91${phone}`;
  try {
    const verification = await client.verify.v2.services(serviceSid).verifications.create({ to: fullPhone, channel: 'sms' });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/verify-otp', async (req, res) => {
  const { phone, code } = req.body;
  const fullPhone = phone.startsWith('+') ? phone : `+91${phone}`;
  try {
    const check = await client.verify.v2.services(serviceSid).verificationChecks.create({ to: fullPhone, code });
    if (check.status === 'approved') res.json({ success: true });
    else res.json({ success: false, error: 'Invalid code' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// --- SOS ENDPOINT (Fixed) ---
app.post('/api/sos_alert', async (req, res) => {
  console.log('🚨 SOS API HIT!', req.body);
  const { userPhone, name } = req.body;
  const target = process.env.SOS_CONTACT_NUMBER;

  if (!target) return res.status(500).json({ success: false, error: 'Target number missing' });

  try {
    const call = await client.calls.create({
      twiml: `<Response><Say voice="alice" language="hi-IN">Alert! Rozgar Sathi user ${name} needs help. Phone: ${userPhone}</Say></Response>`,
      to: target,
      from: '+17178839077'
    });
    console.log('✅ Call placed:', call.sid);
    res.json({ success: true, sid: call.sid });
  } catch (error) {
    console.error('Twilio Error:', error.message);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(port, () => console.log(`🚀 Backend Port ${port}`));

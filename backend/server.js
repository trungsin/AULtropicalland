const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();
const { getSecret, issueToken, checkPassword, requireAdmin } = require('./middleware/admin-auth');

getSecret(); // Fail at startup if admin tokens cannot be signed.
const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.post('/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!checkPassword(email, password)) return res.status(401).json({ error: 'Invalid credentials' });
  res.json({ token: issueToken(), user: { email: process.env.ADMIN_EMAIL } });
});
app.post('/auth/signup', (_req, res) => res.status(403).json({ error: 'Đăng ký tài khoản đã bị tắt. Vui lòng liên hệ quản trị viên.' }));
app.get('/auth/me', requireAdmin, (_req, res) => res.json({ email: process.env.ADMIN_EMAIL }));

app.use('/projects', require('./routes/projects'));
app.use('/posts', require('./routes/posts'));
app.use('/services', require('./routes/services'));
app.use('/settings', require('./routes/settings'));
app.use('/contact-inquiries', require('./routes/contact-inquiries'));
app.use('/uploads', require('./routes/uploads'));

app.use((error, _req, res, _next) => {
  if (error instanceof mongoose.Error.ValidationError || error instanceof mongoose.Error.CastError ||
      error instanceof SyntaxError && error.status === 400 || error.message.startsWith('Invalid ') ||
      error.message.startsWith('Missing ') || error.message.startsWith('Unknown ')) {
    return res.status(400).json({ error: error.message });
  }
  console.error(error);
  res.status(500).json({ error: 'Internal server error' });
});

const uri = process.env.ATLAS_URI || 'mongodb://localhost:27017/company_db';
if (require.main === module) {
  mongoose.connect(uri).then(() => {
    app.listen(process.env.PORT || 5000, () => console.log(`Server running on port ${process.env.PORT || 5000}`));
  }).catch(error => { console.error('MongoDB connection failed:', error); process.exitCode = 1; });
}
module.exports = app;

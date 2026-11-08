const router = require('express').Router();
const nodemailer = require('nodemailer');
const ContactInquiry = require('../models/contact-inquiry.model');
const Setting = require('../models/setting.model');
const { validate, string, enumeration, idIsValid } = require('../models/api-schema');
const { requireAdmin } = require('../middleware/admin-auth');
const { reject, handle } = require('./route-helpers');

const fields = { name: string(200, true), email: string(254, true), phone: string(40),
  projectType: string(200, true), budget: string(200, true), timeline: string(200, true), message: string(10000, true) };
const statusFields = { status: enumeration(['new', 'contacted', 'in_progress', 'completed']) };
const attempts = new Map();
const hour = 60 * 60 * 1000;

async function notify(inquiry) {
  const [setting, preferences] = await Promise.all([
    Setting.findOne({ key: 'notification_emails' }),
    Setting.findOne({ key: 'email_preferences' }),
  ]);
  const emails = setting?.value?.emails;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;
  if (preferences?.value?.send_admin_notification === false || !setting?.value?.enabled ||
      !Array.isArray(emails) || !emails.length || !SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !SMTP_FROM) {
    console.info('Inquiry email skipped (notification disabled or SMTP unavailable)');
    return;
  }
  const transport = nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } });
  await transport.sendMail({ from: SMTP_FROM, to: emails.join(','), subject: `Liên hệ mới: ${inquiry.name}`,
    text: `Họ tên: ${inquiry.name}\nEmail: ${inquiry.email}\nĐiện thoại: ${inquiry.phone}\nDự án: ${inquiry.project_type}\nNgân sách: ${inquiry.budget_range}\nThời gian: ${inquiry.timeline}\nNội dung: ${inquiry.message}` });
  transport.close();
}

function release(ip, reservation) {
  const current = attempts.get(ip) || [];
  const index = current.indexOf(reservation);
  if (index >= 0) current.splice(index, 1);
  if (current.length) attempts.set(ip, current);
  else attempts.delete(ip);
}

router.post('/', handle(async (req, res) => {
  validate(req.body, fields, ['name', 'email', 'projectType', 'budget', 'timeline', 'message']);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(req.body.email)) return reject(res, 'Invalid email');
  const ip = req.get('x-real-ip') || req.ip;
  const now = Date.now();
  for (const [address, previous] of attempts) {
    if (previous.every(item => now - item.at >= hour)) attempts.delete(address);
  }
  const previous = (attempts.get(ip) || []).filter(item => now - item.at < hour);
  if (previous.length >= 5) return reject(res, 'Too many inquiries', 429);
  const reservation = { at: now };
  previous.push(reservation);
  attempts.set(ip, previous);
  const { name, email, phone = '', projectType: project_type, budget: budget_range, timeline, message } = req.body;
  let inquiry;
  try {
    inquiry = await ContactInquiry.create({ name, email, phone, project_type, budget_range, timeline, message });
  } catch (error) {
    release(ip, reservation);
    throw error;
  }
  notify(inquiry).catch(error => console.error('Inquiry notification failed:', error));
  res.status(201).json({ id: inquiry.id });
}));

router.get('/', requireAdmin, handle(async (_req, res) => {
  res.json(await ContactInquiry.find().sort({ created_at: -1 }));
}));

router.patch('/:id', requireAdmin, handle(async (req, res) => {
  validate(req.body, statusFields, ['status']);
  if (!idIsValid(req.params.id)) return reject(res, 'Inquiry not found', 404);
  const inquiry = await ContactInquiry.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
  if (!inquiry) return reject(res, 'Inquiry not found', 404);
  res.json(inquiry);
}));

module.exports = router;

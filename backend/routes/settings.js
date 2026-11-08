const router = require('express').Router();
const Setting = require('../models/setting.model');
const { requireAdmin } = require('../middleware/admin-auth');
const { isAdmin, reject, handle } = require('./route-helpers');

const publicKeys = ['hero_content', 'about_content', 'our_story_content', 'core_values', 'bim_content', 'team_members', 'contact_content'];
const adminKeys = ['notification_emails', 'email_preferences'];
const allKeys = [...publicKeys, ...adminKeys];
const visible = (key, req) => publicKeys.includes(key) || (adminKeys.includes(key) && isAdmin(req));
const asRow = row => ({ key: row.key, value: row.value });

router.get('/', handle(async (req, res) => {
  const keys = req.query.keys === undefined ? allKeys : typeof req.query.keys === 'string' ? req.query.keys.split(',') : [];
  if (keys.some(key => !allKeys.includes(key))) return reject(res, 'Invalid keys');
  res.json((await Setting.find({ key: { $in: keys.filter(key => visible(key, req)) } })).map(asRow));
}));

router.get('/:key', handle(async (req, res) => {
  if (!allKeys.includes(req.params.key)) return reject(res, 'Setting not found', 404);
  if (!visible(req.params.key, req)) return reject(res, 'Unauthorized', 401);
  const setting = await Setting.findOne({ key: req.params.key });
  if (!setting) return reject(res, 'Setting not found', 404);
  res.json(asRow(setting));
}));

router.put('/:key', requireAdmin, handle(async (req, res) => {
  const key = req.params.key;
  if (!allKeys.includes(key)) return reject(res, 'Invalid key');
  if (!req.body || Object.keys(req.body).length !== 1 || !Object.hasOwn(req.body, 'value') || req.body.value === null ||
      typeof req.body.value !== 'object' || JSON.stringify(req.body.value).length > 100000) return reject(res, 'Invalid value');
  if (key === 'notification_emails' && (Array.isArray(req.body.value) ||
      typeof req.body.value.enabled !== 'boolean' || !Array.isArray(req.body.value.emails) ||
      req.body.value.emails.length > 50 || req.body.value.emails.some(email => typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)))) return reject(res, 'Invalid notification emails');
  const setting = await Setting.findOneAndUpdate({ key }, { $set: { value: req.body.value } }, { upsert: true, new: true, runValidators: true });
  res.json(asRow(setting));
}));

module.exports = router;

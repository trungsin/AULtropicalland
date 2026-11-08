const router = require('express').Router();
const Service = require('../models/service.model');
const { validate, serviceFields } = require('../models/api-schema');
const { requireAdmin } = require('../middleware/admin-auth');
const { isAdmin, reject, handle, findById } = require('./route-helpers');

const includeAll = req => req.query.all === 'true' && isAdmin(req);

router.get('/', handle(async (req, res) => {
  res.json(await Service.find(includeAll(req) ? {} : { active: true }).sort({ display_order: 1, created_at: -1 }));
}));

router.get('/:id', handle(async (req, res) => {
  const service = await findById(Service, req.params.id);
  if (!service || (!service.active && !includeAll(req))) return reject(res, 'Service not found', 404);
  res.json(service);
}));

router.post('/', requireAdmin, handle(async (req, res) => {
  validate(req.body, serviceFields, ['title', 'subtitle', 'description']);
  res.status(201).json(await Service.create(req.body));
}));

router.put('/:id', requireAdmin, handle(async (req, res) => {
  const service = await findById(Service, req.params.id);
  if (!service) return reject(res, 'Service not found', 404);
  validate(req.body, serviceFields);
  service.set(req.body);
  await service.save();
  res.json(service);
}));

router.delete('/:id', requireAdmin, handle(async (req, res) => {
  const service = await findById(Service, req.params.id);
  if (!service) return reject(res, 'Service not found', 404);
  await Service.deleteOne({ _id: service.id });
  res.json({ success: true });
}));

module.exports = router;

const router = require('express').Router();
const Project = require('../models/project.model');
const { validate, projectFields } = require('../models/api-schema');
const { requireAdmin } = require('../middleware/admin-auth');
const { isAdmin, reject, handle, findById, deleteLocalUpload } = require('./route-helpers');

const includeAll = req => req.query.all === 'true' && isAdmin(req);

router.get('/', handle(async (req, res) => {
  const filter = includeAll(req) ? {} : { status: 'published' };
  if (req.query.featured !== undefined) {
    if (req.query.featured !== 'true' && req.query.featured !== 'false') return reject(res, 'Invalid featured');
    filter.featured = req.query.featured === 'true';
  }
  const limit = req.query.limit === undefined ? null : Number(req.query.limit);
  if (limit !== null && (!Number.isSafeInteger(limit) || limit < 1 || limit > 1000)) return reject(res, 'Invalid limit');
  let query = Project.find(filter).sort({ display_order: 1, created_at: -1 });
  if (limit !== null) query = query.limit(limit);
  res.json(await query);
}));

router.get('/:id', handle(async (req, res) => {
  const project = await findById(Project, req.params.id);
  if (!project || (project.status !== 'published' && !includeAll(req))) return reject(res, 'Project not found', 404);
  res.json(project);
}));

router.post('/', requireAdmin, handle(async (req, res) => {
  validate(req.body, projectFields, ['title', 'category', 'year', 'image_url']);
  res.status(201).json(await Project.create(req.body));
}));

router.put('/:id', requireAdmin, handle(async (req, res) => {
  const project = await findById(Project, req.params.id);
  if (!project) return reject(res, 'Project not found', 404);
  validate(req.body, projectFields);
  project.set(req.body);
  await project.save();
  res.json(project);
}));

router.delete('/:id', requireAdmin, handle(async (req, res) => {
  const project = await findById(Project, req.params.id);
  if (!project) return reject(res, 'Project not found', 404);
  await Project.deleteOne({ _id: project.id });
  await Promise.all([...new Set([project.image_url, ...project.gallery_images])].map(deleteLocalUpload));
  res.json({ success: true });
}));

module.exports = router;

const router = require('express').Router();
const Post = require('../models/post.model');
const Project = require('../models/project.model');
const { validate, postFields, idIsValid } = require('../models/api-schema');
const { requireAdmin } = require('../middleware/admin-auth');
const { isAdmin, reject, handle, deleteLocalUpload } = require('./route-helpers');

const includeAll = req => req.query.all === 'true' && isAdmin(req);
const slugify = title => title.trim().toLowerCase().replace(/đ/g, 'd').normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'post';

async function postInput(body, required = []) {
  validate(body, postFields, required);
  if (body.project_id && !await Project.exists({ _id: body.project_id })) throw new Error('Invalid project_id');
  return body.project_id === '' ? { ...body, project_id: null } : body;
}

async function findPost(idOrSlug, filter = {}) {
  if (idIsValid(idOrSlug)) {
    const byId = await Post.findOne({ _id: idOrSlug, ...filter });
    if (byId) return byId;
  }
  return Post.findOne({ slug: idOrSlug, ...filter });
}

router.get('/', handle(async (req, res) => {
  const filter = includeAll(req) ? {} : { status: 'published' };
  if (req.query.category !== undefined) {
    if (!postFields.category.values.includes(req.query.category)) return reject(res, 'Invalid category');
    filter.category = req.query.category;
  }
  if (req.query.project_id !== undefined) {
    if (!idIsValid(req.query.project_id)) return reject(res, 'Invalid project_id');
    filter.project_id = req.query.project_id;
  }
  const limit = req.query.limit === undefined ? null : Number(req.query.limit);
  if (limit !== null && (!Number.isSafeInteger(limit) || limit < 1 || limit > 1000)) return reject(res, 'Invalid limit');
  let query = Post.find(filter).sort({ published_at: -1, _id: -1 });
  if (limit !== null) query = query.limit(limit);
  res.json(await query);
}));

router.get('/:idOrSlug', handle(async (req, res) => {
  const post = await findPost(req.params.idOrSlug, includeAll(req) ? {} : { status: 'published' });
  if (!post) return reject(res, 'Post not found', 404);
  res.json(post);
}));

router.post('/', requireAdmin, handle(async (req, res) => {
  const input = await postInput(req.body, ['title', 'category', 'content']);
  const base = slugify(input.title);
  await Post.init(); // Ensure the unique slug index exists before resolving concurrent collisions.
  for (let suffix = 1; ; suffix++) {
    const slug = suffix === 1 ? base : `${base}-${suffix}`;
    try {
      return res.status(201).json(await Post.create({ ...input, slug }));
    } catch (error) {
      if (error.code !== 11000 || !error.keyPattern?.slug) throw error;
    }
  }
}));

router.put('/:idOrSlug', requireAdmin, handle(async (req, res) => {
  const post = await findPost(req.params.idOrSlug);
  if (!post) return reject(res, 'Post not found', 404);
  post.set(await postInput(req.body));
  await post.save();
  res.json(post);
}));

router.delete('/:idOrSlug', requireAdmin, handle(async (req, res) => {
  const post = await findPost(req.params.idOrSlug);
  if (!post) return reject(res, 'Post not found', 404);
  await Post.deleteOne({ _id: post.id });
  await Promise.all([...new Set([post.cover_image, ...post.gallery_images])].map(deleteLocalUpload));
  res.json({ success: true });
}));

module.exports = router;

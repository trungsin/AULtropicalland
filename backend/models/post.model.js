const mongoose = require('mongoose');
const { options } = require('./api-schema');

const postSchema = new mongoose.Schema({
  title: { type: String, required: true, maxlength: 200 },
  slug: { type: String, required: true, unique: true },
  category: { type: String, required: true, enum: ['construction', 'news', 'company'] },
  excerpt: { type: String, maxlength: 500, default: '' },
  content: { type: String, required: true, maxlength: 50000 },
  cover_image: { type: String, maxlength: 2048, default: '' },
  gallery_images: { type: [String], default: [] },
  project_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', default: null },
  status: { type: String, enum: ['draft', 'published'], default: 'published' },
  published_at: { type: Date, default: Date.now },
}, options);

module.exports = mongoose.model('Post', postSchema);

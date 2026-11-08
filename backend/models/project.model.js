const mongoose = require('mongoose');
const { options } = require('./api-schema');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, maxlength: 200 },
  subtitle: { type: String, maxlength: 200, default: '' },
  category: { type: String, required: true, enum: ['Architecture', 'Urban Planning', 'Landscape'] },
  year: { type: String, required: true, maxlength: 20 },
  description: { type: String, maxlength: 10000, default: '' },
  details: { type: String, maxlength: 30000, default: '' },
  client: { type: String, maxlength: 200, default: '' },
  location: { type: String, maxlength: 300, default: '' },
  area: { type: String, maxlength: 100, default: '' },
  project_size: { type: String, maxlength: 100, default: '' },
  construction_cost: { type: String, maxlength: 100, default: '' },
  completion_date: { type: String, maxlength: 100, default: '' },
  architect: { type: String, maxlength: 200, default: '' },
  contractor: { type: String, maxlength: 200, default: '' },
  status: { type: String, enum: ['draft', 'published'], default: 'published' },
  featured: { type: Boolean, default: false },
  display_order: { type: Number, default: 0 },
  image_url: { type: String, required: true, maxlength: 2048 },
  gallery_images: { type: [String], default: [] },
}, options);

module.exports = mongoose.model('Project', projectSchema);

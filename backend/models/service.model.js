const mongoose = require('mongoose');
const { options } = require('./api-schema');

const serviceSchema = new mongoose.Schema({
  title: { type: String, required: true, maxlength: 200 },
  subtitle: { type: String, required: true, maxlength: 200 },
  description: { type: String, required: true, maxlength: 10000 },
  features: { type: [String], default: [] },
  icon: { type: String, default: 'Building2', maxlength: 100 },
  display_order: { type: Number, default: 0 },
  active: { type: Boolean, default: true },
}, options);

module.exports = mongoose.model('Service', serviceSchema);

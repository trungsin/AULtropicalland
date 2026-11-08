const mongoose = require('mongoose');
const { options } = require('./api-schema');

const inquirySchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: 200 },
  email: { type: String, required: true, maxlength: 254 },
  phone: { type: String, maxlength: 40, default: '' },
  project_type: { type: String, required: true, maxlength: 200 },
  budget_range: { type: String, required: true, maxlength: 200 },
  timeline: { type: String, required: true, maxlength: 200 },
  message: { type: String, required: true, maxlength: 10000 },
  status: { type: String, enum: ['new', 'contacted', 'in_progress', 'completed'], default: 'new' },
}, options);

module.exports = mongoose.model('ContactInquiry', inquirySchema);

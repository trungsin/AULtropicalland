const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  value: { type: String, required: true },
}, {
  timestamps: true,
});

const Content = mongoose.model('Content', contentSchema);

module.exports = Content;

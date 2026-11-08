const mongoose = require('mongoose');

const timestamps = { createdAt: 'created_at', updatedAt: 'updated_at' };
const json = {
  transform(_doc, value) {
    value.id = String(value._id);
    delete value._id;
    delete value.__v;
    return value;
  },
};
const options = { timestamps, toJSON: json };

function idIsValid(id) {
  return mongoose.isValidObjectId(id);
}

function validate(input, fields, required = []) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Invalid request body');
  for (const [key, value] of Object.entries(input)) {
    const rule = fields[key];
    if (!rule) throw new Error(`Unknown field: ${key}`);
    if (rule.kind === 'string') {
      if (typeof value !== 'string' || value.length > rule.max || (rule.required && !value.trim())) throw new Error(`Invalid ${key}`);
    } else if (rule.kind === 'enum') {
      if (!rule.values.includes(value)) throw new Error(`Invalid ${key}`);
    } else if (rule.kind === 'boolean') {
      if (typeof value !== 'boolean') throw new Error(`Invalid ${key}`);
    } else if (rule.kind === 'integer') {
      if (!Number.isSafeInteger(value) || value < -100000 || value > 100000) throw new Error(`Invalid ${key}`);
    } else if (rule.kind === 'array') {
      if (!Array.isArray(value) || value.length > 50 || value.some(item => typeof item !== 'string' || item.length > 2048)) throw new Error(`Invalid ${key}`);
    } else if (rule.kind === 'date') {
      if (typeof value !== 'string' ||
          !/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2}))?$/.test(value) ||
          !Number.isFinite(Date.parse(value)) ||
          new Date(`${value.slice(0, 10)}T00:00:00.000Z`).toISOString().slice(0, 10) !== value.slice(0, 10)) {
        throw new Error(`Invalid ${key}`);
      }
    } else if (rule.kind === 'projectId') {
      if (value !== null && value !== '' && (typeof value !== 'string' || !idIsValid(value))) throw new Error(`Invalid ${key}`);
    }
  }
  for (const key of required) {
    if (input[key] === undefined || typeof input[key] !== 'string' || !input[key].trim()) throw new Error(`Missing ${key}`);
  }
  return input;
}

const string = (max = 5000, required = false) => ({ kind: 'string', max, required });
const enumeration = values => ({ kind: 'enum', values });
const projectFields = {
  title: string(200, true), subtitle: string(200), category: enumeration(['Architecture', 'Urban Planning', 'Landscape']),
  year: string(20, true), description: string(10000), details: string(30000), client: string(200),
  location: string(300), area: string(100), project_size: string(100), construction_cost: string(100),
  completion_date: string(100), architect: string(200), contractor: string(200),
  status: enumeration(['draft', 'published']), featured: { kind: 'boolean' }, display_order: { kind: 'integer' },
  image_url: string(2048, true), gallery_images: { kind: 'array' },
};
const postFields = {
  title: string(200, true), category: enumeration(['construction', 'news', 'company']),
  excerpt: string(500), content: string(50000, true), cover_image: string(2048),
  gallery_images: { kind: 'array' }, project_id: { kind: 'projectId' },
  status: enumeration(['draft', 'published']), published_at: { kind: 'date' },
};
const serviceFields = {
  title: string(200, true), subtitle: string(200, true), description: string(10000, true),
  features: { kind: 'array' }, icon: string(100), display_order: { kind: 'integer' }, active: { kind: 'boolean' },
};

module.exports = { options, idIsValid, validate, projectFields, postFields, serviceFields, string, enumeration };

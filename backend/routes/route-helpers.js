const path = require('path');
const fs = require('fs/promises');
const { verifyToken } = require('../middleware/admin-auth');
const { idIsValid } = require('../models/api-schema');

const isAdmin = req => {
  const authorization = req.get('authorization') || '';
  return authorization.startsWith('Bearer ') && verifyToken(authorization.slice(7));
};
const reject = (res, message, status = 400) => res.status(status).json({ error: message });
const handle = fn => (req, res, next) => Promise.resolve(fn(req, res)).catch(next);
const findById = async (Model, id) => idIsValid(id) ? Model.findById(id) : null;

// Accept only canonical, generated upload paths; never resolve a client-supplied filesystem path.
const uploadPath = url => {
  if (typeof url !== 'string') return null;
  const match = /^\/uploads\/(project-images|team-images|post-images)\/([0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})\.(jpg|png|webp|gif)$/.exec(url);
  return match ? path.join(process.env.UPLOAD_DIR || '/data/uploads', match[1], `${match[2]}.${match[3]}`) : null;
};
const deleteLocalUpload = async url => {
  const filename = uploadPath(url);
  if (filename) await fs.unlink(filename).catch(error => { if (error.code !== 'ENOENT') throw error; });
};

module.exports = { isAdmin, reject, handle, findById, uploadPath, deleteLocalUpload };

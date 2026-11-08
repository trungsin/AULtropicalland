const router = require('express').Router();
const crypto = require('crypto');
const fs = require('fs/promises');
const path = require('path');
const multer = require('multer');
const { requireAdmin } = require('../middleware/admin-auth');
const { reject, handle, uploadPath, deleteLocalUpload } = require('./route-helpers');

const allowed = { 'image/jpeg': ['jpg', 'jpeg'], 'image/png': ['png'], 'image/webp': ['webp'], 'image/gif': ['gif'] };
const signatures = {
  jpg: bytes => bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff,
  png: bytes => bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
  gif: bytes => bytes.subarray(0, 6).toString() === 'GIF87a' || bytes.subarray(0, 6).toString() === 'GIF89a',
  webp: bytes => bytes.subarray(0, 4).toString() === 'RIFF' && bytes.subarray(8, 12).toString() === 'WEBP',
};
const storage = multer.diskStorage({
  destination(req, _file, callback) {
    if (!['project-images', 'team-images', 'post-images'].includes(req.query.bucket)) return callback(new Error('Invalid bucket'));
    const folder = path.join(process.env.UPLOAD_DIR || '/data/uploads', req.query.bucket);
    fs.mkdir(folder, { recursive: true }).then(() => callback(null, folder), callback);
  },
  filename(_req, file, callback) {
    const ext = path.extname(file.originalname).slice(1).toLowerCase();
    if (!allowed[file.mimetype]?.includes(ext)) return callback(new Error('Invalid file type'));
    callback(null, `${crypto.randomUUID()}.${ext === 'jpeg' ? 'jpg' : ext}`);
  },
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024, files: 1 } }).single('file');

router.post('/', requireAdmin, (req, res, next) => upload(req, res, async error => {
  if (error) return reject(res, error.message, error.code === 'LIMIT_FILE_SIZE' ? 413 : 400);
  if (!req.file) return reject(res, 'Missing file');
  try {
    const handle = await fs.open(req.file.path, 'r');
    const bytes = Buffer.alloc(12);
    await handle.read(bytes, 0, 12, 0);
    await handle.close();
    const extension = path.extname(req.file.filename).slice(1);
    if (!signatures[extension]?.(bytes)) {
      await fs.unlink(req.file.path);
      return reject(res, 'Invalid file contents');
    }
    res.status(201).json({ url: `/uploads/${req.query.bucket}/${req.file.filename}` });
  } catch (readError) {
    next(readError);
  }
}));

router.delete('/', requireAdmin, handle(async (req, res) => {
  if (!uploadPath(req.body?.url)) return reject(res, 'Invalid upload URL');
  await deleteLocalUpload(req.body.url);
  res.json({ success: true });
}));

module.exports = router;

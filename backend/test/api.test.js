const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');

const uri = process.env.TEST_MONGO_URI;
if (!uri) {
  test('integration tests require TEST_MONGO_URI', { skip: true }, () => {});
} else {
  process.env.ADMIN_EMAIL = 'admin@example.com';
  process.env.ADMIN_PASSWORD = 'test-password';
  process.env.ADMIN_TOKEN_SECRET = 'a'.repeat(64);
  const uploadDir = path.join(os.tmpdir(), `aul-uploads-test-${process.pid}`);
  process.env.UPLOAD_DIR = uploadDir;
  const app = require('../server');
  test('API contract', async () => {
    await mongoose.connect(uri);
    const server = app.listen(0);
    const base = `http://127.0.0.1:${server.address().port}`;
    async function request(route, method = 'GET', body, token, headers = {}) {
      const response = await fetch(base + route, { method, headers: {
        ...(!body || body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}), ...headers,
      }, body: body instanceof FormData ? body : body === undefined ? undefined : JSON.stringify(body) });
      return { status: response.status, data: await response.json() };
    }
    try {
      assert.equal((await request('/auth/signup', 'POST', {})).status, 403);
      assert.equal((await request('/auth/login', 'POST', { email: 'no@example.com', password: 'test-password' })).status, 401);
      const login = await request('/auth/login', 'POST', { email: 'admin@example.com', password: 'test-password' });
      assert.equal(login.status, 200);
      const token = login.data.token;
      assert.deepEqual((await request('/auth/me', 'GET', undefined, token)).data, { email: 'admin@example.com' });
      assert.equal((await request('/auth/me')).status, 401);

      assert.equal((await request('/projects', 'POST', { title: 'bad' }, token)).status, 400);
      const project = (await request('/projects', 'POST', { title: 'Draft', category: 'Architecture', year: '2026', image_url: '/uploads/project-images/test.jpg', status: 'draft' }, token));
      assert.equal(project.status, 201);
      assert.equal(project.data._id, undefined);
      const id = project.data.id;
      assert.deepEqual((await request('/projects')).data, []);
      assert.equal((await request(`/projects/${id}`)).status, 404);
      assert.equal((await request('/projects', 'GET', undefined, token)).data.length, 0);
      assert.equal((await request(`/projects/${id}`, 'GET', undefined, token)).status, 404);
      assert.equal((await request('/projects?all=true', 'GET', undefined, token)).data.length, 1);
      assert.equal((await request(`/projects/${id}?all=true`, 'GET', undefined, token)).status, 200);
      assert.equal((await request(`/projects/${id}?all=true`)).status, 404);
      assert.equal((await request(`/projects/${id}`, 'PUT', { status: 'invalid' }, token)).status, 400);
      assert.equal((await request(`/projects/${id}`, 'PUT', { status: 'published', featured: true }, token)).status, 200);
      assert.equal((await request('/projects?featured=true&limit=1')).data.length, 1);
      assert.equal((await request('/projects?limit=oops')).status, 400);

      const postInput = { title: 'Đường phố Hà Nội', category: 'construction', content: 'Construction update',
        project_id: id, published_at: '2026-01-01T00:00:00.000Z' };
      assert.equal((await request('/posts', 'POST', postInput)).status, 401);
      assert.equal((await request('/posts', 'POST', { ...postInput, category: 'invalid' }, token)).status, 400);
      assert.equal((await request('/posts', 'POST', { ...postInput, content: '' }, token)).status, 400);
      assert.equal((await request('/posts', 'POST', { ...postInput, title: 'x'.repeat(201) }, token)).status, 400);
      assert.equal((await request('/posts', 'POST', { ...postInput, excerpt: 'x'.repeat(501) }, token)).status, 400);
      assert.equal((await request('/posts', 'POST', { ...postInput, gallery_images: [42] }, token)).status, 400);
      assert.equal((await request('/posts', 'POST', { ...postInput, published_at: 'not a date' }, token)).status, 400);
      assert.equal((await request('/posts', 'POST', { ...postInput, published_at: '2026-02-30' }, token)).status, 400);
      assert.equal((await request('/posts', 'POST', { ...postInput, project_id: 'invalid' }, token)).status, 400);
      assert.equal((await request('/posts', 'POST', { ...postInput, project_id: new mongoose.Types.ObjectId().toString() }, token)).status, 400);
      assert.equal((await request('/posts', 'POST', { ...postInput, slug: 'manual' }, token)).status, 400);
      assert.equal((await request('/posts', 'POST', { ...postInput, created_at: '2026-01-01' }, token)).status, 400);
      const firstPost = await request('/posts', 'POST', { ...postInput, status: 'draft' }, token);
      assert.equal(firstPost.status, 201);
      assert.equal(firstPost.data.slug, 'duong-pho-ha-noi');
      assert.equal(firstPost.data.project_id, id);
      assert.deepEqual(firstPost.data.gallery_images, []);
      assert.ok(firstPost.data.created_at && firstPost.data.updated_at);
      const secondPost = await request('/posts', 'POST', { ...postInput, project_id: '', category: 'news',
        published_at: '2026-02-01T00:00:00.000Z' }, token);
      assert.equal(secondPost.status, 201);
      assert.equal(secondPost.data.slug, 'duong-pho-ha-noi-2');
      assert.equal(secondPost.data.project_id, null);
      const thirdPost = await request('/posts', 'POST', { ...postInput, project_id: null }, token);
      assert.equal(thirdPost.status, 201);
      assert.equal(thirdPost.data.slug, 'duong-pho-ha-noi-3');
      assert.equal(thirdPost.data.project_id, null);
      assert.deepEqual((await request('/posts?category=construction&project_id=' + id)).data.map(post => post.id), []);
      assert.deepEqual((await request('/posts')).data.map(post => post.id), [secondPost.data.id, thirdPost.data.id]);
      assert.deepEqual((await request('/posts?limit=1')).data.map(post => post.id), [secondPost.data.id]);
      assert.deepEqual((await request('/posts?category=news')).data.map(post => post.id), [secondPost.data.id]);
      assert.deepEqual((await request('/posts?all=true')).data.map(post => post.id), [secondPost.data.id, thirdPost.data.id]);
      assert.deepEqual((await request('/posts?all=true', 'GET', undefined, token)).data.map(post => post.id),
        [secondPost.data.id, thirdPost.data.id, firstPost.data.id]);
      assert.deepEqual((await request(`/posts?all=true&project_id=${id}`, 'GET', undefined, token)).data.map(post => post.id),
        [firstPost.data.id]);
      assert.equal((await request('/posts?category=unknown')).status, 400);
      assert.equal((await request('/posts?project_id=invalid')).status, 400);
      assert.equal((await request('/posts?limit=0')).status, 400);
      assert.equal((await request(`/posts/${firstPost.data.slug}`)).status, 404);
      assert.equal((await request(`/posts/${firstPost.data.id}?all=true`)).status, 404);
      assert.equal((await request(`/posts/${firstPost.data.slug}?all=true`, 'GET', undefined, token)).status, 200);
      assert.equal((await request(`/posts/${secondPost.data.slug}`)).data.id, secondPost.data.id);
      assert.equal((await request(`/posts/${firstPost.data.id}`, 'PUT', { status: 'published' })).status, 401);
      assert.equal((await request(`/posts/${firstPost.data.id}`, 'PUT', { slug: 'changed' }, token)).status, 400);
      assert.equal((await request(`/posts/${firstPost.data.id}`, 'PUT', { project_id: 'invalid' }, token)).status, 400);
      assert.equal((await request(`/posts/${firstPost.data.id}`, 'PUT', { status: 'published' }, token)).status, 200);
      assert.deepEqual((await request(`/posts?project_id=${id}`)).data.map(post => post.id), [firstPost.data.id]);
      const updatedPost = await request(`/posts/${firstPost.data.id}`, 'PUT',
        { title: 'Another title', status: 'published', project_id: null }, token);
      assert.equal(updatedPost.status, 200);
      assert.equal(updatedPost.data.slug, firstPost.data.slug);
      assert.equal(updatedPost.data.project_id, null);
      assert.equal((await request(`/posts/${firstPost.data.slug}`)).data.title, 'Another title');
      assert.equal((await request(`/posts/${firstPost.data.id}`, 'DELETE')).status, 401);
      const defaultPost = await request('/posts', 'POST', { title: 'Công ty', category: 'company', content: 'Announcement' }, token);
      assert.equal(defaultPost.status, 201);
      assert.equal(defaultPost.data.slug, 'cong-ty');
      assert.equal(defaultPost.data.status, 'published');
      assert.equal(defaultPost.data.project_id, null);
      assert.ok(Number.isFinite(Date.parse(defaultPost.data.published_at)));
      assert.equal((await request(`/posts/${defaultPost.data.id}`)).status, 200);

      const service = await request('/services', 'POST', { title: 'Architect', subtitle: 'Architecture', description: 'Design', active: false }, token);
      assert.equal(service.status, 201);
      assert.deepEqual((await request('/services')).data, []);
      assert.equal((await request('/services', 'GET', undefined, token)).data.length, 0);
      assert.equal((await request(`/services/${service.data.id}`, 'GET', undefined, token)).status, 404);
      assert.equal((await request('/services?all=true', 'GET', undefined, token)).data.length, 1);
      assert.equal((await request(`/services/${service.data.id}?all=true`, 'GET', undefined, token)).status, 200);
      assert.equal((await request(`/services/${service.data.id}`, 'PUT', { active: true }, token)).status, 200);
      assert.equal((await request('/services')).data.length, 1);
      assert.equal((await request('/services', 'POST', { title: 'Invalid', subtitle: 'Missing description' }, token)).status, 400);

      assert.equal((await request('/settings/notification_emails', 'PUT', { value: { enabled: false, emails: [] } }, token)).status, 200);
      assert.equal((await request('/settings/notification_emails')).status, 401);
      assert.deepEqual((await request('/settings')).data, []);
      assert.equal((await request('/settings/hero_content', 'PUT', { value: { title: 'Hello' } }, token)).status, 200);
      assert.equal((await request('/settings?keys=hero_content,notification_emails')).data.length, 1);
      assert.equal((await request('/settings?keys=hero_content,notification_emails', 'GET', undefined, token)).data.length, 2);
      assert.equal((await request('/settings/hero_content', 'PUT', { value: null }, token)).status, 400);

      const inquiry = { name: 'Visitor', email: 'visitor@example.com', projectType: 'Building', budget: '100', timeline: 'soon', message: 'Interested' };
      assert.equal((await request('/contact-inquiries', 'POST', { ...inquiry, email: 'bad' })).status, 400);
      const burst = await Promise.all(Array.from({ length: 8 }, () => request('/contact-inquiries', 'POST', inquiry, undefined, { 'X-Real-IP': '198.51.100.8' })));
      const created = burst.filter(item => item.status === 201);
      assert.equal(created.length, 5);
      assert.equal(burst.filter(item => item.status === 429).length, 3);
      assert.equal((await request('/contact-inquiries')).status, 401);
      assert.equal((await request('/contact-inquiries', 'GET', undefined, token)).data.length, 5);
      assert.equal((await request(`/contact-inquiries/${created[0].data.id}`, 'PATCH', { status: 'contacted' }, token)).data.status, 'contacted');
      assert.equal((await request(`/contact-inquiries/${created[0].data.id}`, 'PATCH', { status: 'invalid' }, token)).status, 400);

      const form = new FormData();
      form.append('file', new Blob(['GIF89a'], { type: 'image/gif' }), 'sample.gif');
      assert.equal((await request('/uploads?bucket=team-images', 'POST', form)).status, 401);
      const upload = await request('/uploads?bucket=team-images', 'POST', form, token);
      assert.equal(upload.status, 201);
      assert.match(upload.data.url, /^\/uploads\/team-images\/[\w-]+\.gif$/);
      assert.equal((await request('/uploads', 'DELETE', { url: '/uploads/../server.js' }, token)).status, 400);
      assert.equal((await request('/uploads', 'DELETE', { url: upload.data.url }, token)).status, 200);
      assert.equal((await request('/uploads', 'DELETE', { url: '/uploads/post-images/../server.js' }, token)).status, 400);
      const postCoverForm = new FormData();
      postCoverForm.append('file', new Blob(['GIF89a'], { type: 'image/gif' }), 'cover.gif');
      const postCover = await request('/uploads?bucket=post-images', 'POST', postCoverForm, token);
      assert.equal(postCover.status, 201);
      const postGalleryForm = new FormData();
      postGalleryForm.append('file', new Blob(['GIF89a'], { type: 'image/gif' }), 'gallery.gif');
      const postGallery = await request('/uploads?bucket=post-images', 'POST', postGalleryForm, token);
      assert.equal(postGallery.status, 201);
      assert.match(postCover.data.url, /^\/uploads\/post-images\/[0-9a-f-]+\.gif$/);
      assert.equal((await request(`/posts/${secondPost.data.id}`, 'PUT',
        { cover_image: postCover.data.url, gallery_images: [postGallery.data.url, postCover.data.url] }, token)).status, 200);
      const coverFile = path.join(uploadDir, 'post-images', path.basename(postCover.data.url));
      const galleryFile = path.join(uploadDir, 'post-images', path.basename(postGallery.data.url));
      await fs.access(coverFile);
      await fs.access(galleryFile);
      assert.equal((await request(`/posts/${secondPost.data.id}`, 'DELETE', undefined, token)).status, 200);
      await assert.rejects(fs.access(coverFile), { code: 'ENOENT' });
      await assert.rejects(fs.access(galleryFile), { code: 'ENOENT' });
      assert.equal((await request(`/posts/${secondPost.data.slug}`)).status, 404);
      const spoofed = new FormData();
      spoofed.append('file', new Blob(['not-a-gif'], { type: 'image/gif' }), 'spoofed.gif');
      assert.equal((await request('/uploads?bucket=project-images', 'POST', spoofed, token)).status, 400);
      const wrong = new FormData();
      const tooBig = new FormData();
      tooBig.append('file', new Blob([new Uint8Array(10 * 1024 * 1024 + 1)], { type: 'image/gif' }), 'large.gif');
      assert.equal((await request('/uploads?bucket=project-images', 'POST', tooBig, token)).status, 413);
      assert.equal((await request(`/projects/${id}`, 'DELETE', undefined, token)).status, 200);
      assert.equal((await request(`/services/${service.data.id}`, 'DELETE', undefined, token)).status, 200);
    } finally {
      await mongoose.connection.dropDatabase();
      await mongoose.disconnect();
      await fs.rm(uploadDir, { recursive: true, force: true });
      await new Promise(resolve => server.close(resolve));
    }
  });
}

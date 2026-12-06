const { after, before, beforeEach, test } = require('node:test');
const assert = require('node:assert/strict');
const { createHash, randomBytes, scryptSync } = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const root = path.resolve(__dirname, '..');
const ownerToken = 'week14-owner-session';
const memberToken = 'week14-member-session';
const passphrase = 'Week14Acceptance2026!';
const salt = randomBytes(16).toString('hex');
const passwordHash = scryptSync(passphrase, salt, 64).toString('hex');
let tempDir;
let dbFile;
let handleApi;
let originalDbFile;
let originalDatabaseUrl;
let originalAdminEmails;
let ownerId;
let memberId;

function connect() { return new DatabaseSync(dbFile); }

function addUser(db, name, email, role) {
  const result = db.prepare('INSERT INTO users(full_name,email,password_hash,major,faculty,bio,role,created_at) VALUES(?,?,?,?,?,?,?,?)')
    .run(name, email, `${salt}:${passwordHash}`, 'Information Systems', 'School of Business', '', role, new Date().toISOString());
  return Number(result.lastInsertRowid);
}

function addSession(db, userId, token) {
  db.prepare('INSERT INTO sessions(token_hash,user_id,created_at,expires_at) VALUES(?,?,?,?)')
    .run(createHash('sha256').update(token).digest('hex'), userId, new Date().toISOString(), '2099-01-01T00:00:00.000Z');
}

function resetDatabase() {
  const db = connect();
  try {
    db.exec('PRAGMA foreign_keys = ON; DELETE FROM users; DELETE FROM sqlite_sequence;');
    ownerId = addUser(db, 'Casey Morgan', 'casey@week14.test', 'admin');
    memberId = addUser(db, 'Jordan Lee', 'jordan@week14.test', 'student');
    addSession(db, ownerId, ownerToken);
    addSession(db, memberId, memberToken);
  } finally { db.close(); }
}

async function request(pathname, { method = 'GET', actor = 'owner', body } = {}) {
  const token = actor === 'member' ? memberToken : ownerToken;
  const req = { method, url: '/api/' + pathname, headers: { host: 'localhost', cookie: `sid=${token}` }, body };
  let status = 200;
  let headers = {};
  let payload = Buffer.alloc(0);
  const res = {
    writeHead(code, values = {}) { status = code; headers = { ...headers, ...values }; },
    setHeader(name, value) { headers[name] = value; },
    end(value = '') { payload = Buffer.isBuffer(value) ? value : Buffer.from(String(value)); },
    status(code) { status = code; return this; },
    send(value = '') { payload = Buffer.isBuffer(value) ? value : Buffer.from(String(value)); },
  };
  await handleApi(req, res);
  return {
    status,
    headers: { get(name) { return headers[name] || headers[name.toLowerCase()] || Object.entries(headers).find(([key]) => key.toLowerCase() === name.toLowerCase())?.[1] || null; } },
    async json() { return JSON.parse(payload.toString('utf8')); },
    async arrayBuffer() { return payload.buffer.slice(payload.byteOffset, payload.byteOffset + payload.byteLength); },
  };
}

function query(statement, ...args) {
  const db = connect();
  try { return db.prepare(statement).all(...args); } finally { db.close(); }
}

function insertPost(userId, content) {
  const db = connect();
  try {
    const result = db.prepare('INSERT INTO posts(user_id,content,created_at,updated_at) VALUES(?,?,?,?)')
      .run(userId, content, new Date().toISOString(), new Date().toISOString());
    return Number(result.lastInsertRowid);
  } finally { db.close(); }
}

before(async () => {
  tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'bis-week14-'));
  dbFile = path.join(tempDir, 'week14.sqlite');
  const db = new DatabaseSync(dbFile);
  try { db.exec('PRAGMA foreign_keys = ON;'); db.exec(fs.readFileSync(path.join(root, 'database/schema.sql'), 'utf8')); }
  finally { db.close(); }
  originalDbFile = process.env.DB_FILE;
  originalDatabaseUrl = process.env.DATABASE_URL;
  originalAdminEmails = process.env.ADMIN_EMAILS;
  process.env.DB_FILE = dbFile;
  process.env.DATABASE_URL = '';
  process.env.ADMIN_EMAILS = 'casey@week14.test';
  handleApi = require('../server').handleApi;
  resetDatabase();
  await request('health', { actor: 'none' });
});

beforeEach(resetDatabase);

after(async () => {
  // Windows cannot delete the folder while the server still holds the SQLite file open.
  require('../server').closeDatabase();
  if (tempDir) fs.rmSync(tempDir, { recursive: true, force: true });
  if (originalDbFile === undefined) delete process.env.DB_FILE;
  else process.env.DB_FILE = originalDbFile;
  if (originalDatabaseUrl === undefined) delete process.env.DATABASE_URL;
  else process.env.DATABASE_URL = originalDatabaseUrl;
  if (originalAdminEmails === undefined) delete process.env.ADMIN_EMAILS;
  else process.env.ADMIN_EMAILS = originalAdminEmails;
});

test('post photos persist and are served as image bytes', async () => {
  const imageData = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/Lx0AAAAASUVORK5CYII=';
  const created = await request('posts', { method: 'POST', body: { content: 'Photo from campus', image_data: imageData, image_alt: 'A one pixel test image' } });
  assert.equal(created.status, 201);
  const postId = (await created.json()).post_id;
  const postResponse = await request(`posts/${postId}`);
  assert.equal(postResponse.status, 200);
  assert.equal((await postResponse.json()).post.has_image, true);
  const imageResponse = await request(`posts/${postId}/image`);
  assert.equal(imageResponse.status, 200);
  assert.equal(imageResponse.headers.get('content-type'), 'image/png');
  assert.deepEqual(Buffer.from(await imageResponse.arrayBuffer()).subarray(0, 8), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  assert.equal((await request(`posts/${postId}`, { method: 'DELETE', actor: 'member' })).status, 403);
  assert.equal((await request(`posts/${postId}`, { method: 'DELETE' })).status, 200);
  assert.equal((await request(`posts/${postId}`)).status, 404);
});

test('study session cancellation stays with its host', async () => {
  const created = await request('events', { method: 'POST', body: {
    kind: 'study', title: 'Database study group', description: '', location: 'Library',
    starts_at: new Date(Date.now() + 86400000).toISOString(), capacity: 4,
  } });
  assert.equal(created.status, 201);
  const eventId = (await created.json()).event_id;
  const memberCancel = await request(`events/${eventId}`, { method: 'DELETE', actor: 'member' });
  assert.equal(memberCancel.status, 403);
  const hostCancel = await request(`events/${eventId}`, { method: 'DELETE' });
  assert.equal(hostCancel.status, 200);
  assert.equal(query('SELECT event_id FROM events WHERE event_id=?', eventId).length, 0);
});

test('comments create a persistent notification and read-all clears its unread count', async () => {
  const postId = insertPost(ownerId, 'Please share notes for the next class.');
  const response = await request(`posts/${postId}/comments`, { method: 'POST', actor: 'member', body: { content: 'I can share mine.' } });
  assert.equal(response.status, 201);
  const notifications = await request('notifications');
  const result = await notifications.json();
  assert.equal(result.unread_count, 1);
  assert.equal(result.notifications[0].kind, 'comment');
  assert.equal(Number(result.notifications[0].actor_id), memberId);
  const read = await request('notifications/read-all', { method: 'POST' });
  assert.equal(read.status, 200);
  const summary = await request('notifications?summary=1');
  assert.equal((await summary.json()).unread_count, 0);
});

test('admin panel reports, member search, overview, and capacity endpoints work', async () => {
  const postId = insertPost(ownerId, 'A post that needs a review.');
  const reportResponse = await request(`posts/${postId}/report`, { method: 'POST', actor: 'member', body: { reason: 'Needs review' } });
  assert.equal(reportResponse.status, 201);
  assert.equal((await request('admin/reports', { actor: 'member' })).status, 403);
  const overview = await (await request('admin/overview')).json();
  assert.deepEqual(overview, { users: 2, posts: 1, events: 0, open_reports: 1 });
  const reports = await (await request('admin/reports')).json();
  assert.equal(reports.reports.length, 1);
  const reportId = reports.reports[0].report_id;
  assert.equal((await request(`admin/reports/${reportId}/resolve`, { method: 'POST' })).status, 200);
  assert.equal((await (await request('admin/reports')).json()).reports.length, 0);
  const members = await (await request('admin/users?q=Jordan')).json();
  assert.equal(members.users[0].email, 'jordan@week14.test');
  const settings = await request('admin/settings', { method: 'PUT', body: { max_users: 3 } });
  assert.equal((await settings.json()).max_users, 3);
});

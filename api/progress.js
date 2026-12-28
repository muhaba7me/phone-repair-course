// Keeps one learner's progress in Neon Postgres.
// The learner's private code is the only key, and only its hash is stored.
const { createHash } = require('node:crypto');
const { neon } = require('@neondatabase/serverless');

const MAX_BYTES = 200_000, MAX_LEARNERS = 5000;
const url = () => process.env.DATABASE_URL || process.env.POSTGRES_URL;
let table;
const setup = sql => table ||= sql`create table if not exists progress (
  id text primary key, data jsonb not null, version int not null default 1, updated_at timestamptz not null default now())`
  .catch(e => { table = null; throw e; });

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!url()) return res.status(503).json({ error: 'no_database' });
  const code = String(req.headers['x-code'] || '');
  if (!/^[0-9A-HJKMNP-TV-Z]{16}$/.test(code)) return res.status(400).json({ error: 'bad_code' });
  const id = createHash('sha256').update(code).digest('hex');
  try {
    const sql = neon(url());
    await setup(sql);
    if (req.method === 'GET') {
      const [row] = await sql`select data, version from progress where id = ${id}`;
      return res.status(200).json(row ? { data: row.data, version: row.version } : { data: null, version: 0 });
    }
    if (req.method === 'PUT') {
      const { data, version } = req.body || {};
      if (!data || typeof data !== 'object' || typeof data.L !== 'object' || !Number.isInteger(version)) return res.status(400).json({ error: 'bad_body' });
      const json = JSON.stringify(data);
      if (Buffer.byteLength(json) > MAX_BYTES) return res.status(413).json({ error: 'too_large' });
      // The version check stops one device from overwriting what another has just saved.
      const [row] = version
        ? await sql`update progress set data = ${json}::jsonb, version = version + 1, updated_at = now() where id = ${id} and version = ${version} returning version`
        : await sql`insert into progress (id, data) select ${id}, ${json}::jsonb where (select count(*) from progress) < ${MAX_LEARNERS} on conflict (id) do nothing returning version`;
      return row ? res.status(200).json({ version: row.version }) : res.status(409).json({ error: 'changed' });
    }
    res.setHeader('Allow', 'GET, PUT');
    return res.status(405).json({ error: 'method' });
  } catch (e) {
    console.error('progress', e.message);
    return res.status(500).json({ error: 'database' });
  }
};

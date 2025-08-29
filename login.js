export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });
  const body = req.body || {};
  const { email, password } = body;
  if (!email || !password) return res.status(400).json({ error: 'Missing credentials' });
  // TODO: replace with real auth (e.g., JWT + DB)
  return res.status(200).json({ token: 'demo-token', user: { email } });
}

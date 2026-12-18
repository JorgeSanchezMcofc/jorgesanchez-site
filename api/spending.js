// Puente entre la app de gastos (/spending) y el Apps Script.
// La dirección del Apps Script vive solo en Vercel (SPENDING_API_URL, desde 12-18), no en el código público.
// Solo responde si el navegador trae la cookie de la contraseña de /spending.
import { createHash } from 'crypto';

function validCookie(req) {
  const password = process.env.SPENDING_PASSWORD;
  if (!password) return false;
  const expected = createHash('sha256').update(`spending-v1:${password}`).digest('hex');
  const m = (req.headers.cookie || '').match(/(?:^|;\s*)spending_auth=([a-f0-9]{64})/);
  return !!m && m[1] === expected;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!validCookie(req)) return res.status(401).json({ error: 'Falta la contraseña' });

  const target = process.env.SPENDING_API_URL;
  if (!target) return res.status(503).json({ error: 'Falta configurar SPENDING_API_URL en Vercel' });

  const qs = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
  try {
    let upstream;
    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? req.body : JSON.stringify(req.body ?? {});
      upstream = await fetch(target + qs, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body, redirect: 'follow' });
    } else if (req.method === 'GET') {
      upstream = await fetch(target + qs, { redirect: 'follow' });
    } else {
      return res.status(405).json({ error: 'Método no permitido' });
    }
    const text = await upstream.text();
    res.setHeader('Content-Type', upstream.headers.get('content-type') || 'application/json');
    return res.status(upstream.status).send(text);
  } catch (e) {
    console.error('spending proxy error', e);
    return res.status(502).json({ error: 'No se pudo contactar el Apps Script' });
  }
}

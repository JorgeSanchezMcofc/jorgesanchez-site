// api/_auth.js — candado de la app de coach (los archivos con _ no se publican como ruta)
//
// La contraseña vive en Vercel: COACH_PASSWORD. Si no existe, se usa SPENDING_PASSWORD,
// así el candado funciona desde el primer deploy. La cookie la pone middleware.js al entrar.
import { createHash, timingSafeEqual } from 'crypto';

export function coachAllowed(req) {
  const password = process.env.COACH_PASSWORD || process.env.SPENDING_PASSWORD;
  if (!password) return false; // sin contraseña configurada no entra nadie
  const expected = createHash('sha256').update(`coach-v1:${password}`).digest('hex');
  const m = (req.headers.cookie || '').match(/(?:^|;\s*)coach_auth=([a-f0-9]{64})/);
  return !!m && timingSafeEqual(Buffer.from(m[1]), Buffer.from(expected));
}

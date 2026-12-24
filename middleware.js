// Protege jorgesanchez.me/subastas y jorgesanchez.me/spending con contraseña (sin usuario).
// Las contraseñas viven en Vercel: Settings → Environment Variables →
//   SUBASTAS_PASSWORD (para /subastas), SPENDING_PASSWORD (para /spending) y COACH_PASSWORD (para la app de coach;
//   si no existe, usa la de /spending).
// /spending/demo queda abierto: usa datos inventados y lo enlaza el portafolio.
// Ojo: jorgesanchez.me corre en GitHub Pages (redeploy 12-18); este candado solo corre en jorgesanchez-site.vercel.app (las páginas de jorgesanchez.me redirigen ahí).

// También: energycheck.jorgesanchez.me → jorgesanchez.me/energycheck/ (y /host → pantalla del host).

export const config = {
  matcher: ['/', '/index', '/index.html', '/entrar', '/salir', '/host', '/subastas', '/subastas/:path*', '/spending', '/spending/:path*'],
};

const LOCKS = [
  { base: '/subastas', env: 'SUBASTAS_PASSWORD', cookie: 'subastas_auth', user: 'subastas', salt: 'subastas-v1',
    title: 'Subastas RGV', heading: 'Subastas <span>RGV</span>' },
  { base: '/spending', env: 'SPENDING_PASSWORD', cookie: 'spending_auth', user: 'spending', salt: 'spending-v1',
    title: 'Spending Tracker', heading: 'Spending <span>Tracker</span>', open: ['/spending/demo'], api: '/api/spending' },
  // La app de coach vive en la raíz de este proyecto (coach.jorgesanchez.me). /demo queda abierto.
  { base: '', paths: ['/', '/index', '/index.html', '/entrar', '/salir'], env: 'COACH_PASSWORD', fallback: 'SPENDING_PASSWORD',
    cookie: 'coach_auth', user: 'coach', salt: 'coach-v1', title: 'My Coach', heading: 'My <span>Coach</span>' },
];

async function token(salt, password) {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, '0')).join('');
}

function cookieValue(request, name) {
  const m = (request.headers.get('cookie') || '').match(new RegExp(`(?:^|;\\s*)${name}=([a-f0-9]{64})`));
  return m ? m[1] : null;
}

function page(lock, error = '') {
  return new Response(`<!doctype html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>${lock.title}</title>
<style>
  body{margin:0;min-height:100vh;display:grid;place-items:center;background:#141414;color:#F5F4F0;
       font-family:system-ui,-apple-system,'Segoe UI',sans-serif;padding:16px}
  form{width:100%;max-width:320px;text-align:center}
  h1{font-size:40px;letter-spacing:1px;margin:0 0 24px}
  h1 span{color:#D4A843}
  input{width:100%;box-sizing:border-box;padding:14px;border-radius:10px;border:1px solid #333;
        background:#1f1f1f;color:#F5F4F0;font-size:16px;text-align:center}
  button{width:100%;margin-top:12px;padding:14px;border:0;border-radius:10px;background:#D4A843;
         color:#141414;font-size:16px;font-weight:600;cursor:pointer}
  .u{position:absolute;width:1px;height:1px;padding:0;border:0;opacity:0;pointer-events:none} /* para que el cel guarde la contraseña */
  p{color:#E5675B;font-size:14px;min-height:20px;margin:12px 0 0}
</style></head><body>
<form method="POST" action="${lock.base}/entrar">
  <h1>${lock.heading}</h1>
  <input class="u" type="text" name="username" value="${lock.user}" autocomplete="username" readonly tabindex="-1" aria-hidden="true">
  <input type="password" name="password" placeholder="Contraseña" autofocus autocomplete="current-password" required>
  <button type="submit">Entrar</button>
  <p>${error}</p>
</form></body></html>`, {
    status: error ? 401 : 200,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' },
  });
}

export default async function middleware(request) {
  const host = (request.headers.get('host') || new URL(request.url).hostname).toLowerCase();
  if (host.startsWith('energycheck.')) {
    const u = new URL(request.url);
    const dest = u.pathname.startsWith('/host')
      ? 'https://jorgesanchez.me/energycheck/#host'
      : 'https://jorgesanchez.me/energycheck/' + u.search;
    return new Response(null, { status: 307, headers: { location: dest, 'cache-control': 'no-store' } });
  }
  const url = new URL(request.url);
  const path = url.pathname;
  const lock = LOCKS.find(l => l.paths ? l.paths.includes(path) : path === l.base || path.startsWith(l.base + '/'));
  if (!lock) return; // resto del sitio: sin cambios
  if ((lock.open || []).some(o => path === o || path.startsWith(o + '/'))) return; // demo: abierto

  const password = process.env[lock.env] || (lock.fallback && process.env[lock.fallback]);
  if (!password) {
    return new Response(`Falta configurar ${lock.env} en Vercel.`, { status: 503 });
  }
  const valid = await token(lock.salt, password);

  if (path === `${lock.base}/entrar` && request.method === 'POST') {
    const form = await request.formData();
    if ((form.get('password') || '') === password) {
      return new Response(null, {
        status: 303,
        headers: {
          location: `${lock.base}/`,
          'set-cookie': `${lock.cookie}=${valid}; Path=${lock.base || '/'}; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax`,
        },
      });
    }
    return page(lock, 'Contraseña incorrecta');
  }

  if (path === `${lock.base}/salir`) {
    return new Response(null, {
      status: 303,
      headers: { location: `${lock.base}/`, 'set-cookie': `${lock.cookie}=; Path=${lock.base || '/'}; Max-Age=0` },
    });
  }

  if (cookieValue(request, lock.cookie) === valid) {
    // /spending/api → función /api/spending (el puente al Apps Script), con la cookie de la contraseña.
    if (path === `${lock.base}/api` && lock.api) {
      return new Response(null, { headers: { 'x-middleware-rewrite': new URL(lock.api + url.search, request.url).toString() } });
    }
    return; // contraseña correcta: deja pasar
  }
  return page(lock);
}

// Unsubscribe page for Mindset Caro emails. Opening it changes nothing (mail
// scanners open every link); only the button POSTs the signed token.
(() => {
  'use strict';
  const API = 'https://laykneyclcirdionugxt.supabase.co/functions/v1/tenant-unsubscribe';
  const $ = (id) => document.getElementById(id);
  const t = new URLSearchParams(location.search).get('t') || '';
  try { history.replaceState(null, '', location.pathname); } catch { /* ignore */ }
  const say = (title, msg) => { $('title').textContent = title; $('msg').textContent = msg; };
  const help = 'Escribe a info@mindsetcaro.com con la palabra BAJA y lo hacemos a mano.';

  let p = null;
  try {
    const b = t.split('.')[0].replace(/-/g, '+').replace(/_/g, '/');
    p = JSON.parse(atob(b + '='.repeat((4 - (b.length % 4)) % 4)));
  } catch { p = null; }
  if (!p || typeof p.m !== 'string' || t.split('.').length !== 2) { say('Este enlace no es válido', help); return; }

  const [u, d] = p.m.split('@');
  const masked = d ? ` en ${u.slice(0, 1)}•••@${d}` : '';
  say('¿Dejar de recibir correos?', `No te volveremos a escribir por correo${masked}.`);
  const go = $('go');
  go.hidden = false;
  go.addEventListener('click', async () => {
    go.disabled = true; go.textContent = 'Un momento…';
    try {
      // text/plain + Accept need no CORS preflight.
      const r = await fetch(`${API}?t=${encodeURIComponent(t)}`, { method: 'POST', headers: { 'Content-Type': 'text/plain', Accept: 'application/json' }, body: 'confirm=1' });
      const j = await r.json().catch(() => ({}));
      if (r.ok && (j.unsubscribed || j.preview)) {
        go.hidden = true;
        say(j.preview ? 'Vista previa' : 'Listo', j.preview ? 'Este enlace viene de un correo de prueba. No cambió nada.' : 'No te volveremos a escribir por correo. Si fue un error, escríbenos.');
        return;
      }
      if (r.status === 400) { go.hidden = true; say('Este enlace no es válido', help); return; }
      throw new Error('retry');
    } catch {
      say('No pudimos hacerlo', `Intenta otra vez en un momento. ${help}`);
      go.disabled = false; go.textContent = 'Intentar de nuevo';
    }
  });
})();

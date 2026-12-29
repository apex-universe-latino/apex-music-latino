// After `vite build`:
//  1. Publish the CMS editor (mindset-caro/admin/index.html) at /mindset-caro/admin/ so the
//     vercel.json /cms rewrite actually resolves (before, the file was never in /public and
//     /cms silently served the landing page).
//  2. Copy index.html into each SPA route folder so deep links also work on hosts without the
//     mindsetcaro.com catch-all rewrite (apexmusiclatino.com/mindset-caro/…, Vercel previews).
import { copyFileSync, mkdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '../../../public/mindset-caro');
const admin = join(here, '../../admin/index.html');

if (existsSync(admin)) {
  mkdirSync(join(out, 'admin'), { recursive: true });
  copyFileSync(admin, join(out, 'admin/index.html'));
}
for (const route of ['diagnostico', 'contacto', 'privacidad', 'blog']) {
  mkdirSync(join(out, route), { recursive: true });
  copyFileSync(join(out, 'index.html'), join(out, route, 'index.html'));
}
// Own title + link preview for the recruiting page (Facebook and WhatsApp do not run JS).
const work = readFileSync(join(out, 'index.html'), 'utf8')
  .replace(/<title>[^<]*<\/title>/, '<title>Trabaja con Caro | Mindset Caro</title>')
  .replace(/(<meta name="description" content=")[^"]*/, '$1Conoce el Team Mindset Caro en Bogotá: qué pone MetLife, qué pone Carolina y cómo es un día de trabajo.')
  .replace(/(<link rel="canonical" href=")[^"]*/, '$1https://www.mindsetcaro.com/trabaja-con-caro')
  .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*/g, '$1Trabaja con Caro: vende con respaldo, crece con alguien al lado')
  .replace(/(<meta (?:property="og:description"|name="twitter:description") content=")[^"]*/g, '$1Equipo comercial en Bogotá. Conoce cómo trabajamos y postúlate.')
  .replace(/(<meta property="og:url" content=")[^"]*/, '$1https://www.mindsetcaro.com/trabaja-con-caro');
mkdirSync(join(out, 'trabaja-con-caro'), { recursive: true });
writeFileSync(join(out, 'trabaja-con-caro/index.html'), work);
console.log('postbuild: admin + route shells written to', out);

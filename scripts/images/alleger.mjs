#!/usr/bin/env node
/**
 * Images légères — Louma by Seggfaye
 *
 * Crée des copies réduites (400 et 720 px, WebP) des photos du site dans assets/leger/
 * et les déclare dans les pages (srcset). Le navigateur choisit la bonne taille.
 * Les photos d'origine ne sont jamais modifiées.
 *
 * Une seule fois :            npm install --no-save sharp
 * Après une nouvelle photo ou une page régénérée :
 *                             node scripts/images/alleger.mjs
 * Contrôle seul (sans sharp): node scripts/images/alleger.mjs --verifier
 */
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const DOSSIER = 'assets/leger';
const TAILLES = [400, 720];
const POIDS_MINI = 15000; // en dessous, l'image est déjà légère
const VERIFIER = process.argv.includes('--verifier');
const abs = p => path.join(ROOT, p);
const copie = (img, t) => `${DOSSIER}/${img}-${t}.webp`;

const pages = execSync('git ls-files --cached --others --exclude-standard "*.html"', { cwd: ROOT, encoding: 'utf8' })
  .split('\n').filter(f => f && fs.existsSync(abs(f)));

// Téléphones à écran très fin (3x) : 2 pixels par point suffisent à l'œil, inutile de charger plus
const NET3X = '(max-width:700px) and (min-resolution:2.5dppx)';

// Largeur d'affichage selon l'endroit (mesurée sur mobile, tablette et ordinateur)
function largeur(page, tag, avant) {
  if (tag.includes('gallery-thumb')) return '64px';
  if (tag.includes('id="main-img"')) return `${NET3X} 55vw, (max-width:700px) 90vw, 406px`;
  if (/class="similar-card"[^>]*>\s*$/.test(avant)) return `${NET3X} 30vw, (max-width:600px) 45vw, 200px`;
  if (/class="hero-photo[^>]*>\s*$/.test(avant)) return `${NET3X} 30vw, (max-width:1000px) 50vw, 320px`;
  if (/class="fish-(band-pics|photo)[^>]*>\s*(<img[^>]*>\s*)*$/.test(avant)) return '120px';
  if (tag.includes('class="shot"')) return '240px';
  if (page === 'en/index.html' && tag.includes('hero-img')) return `${NET3X} 55vw, (max-width:1130px) 92vw, 1052px`;
  if (page.startsWith('blog/') || tag.includes('hero-img')) return `${NET3X} 55vw, (max-width:760px) 90vw, 712px`;
  return `${NET3X} 55vw, (max-width:700px) 90vw, 374px`;
}

// 1. Repérer les photos utilisées
const RE_IMG = /<img\b[^>]*>/g;
function source(page, tag) {
  const m = tag.match(/\bsrc="([^"$:?#]+\.(?:webp|jpe?g|png))"/);
  if (!m || /logo/i.test(m[1])) return null;
  const rel = m[1].startsWith('/') ? m[1].slice(1) : path.posix.join(path.posix.dirname(page), m[1]);
  return fs.existsSync(abs(rel)) && fs.statSync(abs(rel)).size >= POIDS_MINI ? rel : null;
}
const html = new Map(pages.map(p => [p, fs.readFileSync(abs(p), 'utf8')]));
const photos = new Set();
for (const [p, h] of html) for (const t of h.match(RE_IMG) || []) { const s = source(p, t); if (s) photos.add(s); }

// Cartes de la boutique : buildProdCard() (produits.js) compte sur les deux tailles pour chaque produit
const js = fs.readFileSync(abs('produits.js'), 'utf8').split(/\nfunction\s/)[0].replace('const PRODUITS', 'var PRODUITS');
const cartes = new Set(new Function(`${js}; return PRODUITS;`)().map(p => p.image).filter(i => i && fs.existsSync(abs(i))));
for (const c of cartes) photos.add(c);

if (VERIFIER) {
  let erreurs = 0;
  for (const [p, h] of html) for (const m of h.matchAll(/assets\/leger\/[^\s",]+/g))
    if (!fs.existsSync(abs(m[0]))) { console.log(`    ❌ ${p} : copie absente ${m[0]}`); erreurs++; }
  const manque = [...cartes].filter(c => TAILLES.some(t => !fs.existsSync(abs(copie(c, t)))));
  const pagesBrutes = [...html].filter(([p, h]) => (h.match(RE_IMG) || []).some(t => {
    const s = source(p, t); return s && !/srcset=/.test(t) && fs.existsSync(abs(copie(s, 400)));
  })).map(([p]) => p);
  if (manque.length || pagesBrutes.length)
    console.log(`    ⚠️ à alléger : ${[...manque, ...pagesBrutes].slice(0, 8).join(', ')} → node scripts/images/alleger.mjs`);
  else if (!erreurs) console.log('    ✅ images légères à jour');
  process.exit(erreurs ? 1 : 0);
}

// 2. Créer les copies
const { default: sharp } = await import('sharp').catch(() => {
  console.error('sharp est absent. Lance d\'abord : npm install --no-save sharp'); process.exit(1);
});
const infos = new Map();
let crees = 0;
for (const img of photos) {
  const meta = await sharp(abs(img)).metadata();
  const w = (meta.orientation || 1) >= 5 ? meta.height : meta.width;
  const poids = fs.statSync(abs(img)).size;
  const utiles = [];
  for (const t of TAILLES) {
    const f = abs(copie(img, t));
    if (!cartes.has(img) && t >= w) continue;
    if (!fs.existsSync(f) || fs.statSync(f).mtimeMs < fs.statSync(abs(img)).mtimeMs) {
      const buf = await sharp(abs(img)).rotate().resize({ width: t, withoutEnlargement: true }).webp({ quality: 78 }).toBuffer();
      // Aucun gain : on garde l'original (les cartes ont toujours leurs deux tailles)
      if (buf.length > poids * 0.9) {
        if (!cartes.has(img)) continue;
        fs.mkdirSync(path.dirname(f), { recursive: true });
        if (/\.webp$/.test(img)) fs.copyFileSync(abs(img), f); else fs.writeFileSync(f, buf);
        continue;
      }
      fs.mkdirSync(path.dirname(f), { recursive: true });
      fs.writeFileSync(f, buf);
      crees++;
    }
    if (t < w && fs.statSync(f).size < poids * 0.9) utiles.push(t);
  }
  infos.set(img, { w, utiles });
}

// 3. Déclarer les copies dans les pages
let modifiees = 0;
for (const [p, h] of html) {
  const neuf = h.replace(RE_IMG, (tag, pos) => {
    const img = source(p, tag);
    if (!img) return tag;
    const nu = tag.replace(/ srcset="[^"]*assets\/leger\/[^"]*" sizes="[^"]*"/, '');
    const { w, utiles } = infos.get(img);
    if (!utiles.length || /srcset=/.test(nu)) return nu;
    const set = [...utiles.map(t => `/${copie(img, t)} ${t}w`), `/${img} ${w}w`].join(', ');
    return nu.replace(/(\bsrc="[^"]+")/, `$1 srcset="${set}" sizes="${largeur(p, nu, h.slice(Math.max(0, pos - 400), pos))}"`);
  })
    // La galerie change la grande photo : il faut aussi retirer le srcset de la précédente
    .replace(/onclick="document\.getElementById\('main-img'\)\.src=this\.src;/g,
      `onclick="document.getElementById('main-img').removeAttribute('srcset');document.getElementById('main-img').src=this.src;`);
  if (neuf !== h) { fs.writeFileSync(abs(p), neuf); modifiees++; }
}
console.log(`✅ ${crees} copies créées, ${modifiees} pages mises à jour`);

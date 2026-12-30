/* Panier sur les fiches produit (/produits/*.html).
   Même panier que l'accueil (localStorage « sgf-cart ») et MÊMES règles que cartSystem.add() dans index.html :
   si une limite change là-bas, la changer ici aussi. Prix et stock lus dans produits.js, jamais dans la page.
   La commande se termine sur l'accueil : /?panier=1 ouvre le panier. */
(function () {
  var btn = document.querySelector('.btn-panier[data-id]');
  var KEY = 'sgf-cart';
  function lire() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function ecrire(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); return true; } catch (e) { return false; } }

  // Règles copiées de cartSystem
  function poids(u) {
    u = (u || '').toLowerCase();
    var m = u.match(/([\d.,]+)\s*(kg|g)/);
    if (m) { var v = parseFloat(m[1].replace(',', '.')); return m[2] === 'kg' ? v * 1000 : v; }
    return /\bkg\b|kilo/.test(u) ? 1000 : 500;
  }
  function carton(u) { return /carton/i.test(u || ''); }
  function mini(u, c) { return c === 'frais' && !carton(u) ? 2 : 1; }
  function maxi(u, c) { return carton(u) ? 5 : c === 'frais' ? 2 : Math.max(1, Math.floor(1000 / poids(u))); }
  function limite(u, c) { return carton(u) ? 'Maximum 5 cartons par client' : c === 'frais' ? 'Maximum 2 kg par client' : 'Maximum 1 kg par client'; }

  var barre;
  function majBarre() {
    var a = lire(), n = a.reduce(function (s, i) { return s + i.qty; }, 0);
    if (!n) { if (barre) barre.hidden = true; document.body.style.paddingBottom = ''; return; }
    if (!barre) {
      barre = document.createElement('a');
      barre.className = 'barre-panier'; barre.href = '/?panier=1';
      document.body.appendChild(barre);
    }
    var t = a.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
    barre.innerHTML = '<span>🛒 ' + n + (n > 1 ? ' articles' : ' article') + ' · ' + t.toFixed(2).replace('.', ',') + ' €</span><strong>Voir mon panier →</strong>';
    barre.hidden = false; document.body.style.paddingBottom = '80px';
  }

  var msg;
  function dire(texte, erreur) {
    if (!msg) { msg = document.createElement('p'); msg.className = 'msg-panier'; msg.setAttribute('role', 'status'); btn.insertAdjacentElement('afterend', msg); }
    msg.textContent = texte; msg.style.color = erreur ? '#e8c478' : '#7ddf9b';
  }

  function catalogue(cb) {
    if (window.PRODUITS) return cb(window.PRODUITS);
    var s = document.createElement('script');
    // Vercel garde les .js un an en cache : une adresse neuve chaque heure = prix et stock à jour
    s.src = '/produits.js?h=' + new Date().toISOString().slice(0, 13);
    s.onload = function () { cb(window.PRODUITS); };
    s.onerror = function () { cb(null); };
    document.head.appendChild(s);
  }

  function ajouter() {
    btn.disabled = true;
    catalogue(function (liste) {
      btn.disabled = false;
      var p = liste && liste.filter(function (x) { return x.id === btn.dataset.id; })[0];
      if (!p) return dire('Le panier ne répond pas. Commandez sur WhatsApp ci-dessous.', true);
      if (!p.stock) return dire('Ce produit est en rupture de stock pour le moment.', true);
      var a = lire(), e = a.filter(function (i) { return i.name === p.nom; })[0];
      if ((e ? e.qty : 0) + 1 > maxi(p.unite, p.categorie)) return dire(limite(p.unite, p.categorie) + ' : votre panier est déjà au maximum.', true);
      var frais = p.categorie === 'frais';
      if (a.some(function (i) { return (i.cat === 'frais') !== frais; }))
        return dire(frais ? 'Le poisson frais se commande séparément. Terminez votre panier actuel, puis passez une autre commande.'
                          : 'Votre panier contient du poisson frais, commandé à part. Terminez-le d\'abord, puis ajoutez vos produits secs.', true);
      if (e) e.qty++;
      else a.push({ name: p.nom, price: p.prix, unit: p.unite, img: p.image || '', cat: p.categorie, qty: mini(p.unite, p.categorie) });
      if (!ecrire(a)) return dire('Le panier ne répond pas. Commandez sur WhatsApp ci-dessous.', true);
      dire('✓ Ajouté au panier (' + (e ? e.qty : a[a.length - 1].qty) + ' × ' + p.unite.replace(/^(par |\/ )/, '') + ')');
      majBarre();
    });
  }

  if (btn) btn.addEventListener('click', ajouter);
  majBarre();
  window.addEventListener('pageshow', majBarre);
})();

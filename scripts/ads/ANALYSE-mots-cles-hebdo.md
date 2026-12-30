# Analyse mots-clés Google Ads — Mardi 01/12/2026

> **Analyse cloud, aucune donnée neuve générée.** Pas d'accès à l'API Google Ads ni à Google Search Console depuis le cloud.
> Source : les 7 CSV commités dans `scripts/ads/` (v1, v2 + snapshot 05/08, passerelle v3, élargie v4, fêtes v5 et **nouveau : `mots_cles_noel_diaspora_v6.csv`**, ajouté le 09/11, volumes mois par mois, 3 zones : France · BE-CH-CA · US-UK-CA).
> Croisé avec `ls blog/` (58 articles), `ls produits/` (55 fiches), `en/` (9 pages) et les pages racine.

---

## 1. Verdict en une ligne

**Toujours aucun trou strict** : la v6 (Noël / diaspora) ne révèle qu'une demande saisonnière modeste (« african christmas food » 1 000 en déc. 2025, « repas de noël africain » 140), **déjà couverte** par `en/african-christmas-food.html` et `blog/repas-noel-africain.html` ; le reste est soit à 0 (coffrets, cadeaux), soit hors sujet (Afrique du Sud, cuisine nigériane).

---

## 2. Déjà couvert (validation)

### Nouveautés v6 (volume de décembre 2025 / moyenne mensuelle)

| Mot-clé | Zone | Déc. 2025 | Moy./mois | Conc. | Contenu |
|---|---|---:|---:|---|---|
| african christmas food | US-UK-CA | 1 000 | 110 | FAIBLE | `en/african-christmas-food.html` |
| african christmas dinner | US-UK-CA | 390 | 50 | FAIBLE | `en/african-christmas-food.html` |
| traditional african christmas food | US-UK-CA | 110 | 10 | FAIBLE | `en/african-christmas-food.html` |
| repas de noël africain | FR | 140 | 20 | FAIBLE | `blog/repas-noel-africain.html` |
| pastels sénégalais | FR | 480 (pic fév. 2026, ramadan) | 390 | FAIBLE | `blog/recette-pastels-senegalais.html` + `produits/pastels.html` |

*« nigerian christmas food / meal / dinner » (260 moy., 1 900 en déc.) et tous les « south african christmas … » (390 moy., 3 600 en déc.) : cuisines nigériane et sud-africaine, hors sujet pour Louma, pas des trous. « online african stores » (1 300) et les « buy african food online » : concurrence ÉLEVÉE, non prioritaires.*

### Mots-clés des CSV v1 à v4 (rappel, inchangés depuis le 30/09)

| Mot-clé | Vol./mois | Concurrence | Contenu |
|---|---:|---|---|
| tilapia | 18 100 | FAIBLE | `produits/tilapia-rouge.html`, `categories/poissons-frais.html` |
| pain perdu | 90 500 | FAIBLE | `blog/pain-perdu-mbourou-fass-senegalais.html` |
| riz au lait / sombi | 74 000 | FAIBLE | `blog/riz-au-lait-senegalais-sombi.html` |
| bissap | 60 500 | FAIBLE | `blog/bissap-hibiscus-guide.html`, `recette-jus-de-bissap.html` + fiches bissap-blanc/rouge |
| dégué | 12 100 | FAIBLE | `blog/thiakry-degue-dessert-senegalais.html` |
| recette mafé | 9 900 | FAIBLE | `blog/recette-mafe-senegalais.html` |
| guedj | 6 600-8 100 | FAIBLE | 7+ articles (`quest-ce-que-le-guedj`, `les-7-guedj-du-senegal`…) |
| yassa poulet | 8 100 | FAIBLE | `blog/recette-yassa-poulet.html` |
| néré | 6 600 | FAIBLE | `blog/quest-ce-que-le-nere.html` |
| cymbium | 5 400-6 600 | FAIBLE | `blog/yeet-cymbium-maggi-africain.html` + fiche `yeet-maggi` |
| poisson capitaine | 5 400 | FAIBLE | `produits/diane-capitaine.html`, `produits/beurre-capitaine.html` |
| épicerie africaine | 5 400 | FAIBLE | `epicerie-africaine.html` (page racine) |
| fonio | 5 400 | MOYENNE | `blog/fonio-cereale-sans-gluten.html` — ⚠️ piège CPC, voir §4 |
| beignet africain / banane | 4 400 / 1 900 | FAIBLE | `blog/beignet-banane-senegalais.html` |
| thiakry / plat sénégalais | 4 400 | FAIBLE | `blog/thiakry-degue-dessert-senegalais.html`, `plats-senegalais.html` |
| pain de singe / bouye / poudre de baobab | 1 300-3 600 | MOYENNE/FAIBLE/ÉLEVÉE | `blog/pain-de-singe-bouye-baobab.html` + fiche `bouye-baobab` |
| bissap blanc | 1 600 | MOYENNE | `blog/bissap-blanc.html` + fiche produit |
| soumbala | 1 600 | FAIBLE | `blog/guide-netetou-soumbala.html` |
| thiébou yapp | 1 300 | FAIBLE | `blog/thiebou-yapp-riz-viande-senegalais.html` |
| niébé (des Îles du Saloum) | 1 300 | FAIBLE | `blog/niebe-haricot-saloum.html` |
| lakh / bouillie de mil | 1 000-1 300 | FAIBLE | `blog/lakh-bouillie-mil-lait-caille.html`, `fonde-araw-bouillie-mil-senegalais.html` |
| yeet | 1 000 | FAIBLE | `blog/yeet-cymbium-maggi-africain.html`, `guedj-ou-yeet-difference.html` |
| ditakh | 1 000 | FAIBLE | `blog/ditakh-fruit-vitamine-c-senegal.html` |
| poisson braisé | 1 000 | FAIBLE | `blog/poisson-braise.html` |
| domoda | 880 | FAIBLE | `blog/domoda-senegalais.html` |
| jus de bouye | 880 | FAIBLE | `blog/recette-jus-de-bouye.html` |
| thiéré / couscous de mil | 590-1 300 | FAIBLE | `blog/thiere-couscous-mil-senegalais.html` |
| thiof | 590 | FAIBLE | `produits/thiof-decoupe.html` |
| dessert sénégalais | 480 | FAIBLE | `blog/thiakry-degue-dessert-senegalais.html`, `ngalakh-dessert-senegalais.html` |
| poisson africain | 480 | FAIBLE | `poissons-prix.html` (page racine) |
| netetou / nététou | 390 / 590 | FAIBLE | `blog/acheter-netetou-france.html`, `guide-netetou-soumbala.html`, fiche `netetu-mix` |
| soupou kandja | 590-720 | FAIBLE | `blog/recette-soupoukandja.html` |
| ngalakh | 590 | FAIBLE | `blog/ngalakh-dessert-senegalais.html` |
| recette thieboudienne | 590 | FAIBLE | `blog/recette-thieboudienne-authentique.html` |
| oseille de guinée (= bissap) | 390 | FAIBLE | `blog/bissap-hibiscus-guide.html` (synonyme, pas un trou) |
| beignets sénégalais | 390 | FAIBLE | `blog/beignet-banane-senegalais.html` |
| mbakhalou saloum | 320 | FAIBLE | `blog/recette-mbakhalou-saloum.html` |
| sardinelle / poisson kong / poisson fumé africain | 140-320 (sous le seuil) | FAIBLE | `blog/kethiakh-sardinelle-fumee-senegal.html`, `blog/poisson-kong.html` |
| caldou | 140 | FAIBLE | `blog/recette-caldou-senegalais.html` |

*Concurrence ÉLEVÉE, déjà couvertes malgré tout (pas des trous, référencement juste plus dur) : kinkeliba (3 600), poudre de baobab (2 400), crevettes séchées (590), fleur d'hibiscus séchée (1 000), bissap rouge (390), pâte d'arachide (4 400).*

---

---

## 3. Les trous à occuper (PRIORITÉ)

**Aucun trou strict** (volume ≥ 300/mois + concurrence FAIBLE + zéro article/fiche) dans les 7 CSV.

Pistes secondaires (hors critère strict) :

| Mot-clé | Vol. | Conc. | Statut | Piste |
|---|---:|---|---|---|
| pâte d'arachide | 4 400 | ÉLEVÉE | Concurrence trop forte | Angle de niche « pâte d'arachide sénégalaise maison » lié à `tigadegue` / `guerte-noflay` — *graphie à confirmer avec Lamine* |
| online african stores / buy african food online | 140-1 300 | ÉLEVÉE | Concurrence trop forte | Ne pas viser en SEO ; les ventes viennent des requêtes produit (guedj, yeet, thiof) |
| buffet africain | 90 | FAIBLE | Sous le seuil | Coffret buffet fêtes lié à `pack-saloum.html` |

---

## 4. Insights stratégiques

- **La saisonnalité Noël est enfin lue correctement** : la v6 donne le vrai volume de décembre 2025 (7× la moyenne pour « repas de noël africain »). Le sujet reste petit en France (140) et en anglais (1 000), et les deux pages existent déjà : le travail utile est de les **surveiller en local via `gsc-data.md`** (indexation, positions réelles), pas d'en créer de nouvelles.
- **Pastels : le pic est le ramadan, pas Noël** (480 en déc. 2025, plus en février). Ramadan 2027 vers le 8 février : vérifier que `recette-pastels-senegalais.html` et la fiche `pastels` sont à jour et bien maillées **dès janvier**.
- **Coffrets / cadeaux / paniers : 0 dans les 3 zones et 2 langues** (v5 + v6). Piste abandonnée, ce n'est pas un problème de géo. Les articles diaspora (`acheter-guedj-amerique-nord`, `acheter-guedj-europe`) ne sont pas invalidés : le cluster « acheter X » reste à 0 en géo France, ce qui est normal.
- **Piège fonio** : « fonio » (5 400/mois) = homonyme finance, CPC 20-172 €. **Ne jamais enchérir dessus en Google Ads** ; trafic 100 % organique sur `fonio-cereale-sans-gluten.html`.
- **Yeet = seul CPC réellement commercial.** Le reste du catalogue est à ~0 € de CPC : requêtes informationnelles → levier SEO organique, pas Ads payant.

---

## 5. Limites

- Cloud : pas d'accès à Google Ads ni à Search Console ; aucune position/impression/CTR n'est avancée ici (voir `scripts/seo/gsc-data.md`, local).
- Volumes Google Ads = fourchettes arrondies ; `UNSPECIFIED` = données insuffisantes, pas zéro.
- **Saisonnalité** : la v5 (tirée le 19/10) sous-estimait Noël ; la v6 la corrige avec les volumes de décembre 2025. Rien à repuller pour Noël. À retirer en local **début janvier 2027** : cluster ramadan / pastels (pic février).
- La v6 couvre 3 zones groupées (BE-CH-CA, US-UK-CA) : pas de détail par pays.

---

**3 trous prioritaires du mois : aucun** — la v6 confirme que Noël/diaspora est déjà couvert (`en/african-christmas-food.html`, `blog/repas-noel-africain.html`).

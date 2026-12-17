# BLOCKERS — BMBD (état vérifié)

Signé Taktak. Seulement du vérifié. Dernière mise à jour : 2026-12-11.

## État vérifié, blocages exacts et prochaines actions — 11 décembre 2026, 10 h 30 HNE (source de vérité actuelle)

**Verdict : pas 100 % LIVE.** Le site vitrine et la commande par la boutique Clover hébergée sont en ligne et vérifiés. Le paiement par carte dans le site, le déploiement automatique et les pages légales restent bloqués par des actions du propriétaire. Aucun courriel envoyé, aucun achat, aucune remise à zéro, aucune modification Clover, DNS ou Coolify.

### Vérifié à 10 h 30 HNE
- `main` = `f64026f` (PR nº 37, notes seulement). Entre `0a6e474` et `main`, seul `BLOCKERS.md` change : la production sert le code applicatif de `main`. CI de `main` (run `48813556669`) : les deux jobs en succès.
- `/healthz` → 200, commit `0a6e474638ca4d4496ffa8e75adc63cdca684f20`, sur `bmbd.ca`, `www.bmbd.ca`, `bmbd.on2go.ca`, `popoulet.on2go.ca` et `ppp.on2go.ca` : ces alias sont servis par la même app.
- 66 URL internes uniques (11 du sitemap + liens de l'accueil et du menu) → toutes 200, aucune 404. `/terms` → 404, mais aucun lien de l'accueil, du menu ou du sitemap n'y mène.
- `/api/public/clover-menu` → 503 « Live Clover menu unavailable ». `/api/mobile/v1/catalog` → 200, `checkout` = `{onlineOrdering:false, card:false, interac:false}`.
- PR ouvertes : nº 34 (ordonnanceur de fulfillment, désactivé par défaut) et nº 36 (« TEST SEUL… sans fusion ni déploiement »). Ce sont des brouillons d'autres sessions, non fusionnés volontairement.
- Drive : aucun texte approuvé de conditions d'utilisation, de délégation Loi 25 ou d'EFVP (recherche titres et texte « conditions », « Terms », « Loi 25 », « EFVP » depuis le 1er novembre). Le journal Drive BMBD contient seulement un « inventaire technique… pour l'EFVP — version de travail », non approuvé.

### Blocages exacts (propriétaire)
1. **Redéploiement / CD.** Aucune voie de déploiement autorisée pour cette session : l'API Coolify répond 401 sans jeton, le secret Actions manque, et le jeton n'a pas été fourni (formulaire refusé le 11 décembre). Effet aujourd'hui : aucun, la production = code de `main`. Effet futur : une fusion de code ne sera pas en ligne sans action manuelle.
   - Action : GitHub → Settings → Secrets and variables → Actions → New repository secret `BMBD_COOLIFY_API_TOKEN` (jeton Coolify limité à l'app `td7hwku7bjyfq5gb82fotapc`). Relancer ensuite le dernier run « Deploy BMBD to Coolify » et vérifier que `/healthz` affiche le SHA de `main`.
2. **Paiement par carte dans le site + menu Clover en direct.** Le code exige, dans les variables de l'app Coolify `td7hwku7bjyfq5gb82fotapc` : `CLOVER_MERCHANT_ID`, `CLOVER_ECOMM_PRIVATE_KEY` (Hosted Checkout), `CLOVER_WEBHOOK_SECRET`, `CLOVER_API_TOKEN` (ou `CLOVER_API_KEY`), `DATABASE_URL` (migrations appliquées) et `PPP_ORDER_ACCESS_SECRET`. Laisser `CLOVER_ENV` vide (= production). Sans ces variables, la commande passe par la boutique Clover hébergée (`https://www.clover.com/online-ordering/6280`, vérifiée).
   - Action : saisir ces variables dans Coolify (jamais dans le chat ni les notes), redéployer, puis vérifier `/api/public/clover-menu` → 200 et `checkout.card=true` dans `/api/mobile/v1/catalog`. Aucun paiement de test sans l'accord de Matt.
3. **Loi 25 et conditions d'utilisation.** Délégation écrite, inventaire des collectes et des tiers validé, EFVP approuvée et texte des conditions FR/EN : à fournir par Matt ou Pierre Lévesque dans le dossier Drive BMBD. Ensuite seulement : route `/terms` et lien de pied de page (la clé i18n `footer.terms` existe), test, PR.
4. **Sites des 16 autres marques servis par la même app (`*.on2go.ca`).** La puce d'emplacement de l'accueil et `/order` affichent « BMBD NDG ». Les promotions téléphoniques disent « Appelez BMBD NDG », et `/offers` a pour titre « Offres BMBD ». Décision de Matt requise : quel lieu de ramassage afficher pour une marque franchisée. Cas Po Poulet : « Saint-Léonard seulement, NDG jamais mentionné », alors que le ramassage Clover se fait à NDG. Rien n'est corrigé avant cette décision. Ce point ne touche pas `bmbd.ca`.

### Prochaines actions, dans l'ordre
1. Propriétaire : secret `BMBD_COOLIFY_API_TOKEN` dans Actions.
2. Propriétaire : variables Clover, `DATABASE_URL` et `PPP_ORDER_ACCESS_SECRET` dans Coolify, puis redéploiement.
3. Session suivante, après 1 et 2 : vérifier `/healthz` = SHA de `main` (apex et www), `/api/public/clover-menu` → 200 et `checkout.card=true`. Pas de commande ni de paiement sans accord.
4. Matt ou Pierre : textes Loi 25 et conditions → la session suivante crée `/terms`.
5. Matt : libellé d'emplacement des marques franchisées → la session suivante corrige les 4 textes visés au point 4.

## Certification LIVE — 11 décembre 2026, 10 h 15 HNE

Cette section remplace les états « NON CERTIFIÉ » plus bas, qui décrivaient le 10 décembre. Relevés directs du 11 décembre 2026, depuis un accès réseau qui résout bmbd.ca (curl + Chromium).

### Production = main
- `https://bmbd.ca/healthz` → 200 `{"status":"ok","service":"bmbd","commit":"0a6e474638ca4d4496ffa8e75adc63cdca684f20"}`. Ce SHA est la tête de `main` au contrôle (fusion de la PR #35, 2026-12-11 10:13 HNE). CI « PPPMTL CI » de ce SHA : les deux jobs en succès (run `48811117306`).
- Le workflow GitHub « Deploy BMBD to Coolify » échoue toujours à l'étape « Check Coolify deployment credential » (runs `48811010075`, `48811279202`) : aucun secret Coolify dans Actions. La production a donc été mise à jour par une autre voie (Coolify directement). Le CD automatique reste à brancher (voir « Reste »).
- `https://www.bmbd.ca/` → 200.

### Pages et fichiers servis (HTTP 200)
`/`, `/menu`, `/about`, `/contact`, `/offers`, `/rewards`, `/locations`, `/faq`, `/help`, `/gift-cards`, `/order`, `/checkout`, `/privacy.html`, `/data-deletion.html`, `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/api/mobile/v1/catalog`. `/terms` → 404 (aucun texte de conditions fourni, voir « Reste »).

### Contenu vérifié
- Accueil : titre « Bin Molle & Bin Dure | Gaufres et desserts à Montréal », `lang=fr-CA`, 0 occurrence visible de « PPP », 0 `alt` « PPP », lien `tel:+14509994999`.
- Menu : H1 « Le menu Bin Molle & Bin Dure complet », **195 produits**, 0 « Bol Choix du Chef », Gâteau Oréo à 7,99 $, sous-marins 14" présents. Catalogue mobile : 192 articles commandables.
- Logo officiel : `/brand/bmbd-logo.png`, `/brand/bmbd-logo-badge-256.webp`, `/brand/icon-512.png` servis avec la même empreinte SHA-256 que le dépôt (`e2145c3f…`, `061ff31c…`, `768a1f6d…`) ; favicon, apple-touch-icon, manifeste et `og:image` présents dans le HTML ; logo affiché dans l'en-tête, la fiche et le pied de page ; `logo` du catalogue mobile = `https://bmbd.ca/brand/bmbd-logo-badge-512.png`.
- Navigateur (Chromium, 1280 px et 390 px, `fr-CA`) : `/`, `/menu`, `/about` sans erreur console ni réponse 4xx, sans défilement horizontal.
- Commande : le bouton « Commander en ligne » mène à `https://www.clover.com/online-ordering/6280` → `https://6280.cloveronline.com/menu/all`, boutique Clover « On2GO.ca », 6284 av. Somerled, (450) 999-4999, menu complet (rendu vérifié dans le navigateur, sans commande ni paiement).

### Reste (hors code, actions propriétaire — aucune invention)
1. **Paiement par carte dans le site** : désactivé en production (`checkout.onlineOrdering=false`, `card=false`) et `/api/public/clover-menu` → 503 « Live Clover menu unavailable ». Cause dans le code : variables Coolify absentes de l'app `td7hwku7bjyfq5gb82fotapc` (`CLOVER_MERCHANT_ID`, `CLOVER_API_TOKEN`, `CLOVER_ECOMM_PRIVATE_KEY`, `CLOVER_WEBHOOK_SECRET`, `DATABASE_URL`). La commande en ligne passe par la boutique Clover hébergée ci-dessus (décision Matt : « commande = Clover »).
2. **CD automatique** : ajouter le secret Actions `BMBD_COOLIFY_API_TOKEN` (jeton limité à l'app `td7hwku7bjyfq5gb82fotapc`) pour que chaque fusion sur `main` se déploie seule. Le jeton n'a pas été fourni à la session du 11 décembre.
3. **Loi 25 / conditions** : délégation écrite, inventaire des collectes et tiers validé, EFVP approuvée et texte des conditions d'utilisation FR/EN (route `/terms` à créer ensuite) — documents à fournir par Matt / Pierre Lévesque.

Aucun achat, paiement, commande, modification Clover, DNS ou Coolify n'a été fait pendant ce contrôle.

## État Clover actualisé — 10 décembre 2026

Les 19 articles nº 4 à 22 existent dans l’inventaire du marchand partagé. Les identifiants réels et les prix vérifiés figurent dans [NOTES.md](NOTES.md). Les instructions de création plus bas sont historiques. Le code associe 192 articles disponibles aux 195 entrées visibles. Les trois promotions restent téléphoniques. Sur le domaine BMBD, le dernier GET de `/api/public/clover-menu` renvoyait HTTP 503 avec le texte « Live Clover menu unavailable ». Vérifier l’accès du service BMBD à Clover et sa version déployée avant de certifier la caisse.

## Reprise du 10 décembre 2026 — logo et vérification de publication

Le logo officiel est intégré à `main` depuis le commit `31fbf9e` (PR nº 4). L’original de 206 518 octets a la même empreinte SHA-256 sur GitHub et dans les deux dossiers Drive concernés. La copie du dossier client BMBD et le classement du visuel dans son dossier Canva sont vérifiés.

Les deux domaines répondaient en HTTPS sur `d4425854` lors du contrôle suivant la fusion. Sur chacun, l’accueil, le menu, la confidentialité et la caisse répondaient 200, et le nouveau fichier `/brand/bmbd-logo.png` répondait 404. Réconcilier le SHA et l’empreinte du fichier après déploiement. La relève Drive signale une reconstruction déjà en file et une erreur de résolution de coolify-redis. Vérifier cette tâche avant de relancer BMBD.

Cette révision sert les polices Anton et Barlow depuis le site et aligne le nom du responsable de la confidentialité en anglais sur celui du texte français. Le journal Drive BMBD consigne les données et les fournisseurs observés dans le code pour la validation interne. Les 19 identifiants Clover restent à confirmer sur le marchand partagé après authentification. La délégation signée, l’évaluation des facteurs relatifs à la vie privée approuvée et les conditions propres au restaurant restent à obtenir. Avis de fin en attente.

## Fait et vérifié (sur cette branche)
- Base de code de takatakca/pppmtl copiée telle quelle (TanStack Start, Postgres, Clover) ; seules les marques/données changent.
- `bun run typecheck` : OK. `bunx vitest run` : 285 réussis, 14 ignorés, 0 échec. `vite build` : OK (dernier passage avant ces derniers correctifs ; à relancer en CI).
- Marque par défaut = BMBD ; adresses NDG 6280 Somerled et Saint-Léonard 5839 Jean-Talon E ; 450-999-4999 ; 11 h–23 h ; Hochelaga retiré ; « breuvage » dans le texte affiché.
- Anciennes pages statiques déplacées dans `site-legacy/`.
- Menu : 198 articles du v3 (`src/data/bmbd-v3.ts`), prix magasin renseignés 198/198 depuis 2026-12-10 (voir § Réponses de Matt, point 6).
- Textes de marque BMBD : fiche `src/config/brands.ts` (description + à propos FR/EN), affichés par le site (section « À propos », `src/components/franchise/brand-store.tsx`).
- Exploitant légal inscrit dans `public/privacy.html` et `public/data-deletion.html` (voir § Réponses de Matt, point 2).
- Photos : bmbd.ca/images/... répond 404 (vérifié), donc seules les photos Clover sont utilisées ; les articles sans photo s'affichent sans image.
- **Déployé et vérifié en direct sur https://bmbd.ca/ (2026-12-10, voir §5)** : app Coolify `td7hwku7bjyfq5gb82fotapc`, running:healthy, commit `d4425854` ; menu 195 en ligne, Oréo 7,99 $, bols Choix du Chef absents, 19 articles téléphone seulement en attendant la création Clover.

## Réponses de Matt — 2026-12-10 (appliquées)
Ordre de Matt : ne plus redemander ces 8 points ; l'information est dans GitHub et Google Drive ; les notes vivent aux deux endroits (ce fichier + document Drive « BMBD — Notes de finalisation 2026-12-10 (Taktak) », dossier BMBD).

### 1. Logo officiel — NOUVEAU LOGO À ALLER CHERCHER (désignation précédente ANNULÉE)
- ⚠️ CORRECTION (Matt, 2026-12-10, 2e ronde) : le fichier Drive « Logo BMBD.png » (2026-12-08) est l'ANCIEN logo — export du design Canva « BMBD 24/7 » (DAGVZ7GkR2U, « 6241 BLVD LÉGER » + « 24/7 »). **NE JAMAIS l'utiliser.** La désignation du matin 2026-12-10 (avec condition de réexport) est annulée et remplacée par ce qui suit.
- Le NOUVEAU logo BMBD a été refait dans ChatGPT : il est dans la **librairie ChatGPT du compte takatak.ca@gmail.com** — les 18 logos refaits y sont tous. À extraire depuis cette librairie (session PC ChatGPT, compte takatak.ca@gmail.com — ÉCRAN 4) vers Canva + Drive (dossier propre BMBD), puis à poser sur le site (remplace le logo texte). Vérifié 2026-12-10 : aucun fichier image modifié après 2026-12-08 dans le Drive connecté — le nouveau logo n'y est PAS encore.
- En attendant, le site affiche un logo texte. Icônes PWA = favicon.png provisoire.

### 2. Exploitant légal — DÉSIGNÉ ET INSCRIT
- Exploitant : **Matthieu Wallace-Bernard, président de Quadro Holdings Ltée** (décision Matt, 2026-12-10). Entité légale : Quadro Holdings Ltée, NEQ 1176760537. Inscrit dans `public/privacy.html` et `public/data-deletion.html` (FR + EN).
- Note de divergence (consignée, pas une question) : COMPANY-INFORMATION.md v3 (2026-10-31, fichier maître) nomme Pierre Lévesque président depuis 2024-10-01 et « Matthew Wallace Barnard » Décideur (opérations, comptes plateformes). La désignation de Matt prime pour le site ; COMPANY-INFORMATION.md reste à réconcilier.

### 3. Liens de commande — CLOVER, rien d'autre à valider
- La commande du site = Clover uniquement. Système unique : marchand maître On2GO.CA (YJ4W50YPJQSQ1), même menu partout ; le site commande déjà via Clover.
- Les mentions Uber Eats / DoorDash / Skip du pied de page et du checkout sont des données héritées de la copie PPPMTL (fiches cuisines, `src/config/brands.ts`) ; elles ne font pas partie de la commande du site et ne sont pas à valider comme liens de commande.

### 4. Rabais d'inscription — RETIRÉ
- Matt n'a jamais demandé d'inscription ni de rabais pour le restaurant : aucun montant, point fermé (2026-12-10).
- La popup d'inscription est celle de PPPMTL.com, copiée à l'identique (`src/components/acquisition/acquisition-popup.tsx`, trilingue FR/EN/ES, sans montant — vérifié dans le code) — elle reste telle quelle, comme sur PPPMTL ; le point « montant du rabais » n'existe plus.

### 5. Déploiement — FAIT ET VÉRIFIÉ EN DIRECT (2026-12-10)
- Procédure (Matt, 2026-12-10) : copier PPPMTL.com à grandeur et ne changer que le logo ; l'accès suit cette procédure, ne pas redemander.
- **LIVE : app BMBD Coolify `td7hwku7bjyfq5gb82fotapc`** (projet PPPMTL `plxfcfatxd3xclskbfvingdk`, serveur vps2, env. production) — build pack **dockerfile**, image `node:22-bookworm-slim`, port 3000, healthcheck `/healthz` actif, domaines `https://bmbd.ca`, `https://www.bmbd.ca` + aperçu `http://td7hwku7bjyfq5gb82fotapc.209.145.49.63.sslip.io`. Statut **running:healthy** ; commit déployé `d4425854a90098404fbb2e2410c26c8d35b3dc89` (main). PR #2 fusionnée (commit de fusion `96a75fe1797329d7feb3297054c08630d74072f2`).
- **Vérifié en direct sur https://bmbd.ca/ (2026-12-10)** : `/` 200 (70 555 o, vrai site — l'ancienne page « bientôt » de 1 933 o est partie), `www.bmbd.ca` 200, `/healthz` 200 (commit `d4425854`), `/menu` 200 (601 Ko) : Gâteau Oréo **$7.99**, **0** « Bol Choix du Chef », 8 sous-marins 7" seulement (les 14" attendent la création Clover), lien `tel:+14509994999` présent. `static-sites` ne sert plus bmbd.ca (21 domaines restants, `nutrishake.ca` 200 vérifié — aucun dégât collatéral).
- **Cause de l'échec nixpacks — PROUVÉE (2026-12-10)** : le plan nixpacks génère `ENTRYPOINT ["/bin/bash", "-l", "-c"]` et Coolify passe `start_command` découpé : le conteneur n'exécutait que `node` seul (REPL, stdin EOF, sortie immédiate, zéro log, restart en boucle, 3 déploiements échoués). Preuve : avec la commande entre guillemets, le log conteneur donne `/bin/bash: line 1: node .output/server/index.mjs: No such file or directory` (la chaîne entière traitée comme un seul nom de commande). **Ne pas recréer d'app nixpacks avec une start_command multi-mots sur cette version de Coolify** ; l'app `pppmtl` tourne parce que son conteneur date d'avant — ne pas la redéployer sans revérifier.
- **Solution déployée — Dockerfile auto-clone (`Dockerfile`, main)** : l'API Coolify `POST /applications/dockerfile` exige le contenu inline (`dockerfile`, base64) + `dockerfile_location` = `/Dockerfile`, ignore `git_repository`/`ports_exposes` à la création (à PATCHer après), et — point clé — **une app créée avec un contenu inline ne clone JAMAIS le dépôt** (contexte de build = le seul Dockerfile, 696 o ; 2 déploiements échoués sur `COPY package.json`). Le Dockerfile clone donc lui-même le dépôt (`git clone --depth 1 --branch main https://github.com/takatakca/BMBD.CA .`, git + ca-certificates installés), puis `bun install --frozen-lockfile` + `bun run build`, `CMD ["node", ".output/server/index.mjs"]` en liste JSON (aucun shell). Déployer avec `force_rebuild=true` pour un clone frais (ou quand `SOURCE_COMMIT` change). **Le healthcheck Docker exige `curl` ou `wget` DANS l'image** (sinon « curl: not found », rollback malgré un serveur sain — vécu) : `curl` est installé dans le Dockerfile. Les domaines se règlent via le champ **`domains`** (le champ `fqdn` est refusé en PATCH : « Use the domains field ») ; un domaine déjà pris ailleurs donne 409 (retirer d'abord de l'ancienne app, sans `force_domain_override`). **Après tout changement de domaines, redémarrer les DEUX apps** (la nouvelle pour prendre les labels Traefik, l'ancienne pour les perdre) — sinon l'ancien routage persiste (vécu : bmbd.ca servait encore la page « bientôt » après le déplacement, jusqu'au redémarrage de `static-sites`).
- Détail cosmétique : `/healthz` répond `"service":"pppmtl"` (route héritée de la copie PPPMTL, `src/routes/healthz.tsx`) — le commit affiché est le bon ; à renommer en passe dev si besoin.

### 6. Menu — IDENTIQUE PARTOUT + liste exacte des 25 + prix corrigés
- Règle (Matt, 2026-12-10) : le menu est IDENTIQUE dans les 18 franchises — mêmes 198 articles, mêmes prix, partout, toujours. Les noms de marques sont des noms de marketing enregistrés ; les opérations sont les mêmes (mêmes adresses, même caisse Clover unique).
- Vérifié par le code du dépôt (exécution de `src/data/bmbd-v3.ts`, 2026-12-10, recoupé avec `data/menu.json`) : 198 articles v3, 173 commandables en ligne via Clover, 25 sans article Clover (commande par téléphone 450-999-4999 en attendant).

### Décisions de Matt 2026-12-10 (2e ronde) — APPLIQUÉES DANS LE CODE
- **CRÉER dans Clover, en ligne — 19 articles (nº 4 à 22)** : les 8 sous-marins 14" (nº 4–11), les 2 brochettes (nº 12–13), le gâteau entier (nº 14), le cheesecake entier (nº 15) et les 7 extras/substitution (nº 16–22). Les extras ne doivent jamais manquer. **Création non exécutée ici** : aucune écriture Clover possible depuis cette session (pas de connecteur ni de jeton Clover) — feuille de création exacte ci-dessous (§ Création Clover — 19 articles). Après la création : régénérer le snapshot (`bun run clover:snapshot`), ajouter les 19 créneaux dans `src/config/clover-item-map.ts`, revérifier (192 commandables en ligne), puis redéployer.
- **NE PAS créer en ligne — les 3 promos emporter (nº 1 à 3)** : téléphone seulement ; elles restent affichées sur le site (mode ramassage). Aucun changement de code nécessaire — elles sont déjà sans créneau Clover, affichées avec commande par téléphone.
- **Les 3 bols Choix du Chef (nº 23 à 25) — HORS MENU EN LIGNE** : ce sont des promotions/marketing ; ils n'apparaissent PAS dans le menu en ligne et ne sont pas créés dans Clover pour la commande en ligne. Appliqué dans le code : `ONLINE_MENU_EXCLUDED` dans `src/data/bmbd-v3.ts` (le catalogue maître v3 reste à 198 articles avec leurs prix) ; test `src/lib/integration/__tests__/clover.test.ts` assertant leur absence. Ils existent déjà dans Clover (catégorie « Bol Choix du Chef », 5AD19KM4MA7FP) mais restent hors ligne.
- **Comptes vérifiés par le code (2026-12-10)** : catalogue maître v3 = 198 ; menu en ligne = **195** (198 − 3 bols) ; commandables en ligne = 173 (→ 192 après création des 19) ; téléphone seulement = 22 (3 promos + 19 à créer). Tests : 285 réussis, typecheck OK, lint OK sur les fichiers touchés, `vite build` OK (`.output/server/index.mjs` généré).

## Les 25 articles du menu maître v3 sans créneau Clover (affichés, commande par téléphone seulement)
Liste exacte, générée du site (`menuItems` sans `cloverItemId`) et recoupée avec data/menu.json (même prix, même catégorie v3 : « Menu promotionnel » est affichée sous Promo Pizza, « EXTRA » sous Extras, « Bol Choix du Chef » sous Salades). **Décisions Matt 2026-12-10 (2e ronde) : nº 4–22 = CRÉER dans Clover (19, voir feuille ci-dessous) ; nº 1–3 = téléphone seulement ; nº 23–25 = hors menu en ligne (exclus du code).**

| # | Article (nom exact) | Catégorie | Prix magasin v3 |
|---|---|---|---|
| 1 | Promo — Une pizza large 14" (emporter seulement) | Promo Pizza | 16.99 $ |
| 2 | Promo — Repas familial (emporter seulement) | Promo Pizza | 40.99 $ |
| 3 | Promo — Super familial (emporter seulement) | Promo Pizza | 59.99 $ |
| 4 | Sous-marin Pepperoni — 14" | Sous-Marins | 16.00 $ |
| 5 | Sous-marin Shawarma — 14" | Sous-Marins | 17.50 $ |
| 6 | Sous-marin Shish Taouk — 14" | Sous-Marins | 17.50 $ |
| 7 | Sous-marin Steak — 14" | Sous-Marins | 16.75 $ |
| 8 | Sous-marin Poulet — 14" | Sous-Marins | 16.75 $ |
| 9 | Sous-marin Gyros — 14" | Sous-Marins | 16.75 $ |
| 10 | Sous-marin Tacos — 14" | Sous-Marins | 16.75 $ |
| 11 | Sous-marin Végétarienne — 14" | Sous-Marins | 16.00 $ |
| 12 | Brochette de Poulet | Pita / Wrap / Assiette | 5.00 $ |
| 13 | Brochette de Porc | Pita / Wrap / Assiette | 5.00 $ |
| 14 | Gâteau entier — au choix | Desserts | 58.95 $ |
| 15 | Cheesecake entier — au choix | Desserts | 60.00 $ |
| 16 | Sauce extra | Extras | 1.50 $ |
| 17 | Extra garniture — salades | Extras | 3.50 $ |
| 18 | Extra sauce — burgers | Extras | 1.00 $ |
| 19 | Extra pizza — Fromage | Extras | 3.99 $ |
| 20 | Extra pizza — Garniture | Extras | 2.00 $ |
| 21 | Extra pizza — Viande | Extras | 3.99 $ |
| 22 | Substitution — petite poutine | Extras | 4.00 $ |
| 23 | Bol Choix du Chef — Salade régulière | Salades | 8.16 $ |
| 24 | Bol Choix du Chef — Salade César | Salades | 10.49 $ |
| 25 | Bol Choix du Chef — Salade grecque | Salades | 10.99 $ |

- Prix corrigés (2026-12-10) :
  - Gâteau Oréo — **CORRECTION INVERSÉE (décision Matt 2026-12-10, 2e ronde : même prix que les autres gâteaux)** : les 7 autres gâteaux sont à 7,99 $ en magasin (Nutella, Skor, Citron, Carotte, Amaretto, Ferrero Rocher, Red Velvet — vérifié v3 + Clover) ; les cheesecakes sont à 8,25 $. L'Oréo était le seul gâteau à 8,00 $ dans le v3. **Le v3 a été aligné sur 7,99 $** (magasin 7,99 $, livraison 9,59 $ = 7,99 × 1,20, comme les autres gâteaux) dans `src/data/menu.v3.json`. **Clover n'a rien à corriger** : il affichait déjà 7,99 $ (article 9PZ89C9Y5VJA0). L'ancienne consigne « corriger dans Clover 7,99 → 8,00 $ » était fausse et est annulée. Écart v3/Clover : 0 sur les 173 commandables.
  - (2) FROMAGE FETA : prix magasin **2,79 $** (Clover SH6288Z189A7W, 279¢ ; confirmé identique dans pppmtl). Corrigé dans `src/data/menu.v3.json` (était null ; l'article est bien dans le v3, commandable en ligne). Livraison v3 3,99 $ inchangée (ratio ×1,43, exception à la règle ×1,20 — laissé tel quel).
  - Bol Choix du Chef — Salade grecque : prix magasin **10,99 $** (Clover S4ER0SF250TRM, 1099¢ ; ligne 25 du tableau ci-dessus, corrigée de « prix à confirmer »). Corrigé dans `src/data/menu.v3.json` (était null). Vérification : 10,99 × 1,40 = 15,39 $ = livraison v3 (règle Bol Choix du Chef ×1,40).
  - Depuis cette correction : prix magasin renseignés 198/198, aucun null dans le v3.

## Création Clover — 19 articles (feuille exacte, décision Matt 2026-12-10)
Marchand : On2GO.CA (YJ4W50YPJQSQ1). Prix Clover = prix magasin v3 (en cents). Nom exact = titre v3 (les sous-marins 14" gardent le « — 14" » : Clover vend déjà les 8 sous-marins sans taille, ce sont les 7"). Catégories Clover = IDs du snapshot `src/data/clover/inventory.snapshot.json` (2026-10-29). Ne rien créer d'autre : ni les 3 promos (téléphone), ni les 3 bols (hors ligne).

| # | Article Clover (nom exact) | Prix | Catégorie Clover | ID catégorie |
|---|---|---|---|---|
| 4 | Sous-marin Pepperoni — 14" | 16,00 $ (1600¢) | Sous-Marins | CBEYC2BRMFQJG |
| 5 | Sous-marin Shawarma — 14" | 17,50 $ (1750¢) | Sous-Marins | CBEYC2BRMFQJG |
| 6 | Sous-marin Shish Taouk — 14" | 17,50 $ (1750¢) | Sous-Marins | CBEYC2BRMFQJG |
| 7 | Sous-marin Steak — 14" | 16,75 $ (1675¢) | Sous-Marins | CBEYC2BRMFQJG |
| 8 | Sous-marin Poulet — 14" | 16,75 $ (1675¢) | Sous-Marins | CBEYC2BRMFQJG |
| 9 | Sous-marin Gyros — 14" | 16,75 $ (1675¢) | Sous-Marins | CBEYC2BRMFQJG |
| 10 | Sous-marin Tacos — 14" | 16,75 $ (1675¢) | Sous-Marins | CBEYC2BRMFQJG |
| 11 | Sous-marin Végétarienne — 14" | 16,00 $ (1600¢) | Sous-Marins | CBEYC2BRMFQJG |
| 12 | Brochette de Poulet | 5,00 $ (500¢) | Pita / Wrap / Assiette | NM0H0VPA48F0E |
| 13 | Brochette de Porc | 5,00 $ (500¢) | Pita / Wrap / Assiette | NM0H0VPA48F0E |
| 14 | Gâteau entier — au choix | 58,95 $ (5895¢) | Desserts | A2V1YG81E2CYY |
| 15 | Cheesecake entier — au choix | 60,00 $ (6000¢) | Desserts | A2V1YG81E2CYY |
| 16 | Sauce extra | 1,50 $ (150¢) | EXTRA | 27S80B76DAEWJ |
| 17 | Extra garniture — salades | 3,50 $ (350¢) | EXTRA | 27S80B76DAEWJ |
| 18 | Extra sauce — burgers | 1,00 $ (100¢) | EXTRA | 27S80B76DAEWJ |
| 19 | Extra pizza — Fromage | 3,99 $ (399¢) | EXTRA | 27S80B76DAEWJ |
| 20 | Extra pizza — Garniture | 2,00 $ (200¢) | EXTRA | 27S80B76DAEWJ |
| 21 | Extra pizza — Viande | 3,99 $ (399¢) | EXTRA | 27S80B76DAEWJ |
| 22 | Substitution — petite poutine | 4,00 $ (400¢) | EXTRA | 27S80B76DAEWJ |

Après la création (par la session Clover ou Matt lui-même) : noter ici les 19 nouveaux IDs Clover, régénérer le snapshot (`bun run clover:snapshot`), ajouter les 19 créneaux dans `src/config/clover-item-map.ts`, revérifier par le code (192 commandables en ligne, 3 promos téléphone seulement), puis redéployer.

### 7. Textes de marque + Loi 25 — SOURCES TROUVÉES (GitHub + Drive)
- Textes de marque (source : fiche BMBD, `src/config/brands.ts`) — à propos FR :
  - « Une slush bleue ou rouge, du petit au grand format, une gaufre ou une crêpe avec le coulis de votre choix : le dessert parfait après le souper. »
  - « Pour fêter : cheesecake Oreo ou aux brisures de chocolat, à la pointe ou en gâteau complet. Et un root beer, un cream soda ou un breuvage gazeux bien froid. »
  - Versions EN dans le même fichier ; description FR/EN dans la même fiche. Page /about : « Notre histoire | Bin Molle & Bin Dure ». Année d'établissement : 2019 (règle COMPANY-INFORMATION v3 — premier restaurant de Matt).
  - Divergence repérée (à corriger en passe dev, pas une question) : la méta-description de /about (`src/routes/about.tsx`) mentionne encore Sainte-Catherine E (Hochelaga), hors périmètre BMBD.
- Loi 25 : responsable = **Pierre Lévesque** (confirmé par Matt, 2026-12-10 ; dossier C4ISSE « Finalisation Loi 25 » 2026-12-09 : politique FR/EN/ES et conditions FR/EN, responsable Pierre Lévesque ; responsable de la protection des renseignements personnels depuis 2026-11-09). Appliqué : le paragraphe « Responsable de la protection des renseignements personnels » de `public/privacy.html` (FR) nomme désormais Pierre Lévesque (l'exploitant-président reste Matthieu Wallace-Bernard dans l'introduction). Reste (hors Matt, volet Loi 25) : délégation écrite, inventaire des collectes/tiers, EFVP — non trouvés dans BMBD.CA ni dans le Drive consulté le 2026-12-10 ; le dossier Loi 25 vit dans C4ISSE.

## Ce qui reste
1. **Clover : créer les 19 articles (feuille exacte ci-dessus, § Création Clover)** — écriture externe, non faite ici (pas d'accès Clover dans cette session). Ensuite : noter les 19 IDs, régénérer le snapshot, ajouter les créneaux dans `clover-item-map.ts`, revérifier (192 en ligne), redéployer.
2. **Logo : extraire le NOUVEAU logo BMBD de la librairie ChatGPT (takatak.ca@gmail.com)** — session PC ChatGPT (ÉCRAN 4) ; JAMAIS l'ancien « Logo BMBD.png » du Drive (annulé). Ensuite : Canva + Drive (dossier BMBD), puis pose sur le site (remplace le logo texte) + redéploiement.
3. Loi 25 : délégation écrite, inventaire des collectes/tiers, EFVP (volet C4ISSE).
4. Divergence /about (Sainte-Catherine E) à corriger en passe dev.
5. Autres marques dans `src/config/brands.ts` : fiches héritées de pppmtl toujours présentes (non servies par défaut) ; à retirer si Matt le demande (touche beaucoup de tests).
6. Concurrent : voir COMPETITOR.md (Atlas Pizza).
7. Cosmétique : `/healthz` répond `"service":"pppmtl"` (route héritée) — renommer en passe dev si besoin.

## Mise à jour 2026-12-10 (Taktak)
Vérifié : CI GitHub « PPPMTL CI » verte sur dd5b1c3 (lint corrigé, typecheck, 285 tests, build). Popup d'inscription activé pour BMBD, trilingue FR/EN/ES, sans montant de rabais (aucun montant canonique trouvé dans GitHub/Drive — point retiré depuis par Matt, voir §4). Textes i18n « PPP » → « BMBD ». Aucun traceur tiers (GTM, pixel, etc.) trouvé dans src/ ni public/ (recherche de code, pas un audit réseau).

### Non vérifié (aucun navigateur/réseau live ici)
Chevauchement bulle d'aide / CTA sur mobile, préférence de langue par navigateur, refus/retrait de consentement, parcours de paiement. Ratio ×1,15 ramassage non attesté au checkout.

## Revérification 2026-12-10 (soir) — Taktak
Vérifié sur `main` (7732778) : `bun run typecheck` OK ; `bunx vitest run` 285 réussis / 14 ignorés / 0 échec ; CI GitHub verte sur 7732778, d442585 et a1279ea ; PR #2 fusionnée (96a75fe).
LIVE vérifié en direct (curl) : https://bmbd.ca/ 200 (70 555 o), www 200, /healthz 200 (commit d4425854), /menu 200, /offers 200, /rewards 200, /contact 200 ; « Bol Choix du Chef » absent du /menu en ligne (0 occurrence).
Concurrent : COMPETITOR.md complété avec le site officiel consulté en direct (atlaspizza.ca, emplacement Plateau) ; écart utile noté : visibilité végétarien/végane.
Rien d'inventé : textes de marque, logo (nouveau logo toujours à extraire de la librairie ChatGPT takatak.ca@gmail.com — non accessible d'ici), documents Loi 25 et création des 19 articles Clover restent en attente (voir « Ce qui reste »).

## Passe correctifs + parcours navigateur — 2026-12-10 (Taktak)
**Corrigé dans le code (branche taktak/bmbd-verif-2026-12-10, PR #3)** : /about (plus de Sainte-Catherine E ni d'histoire PPP inventée : ancienne adresse Léger mentionnée sobrement, cf. presence-directory « legacy ») ; /healthz répond `"service":"bmbd"` ; ~480 textes visibles « PPP » → « BMBD » (i18n, compte, aide, accueil, FAQ) ; `BRANDS` ne contient plus que BMBD (les 17 autres fiches héritées restent comme données non servies, `ALL_BRANDS_FROM_PPPMTL`) ; lien « Confidentialité » (/privacy.html) ajouté au pied de page. Tests multi-marques hérités mis en `it.skip` (23 ignorés) + nouveau test bmbd-only. CI verte sur 329cdd3 (avant le lien de pied de page).
**NON DÉPLOYÉ** : ces correctifs ne sont PAS sur bmbd.ca tant que la PR #3 n'est pas fusionnée et l'app Coolify redéployée (`force_rebuild=true`) — aucun accès Coolify depuis cette session.
**Parcours vérifiés dans Chrome sur https://bmbd.ca/ (version déployée AVANT ces correctifs)**, viewport 400 px : pas de défilement horizontal ; langue = langue du navigateur (en-US → anglais), bouton FR bascule (`lang=fr-CA`) et la préférence persiste sur /menu ; /menu ouvre la fiche article (DUO breuvage +2,50 $, TRIO +5,00 $ conformes) ; ajout au panier OK ; /checkout atteint : cueillette/livraison, pourboire, « Paiement sécurisé par Clover », total taxes incluses ($2,99 + TPS/TVQ $0,45 + pourboire $0,45 = $3,89) — **arrêté avant « Commander », aucun paiement**. Anomalies constatées sur la version déployée (corrigées dans PR #3, à revérifier après déploiement) : « PPP » visible ~11 fois sur l'accueil, titre de menu « LE MENU PPP COMPLET », étiquette « PPP NDG » au checkout, « PPP Direct » au pied de page. Anomalies restantes : le titre d'onglet reste en anglais après passage en FR ; aucune case de consentement sur l'abonnement infolettre ; pas de page « Conditions » ; le bouton héros « Commander en ligne » pointe vers Uber Eats (donnée héritée) alors que Matt a décidé Clover — à trancher en passe dev avec Matt ; captures d'écran impossibles (rendu gelé), vérification faite par le DOM.

## Anomalies traitées — 2026-12-10 (Taktak, PR #3)
- **Bouton « Commander en ligne » de l'accueil : déjà Clover.** Correction de ma note précédente : le HTML servi par https://bmbd.ca/ montre `href="https://www.clover.com/online-ordering/6280"` (premier bouton) ; Uber Eats n'est qu'un bouton secondaire. Aucun changement de code nécessaire.
- **Titre d'onglet selon la langue** : pour `/` et `/menu` (EN/FR/ES), via `HtmlLangSync` dans `__root.tsx`. Les autres pages gardent leur titre anglais statique (traductions de titres à fournir/valider si Matt le veut). Vérifié par typecheck/tests/CI ; pas encore vérifié dans un navigateur (non déployé).
- **Infolettre** (`/connect`) : case de consentement explicite **obligatoire** (jamais pré-cochée) + bouton « S'abonner » désactivé tant qu'elle n'est pas cochée ; texte : consentement aux offres par courriel, désabonnement en tout temps. Les abonnements ne sont toujours pas enregistrés (`marketingPersistenceEnabled` faux) : affiché comme « Bientôt disponible ».
- **Page « Conditions » : NON créée.** Le dossier C4ISSE « Finalisation Loi 25 » mentionnerait des conditions FR/EN, mais leur texte n'est ni dans BMBD.CA ni dans le Drive consulté (recherche « Conditions/Terms/Loi 25 » : aucun résultat). Rien n'est inventé. À fournir : le texte des conditions d'utilisation (FR/EN) validé par Matt/juridique ; ensuite : route `/terms` + lien de pied de page (la clé i18n `footer.terms` existe déjà).


## Reprise audit 2026-12-10 — vérification indépendante complémentaire

- HEAD main observé via GitHub : `77327788cc8ff743ec858cd0c6b66b4c23439840` (commit de notes). Le commit applicatif cité dans le registre reste `d4425854a90098404fbb2e2410c26c8d35b3dc89`.
- PR #2 est fusionnée ; PR #3 est encore ouverte et en brouillon. Son titre est « Notes: revérification LIVE + concurrent (Taktak) » et son corps indique « Notes seulement (BLOCKERS.md, COMPETITOR.md) ».
- **Contradiction LIVE constatée pendant la reprise** : l'ouverture publique de `https://bmbd.ca/` via un lecteur web externe a renvoyé le titre « Bin Molle & Bin Dure — Montréal » mais le corps « Notre nouveau site arrive bientôt » et un lien vers ON2GO. Ce résultat contredit le relevé direct antérieur du 2026-12-10 qui indiquait le vrai site (70 555 octets). L'accès réseau direct depuis l'environnement d'audit a échoué par résolution DNS ; les chemins `/healthz` et `/menu` n'ont donc pas pu être certifiés dans cette reprise. **Ne pas déclarer LIVE certifié sur la seule base de l'ancien relevé** ; vérifier DNS/routage et l'app Coolify active avant toute annonce de fin.
- L'analyse concurrente antérieure est complétée par le site officiel `https://atlaspizzandg.com/` : adresse publiée 6555 av. Somerled, commande livraison/ramassage, menu pizza, pâtes, sandwichs, burgers, salades, poulet, desserts, sous-marins et poutines. Source externe consultée le 2026-12-10 : https://atlaspizzandg.com/ ; fiche comparative consultée : https://meilleurpizza.ca/pizzerias/atlas-pizza-montreal-2/ (note publiée 3,5/5, 384 avis au 1 décembre 2026). Différenciateur BMBD à préserver : crémerie/desserts + menu partagé multi-franchises et commande Clover directe, mais seulement si parcours de commande réel est confirmé.
- Écarts de code confirmés par recherche GitHub sur HEAD : `src/routes/about.tsx` contient encore une méta-description qui dit « PPP » et « Sainte-Catherine E » ; `src/routes/locations.index.tsx` répète une description erronée de Sainte-Catherine E ; `src/routes/healthz.ts` renvoie `service: "pppmtl"`. Le contenu de `/about` contient aussi plusieurs textes visibles PPP hérités. Ces changements nécessitent un correctif de marque plus large et une CI avant déploiement ; non modifiés pendant cette reprise.
- Toujours bloquants pour une finalisation 100 % : logo officiel nouveau inaccessible depuis la session de travail (ne pas utiliser l'ancien logo Drive), création des 19 articles Clover et récupération de leurs IDs, et livrables Loi 25 (délégation, inventaire, EFVP). Aucun achat, paiement Clover, publication externe, fusion de PR ni déploiement n'a été effectué pendant cette reprise.

- **Correction d'audit PR #3** : bien que le corps du PR le décrive comme « Notes seulement », la liste GitHub paginée des fichiers modifiés contient 80 chemins, incluant composants UI, configuration, menu, checkout/paiements, Clover, mobile, routes, tests et SQL. PR #3 est donc un chantier applicatif substantiel déjà en cours ; ne pas créer de branche concurrente ni recopier ses changements. Aucune revue enregistrée et aucun thread de revue retourné au moment de ce contrôle. La CI de la mise à jour documentaire main `1bb4fdaf` est encore en cours (typecheck + PostgreSQL) ; pas de conclusion CI à annoncer.

- Vérification complémentaire de la bibliothèque ChatGPT (recherche sémantique dans Library pour le nouveau logo BMBD) : aucun fichier logo BMBD refait n'a été retrouvé dans les résultats pertinents ; les visuels remontés sont des créations promotionnelles Food Hub composites et ne sont pas des sources sûres du logo officiel. Ne pas les substituer. Aucun outil/connecteur Clover n'est disponible dans les actions connectées de cette session ; les 19 créations et leurs IDs restent donc bloqués sur l'accès Clover autorisé.


## Reprise du 10 décembre 2026, 16 h 40 HNE — état avant publication

La lecture HTTPS directe de `https://bmbd.ca/healthz` donne le commit `d4425854a90098404fbb2e2410c26c8d35b3dc89`. Chrome affiche les desserts et le lien Clover. La page d’attente relevée par le lecteur de recherche avait été indexée quatre jours plus tôt.

La PR nº 3 contient les corrections du site. Les deux catalogues JSON sont identiques à ceux de main après décodage. Les modifications de cette reprise portent sur le contenu du comptoir à desserts, les images vides de la page À propos, le courriel officiel, les titres, le plan du site, et le formulaire d’infolettre qui ne pouvait enregistrer aucun abonnement. Les anciennes adresses de marques dirigent vers leurs fiches existantes sur le site du groupe. Les 17 fiches du catalogue mobile sont conservées. Tests locaux : 286 réussis, 14 réservés au job PostgreSQL. Vérifier la CI sur la tête fusionnée et relever le nouveau SHA de production.

Le nouveau logo du compte désigné, les 19 identifiants Clover, les pièces Loi 25 propres à BMBD et les parcours de production complets restent à certifier. Avis NON ENVOYÉ. Journal : https://github.com/takatakca/BMBD.CA/pull/3#issuecomment-7601500757


## Reprise consolidée — 2026-12-10 après fusion du logo (source de vérité actuelle)

Cette section remplace les anciens états de PR et de logo consignés plus haut. Les journaux antérieurs restent conservés comme historique.

### Dépôt et PR
- Dépôt : `takatakca/BMBD.CA`, branche `main`.
- HEAD contrôlé : `31fbf9e35db0e3be0f92167be3f3adf8b5cdded8` (commit de fusion du logo officiel, parent main `b4985333d7e9b7045a541383bf80ca7512ffd7d2`, parent branche logo `d57c56a1b6cea7209c3781adc9c5010c5aad8b78`). GitHub retourne une signature vérifiée pour ce commit.
- PR #3 fusionnée : `2e15114ec81ad061ed48debd31bf270da51ef883`.
- PR #5 fusionnée : `da53b464f7745d6f33459922ac2897c48b22676b`.
- PR #6 fusionnée : `2f4b82bc5a91fe66f7308c464e2f5557f3118692`.
- PR #7 fusionnée : `b4985333d7e9b7045a541383bf80ca7512ffd7d2`.
- PR #4 fusionnée : `31fbf9e35db0e3be0f92167be3f3adf8b5cdded8`. La branche logo était en retard de six commits; comparaison GitHub : ses 15 fichiers ne chevauchaient aucun des neuf fichiers modifiés depuis sa base. Fusion régulière sans réécrire les branches récentes.

### Logo — désormais dans le code
- Le fichier `public/brand/bmbd-logo.png` est l'original 1024 px provenant, selon le corps de PR #4, de « Logo de BMBD Crèmerie.png » dans Drive « TAKATAK — Logos et images officiels / Logos » (fichier Drive indiqué : `1Ly58qoNE1N6ub7pZ7nNPQOOvmDrs7diX`). L'image du dépôt a été inspectée visuellement; elle montre le logo rond BMBD « Crémerie », sans l'ancien « BMBD 24/7 ».
- Déclinaisons livrées : `public/brand/bmbd-logo-badge-256.webp`, `bmbd-logo-badge-512.png`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `public/favicon.png`, manifeste PWA, Open Graph et catalogue mobile.
- Le nouveau logo remplace le logo texte dans l'en-tête, le pied de page et la fiche de marque via `src/components/brand/ppp-logo.tsx`, `src/components/franchise/brand-store.tsx`, `src/routes/__root.tsx`.
- Interdit : ancien fichier Drive « Logo BMBD.png » (BMBD 24/7, adresse historique 6241 boulevard Léger). Ne pas le réintroduire.
- Limite de preuve : la PR indique la provenance Drive, mais aucune session/connexion Drive n'était disponible pour comparer le fichier Drive lui-même ou y écrire un compte rendu miroir.

### Tests et CI
- PR #4, SHA branche `d57c56a1b6cea7209c3781adc9c5010c5aad8b78`, workflow run `48658433436` : succès pour « Typecheck, lint, tests and server build » et « PostgreSQL schema and tenant isolation ». Le corps de PR documente `build`, `typecheck`, `lint` et `test` réussis, 289 tests réussis / 14 ignorés.
- Avant fusion du logo, main `b4985333d7e9b7045a541383bf80ca7512ffd7d2`, workflow run `48660658510` : les deux jobs CI sont terminés avec succès.
- Après fusion du logo, commit `31fbf9e35db0e3be0f92167be3f3adf8b5cdded8`, workflow run `48661079192` (run #31) : état observé `queued`, deux jobs encore en attente. Ne pas qualifier la CI post-fusion de verte avant la fin de ce run.

### Vérification publique et déploiement — NON CERTIFIÉ
- Lecture publique du 2026-12-10 via le lecteur web :
  - `https://bmbd.ca/` répond et affiche la vitrine BMBD, les deux adresses et les desserts; des traces visibles de l'ancienne marque restent toutefois servies (alt/labels « PPP », le lien « PPP Direct », la référence « PPP Pizzeria »; le titre de page conserve « Pizza, Chicken & Poutine in NDG »).
  - `https://bmbd.ca/menu` répond avec « 17 categories · 173 products », mais son H1 public reste « The full PPP menu » et des plats de l'ancien catalogue PPP sont encore visibles.
  - `https://bmbd.ca/healthz` est inaccessible au lecteur web. `curl` depuis l'environnement d'audit échoue par résolution DNS (`Could not resolve host: bmbd.ca`). `www.bmbd.ca` et les ressources du nouveau logo n'ont pas pu être vérifiés indépendamment par ce lecteur.
- En revanche, le code de `main` contient `src/routes/healthz.ts` avec `service: "bmbd"` et `src/routes/menu.tsx` avec le titre « The full BMBD menu ». Les observations publiques ne prouvent donc pas que le HEAD `31fbf9e` est déployé.
- Dernier identifiant d'application connu dans les anciennes notes : Coolify BMBD `td7hwku7bjyfq5gb82fotapc`, domaines `bmbd.ca` et `www.bmbd.ca`, Dockerfile auto-clone. Le commit précédemment observé dans le conteneur était `d4425854a90098404fbb2e2410c26c8d35b3dc89`; c'est une preuve historique, pas le commit de production actuel.
- Aucun outil/jeton Coolify, hébergement ou DNS n'est exposé dans cette session. Aucun déploiement ni redémarrage n'a donc été tenté. Le contrôle du domaine et du healthcheck après redéploiement reste un blocage externe d'accès.

### Ce qui reste réellement bloqué
1. **Déploiement et vérification LIVE** : accès Coolify absent; vérifier que l'application et les deux domaines servent le commit `31fbf9e` ou son descendant, `/healthz` 200 et commit exact, l'accueil, le menu et chaque asset logo. Tant que les artefacts publics ne correspondent pas au dépôt, le projet ne peut pas être déclaré LIVE-finalisé.
2. **Clover — 19 créations** : aucun connecteur/jeton Clover accessible. Garder la feuille exacte et les prix/catégories de la section « Création Clover — 19 articles » ci-dessus. Créer uniquement les articles nº 4–22; ne pas créer les trois promos téléphone ni les trois bols exclus du menu en ligne. Après création, consigner 19 IDs réels, mettre à jour `src/config/clover-item-map.ts`, reconstruire le snapshot, tester le total attendu de 192 commandables et déployer. Aucun ID ne doit être inventé.
3. **Loi 25 / conditions** : délégation écrite, inventaire des collectes et tiers, EFVP et texte d'utilisation FR/EN validé non présents dans les sources consultables ici. Le responsable de la protection des renseignements personnels indiqué dans les notes est Pierre Lévesque; l'exploitant indiqué pour le site est Matthieu Wallace-Bernard / Quadro Holdings Ltée. Ne pas rédiger des obligations ou conditions contractuelles à partir d'hypothèses.
4. **Google Drive** : aucun connecteur Drive exposé et aucun onglet Drive dans le navigateur connecté (onglets visibles : cette conversation ChatGPT, ChatGPT, nouvel onglet). Les notes Drive demandées n'ont pas pu être actualisées. Le logo est dans le dépôt, mais son miroir Drive et les notes de continuité Drive restent à faire lorsqu'un accès autorisé sera présent.

Aucun achat, abonnement, paiement, commande de production, modification Clover, modification DNS, déploiement ou email d'achèvement n'a été effectué dans cette reprise. L'avis « TERMINÉ — BMBD » reste NON ENVOYÉ jusqu'à la certification réelle des quatre blocs ci-dessus.


## Rectificatif après contrôle du run CI #31 — 2026-12-10
Le workflow `48661079192` (#31), pour le commit `31fbf9e35db0e3be0f92167be3f3adf8b5cdded8`, est maintenant `completed/success`. Les deux jobs sont terminés avec succès : build Nitro + TypeScript + lint + tests, et PostgreSQL (migrations, tenant isolation, atomic payments, worker leases, tests DB Clover/dispatch). Les anciens paragraphes de cet historique qui disaient « queued » ou « en attente » décrivaient un instant antérieur et ne sont plus l'état actuel.
Google Drive : plugin constaté `DISABLED_BY_ADMIN / NOT_AVAILABLE`; pas d'installation possible. Recherche des plugins Coolify et Clover : aucune intégration pertinente utilisable n'a été retournée.
Le dernier commit documentaire avant ce rectificatif est `1027f332360b2469e5b2a6412984cbde930aba2a`.


## Mise à jour corrective après PR #12 et #13 — 2026-12-10
- Ancienne consigne de création des 19 articles: **remplacée**. Les 19 items existent déjà dans le flux Clover et leurs IDs/prix/catégories/disponibilités sont intégrés à main par PR #12, merge `5088670396331d7d490f22afbbef797b4cb135bf`. Ne pas créer de doublons. Cible menu 195; 192 commandables; trois promotions téléphoniques; trois bols exclus. CI de PR #12 run `48665227586` completed/success sur les deux jobs.
- Runbooks préparatoires PR #13 fusionnés au commit `4ba84bd084874e4f72aa75dd24c77fc57cde9bf6`; les quatre nouveaux fichiers existent en main. PR #13 était doc-only; son run #46 n'était pas encore lancé au dernier contrôle.
- CI post-fusion du commit Clover/main #50 `48667445724` toujours pending; recontrôler. CI verte de PR #12 ne remplace pas le contrôle du commit merge.
- Le site public répond mais ne sert toujours pas le menu/code courant. /menu public reste 17 catégories/173 produits/H1 PPP; accueil garde titre Pizza/Chicken, PPP alt, PPP Pizzeria, PPP Direct. /healthz, www, /api/public/clover-menu, logo et pages privacy non vérifiés; curl DNS échoue.
- Cause code 503: `fetchLiveInventory()` retourne null si CLOVER_MERCHANT_ID ou CLOVER_API_TOKEN/CLOVER_API_KEY manquant, ou si une des trois lectures REST items/modifier_groups/categories retourne non-200/timeout 12s. Variables à contrôler dans Coolify sans exposer de secrets. Page read-only protégée `/admin/integrations` montre seulement la présence des credentials et readiness, sans values ni écriture.
- Aucun déploiement Coolify, changement DNS, création Clover, commande ou paiement n'a été effectué. Le dossier Loi 25 est préparatoire et non approuvé; délégation, inventaire confirmé fournisseurs/localisations, EFVP signée et conditions FR/EN validées restent ouverts.


## Blocage CD confirmé par exécution — 2026-12-10
- Main CI #71 / run `48670409149` sur SHA `8e3c31929ba248f1aed53be673cdda7d7a6fc236`: completed/success, deux jobs verts.
- Workflow Deploy BMBD to Coolify #1 / run `48670622404`: SHA check success, puis échec de `Check Coolify deployment credential`; secrets `BMBD_COOLIFY_API_TOKEN` et `COOLIFY_TOKEN` vides/absents. Aucune étape de synchronisation, aucun PATCH/POST Coolify, aucun rebuild, aucune vérification publique de release. Ce n'est pas un échec de build ou de DNS : le CD n'a pas contacté Coolify.
- Blocage requis pour tout déploiement : un administrateur ajoute le secret Actions de dépôt `BMBD_COOLIFY_API_TOKEN` avec un jeton autorisé uniquement sur l'app BMBD `td7hwku7bjyfq5gb82fotapc`, puis relance le workflow sur le SHA main actuel. Ne pas publier ni demander le token en conversation.
- Variables d'exécution Clover distinctes à vérifier dans Coolify : `CLOVER_MERCHANT_ID`, `CLOVER_API_TOKEN` ou `CLOVER_API_KEY`, `CLOVER_ENV`. Le feed public retourne 503 si un champ manque ou si l'un des appels REST échoue/timeout.
- Le contenu public reste stale PPP/173 produits et les endpoints/asset restent non vérifiés. LIVE non certifié; email TERMINÉ non envoyé.


## Mise à jour de contrôle public et CD — 10 décembre 2026
- Public /menu est désormais récupérable avec H1 The full BMBD menu, 17 catégories et 195 produits. « Pickup offers by phone » affiche 3 offres 16,99/40,99/59,99 $ avec téléphone (450) 999-4999, hors boutons d'ajout au panier. Le catalogue 195 est présent dans le HTML public.
- Accueil bmbd.ca : H1 BMBD, adresses et footer BMBD Direct; cependant le titre HTML reste « Pizza, Chicken & Poutine in NDG » et les labels d'image extraits affichent « PPP ». PPP Pizzeria apparaît dans le bloc du groupe « Same kitchen, more restaurants ». Pas de preuve que le cache de production ou les assets sont rattrapés.
- www root/menu, /healthz sur bmbd et www, API Clover, logo, /privacy.html et /data-deletion.html non accessibles au lecteur web; curl local DNS échoue. TLS/SHA/health et feed live non certifiés.
- CD run #3 `48671193864`, attempt 2, après rerun failed job : le SHA check a réussi; credential check a de nouveau échoué explicitement `Missing BMBD_COOLIFY_API_TOKEN or COOLIFY_TOKEN repository secret.` Les étapes de modification Coolify et rebuild étaient skipped. Aucun appel Coolify.
- Action propriétaire/admin toujours requise : secret Actions repository `BMBD_COOLIFY_API_TOKEN` autorisé à la seule app UUID `td7hwku7bjyfq5gb82fotapc`, puis nouvelle exécution CD.
- Google Drive Plugin status recontrôlé : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune mise à jour Drive possible de cette session.


## Mise à jour de blocage après PR #21/#22 — 10 décembre 2026
- PR #21 fusionnée `83d75c9`: correcte l'API Coolify (Dockerfile base64, variable SOURCE_COMMIT via PATCH; POST seulement lorsque le 404 confirme explicitement que la variable est absente) et renforce la preuve publique.
- PR #22 fusionnée `07b4a1e`: le test offline des garde-fous de déploiement est exécuté dans la CI; PR #77 run `48673599065` success; main #78 run `48673762520` success et le step offline success.
- CD #8 `48673968053` sur `07b4a1e`: SHA check success, credentials failure `Missing BMBD_COOLIFY_API_TOKEN or COOLIFY_TOKEN repository secret.` Aucune API Coolify, aucun PATCH/POST, aucune tâche de déploiement. Les preuves LIVE n'ont pas tourné.
- Owner/admin bloque toujours l'ajout du secret repository Actions `BMBD_COOLIFY_API_TOKEN` (token limité à app UUID `td7hwku7bjyfq5gb82fotapc`). Ne pas utiliser un token plus large et ne pas le poster dans les notes.
- Site public: menu 17 catégories/195 produits, H1 BMBD et 3 offres téléphone distinctes sans bouton Add. Accueil demeure sur ancien HTML title Pizza/Chicken/Poutine, alt PPP et footer PPP Direct bien que le code main attende le title desserts et BMBD Direct. www, /healthz, feed Clover, logo, privacy/deletion inaccessibles; impossible de prouver le déploiement.
- Drive toujours désactivé par admin; aucune écriture Drive possible. Pas de reset, achat, paiement ou ordre. Pas de mail TERMINÉ.


## Recontrôle public de cette reprise — 11 décembre 2026, 10 h 36 HNE

- Le lecteur web a récupéré `https://bmbd.ca/` et `https://bmbd.ca/menu` aujourd'hui. L'accueil présente la marque BMBD, les deux adresses, les heures et le téléphone; le menu affiche 17 catégories, 195 produits et le H1 « The full BMBD menu ».
- Le texte public extrait de l'accueil affiche encore un champ « Get our offers » et un bouton « Subscribe ». Aucun formulaire n'a été soumis. C'est un écart visible à garder ouvert; je ne l'assimile pas au composant `StayInTheLoop` du code sans preuve que ce composant est celui rendu sur l'accueil.
- Dans cette reprise, le lecteur web ne peut pas charger `/healthz`, `/api/public/clover-menu`, `/api/mobile/v1/catalog` ou `/terms`. C'est une limite d'accès de ce lecteur, pas un code HTTP observé et pas une preuve que ces URL sont en panne. Le relevé indépendant curl/Chromium à 10 h 30 HNE ci-dessus reste la preuve la plus récente disponible pour ces routes.
- Aucun clic de commande, panier transmis, compte créé, consentement marketing, commande, paiement ou test d'envoi n'a été effectué.


## Résultats des workflows et tests techniques — 11 décembre 2026, 10 h 42 HNE

- CD #120 48813704298, pour f64026f247b3b754ba35ab0286882b29e48d809e : le contrôle « CI vérifie le main actuel » a réussi. Le contrôle credential a échoué explicitement : Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret. Les étapes Synchronize, Queue deployment et Observe ont été ignorées. Aucun appel d'API Coolify ni déploiement n'a eu lieu.
- La preuve publique (étape always()) a ensuite échoué car elle attendait le SHA documentaire f64026f, alors que /healthz renvoyait le SHA applicatif 0a6e474. Ces commits diffèrent seulement par des fichiers de notes : ce résultat est une fausse alarme de SHA exact lors d'un commit documentaire, pas une preuve que l'application est en panne. Le workflow CD doit détecter/ignorer les commits documentation-only, ou comparer le dernier SHA applicatif, en gardant le contrôle exact sur chaque changement applicatif. Ne pas contourner la validation du code.
- CD #121 48814796367 et #122 48816170711 : jobs skipped, sans étapes ni appel Coolify.
- CI de la PR #34, run #182 48810480240, HEAD f239d2a : PostgreSQL réussi; build, TypeScript et lint réussis; tests échoués sur un seul test src/lib/orders/__tests__/clover-fulfillment-worker.test.ts — « does not retry a physical print with an uncertain response », assertion ligne 205 : expected undefined to be false; 325 tests réussis, 14 ignorés, 1 échec. Ne pas enlever ce test ni autoriser la réimpression après une réponse incertaine.
- La PR #36, qui corrige le sélecteur de requête du test sans changer le code applicatif, a un run #188 48812080699 vert 2/2; elle reste DRAFT et explicitement sans droit de fusion/déploiement. La PR #34 reste DRAFT jusqu'à correction de son test sur sa branche canonique et fourniture par Matt des identifiants/autorisation tenant et du provisioning qui lui manquent.
- Prochaine action exploitant/admin CD : ajouter le secret repository Actions BMBD_COOLIFY_API_TOKEN, scope strict à l'app Coolify BMBD td7hwku7bjyfq5gb82fotapc. Après, corriger le traitement documentation-only du workflow; ensuite seulement synchroniser/déployer le SHA applicatif et prouver /healthz, pages, ressources et Clover.


## Validation finale du correctif docs-only CD — 11 décembre 2026, 10 h 49 HNE

- PR #38 notes (BLOCKERS/STATUS/NOTES/WORKLOG) fusionnée dans main : 346bc51d752d08036240353ddc7d0262e0cee785.
- PR #39 garde CD docs-only fusionnée dans main : e23fe57ee8644de1c3950a686762d97e61dd5933; seulement .github/workflows/deploy-bmbd-coolify.yml et scripts/test_bmbd_deploy.py.
- CI PR #39 run #199 48817443319 : 2/2 succès sur HEAD 12c3f46 (build, TypeScript, lint, tests, test offline Coolify + PostgreSQL/tenant).
- CI main run #200 48817689557 : 2/2 succès sur le merge e23fe57.
- CD main #130 48817832009 : completed/success. Étape « Decide whether source changes require a production deployment » a écrit deploy_required=false; le journal confirme « Documentation/deploy-workflow regression-test changes only; no production deployment is required. » Credential, sync, queue, observe et exact-SHA proof sont skipped; l'étape Record documentation-only a réussi. Aucun appel Coolify et aucun déploiement. C'est la preuve du chemin docs-only seulement, pas une preuve du déploiement app ni une résolution du secret manquant.
- Le contrôle strict reste obligatoire si un fichier applicatif, Dockerfile ou asset public change. Pour ce chemin code, le prochain blocage propriétaire reste le secret GitHub Actions BMBD_COOLIFY_API_TOKEN avec portée sur l'app td7hwku7bjyfq5gb82fotapc; sans lui le workflow doit refuser toute écriture Coolify.
- L'état global reste PAS 100 % LIVE : feed Clover 503 et commande carte embarquée désactivée selon le contrôle de 10 h 30; obligations Loi 25/conditions et décision multi-marques toujours en attente.


## Scheduler — validation technique actualisée après correctif du test — 11 décembre 2026, 10 h 52 HNE

- PR #34 branche canonique HEAD 99fefeb8dcfb7ba79569e79ab26f715d4de1c55b. Une seule ligne de test corrigée : le mock sélectionne la requête SELECT ppp.finish_fulfillment(...) au lieu de la sonde de schéma; les assertions args[3] = false et args[5] = false restent présentes. Aucun code worker modifié.
- CI #203 48818108427 sur ce HEAD : completed/success 2/2. Build Nitro, TypeScript, lint, tests et garde-fous Coolify offline passent; PostgreSQL schema/tenant, rôle limité, durabilité commande/courier et leasing passent.
- PR #34 demeure DRAFT et non fusionnée. Base SHA notée par GitHub a0d25e9, tandis que main a progressé jusqu'à 060c9ee par des merges/docs; réaligner la branche sur main courant et rerun CI après réception des informations propriétaire, avant toute fusion.
- Prérequis Matt/administrateur toujours manquants : TAKATAK master merchant UUID; BMBD local_vendor_id; PostgreSQL tenant ID approuvé; enregistrement source_merchants pré-provisionné (source=bmbd); clé TAKATAK_BMBD_API_KEY read-only; configuration Clover production confirmée; autorisation et fenêtre de migration production pour 0001–0003. Le worker refuse de continuer sans les correspondances exactes et migration readiness.
- PR #36 demeure DRAFT et explicitement no-merge/no-deploy; sa CI #188 sur HEAD bf3e4a9 est verte 2/2. Elle est seulement une branche d'intégration/tests, et sa base 0a6e474 est elle aussi antérieure au main courant.
- Aucun scheduler activé, aucune migration LIVE, commande, impression ou paiement.


## Reprise live/CI — PR #40 fusionnée et état actuel — 11 décembre 2026, 10 h 56 HNE

- PR #40 fusionnée dans main au commit 77bbc3647cd668527dcae7837ba222630a814451; diff limité au workflow deploy-bmbd-coolify.yml et au test test_bmbd_deploy.py. Désormais seuls les .md à la racine, plus ces deux fichiers explicitement nommés, sont considérés docs/test-only. Toute extension Markdown imbriquée (src/content/terms.md, docs/guide.md, etc.) déclenche le chemin applicatif avec garde de secret et preuve exacte-SHA.
- CI PR #40 run #208 48818992546: completed/success 2/2, build/Nitro, TypeScript, lint, tests app, test workflow offline et PostgreSQL/tenant/durabilité worker.
- CI du merge main #209 48819182773 est encore pending à la dernière consultation. Le run CD #137 48819195234 est skipped et correspond au workflow_run CI de PR #40, non au push main (head de PR); ne pas confondre avec un déploiement main. Attendre le résultat CI du push main avant de confirmer le CD main déclenché.
- Public web reader relu : bmbd.ca/ présente le site BMBD, les liens Clover/UberEats, deux emplacements, horaires et téléphone; l'accueil expose toujours « Get our offers / Subscribe » ligne 100. Cette mention reste une anomalie publique à identifier; le code consulté ne relie pas sans équivoque le composant StayInTheLoop à la page d'accueil (il est monté sous /connect avec persistence flag), donc ne pas supprimer au hasard.
- bmbd.ca/menu affiche 17 catégories et 195 produits. Le lecteur web n'arrive pas à charger /healthz, www.bmbd.ca/healthz, /api/public/clover-menu, /api/mobile/v1/catalog ni /terms; c'est une limite du lecteur, pas un code HTTP. Les derniers probes independants 10 h 30 notés ci-dessus restent le seul constat direct : /healthz renvoyait 0a6e474, API publique Clover 503, /terms 404, 66 URL internes 200.
- Ancien CD #120 sur f64026f : main SHA guard passed, secret guard failed « Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret » avant tout appel Coolify. Le check live a détecté le SHA documentaire à la place du SHA app 0a6e474. PR #39 a résolu docs-only; PR #40 rend imbriqué Markdown fail-closed. La valeur actuelle du secret n'a pas été relue par aucun endpoint secrets; dernière absence confirmée demeure le log #120.
- État global non certifié 100% : feed Clover direct 503 / checkout carte embarqué désactivé au dernier probe; hosted checkout est une alternative, aucun paiement lancé. /terms non livré; Loi 25/delegation/EFVP et texte FR/EN nécessitent validation Matt/Pierre/counsel. Scheduler PR34 reste DRAFT avec IDs/provisioning absent.
- Google Drive : DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; aucune mise à jour Drive ni synchronisation.


---

## Reprise continue — 11 décembre 2026, 11 h 58 HNE

Vérification GitHub effectuée en lecture seule avant la présente mise à jour documentaire.

### Source de vérité GitHub, main et CI
- Dépôt : `takatakca/BMBD.CA`; branche `main` avant cette note : `007932617ff5f6e41cd911555f3f80ed35316796` (merge PR #44).
- PR #43 : fermée/fusionnée; commit du correctif de libellé d’emplacement par marque : `7fc60e28396a32fcedbf795d40d4389f25034494`, merge main `f5b7aa2a20bdf1d4bd7cbca76e446d80810a8580`.
- PR #44 : fermée/fusionnée; corrige le `apple-mobile-web-app-title` de `ppp.on2go.ca` vers « PPP Pizzeria »; merge main `007932617ff5f6e41cd911555f3f80ed35316796`. Son corps laisse explicitement hors périmètre le reste de `pppHead` (description / Open Graph BMBD), à traiter séparément.
- CI PR #44 : run `48829863687` (#225), succès 2/2. CI push main après merge #44 : run `48830151159` (#226), succès 2/2 (PostgreSQL/tenant; TypeScript, lint, tests et build serveur).
- PR #42 : toujours OPEN / DRAFT / non fusionnée; base consignée `df6cd5141c1e9c1638346bc9032e345308d1d40c`, tête `ede3405185f1952b18cb13b190d1482384858dbc`; `mergeable=false`, aucune review enregistrée. Sa CI #222 `48824898605` était verte 2/2 sur cette tête, mais précède les merges #43/#44. La tête de main a ensuite avancé de quatre commits depuis la base historique de cette PR. Exiger mise à jour/rebase sur le main actuel, résolution des éventuels conflits, nouvelle CI sur la tête finale et revue du propriétaire avant toute fusion.
- PR #34 : toujours OPEN / DRAFT / non fusionnée. CI #203 `48818108427` réussie 2/2 sur le HEAD `99fefeb8dcfb7ba79569e79ab26f715d4de1c55b`; branche basée sur un ancien main. Ne pas fusionner/activer tant que les identifiants master/vendor/tenant, la ligne source-merchants, la clé read-only, les paramètres de production et l’autorisation de migration ne sont pas fournis.
- PR #36 : toujours OPEN / DRAFT, consigne explicite « ne pas fusionner / ne pas déployer »; CI #188 `48812080699` verte 2/2 sur son ancien HEAD. Ne pas fusionner.

### CD et preuve LIVE exacte
- CD main #156, run `48830291973`, sur le SHA attendu `007932617ff5f6e41cd911555f3f80ed35316796` : échec. Le log de l’étape « Check Coolify deployment credential » contient exactement : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Synchronisation Coolify, mise en file du déploiement et observation Coolify sont SKIPPED; aucun déploiement Coolify n’a été lancé.
- La vérification de preuve publique dans ce même run a lu `https://bmbd.ca/healthz` et reçu un JSON sain `status=ok`, `service=bmbd`, mais le commit servi était `f5b7aa2a20bdf1d4bd7cbca76e446d80810a8580`, non le main attendu `007932617ff5f6e41cd911555f3f80ed35316796`. La preuve exacte-SHA a donc échoué : le dernier code fusionné (#44) n’est pas certifié publié. Cela ne prouve pas que le site est hors ligne; cela prouve un retard de version et un blocage de credential.
- Le script LIVE s’est arrêté au contrôle exact-SHA avant les tests complémentaires du run (assets, checkout et feed Clover). Le feed Clover n’a donc PAS été revérifié par ce dernier run. Dernier relevé direct antérieur consigné à 10 h 30 HNE : `/api/public/clover-menu` HTTP 503 « Live Clover menu unavailable » et `/terms` HTTP 404; ces deux valeurs restent historiques, pas une mesure fraîche de cette reprise.
- Le lecteur public du 11 décembre a chargé `https://bmbd.ca/` : marque Bin Molle & Bin Dure, deux succursales NDG/Saint-Léonard, heures quotidiennes 11 h–23 h, téléphone et liens Clover/Uber Eats. Le texte « Get our offers / Subscribe » demeure; aucun formulaire n’a été soumis.
- `https://bmbd.ca/menu` : titre « The full BMBD menu », 17 catégories et 195 produits. Certains éléments/visuels et promotions de ramassage affichent encore « BMBD NDG » et la consigne « Call BMBD NDG to order and confirm pickup ». Aucun ajout au panier, passage en caisse ou paiement n’a été déclenché.
- Ce lecteur n’a pas pu ouvrir directement `/healthz`, l’API Clover ni `/terms`; utiliser le log CD ci-dessus comme preuve la plus récente du healthcheck. Ne pas inférer l’état actuel du flux Clover ou de `/terms` à partir de l’échec du lecteur.

### Google Drive et limites de cette reprise
- Google Drive a été recherché de nouveau dans le répertoire d’intégrations : `DISABLED_BY_ADMIN`, politique `NOT_AVAILABLE`, `installed=false`. Aucun accès d’écriture disponible; aucun document Drive ni miroir n’a été modifié ou synchronisé.
- Aucun courriel envoyé (ni brouillon créé), aucune approbation/review donnée, aucune donnée personnelle partagée, aucun secret lu ou inscrit dans les notes, aucun changement Coolify/DNS/Clover, déploiement, migration de production, activation du scheduler, commande, impression, achat ou paiement.

### Actions exactes restantes et responsables
1. **Administrateur GitHub du dépôt** : créer le secret Actions `BMBD_COOLIFY_API_TOKEN` à partir d’un jeton Coolify limité à la seule application BMBD `td7hwku7bjyfq5gb82fotapc`; ne jamais transmettre sa valeur dans le chat ou les notes.
2. **Opérateur Coolify / propriétaire de l’application** : vérifier dans l’environnement de l’application les variables `CLOVER_MERCHANT_ID`, `CLOVER_ECOMM_PRIVATE_KEY`, `CLOVER_WEBHOOK_SECRET`, `CLOVER_API_TOKEN` (ou `CLOVER_API_KEY`), `DATABASE_URL` et `PPP_ORDER_ACCESS_SECRET`; confirmer l’état des migrations DB. Ne pas lancer de migration LIVE sans fenêtre et autorisation explicites, et ne pas initier de paiement de test sans autorisation de Matt.
3. **Mainteneur de PR #42** : rebaser/mettre à jour la branche `fix/franchise-location-picker-20261211-1108` sur le main `0079326`, résoudre les conflits, relancer la CI finale et obtenir la revue propriétaire; la PR reste DRAFT.
4. **Matt / propriétaire TAKATAK pour PR #34** : fournir le master merchant UUID, le `local_vendor_id` de source `bmbd`, le tenant PostgreSQL approuvé, la ligne `source_merchants` pré-provisionnée, la clé `TAKATAK_BMBD_API_KEY` read-only et l’autorisation de fenêtre pour les migrations `0001–0003`. Ne pas inventer ou partager ces identifiants.
5. **Matt / Pierre Lévesque** : fournir délégation Loi 25 signée, inventaire validé des collectes/finalités/durées/tiers, EFVP approuvée et conditions FR/EN validées; seulement ensuite terminer `/terms`.
6. **Matt** : confirmer les données métier restantes (adresses/heures, boutiques/liens marchands, identifiants/slug historiques et décision finale de libellé de ramassage des franchises). PR #43 a corrigé la puce de marque, mais PR #42 règle encore le sélecteur hérité.
7. **Après le secret et une publication réussie** : relancer le CD, exiger `/healthz` HTTP 200 au SHA exact `0079326` (apex et www), vérifier accueil/menu/assets, vérifier le flux Clover HTTP 200 et la concordance des 195 items avec l’instantané, `/terms` après réception du texte; parcourir uniquement jusqu’à l’écran pré-soumission sans commande ni paiement. Actualiser ensuite les preuves.

**Verdict : BMBD n’est toujours PAS 100 % LIVE.** CI main est verte, mais publication exacte du dernier main non prouvée, secret CD absent, Clover/legal/provisioning non clos et Drive désactivé par l’administrateur.

### Rappel sécurité
Les valeurs des secrets, clés Clover, UUID/tenant sensibles et informations privées ne doivent apparaître ni dans cette note ni dans la conversation. Les actions externes ci-dessus sont des prérequis opérateur/propriétaire; aucun contournement par désactivation des gardes n’est acceptable.


---

## Reprise continue — 11 décembre 2026, 12 h 25 HNE

Nouvelle vérification GitHub, CI, PR et pages publiques effectuée. Source : dépôt `takatakca/BMBD.CA`.

### Main, CI et CD
- `main` actuel : `c79dcb9e7879a695f8b3b3583f07769ef864029d`. Comparaison avec le dernier merge applicatif `007932617ff5f6e41cd911555f3f80ed35316796` : **six fichiers Markdown seulement** (`BLOCKERS.md`, `HANDOFF.md`, `NOTES.md`, `STATUS.md`, `TASK-QUEUE.md`, `WORKLOG.md`). Aucun code applicatif changé par les notes.
- Code applicatif de main : dernier commit fusionné #44 `007932617ff5f6e41cd911555f3f80ed35316796`. CI main #226 `48830151159` : succès 2/2. CI documentation #227 `48831515625` sur `c79dcb9` : succès 2/2.
- CD #157 `48831713073` sur `c79dcb9` : succès **documentation seulement**. Les étapes de credentials, synchronisation Coolify, queue, observe et preuve LIVE ont été SKIPPED; étape « Record documentation-only change » réussie. Ce n’est pas un déploiement applicatif.
- CD #156 `48830291973` sur le SHA applicatif `0079326` : échec avant tout appel Coolify. Message exact : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Aucun déploiement n’a été lancé.
- Le log LIVE de #156 a reçu un healthcheck sain `status=ok`, `service=bmbd`, mais SHA servi `f5b7aa2a20bdf1d4bd7cbca76e446d80810a8580` (merge #43), au lieu de `0079326` (merge #44). C’est la dernière preuve exacte-SHA obtenue par le workflow; le nouveau CD documentaire #157 ne refait pas ce contrôle. Publication de #44 non certifiée sur les deux domaines.
- Ne pas relancer le CD documentaire #157 en espérant un déploiement : son changement est Markdown seulement et la garde de portée a correctement ignoré la production.

### PR — dernier état
- PR #43 : fermée/fusionnée; libellés de marque pour les alias.
- PR #44 : fermée/fusionnée; `apple-mobile-web-app-title` de `ppp.on2go.ca` défini sur « PPP Pizzeria ». Son reste de métadonnées `pppHead` (description / Open Graph BMBD) est explicitement hors portée dans le corps de PR.
- PR #42 : toujours OPEN / DRAFT / non fusionnée. Branche `fix/franchise-location-picker-20261211-1108` mise à jour par commit de merge `dab609f3d0e3dbcff9b579166213b914bce90ac6`, qui intègre le main `c79dcb9` et conserve les changements #42. Les deux recouvrements (`hero.tsx`, `order-sheet.tsx`) ont été réconciliés en conservant à la fois les comportements de marque #43 et le sélecteur de cuisine de #42. La base PR est maintenant `c79dcb9`; GitHub indique `mergeable=true`. CI #228 `48835739368` sur la tête `dab609f` : succès 2/2 (TypeScript/lint/tests/build et PostgreSQL/tenant). **Aucune review ou approbation; la PR reste DRAFT et n’a pas été fusionnée dans main.**
- PR #34 : OPEN / DRAFT / non fusionnée, tête `99fefeb8dcfb7ba79569e79ab26f715d4de1c55b`, CI #203 `48818108427` succès 2/2 sur cette tête; branche encore basée sur `a0d25e9`, donc pas la CI du main courant. Les identifiants/provisioning maître, vendor, tenant et migration autorisée manquent toujours.
- PR #36 : OPEN / DRAFT; son corps dit explicitement « NE PAS FUSIONNER / NE PAS DÉPLOYER ». CI #188 verte sur son ancien HEAD. Ne pas fusionner.

### Preuve publique fraîche — bmbd.ca
Lecture publique actuelle de `https://bmbd.ca/` et `https://bmbd.ca/menu` :
- Accueil : page BMBD, titre « Bin Molle & Bin Dure : desserts à NDG, ouvert jusqu’à 23 h », H1 « Envie de BMBD? », mention « Poulet · pizza · poutine » et **192 articles** pour cueillette/livraison; liens de commande BMBD Direct et Uber Eats.
- Emplacements affichés : Notre-Dame-de-Grâce, 6280 Av. Somerled, Montréal QC H3X 2B6, (450) 999-4999; Saint-Léonard, 5839 Rue Jean-Talon E, Montréal. La page marque les deux comme ouverts. Le détail des heures est renvoyé à l’étape de commande; ne pas extrapoler des horaires horaires à partir du titre SEO.
- Menu : **17 catégories / 195 produits**, H1 « Le menu Bin Molle & Bin Dure complet ». Trois offres promotionnelles sont explicitement « à emporter par téléphone » à 16,99 $, 40,99 $ et 59,99 $ + taxes; la page demande d’appeler BMBD NDG pour confirmer le ramassage.
- Correction de diagnostic : « BMBD NDG » sur le domaine BMBD principal, y compris les offres téléphoniques BMBD, est cohérent avec la marque BMBD. Ne pas l’enregistrer comme défaut BMBD. Le défaut de sélecteur hérité concerne les domaines franchisés; il est suivi séparément dans PR #42.
- Le texte « Get our offers / Subscribe » signalé dans une ancienne extraction n’est pas présent dans l’extraction publique actuelle. Aucun formulaire n’a été soumis.
- Le lecteur web ne peut pas charger directement `/healthz`, `/api/public/clover-menu`, `/terms`, `/checkout`, `/privacy.html`, `/data-deletion.html`, ni le fichier de logo. Cette limite du lecteur n’équivaut pas à un code HTTP d’erreur et ne prouve pas une panne.
- Clover : le dernier relevé direct conservé dans les notes antérieures indique HTTP 503 à 10 h 30 HNE; CD #156 s’est arrêté au contrôle exact-SHA avant la vérification Clover. Aucun résultat Clover frais n’est disponible dans cette reprise. Ne pas déclarer le feed 200 ou l’inventaire LIVE certifié.
- `/terms` : le dernier statut HTTP direct enregistré est 404 à 10 h 30 HNE; cette reprise ne l’a pas revérifié par HTTP direct. Les pièces Loi 25 / EFVP / conditions restent à fournir et approuver.

### Google Drive
- Répertoire d’intégrations interrogé à nouveau : `google-drive` = `DISABLED_BY_ADMIN`, politique `NOT_AVAILABLE`, `installed=false`.
- Aucune lecture/écriture Drive possible; **aucune note miroir Drive n’a été mise à jour ou synchronisée**. Ne pas présenter ce suivi GitHub comme une synchronisation Drive.

### Blocages exacts, propriétaire et prochaine action
1. **Administrateur GitHub du dépôt — credential de CD** : créer le repository Actions secret `BMBD_COOLIFY_API_TOKEN` avec un jeton Coolify à portée minimale, limité à l’application BMBD `td7hwku7bjyfq5gb82fotapc`. Ne pas réutiliser un jeton PPP/FoodHub/autre projet et ne jamais exposer la valeur.
2. **Opérateur Coolify / propriétaire de l’application — runtime Clover/DB** : vérifier dans l’application BMBD les variables `CLOVER_MERCHANT_ID`, `CLOVER_ECOMM_PRIVATE_KEY`, `CLOVER_WEBHOOK_SECRET`, `CLOVER_API_TOKEN` (ou `CLOVER_API_KEY`), `DATABASE_URL` et `PPP_ORDER_ACCESS_SECRET`; confirmer l’état des migrations. Ces valeurs ne sont pas lues ni publiées ici. Aucun paiement test ou migration LIVE sans autorisation/fenêtre explicite.
3. **Mainteneur et propriétaire — PR #42** : la branche a été remise sur le main et la CI #228 est verte; le mainteneur/propriétaire doit maintenant effectuer la revue de code, confirmer les libellés/cuisines par marque, puis décider explicitement de retirer Draft et d’autoriser une fusion. Aucun changement sur main tant que cette revue n’est pas donnée.
4. **Matt / propriétaire TAKATAK — PR #34** : fournir le master merchant UUID, le `local_vendor_id` `source_application=bmbd`, l’UUID de tenant PostgreSQL approuvé, l’enregistrement `source_merchants` pré-provisionné, la clé dédiée `TAKATAK_BMBD_API_KEY` read-only et une fenêtre de migration autorisée pour PostgreSQL `0001–0003`. Le code reste opt-in et non activé; aucun identifiant ne doit être inventé.
5. **Matt / Pierre Lévesque — conformité** : fournir délégation Loi 25 signée, inventaire final des collectes/finalités/durées/tiers, EFVP approuvée et texte FR/EN approuvé des conditions; seulement ensuite terminer / certifier `/terms`.
6. **Après disponibilité du secret et une fusion applicative autorisée** : laisser la CI du nouveau SHA main réussir, vérifier que le CD atteint l’application Coolify BMBD, puis exiger `/healthz` HTTP 200 au SHA exact sur apex + www; vérifier le logo/assets, menu, le flux Clover HTTP 200 et les 195 articles conformes; vérifier les pages légales puis le checkout seulement jusqu’à l’écran pré-soumission, sans commander ni payer.
7. **Google Drive** : attendre la réactivation par l’administrateur; après réactivation seulement, synchroniser les notes miroir et noter le résultat réel.

**Verdict global : NON CERTIFIÉ 100 % LIVE.** La CI main et la CI mise à jour de PR #42 sont vertes; le CD documentaire a fini normalement. Le secret Coolify manque toujours, la version #44 n’est pas prouvée LIVE, Clover et les pages légales ne sont pas revérifiés en direct, et les livrables/provisioning propriétaires ne sont pas fournis.

Aucun courriel/brouillon, aucune approbation/review, aucun partage de données personnelles, aucun secret divulgué, aucun changement Coolify/DNS/Clover, aucune migration de production, aucun ordre/achat/paiement/impression ou reset n’a été effectué.

### Condition de clôture
La fermeture exige une preuve de SHA applicatif exact sur apex et www, feed Clover HTTP 200 concordant, assets/checkout pré-soumission, documents juridiques approuvés et notes miroir Drive seulement après réactivation. Une CI verte ou un CD documentaire vert n’est pas une certification LIVE.


---

## Addendum de continuité — 11 décembre 2026, 12 h 28 HNE

### Réconciliation finale de la PR #42 et dernier pipeline documentaire
- Après le premier recalage de #42 sur `c79dcb9` (head `dab609f`, CI #228 green), `main` a reçu un autre commit de notes seulement : `28168988cf8e31b4bff5c5b76c41446c8875c8a1`. Pour éviter une branche PR derrière le main, ce seul checkpoint documentaire a aussi été incorporé à la branche #42 par un second merge de main, sans changement sur main.
- HEAD PR #42 final : `abecdce10dabd3cd295ce85602f5a9bfb42b3b2d`; base = `28168988cf8e31b4bff5c5b76c41446c8875c8a1`; GitHub `mergeable=true`; PR toujours OPEN / DRAFT / non fusionnée. Aucune review n’est enregistrée.
- CI #230 `48836385747` sur le HEAD final `abecdce` : **completed/success, 2/2 jobs**. CI #228 `48835739368` était verte sur le HEAD précédent `dab609f`; #230 est la preuve CI à retenir pour la tête finale.
- CI main #229 `48836274588` sur `2816898` : **completed/success, 2/2 jobs**.
- CD #159 `48836447831` sur `2816898` : terminé success en mode documentation seulement; credential check, synchronisation, queue, observe et public proof SKIPPED; étape documentation-only success. CD #160 `48836520803` : skipped. Aucun appel Coolify, aucun déploiement applicatif, aucun nouveau healthcheck LIVE.
- Main reste `28168988cf8e31b4bff5c5b76c41446c8875c8a1`; depuis le SHA applicatif `007932617ff5f6e41cd911555f3f80ed35316796`, seuls les six fichiers Markdown ont changé. Le HEAD de code fusionné à déployer reste donc `0079326`.

### PR restantes et décisions propriétaires
- #42 : la rebase/synchronisation et la CI sont désormais terminées; prochaine action = **revue de code du propriétaire/mainteneur** et confirmation métier des cuisines par marque, puis décision explicite de sortir Draft et de fusionner. Ne pas fusionner sans cette revue.
- #34 : toujours OPEN / DRAFT, head `99fefeb8dcfb7ba79569e79ab26f715d4de1c55b`, CI #203 green 2/2 sur cette ancienne base; manque toujours master merchant UUID, `local_vendor_id` BMBD, tenant PostgreSQL autorisé, ligne `source_merchants` source `bmbd`, clé read-only dédiée et autorisation de fenêtre de migrations 0001–0003.
- #36 : toujours OPEN / DRAFT; consigne explicite sans merge / sans deploy. Ne pas fusionner.

### État LIVE et intégrations
- La dernière lecture publique de bmbd.ca et /menu consignée ici montre l’accueil BMBD avec 192 articles commandables, deux succursales, et le menu avec 17 catégories / 195 produits; promotions téléphoniques 16,99 $, 40,99 $, 59,99 $. Les mentions BMBD NDG sur le domaine BMBD sont cohérentes, ne pas les qualifier d’anomalie BMBD.
- Les dernières preuves directes disponibles dans le CD #156 (et non renouvelées par les CD doc-only #159/#160) restent : healthcheck sain mais SHA `f5b7aa2` au lieu de `0079326`; l’étape CD a échoué au credential gate avec `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Publication exacte du merge #44 toujours non certifiée.
- Le lecteur public n’a pas pu inspecter /healthz, Clover feed, /terms, checkout, privacy, data-deletion ni logo; cela ne donne pas un statut HTTP. Le dernier statut direct Clover 503 et /terms 404 consigné à 10 h 30 HNE est ancien; aucun statut frais 200 n’est revendiqué.
- Google Drive recontrôlé : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`. **Non synchronisé**; aucune note miroir Drive n’a été modifiée.
- Blocage immédiat : administrateur du dépôt crée le secret Actions `BMBD_COOLIFY_API_TOKEN` avec jeton Coolify à portée minimale limité à `td7hwku7bjyfq5gb82fotapc`. Ensuite, après une fusion applicative autorisée et CI du nouvel exact SHA, l’opérateur déclenche/contrôle le CD et prouve exact SHA apex/www, assets, Clover feed/inventaire et checkout sans soumettre.
- Opérateur Coolify : vérifier ensuite les variables `CLOVER_MERCHANT_ID`, `CLOVER_ECOMM_PRIVATE_KEY`, `CLOVER_WEBHOOK_SECRET`, `CLOVER_API_TOKEN` ou `CLOVER_API_KEY`, `DATABASE_URL`, `PPP_ORDER_ACCESS_SECRET` et les migrations.
- Matt/Pierre : pièces Loi 25, délégation, inventaire validé, EFVP et conditions FR/EN approuvées restent nécessaires.

**Verdict inchangé : BMBD non certifié 100 % LIVE.** Le pipeline main et le pipeline final de PR #42 sont verts, mais aucune preuve LIVE exacte récente ni feed Clover 200 n’est disponible; secret Coolify, validations propriétaires et documents juridiques manquent toujours. Aucun courriel, review/approbation, partage de données, commande, impression, achat, paiement, migration ou déploiement de production n’a été effectué.


---

## Reprise continue — 11 décembre 2026, contrôle à jour

### Source de vérité GitHub
- Branche `main` actuelle : `ff8723b6ce6229a210e3471ad5d4b0ea3f029ff4`, commit documentaire « docs(bmbd): record final PR42 CI and current owner blockers ».
- Le dernier changement applicatif fusionné sur main demeure `007932617ff5f6e41cd911555f3f80ed35316796` (merge PR #44). Depuis ce SHA, les commits `c79dcb9`, `2816898` et `ff8723b` sont documentation-only et n'ont changé que les six fichiers Markdown de suivi.
- CI main #231, run `48836732116` sur `ff8723b` : completed/success, 2/2 jobs.
- CD #161, run `48836875316` sur `ff8723b` : completed/success mais documentation-only; credentials, sync Coolify, deploy queue, observe et exact-LIVE proof SKIPPED. La note a été enregistrée; pas de déploiement.
- CD #162, run `48837165290` sur `ff8723b` : completed/skipped. Aucun changement de production et aucune preuve LIVE.
- CD applicatif #156, run `48830291973` sur `0079326` : failure au contrôle du credential. Message exact : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Le run a précédemment montré un healthcheck sain, mais SHA servi `f5b7aa2a20bdf1d4bd7cbca76e446d80810a8580`, non le `0079326` attendu. Dernière preuve du workflow : version LIVE en retard et non exacte-SHA.
- Impossible de vérifier l'état de la valeur du secret par un endpoint secrets (non utilisé). Le diagnostic de secret absent repose sur le log public du run CD #156; aucun token n'a été lu ou exposé.

### PR ouvertes
- PR #42 : OPEN / DRAFT / non fusionnée, tête finale `72a6353ac1fa3808c43769233a9fdb125f66efbc`, base égale au main courant `ff8723b6ce6229a210e3471ad5d4b0ea3f029ff4`; `mergeable=true`. CI #232 `48836984984` completed/success 2/2 sur cette tête exacte. Aucune review enregistrée. Prochaine étape = revue propriétaire/mainteneur et décision explicite sur le statut Draft; pas de fusion sans revue.
- PR #34 : OPEN / DRAFT, head `99fefeb8dcfb7ba79569e79ab26f715d4de1c55b`, base historique `a0d25e9c3c0f49d352bb6e051a6bd2f00a6564b5`, GitHub `mergeable=false`. CI #203 green 2/2 sur son HEAD, mais non réexécutée contre le main courant. Identifiants/provisioning et autorisation de migration encore manquants.
- PR #36 : OPEN / DRAFT, head `bf3e4a9a89341f3bb5cd37edbe0b1bc157494e99`, base historique `0a6e474638ca4d4496ffa8e75adc63cdca684f20`, `mergeable=false`. Corps = « NE PAS FUSIONNER / NE PAS DÉPLOYER ». Ne pas fusionner.
- PR #43 et #44 : fusionnées. #43 a changé les libellés de marque sur les alias; #44 a corrigé `apple-mobile-web-app-title` sur `ppp.on2go.ca`.

### Preuve publique actuelle (lecture seule)
- Page d'accueil `https://bmbd.ca/` actuellement lisible. Elle indique « Envie de BMBD? », 192 articles disponibles en cueillette ou livraison directe de NDG, menu, récompenses en préparation et cartes-cadeaux non encore disponibles à l'achat en ligne. Deux emplacements sont présentés ouverts : NDG (6280 Av. Somerled, Montréal QC H3X 2B6) et Saint-Léonard (5839 Rue Jean-Talon E, Montréal). Le numéro affiché est (450) 999-4999. Le site indique que les heures sont affichées à la commande.
- `https://bmbd.ca/menu` actuellement lisible : 17 catégories, 195 produits, titre « Le menu Bin Molle & Bin Dure complet ».
- La section « Promotions à emporter par téléphone » indique 16,99 $, 40,99 $, 59,99 $ avant taxes et demande d'appeler BMBD NDG pour commander et confirmer le lieu de ramassage; le numéro fourni est (450) 999-4999. Ce libellé est cohérent sur le domaine BMBD.
- `/healthz`, `/api/public/clover-menu` et `/terms` : le lecteur web ne les ouvre pas. Tentative directe GET depuis l'environnement courant : DNS échoue pour `bmbd.ca` et `www.bmbd.ca` (`curl: (6) Could not resolve host`) sur les trois chemins. **Ce n'est pas un code HTTP 404/503 et ne prouve pas une panne du site.** Aucun SHA LIVE frais ni réponse Clover fraîche ne peut être affirmé à partir de cette session. Dernier statut HTTP direct conservé dans les notes historiques : Clover 503 et /terms 404 à 10 h 30 HNE le 11 décembre; historique uniquement, non revérifié.
- Ne pas confondre 192 articles commandables affichés à l'accueil avec 195 produits au menu : ce sont deux compteurs distincts tels que rendus par le site.

### Google Drive
- Recherche du connecteur effectuée à nouveau : `google-drive` est `DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`.
- **Drive non synchronisé**. Aucun accès Drive n'est disponible pour modifier le document miroir. Ne pas prétendre que cette note GitHub est répercutée dans Drive.

### Ticket P0 GitHub
- Issue #20 « P0 — Autoriser le déploiement Coolify BMBD puis certifier le LIVE » contenait un statut obsolète du 10 décembre (ancien main, menu 173 produits et anciennes traces #3/#73). Elle doit être remplacée par la preuve de cette reprise et les bloqueurs ci-dessous afin que le ticket de suivi ne contredise pas les notes à jour.

### Bloqueurs nommés et actions précises
1. **Administrateur GitHub du dépôt** : créer le secret Actions repository `BMBD_COOLIFY_API_TOKEN` avec un jeton Coolify autorisé à portée minimale sur la seule application BMBD `td7hwku7bjyfq5gb82fotapc`. Ne pas réutiliser un jeton PPP/FoodHub/autre application et ne jamais inclure la valeur dans notes/chat. Le log #156 est la preuve du secret absent à cette exécution.
2. **Opérateur Coolify / propriétaire de l'application** : après fourniture du secret, vérifier l'environnement de l'application BMBD et la présence/configuration de `CLOVER_MERCHANT_ID`, `CLOVER_ECOMM_PRIVATE_KEY`, `CLOVER_WEBHOOK_SECRET`, `CLOVER_API_TOKEN` ou `CLOVER_API_KEY`, `DATABASE_URL` et `PPP_ORDER_ACCESS_SECRET`. Confirmer l'état des migrations sans les exécuter en LIVE sans fenêtre approuvée.
3. **Opérateur de release** : après CI main verte et autorisation de release, exécuter le CD pour le SHA applicatif courant; exiger healthcheck HTTP 200 exact-SHA sur apex et www, puis pages/assets, Clover feed HTTP 200 + comparaison de l'inventaire, et checkout seulement jusqu'à l'écran avant soumission. Aucun achat/paiement/commande de recette.
4. **Mainteneur + propriétaire** : PR #42 est synchronisée et sa CI #232 passe 2/2; examiner code et comportement de cuisine pour chaque marque, puis fournir review et décider de sortir Draft / fusion. Aucun merge sans cette décision.
5. **Matt / propriétaire TAKATAK pour PR #34** : transmettre par canal sécurisé le master merchant UUID, le `local_vendor_id` de `source_application=bmbd`, le tenant PostgreSQL approuvé, l'enregistrement `source_merchants` pré-provisionné, la clé dédiée read-only `TAKATAK_BMBD_API_KEY`, la config de production et l'autorisation de fenêtre pour les migrations `0001–0003`. Pas d'identifiant fabriqué; scheduler reste non activé.
6. **Matt / Pierre Lévesque** : fournir délégation Loi 25 signée, inventaire final des données/collectes/finalités/durées/tiers, EFVP approuvée et conditions FR/EN validées; seulement après, terminer la page `/terms` et la conformité.
7. **Administrateur d'intégrations** : réactiver Google Drive (actuellement `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`); ensuite seulement synchroniser les six notes et consigner le résultat réel.

**Verdict : BMBD n'est PAS certifié 100 % LIVE.** Main/PR42 CI sont vertes, mais aucun déploiement applicatif exact-SHA actuel ni feed Clover HTTP 200 n'a été prouvé; le secret Coolify manque dans le dernier log applicatif, PR42 attend la revue propriétaire, PR34 attend le provisioning, les pièces Loi 25/conditions sont incomplètes et Drive est désactivé.

Aucun courriel/brouillon envoyé ou préparé, aucune review/approbation, aucune donnée personnelle partagée, aucun secret lu/divulgué, aucun déploiement applicatif, changement Coolify/DNS/Clover, migration LIVE, commande, impression, achat ou paiement effectué.


---

## Dernier contrôle — 11 décembre 2026, après CI #234

### PR #42 — tête finale et validation
- La branche #42 a été synchronisée avec le dernier main documentaire `b9570a3a243c0357488cc04532a3d459ac8dc3ac`.
- HEAD final : `e09f96d252f7207a8e899230044cda4628fd932a`; base égale au main `b9570a3`; comparaison `behind_by=0`; GitHub `mergeable=true`.
- CI PR #42 #234, run `48840160979` : completed/success, 2/2 jobs. Build Nitro, TypeScript, lint, tests comportement/sécurité/marque/intégration, tests Coolify offline, PostgreSQL/tenant isolation, durable Clover orders/courier dispatch en PostgreSQL de test : réussis.
- PR reste OPEN / DRAFT / non fusionnée; aucune review n’est enregistrée. Prochaine étape = revue effective du propriétaire/mainteneur, confirmation métier des cuisines/libellés et autorisation explicite de sortir Draft/fusionner. Aucune fusion effectuée.
- PR #34 reste OPEN/DRAFT sur une base ancienne, mergeable=false; manque master UUID, source local_vendor, tenant approuvé, pré-provisioning source_merchants, clé read-only dédiée et fenêtre de migration. PR #36 reste OPEN/DRAFT avec instruction explicite ne pas fusionner/ne pas déployer.

### Main / CI / CD actualisés
- Main : `b9570a3a243c0357488cc04532a3d459ac8dc3ac` avant ce nouvel addendum. CI main #233 `48839999233` completed/success, 2/2.
- CD #163 `48840154125` completed/success en mode documentation-only. Credential check, sync, queue, observe et exact-LIVE proof SKIPPED; note-only record réussi. Aucun déploiement.
- CD #162 `48837165290` completed/skipped.
- Le dernier CD applicatif échoué reste #156 `48830291973`, secret Actions manquant exactement : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` La dernière preuve healthcheck de ce run montrait `f5b7aa2`, pas le SHA applicatif cible `0079326`. Aucun nouvel exact-SHA public proof n’a été exécuté depuis; les CD #161/#163 étaient documentation-only.
- Main code applicatif toujours au dernier merge #44 `007932617ff5f6e41cd911555f3f80ed35316796`; les commits `ff8723b` et `b9570a3` sont uniquement de suivi Markdown.

### Relecture publique et échecs de lecture
- `https://bmbd.ca/` et `https://bmbd.ca/menu` relus aujourd’hui : accueil H1 « Envie de BMBD? » et compteur de 192 articles de commande; page menu : 17 catégories et 195 produits. Deux lieux marqués ouverts (NDG, 6280 Av. Somerled; Saint-Léonard, 5839 Rue Jean-Talon E). Téléphone 450-999-4999. Les heures sont affichées au parcours commande.
- Promotions téléphone : 16,99 $, 40,99 $, 59,99 $ avant taxes; appel pour commander/confirmer le lieu de ramassage.
- `/healthz`, `/api/public/clover-menu`, `/terms` sur apex et www : lecteur web indisponible. Tentative HTTP GET depuis runtime = DNS resolve failure (curl exit 6). Ce n’est pas un code HTTP ni une preuve de panne. Aucun feed Clover 200 ni SHA LIVE exact ne peut être revendiqué.
- `https://placeafrique.on2go.ca/` et son `/healthz` n’ont pas été chargés par le lecteur web. L’état en production de la correction PR #42 reste donc non vérifié; seule la CI branche est verte.
- Ne pas classer les mentions BMBD NDG de l’offre sur bmbd.ca comme défaut de marque; elles font référence à la succursale BMBD. La PR #42 reste le correctif de séparation du sélecteur sur les marques franchises.

### Drive / ticket P0 / action propriétaire
- Google Drive toujours `DISABLED_BY_ADMIN`, policy `NOT_AVAILABLE`, `installed=false`. **Notes non synchronisées dans Drive**; miroir inchangé.
- Issue #20 (« P0 — Autoriser le déploiement Coolify BMBD puis certifier le LIVE ») a été mise à jour pour remplacer les anciennes références obsolètes (main 1b33468, menu 173 produits) par l’état current, les SHA, CI/CD, preuves publiques et actions propriétaires.
- **Administrateur GitHub** : ajouter `BMBD_COOLIFY_API_TOKEN` comme secret Actions repository, token Coolify limité à la seule app BMBD `td7hwku7bjyfq5gb82fotapc`; ne pas réutiliser un jeton autre projet ni copier sa valeur dans le chat.
- **Opérateur Coolify** : contrôler les variables d’environnement Clover/DB du BMBD et migrations après accès autorisé; pas de migration LIVE sans fenêtre autorisée.
- **Opérateur de release** : après CI main verte et fusion applicative explicitement autorisée, CD pour SHA courant, healthcheck HTTP 200 exact-SHA sur apex/www, assets, Clover feed HTTP 200 + comparaison inventaire, checkout sans soumission.
- **Propriétaire/mainteneur** : revoir PR #42 sur head `e09f96d`, dont CI #234 est green, puis confirmer l’autorisation de sortir de Draft/fusion. Aucun merge automatique.
- **Matt / TAKATAK** : donner master UUID/vendor/tenant, préprovision source_merchants, clé read-only et fenêtre de migration pour #34.
- **Matt / Pierre Lévesque** : délégation Loi 25, inventaire, EFVP et conditions FR/EN signées/validées.
- **Administrateur d’intégrations** : réactiver Drive avant toute synchronisation de miroir.

**Verdict inchangé : pas 100 % LIVE.** Main CI #233 et PR #42 CI #234 vertes, mais aucun déploiement applicatif exact-SHA récent, aucun Clover feed 200 vérifié, aucun accès runtime confirmé, aucune revue propriétaire de #42, provisioning #34 et documents conformité incomplets, Drive désactivé.

Aucun email/draft, aucune approbation/review, aucun partage de données personnelles, aucun accès secret, aucun déploiement applicatif, changement Coolify/DNS/Clover, migration LIVE, commande, impression, achat ou paiement effectué.



## Recontrôle P0 — 11 décembre 2026, 13 h 01 HNE

- **GitHub main/CI :** main avant ce checkpoint `98dcc600fb0d3c139d7d90b59772a395c1284f04`; CI #235 `48840467503` success 2/2. Dernier code applicatif fusionné #44 = `007932617ff5f6e41cd911555f3f80ed35316796`.
- **PR #42 :** OPEN/DRAFT, head `98f6cdd6004dc4ae64de79a7679371ab603afc91`, base main `98dcc600...`, ahead 33 / behind 0 / mergeable. CI #236 `48840566024` success 2/2; zéro review. Bloqueur : propriétaire/mainteneur doit examiner le comportement de cuisine par marque et fournir une review/décision avant sortie de Draft ou merge.
- **Déploiement :** CD #165 `48840592612` est documentation-only (credential check, sync, queue, observe, exact-LIVE proof tous skipped); CD #166 `48840708833` skipped. Le dernier CD applicatif #156 `48830291973` échoue avant Coolify : log exact `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Admin GitHub doit ajouter `BMBD_COOLIFY_API_TOKEN` scoped seulement à l’app BMBD `td7hwku7bjyfq5gb82fotapc`. Ne jamais demander/copier la valeur dans le chat.
- **SHA LIVE :** le healthcheck du CD #156 répondait sain mais exposait `f5b7aa2a20bdf1d4bd7cbca76e446d80810a8580`, pas l’app SHA `007932617ff5f6e41cd911555f3f80ed35316796`. Exact-SHA non certifié.
- **Public aujourd’hui :** accueil 192 articles; menu 17 catégories / 195 produits. `/healthz`, Clover feed, `/terms` et Place Afrique non lisibles dans le contrôle courant; ne pas traiter cette erreur comme code HTTP. Aucun Clover 200 frais.
- **Drive :** `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucun miroir modifié.
- **Autres bloqueurs inchangés :** #34 exige master merchant UUID, `local_vendor_id` BMBD, tenant PostgreSQL autorisé, source_merchants préprovisionné, clé read-only dédiée et fenêtre de migrations 0001–0003; #36 demeure explicitement « NE PAS FUSIONNER / NE PAS DÉPLOYER »; Matt/Pierre doivent fournir délégation Loi 25, inventaire de données, EFVP et conditions FR/EN approuvées.

**Ordre d’action :** 1) admin secret Coolify dédié; 2) propriétaire review #42; 3) opérateur valide variables runtime et état migrations, puis release autorisée sur SHA exact et preuves apex/www/Clover; 4) Matt complète provisioning #34; 5) validations Loi 25/termes; 6) admin réactive Drive. Aucun déploiement/migration/transaction sans autorisations préalables.


## Snapshot owner/operator — 2026-12-11 18:04 UTC

- **PR/CI** : BMBD main `1f05afc4d7d3496f5bbf385b4e123f6d247d0295`, CI `48843121395` success 2/2. PR #42 OPEN/DRAFT HEAD `3a5da0da00b42d8065e20c3119211cc44facbba8`, base main, compare 34 ahead/0 behind, CI `48843176615` success 2/2, aucune review.
- **PR Place Afrique** : HEAD `5f38cbe78b804c70af4b0ef585b4090b67f2786d`, run #45 `48843802439` encore in_progress au dernier contrôle; ne pas prétendre CI verte sur ce head.
- **CD** : `48843291095` completed/success mais documentation-only; toutes étapes Coolify et exact-LIVE skipped. `48843350126` skipped. Dernier CD applicatif connu `48830291973` bloqué à l'étape credential par secret manquant au moment de l'exécution; l'état actuel du secret n'a pas été relu.
- **LIVE Place Afrique** : dernier contrôle terminé run #44; six routes GET HTTP 200, TLS validé, alias DNS 209.145.49.63, health service=bmbd SHA 007932617ff5f6e41cd911555f3f80ed35316796. Accueil 192 articles, menu 17 catégories/195 produits; une mention BMBD sur accueil/menu. Rewards/Gift Cards non prêts. Pas de Clover 200 établi.
- **Décision Matt** : arbitrer scope dix plats vs menu partagé 195 et architecture alias avant changement.
- **Matt + mainteneur** : actualiser description et reviewer PR #42; ne pas merger sans revue.
- **Admin GitHub** : vérifier/créer secret Coolify à portée minimale app BMBD; ne jamais communiquer la valeur.
- **Opérateur** : release autorisée ensuite seulement, exact SHA apex/www et alias, Clover feed 200/inventory, CTA sans soumission.
- **Matt / Pierre** : B12/Loi 25/EFVP/conditions FR-EN, prix/horaires/succursales approuvés.
- **Matt / TAKATAK** : provisioning #34 (UUID/vendor/tenant/source_merchants/key/window); PR #36 explicitement ne pas fusionner/déployer.
- **Google Drive** : DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; non synchronisé.


## Recontrôle 11 décembre 2026 — CI BMBD #239/#240 et preuve Place Afrique #46 (18:12 UTC)

### État vérifié
- BMBD main c750af5742ebaf98b03e5cdb844414ac7ade6d36; CI #239 48844081138 success 2/2. Le dernier code applicatif fusionné reste 007932617ff5f6e41cd911555f3f80ed35316796; les sept commits depuis ce code ne changent que les six Markdown de suivi.
- BMBD PR #42 OPEN/DRAFT, head 9fb0d7e3291d2664db59c151d3e1b0f8975b825b, base main c750af5, ahead 35 / behind 0, mergeable; CI #240 48844707109 success 2/2, aucune review. Bloqueur propriétaire : review du correctif cuisines/brand picker, validation du comportement par marque et décision explicite Draft/merge.
- CD #169 48844221573 documentation-only success, toutes étapes Coolify/deploy/exact-LIVE skipped; CD #170 48844830443 skipped.
- CD applicatif #156 48830291973 : credential gate échoué, message exact secret manquant lors de cette exécution; secret non inspecté directement depuis. Il faut que l'admin vérifie/crée BMBD_COOLIFY_API_TOKEN scoped à la seule application BMBD td7hwku7bjyfq5gb82fotapc.

### Place Afrique — preuve positive mais périmètre strict
- PR #1 dans takatakca/PLACEDAFRIQUE.CA reste OPEN/DRAFT, HEAD 7fe112c95bc1e44696b473f8127886911b82c27f, CI #46 48844390072 success 3/3.
- Job public read-only du run #46 (2026-12-11 18:12:52 UTC) : DNS 209.145.49.63; GET /, /menu, /order, /robots.txt, /sitemap.xml, /healthz = HTTP 200; curl tls_verify=0; certificat Let's Encrypt YR2 CN/SAN placeafrique.on2go.ca valable 11 déc 2026–11 mars 2027. Health = ok / bmbd / 007932617ff5f6e41cd911555f3f80ed35316796. Prouve l'alias Place Afrique au SHA applicatif actuel, PAS bmbd.ca/www.
- Pages /, /menu, /order, /rewards et /gift-cards s'affichent HTTP 200 en FR-CA; branding Place Afrique, pas de PPP Pizzeria/PPP Direct. Accueil 192, menu 17 catégories/195 produits; deux mentions BMBD (1 sur / et 1 sur /menu). Rewards non actifs; Gift Cards disponibilité/conditions non confirmées, aucun achat possible. Aucun href externe Clover/UberEats/DoorDash/Skip trouvé sur les pages testées; /order existe mais son checkout n'a pas été soumis.
- Bloqueur propriétaire commercial : description PR #1 exige menu à 10 plats; le rendu live affiche 195 produits/17 catégories avec des entrées génériques BMBD (poulet frit, sous-marin Steak, poutine). Matt doit choisir 10 plats ou menu partagé, puis valider ID Clover/prix/canaux; aucune modification catalogue/prix sans décision.

### Reste à prouver / actions
1. Admin GitHub : vérifier/créer secret Coolify scoped BMBD; secret actuel non relu, dernier échec connu #156.
2. Mainteneur/Matt : review PR #42, pas de merge sans décision.
3. Matt : arbitrer le scope du menu Place Afrique et valider photos/prix/IDs et liens de commande.
4. Opérateur : obtenir lectures directes apex/www de healthz exact SHA, Clover feed HTTP 200 + parité et /terms; l'environnement courant rencontre une erreur DNS (curl exit 6), sans statut HTTP.
5. Matt/TAKATAK #34 : identifiants master UUID/vendor/tenant, source_merchants préprovisionné, clé read-only, config et fenêtre migrations 0001–0003; PR #36 reste NE PAS FUSIONNER/NE PAS DÉPLOYER.
6. Matt/Pierre : délégation Loi 25, inventaire final, EFVP, conditions FR/EN.
7. Admin intégrations : Drive toujours DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false, non synchronisé; réactiver avant miroir.

**Pas 100 % LIVE** : Place Afrique alias prouvé au SHA applicatif, mais manque arbitrage menu, livraison de PR, apex/www, Clover, /terms et validations propriétaires.


## Contrôle final — 2026-12-11 18:32 UTC

- **BMBD main :** `1096275259d0ac5ce1e7757a3088bfd9c37c561e`; CI `48848030297` success 2/2; la dernière avance depuis `c750af5...` touche seulement six fichiers Markdown.
- **PR #42 :** OPEN/DRAFT, HEAD `3dd6aac72e2254d2e286ff76855ae61850703dc9`, base main, 36 commits/12 fichiers, mergeable; CI `48848099562` success 2/2; aucune review. Le descriptif est périmé et doit être actualisé par le mainteneur avant revue.
- **CD :** `48848178963` = succès documentaire seulement, credentials/sync/queue/observe/exact-LIVE skipped; `48848277806` = skipped. Dernier CD applicatif historique `48830291973` échouait au secret Coolify; statut actuel non inspecté.
- **Place Afrique alias :** run CI #46 `48844390072` success 3/3; six GET HTTP 200, DNS 209.145.49.63, TLS certifié pour l'alias, health SHA app 007932617...; rendu 192 articles accueil, menu 17 catégories/195 produits, une mention BMBD accueil et menu, Rewards préparation, Gift Cards conditions à confirmer.
- **Aucune preuve récente apex/www BMBD ou Clover HTTP 200**; opérateur doit contrôler après autorisation.
- **Owner :** Matt doit trancher menu 10 vs 195 et confirmer architecture alias; Matt/mainteneur doit relire #42 et enregistrer une review; admin doit vérifier/créer secret Coolify limité à l'app; opérateur doit exécuter CD autorisé, exact-SHA apex/www et Clover feed 200/parité; Matt/Pierre finalisent Loi25/EFVP/termes; provisioning #34 reste incomplet; #36 reste no-merge/no-deploy.
- **Drive** : DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false, non synchronisé.

Aucun email/draft, merge, review, approbation, déploiement applicatif, partage de données personnelles, commande, paiement, achat ou migration.


## Recontrôle de relève — 2026-12-11 17 h 55 HNE (22:55 UTC)

- **Main / CI :** `main` = `984c7112f540485da55dc3e36093246f57b04954`. CI « PPPMTL CI » #258 / run `48885378095` : completed/success, 2/2 jobs.
- **Deux commits de code depuis le checkpoint précédent :** `2d547be0f50e200a4da926d0d208ee5696ef772a` ajoute l'article Clover « SERVICE TRAITEUR COMPLET 15 PERSONNE » (ID `7X4NWSHNHSJTM`, 434,88 $) et met à jour le snapshot/menu partagé; `984c7112f540485da55dc3e36093246f57b04954` ajoute les clones d'alias de domaines .ca pour les marques. Les changements ne sont pas seulement documentaires.
- **CD / production :** « Deploy BMBD to Coolify » #188 / run `48885495194` : completed/failure. Étape exacte « Check Coolify deployment credential » : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Les variables du log sont vides; aucune valeur de secret n'a été lue ou divulguée. Synchronisation Dockerfile/source, queue deployment et observation Coolify : skipped. La preuve publique interne du même run a lu `bmbd.ca/healthz` = commit `2d547be0f50e200a4da926d0d208ee5696ef772a`, différent du SHA attendu `984c7112f540485da55dc3e36093246f57b04954`; le CD n'a donc pas livré le dernier code .ca. Aucun déploiement de ce commit n'a été effectué par cette relève.
- **PR #42 :** reste OPEN / DRAFT / non fusionnée. HEAD `e4b3bdb60a9e1bab180d28f62ec64543e2a3ef73`, base enregistrée `aba55e10baaba5bfed511e4c064fb5581657ff59`; `main` a avancé de deux commits depuis. La comparaison actuelle indique 37 commits PR en avance et 2 main en retard. Les 12 chemins modifiés par la PR ne recoupent pas les 10 chemins touchés par les deux commits main récents; synchronisation de branche possible sans écrasement de ces changements, à vérifier après intégration. CI PR #244 / run `48848914765` reste verte (2/2) sur l'ancien HEAD uniquement; aucun review enregistré. La description PR mentionne toujours l'ancien HEAD/base et devra être rafraîchie par le mainteneur avant revue.
- **Place Afrique :** la dernière preuve publique disponible est l'exécution CI #47 / run `48848734527`, horodatée 18:36 UTC : six GET (/, /menu, /order, /robots.txt, /sitemap.xml, /healthz) en HTTP 200 sur `209.145.49.63`, TLS validé, alias health `service=bmbd`, commit `007932617ff5f6e41cd911555f3f80ed35316796`. Le navigateur avait relevé 192 articles en accueil, 17 catégories / 195 produits au menu, une mention BMBD sur accueil et menu, aucun lien externe Clover/UberEats/DoorDash/Skip dans l'échantillon /order, Rewards en préparation et Gift Cards non confirmées. Cette preuve est historique et ne certifie pas le SHA Place Afrique actuel; l'accès réseau direct de cette relève ne résout pas `placeafrique.on2go.ca`, `bmbd.ca` ou `www.bmbd.ca`, et le lecteur web ne peut pas ouvrir ces hôtes.
- **Décision métier non résolue :** la PR Place Afrique #1 décrit 10 plats propres à la marque; la directive alias partagée documentée dans `docs/ON2GO-SOUS-DOMAINES-2026-12-11.md` implique le catalogue commun BMBD (désormais mis à jour avec le traiteur NOEL et les alias .ca). Matt doit confirmer par écrit le modèle retenu et valider les IDs/prix/canaux avant toute modification du menu ou de Clover.
- **Actions externes :** (1) administrateur GitHub configure le secret repository `BMBD_COOLIFY_API_TOKEN` avec portée minimale sur l'application Coolify `td7hwku7bjyfq5gb82fotapc`; (2) opérateur relance le CD contrôlé et prouve le SHA exact sur `bmbd.ca`, `www.bmbd.ca` et les alias approuvés; (3) opérateur autorisé vérifie le feed Clover HTTP 200 et la parité des IDs/inventaire sans commande/paiement; (4) Matt/mainteneur review #42, rafraîchit sa description et décide de sortir du Draft; (5) Matt tranche 10 plats vs catalogue partagé pour Place Afrique; (6) Matt/Pierre fournissent délégation Loi 25, inventaire des collectes/tiers, EFVP et conditions FR/EN approuvées; (7) Matt/TAKATAK fournissent les IDs master/vendor/tenant et clé read-only dédiés pour PR #34; PR #36 reste « DO NOT MERGE / DO NOT DEPLOY ».
- **Google Drive :** revérifié via gestion des intégrations : `google-drive` = `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`. Pas de connecteur ni d'écriture Drive disponible; aucune copie miroir n'est affirmée. Un administrateur doit réactiver l'intégration avant synchronisation.

**Verdict : non finalisé à 100 % LIVE.** Aucun merge de PR, review/approbation, déploiement, changement DNS/Coolify/Clover, migration, achat, commande, paiement, email ou brouillon effectué. Aucun secret ou donnée personnelle partagé.


## Recontrôle du 11 décembre 2026 — 23:05 UTC : release, aliases, PRs et preuve Place Afrique

### P0 — Déploiement exact SHA
- Main actuel 8049b3d7cb7f6657e9fcacdf34e3947e066c5cc8; dernier SHA applicatif 984c7112f540485da55dc3e36093246f57b04954. CI main #259 48893757012 et CI app #258 48885378095 sont vertes 2/2.
- CD applicatif #188 48885495194 échoue au credential gate avec : Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret. Étapes Coolify sync/deploy/observe skipped. Exact LIVE check lit bmbd.ca health SHA 2d547be0f50e200a4da926d0d208ee5696ef772a au lieu de 984c7112f540485da55dc3e36093246f57b04954. Administrateur doit provisionner le secret repository limité à l'app BMBD td7hwku7bjyfq5gb82fotapc, puis opérateur relancer le CD contrôlé après autorisation.
- CD #189 48893844841 documentation-only; #190 48893956377 skipped. Aucun déploiement de 984c prouvé.

### PR marque en attente de revue
- #42 OPEN/DRAFT, d751f9b717c26bae0230aca8e2069b0569c7fc3f, compare main 8049 → head 38 ahead / 0 behind, CI #260 48893833248 green 2/2, reviews 0.
- #45 OPEN/DRAFT, 0f1a578c7498bfbe2ac909cb418069ec76662c50, CI #261 48894677487 green 2/2, reviews 0; libellé aide téléphonique par marque.
- #47 OPEN/DRAFT, 7f36dd55f1b59624115c7ddb212f584e29ef8def, CI #262 48894683711 green 2/2, reviews 0; texte + téléphone des promos de ramassage selon marque.
- #45/#47 ont été synchronisées avec main par merge de branche non forcé. Toutes trois restent à examiner par Matt/mainteneur; aucune fusion automatique.
- #34 OPEN/DRAFT mergeable=false; nécessite master UUID, local_vendor_id bmbd, tenant approuvé, source_merchants provisionné, clé read-only, config et fenêtre migrations 0001–0003.
- #36 OPEN/DRAFT, consigne explicite NE PAS FUSIONNER / NE PAS DÉPLOYER.

### Place Afrique / domaines
- PR #1 Place Afrique OPEN/DRAFT; CI #48 48894085576 green 3/3.
- Le run #48 prouve l'alias Place Afrique HTTP 200/TLS et health service=bmbd, mais SHA servi = 2d547be0f50e200a4da926d0d208ee5696ef772a; le commit app de routage .ca 984c n'est pas prouvé live.
- Rendu du run #48 : accueil 193 articles; /menu 17 catégories/196 produits; /order HTTP 200 mais aucun href externe Clover/Uber/DoorDash/Skip repéré dans l'échantillon; rewards en préparation; Gift Cards non confirmées. Le public Place Afrique contient un hit de texte BMBD sur accueil et menu, aucun PPP.
- L'ancienne description de PR #1 conserve « menu limité aux 10 plats »; ordre Matt de clonage PPP partagé indique même menu/prix/Clover pour les marques. Matt doit confirmer/mettre en cohérence le texte PR avec l'ordre plus récent; pas de modification catalogue à l'aveugle.
- bmbd.ca via lecteur web: accueil 192 articles, menu 17 catégories/195 produits; web reader ne lit pas /healthz, Clover, /terms ou www. CD #188 health apex a servi l'ancien SHA 2d547 au lieu de 984c. Le flux Clover HTTP 200 n'est pas établi.
- Huit domaines .ca ajoutés au resolver app (placeafrique.ca, boloncafe.ca, nutritionshake.ca, dejeunermontreal.ca, pitalibanais.ca, mythosgo.ca, pizzaalgerie.ca, pouletexpress.ca + www). Tous non vérifiables par lecteur web en ce contrôle; vérifier A=209.145.49.63 et conserver MX/SPF au registrar, puis tester TLS/brand/health. inntime.ca reste exclu.
- Le site bmbd.ca affiche 192/195 alors que Place Afrique affiche 193/196; effectuer une réconciliation des domaines/caches/feed avant d'affirmer la parité.

### Autres blocages
- Google Drive toujours DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; non synchronisé.
- Matt/Pierre : délégation Loi 25, inventaire données/finalités/tiers, EFVP, conditions FR/EN.
- PR #34 : provisioning TAKATAK dédié; PR #36 no merge/no deploy.

**Verdict : pas 100 % LIVE.** L'admin et les propriétaires ont des actions exactes à effectuer; CI vertes et alias Place Afrique en HTTP 200 ne remplacent pas le CD exact-SHA, Clover 200 et conformité.


## Contrôle d'état — 12 décembre 2026, sonde publique #274

### Main / publication
- Main actuel : bee47da156def292063572076fd84338bdb62fc9 (commit documentaire). Le dernier commit applicatif du candidat main est 018b120dbccfb715d2624807d9859f2361b704ff, incluant les merges #42, #45, #47 et #51.
- CI main #278 / run 49013916849 : success 2/2.
- CD applicatif #207 / run 49013767695 sur 018b120 : FAILURE. Le credential gate affiche exactement : Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret. Sync Coolify, mise en queue, observation : SKIPPED. Le contrôle exact-SHA a lu bmbd.ca/healthz = 200, status=ok, service=bmbd, SHA 2d547be0f50e200a4da926d0d208ee5696ef772a, pas 018b120.
- CD #208 / run 49013998350 : succès documentaire seulement; credential, sync, deploy, observe et exact-SHA proof SKIPPED. CD #209 / run 49016969138 : skipped. Aucun déploiement du candidat 018b120 n'est prouvé.
- PR #42, #45 et #47 sont maintenant fermées/merged (respectivement merge commits e6af189d69385bc9b671c9ad243a45e4f9f13784, 2e79aba656ec7a4ecc7f049a85bb0de1a478732f et 7595a978d3bd0c5b822b6446909523182ae86f11). PR #51 Po Poulet est fusionnée en 018b120. PR #34 reste OPEN/DRAFT/non-mergeable; PR #36 reste OPEN/DRAFT avec « NE PAS FUSIONNER / NE PAS DÉPLOYER ». PR #50 est TEST SEUL; ne pas fusionner/déployer. PR #52 Café Bolon reste OPEN/DRAFT; Place Afrique PR #1 reste OPEN/DRAFT.

### Sonde publique GET/DNS — PR #50, run #274 / 49012971726
La sonde est strictement GET HTTPS + résolution DNS; elle ne fait aucun POST/PATCH, login, commande, paiement, accès admin ou écriture. Observation horodatée 2026-12-12T18:56:49.900Z.
- bmbd.ca/healthz, www.bmbd.ca/healthz et placeafrique.on2go.ca/healthz : HTTP 200; status=ok; service=bmbd; SHA servi 2d547be0f50e200a4da926d0d208ee5696ef772a sur les trois.
- /api/public/clover-menu : HTTP 503, unavailable=true.
- /api/mobile/v1/catalog : HTTP 200, 193 articles, 17 catégories; checkout onlineOrdering=false, card=false, interac=false.
- /terms : HTTP 404, available=false.
- placeafrique.on2go.ca/menu : HTTP 200 mais leaksBmbdLabel=true. popoulet.on2go.ca/ : HTTP 200 mais leaksBmbdLabel=true.
- DNS bmbd.ca et www.bmbd.ca → 209.145.49.63. ENOTFOUND pour placeafrique.ca, www.placeafrique.ca, boloncafe.ca, nutritionshake.ca, dejeunermontreal.ca, pitalibanais.ca, mythosgo.ca, pizzaalgerie.ca et pouletexpress.ca. Les hôtes www des autres domaines .ca n'étaient pas sondés.
- CI #274 est verte parce que la sonde a bien consigné les résultats; elle ne certifie pas le service prêt. Cette photographie ne doit pas être présentée comme une mesure après 18:56:49 UTC.

### Drive / périmètre / signature
- Google Drive : DISABLED_BY_ADMIN, installation policy NOT_AVAILABLE, installed=false; la vérification des permissions rapporte aussi not_installed. Aucun connecteur d'écriture ni read-back disponible; aucune synchro miroir n'est revendiquée.
- inntime.ca et Délices d'Aden sont exclus du périmètre; aucune vérification DNS, modification ou publication n'a été effectuée sur ces deux éléments.
- Signature de suivi : Taktak — opérateur, contrôle technique assisté ChatGPT, sous l'autorité permanente de Matt déclarée par le demandeur. Signature textuelle non cryptographique; aucune signature personnelle ou approbation de Matt n'est affirmée.

VERDICT : NON CERTIFIÉ 100 % LIVE. Actions : admin GitHub configure le secret BMBD_COOLIFY_API_TOKEN limité à l'app Coolify td7hwku7bjyfq5gb82fotapc; opérateur autorisé fait un CD applicatif contrôlé puis prouve le SHA 018b120 exact sur apex/www/aliases; feed Clover doit passer à HTTP 200 avec parité; admin DNS répare les domaines .ca en ENOTFOUND sans toucher inntime.ca ni Délices d'Aden; propriétaire traite les résidus BMBD, /terms 404, checkout flags false et validations Loi 25/EFVP/FR-EN; Matt/TAKATAK complète le provisioning #34; admin réactive Drive avant synchronisation. Aucun email, brouillon, achat, abonnement, tentative de paiement, commande, migration ou déploiement applicatif n'a été effectué dans cette reprise.


## Nouvelle observation Place Afrique — CI #49, 12 décembre 2026, 20:37:42 UTC

- PR Place Afrique #1, tête documentaire `2b41d9df40ba7133edbd401a05aa8e192bcc4b9f`, CI #49 / run `49023170024` : completed/success 3/3. Ce résultat teste le build, les tests DB/tenant et les GET publics; ce n'est pas un déploiement Coolify.
- Observation publique à `2026-12-12T20:37:42Z` : DNS `placeafrique.on2go.ca` = `209.145.49.63`; GET `/`, `/menu`, `/order`, `/robots.txt`, `/sitemap.xml`, `/healthz` tous HTTP 200, TLS standard vérifié (`tls_verify=0`), certificat Let's Encrypt valide jusqu'au 11 mars 2027.
- `/healthz` = `status=ok`, `service=bmbd`, commit `2d547be0f50e200a4da926d0d208ee5696ef772a`, encore différent du candidat applicatif main `018b120dbccfb715d2624807d9859f2361b704ff`.
- Rendu public GET-only : `/`, `/menu`, `/order`, `/rewards`, `/gift-cards` tous HTTP 200, `lang=fr-CA`, aucun page error ni overflow horizontal, aucun label PPP Pizzeria/PPP Direct. Le texte de l'accueil et du menu contient toutefois chacun une mention BMBD.
- Accueil : 193 articles; menu : 17 catégories / 196 produits. `/order` reste « Commander NDG » et aucun href externe Clover/Uber Eats/DoorDash/Skip n'a été trouvé dans le DOM échantillonné. Rewards « les récompenses s'en viennent »; Gift Cards disponibilité/conditions non confirmées.
- Cette preuve renforce la disponibilité HTTP de l'alias `placeafrique.on2go.ca` seulement. Elle ne prouve pas `placeafrique.ca`, les autres domaines .ca, le feed Clover (le probe BMBD #274 avait observé HTTP 503), le checkout, ni l'exact SHA candidat. La sonde #274 demeure le dernier contrôle détaillé DNS/Clover/terms sur les hôtes partagés.
- **Signature de suivi : Taktak — opérateur, contrôle technique assisté ChatGPT, autorité Matt déclarée par le demandeur. Signature textuelle non cryptographique; aucune signature personnelle de Matt n'est affirmée.**


## Dernier recontrôle Place Afrique — CI #50, 12 décembre 2026, 20:42:13 UTC

- Place Afrique PR #1, commit documentaire `53aabe6f353d90fa43c3507f3a5cb600c211e2ec`, CI #50 / run `49023611561` : completed/success 3/3. Changement de notes uniquement; cette CI n'est pas un déploiement.
- Observation publique à `2026-12-12T20:42:13Z` : DNS `placeafrique.on2go.ca` = `209.145.49.63`; GET `/`, `/menu`, `/order`, `/robots.txt`, `/sitemap.xml`, `/healthz` tous HTTP 200; TLS vérifié; certificat Let's Encrypt valide jusqu'au 11 mars 2027.
- `/healthz` conserve `status=ok`, `service=bmbd`, SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`; il ne sert toujours pas le candidat app BMBD `018b120dbccfb715d2624807d9859f2361b704ff`.
- Rendu navigateur GET-only des pages `/`, `/menu`, `/order`, `/rewards`, `/gift-cards` : toutes HTTP 200 / FR-CA, aucune erreur JS ni overflow horizontal, aucune chaîne PPP Pizzeria/PPP Direct. Une mention BMBD reste sur l'accueil et le menu.
- Accueil 193 articles; menu 17 catégories / 196 produits. Aucun href externe Clover/Uber Eats/DoorDash/Skip sur /order dans l'échantillon. Rewards encore « les récompenses s'en viennent »; disponibilité/conditions de cartes-cadeaux non confirmées.
- Cette seconde mesure confirme #49 sans changement notable. Elle ne rend pas exact-SHA le déploiement, ne certifie pas `placeafrique.ca`, n'invalide pas le HTTP 503 Clover ni le `/terms` 404 observés par #274.
- **Signature textuelle de suivi : Taktak — opérateur, contrôle technique assisté ChatGPT, autorité Matt déclarée par le demandeur; non cryptographique et sans prétention de signature personnelle de Matt.**


## Recontrôle POPOULET.CA / BMBD.CA — 2026-12-13 11:17 EST (2026-12-13T16:17:51Z)

- Main : `230531df132cf5aec0dad768a5dfc06f22b3b585`, compare à `main` = identical.
- Déploiements Coolify : run #232 `49087488199` et #231 `49080866672` = skipped; run #230 `49073132949` = échec au credential gate. Aucune publication applicative réussie depuis le contrôle précédent.
- Secret : dernier test réellement exécuté, #230, échoue car les noms Actions reconnus `BMBD_COOLIFY_API_TOKEN`, `COOLIFY_TOKEN`, `COOLIFY_API_TOKEN` sont absents. Les exécutions #231/#232 n'ont pas testé le credential. État actuel inconnu; aucune valeur inspectée ou révélée.
- Live : le dernier résultat connu de #230 pour `bmbd.ca/healthz` était HTTP 200 / `status=ok` / SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`, obsolète par rapport à main. Les GET HTTPS tentés dans cette passe vers bmbd.ca, popoulet.ca et www.popoulet.ca ont échoué sur la résolution DNS locale avant HTTP; leur SHA actuel n'est donc pas vérifié.
- Routes/menu/catalogue/Clover non retestés car aucun déploiement n'est confirmé. Dernière photographie historique : Clover 503 et catalogue mobile 193 articles / 17 catégories au run #274 du 12 décembre; ne pas la présenter comme actuelle.
- Blocage P0 : administrateur doit rétablir le secret Coolify dans GitHub Actions; après cela, CD réel puis preuve GET exacte sur les trois domaines. Aucune transaction, commande, email, accès secret ou modification opérationnelle n'a été effectuée.


## Blocage et preuve publique — POPOULET.CA / BMBD.CA — 2026-12-13 17:56 EST (2026-12-13T22:56:50Z)

- `main` au début du contrôle `3ee5fa00bc5e0a34ed1d3a585430d92d663610b9`. Coolify #235 (`49133868907`) = success uniquement car `Record documentation-only change without deploying production` a réussi; secret, sync, queue, observe, exact LIVE proof SKIPPED. #236 (`49172534015`) = skipped. Aucun vrai déploiement.
- Dernier credential gate exécuté : run #230 échoue avec le message exact `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Runs #235/#236 n'ont pas sondé le secret; présence actuelle inconnue. Valeur jamais inspectée/communiquée.
- Page publique popoulet.ca : sélecteur `Po Poulet NDG`, texte de commande de la cuisine NDG/Somerled, carte et liste de lieux contenant NDG 6280 Av. Somerled + Saint-Léonard, footer « Appeler BMBD ». Menu public : 17 catégories / 196 produits; bloc promos demande d'appeler BMBD NDG. Ceci contredit la politique brand main (Po Poulet Saint-Léonard uniquement) et prouve que le rendu observé ne reflète pas encore le correctif attendu. bmbd.ca root/menu semblent être brand BMBD (193 articles; 17 catégories / 195 produits).
- Web reader signale Crawled yesterday. Les routes /healthz, /locations, /order, /api/mobile/v1/catalog, /api/public/clover-menu et www hosts sont inaccessibles au lecteur; curl runtime échoue avec `curl: (6) Could not resolve host` pour bmbd.ca, popoulet.ca, www.popoulet.ca. Ce n'est pas un code HTTP ni la preuve d'une panne publique; SHA LIVE actuel reste inconnu.
- Dernières observations historiques seulement : bmbd.ca/healthz SHA `2d547be0f50e200a4da926d0d208ee5696ef772a` au run #230; Clover API 503 au run #274; catalogue mobile 200 / 193 articles / checkout false au run #274. Aucun de ces chiffres ne constitue une mesure actuelle.
- Blocage P0 : l'administrateur propriétaire doit provisionner `BMBD_COOLIFY_API_TOKEN` dans GitHub Actions; l'opérateur autorisé doit ensuite publier la révision et prouver SHA exact sur bmbd.ca, popoulet.ca et www.popoulet.ca. Tant que cela n'est pas réalisé, pas de certification LIVE. Aucun secret, paiement, commande, email ni modification externe effectué.


## Mise à jour blocage LIVE — 2026-12-13 18:06 EST (2026-12-13T23:06:05Z)

- PR #55 CI #302 SUCCESS 2/2 sur `5a204ee48345ee2d52df45097e4128a6bf91a369`; OPEN / DRAFT / non fusionnée, aucune review. Main reste `e4938d1511baf116acb8ac3f33691894d7e951ea`; source candidate non publiée.
- Coolify #241 = skipped; #239 success mais documentaire-only, credential / sync / queue / observe / exact SHA tous SKIPPED. Aucun déploiement applicatif confirmé.
- Blocage exact de credential au dernier contrôle actif #230 : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Présence actuelle inconnue car checks suivants skipped. Ne pas inspecter ni entrer la valeur.
- Po Poulet root (snapshot Crawled yesterday) garde encore `Po Poulet NDG`, texte cuisine NDG/Somerled, carte 6280 Somerled, liste 2 emplacements ouverts et bouton `Appeler BMBD`; menu phone deals dit `Appelez BMBD NDG pour commander et confirmer le lieu de ramassage.` La tête page dit Saint-Léonard. Homepage 193 articles / menu 17 catégories 196 produits. Cela reste un constat public de résidus.
- GET /healthz tenté sur bmbd.ca, popoulet.ca, www.popoulet.ca : lecteur non accessible; aucun HTTP status ou SHA courant obtenu. Ancienne preuve run #230 : bmbd.ca HTTP200 status ok SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`. Clover 503 / mobile 193 / 17 catégories sont des données historiques run #274, pas actuelles.
- Google Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; pas de sync. Pas de certification 100 % LIVE tant que le propriétaire ne rétablit pas le secret, qu'un CD réel n'est pas confirmé et que les trois hôtes ne prouvent pas le SHA exact.
- Aucun achat, paiement, commande, signature, email, partage, secret lu ou modifié, DNS, reset ou déploiement effectué.


## Blocage LIVE actualisé — POPOULET.CA / BMBD.CA — 2026-12-13 18:36 EST (2026-12-13T23:36Z)

- Main : `43ad8e90dd8c56cdb047eb032bf07901ee58930b`. PR #55 HEAD `069c9c5af2e190d3f5720f72ee66a04c4bf26cf6`, OPEN/DRAFT, merged=false, mergeable=true; CI #348 / `49179571918` SUCCESS 2/2. Le correctif de séparation marque/kitchen/cart et tests n'est pas dans main et n'est pas publié.
- Le panier partagé Clover n'est éligible que si la marque déclare la cuisine NDG et que la sélection résolue est NDG. Po Poulet ne déclare que Saint-Léonard; son parcours est rendu lecture seule/téléphone et les fonctions serveur checkOrder/placeOrder rejettent les soumissions qui ne satisfont pas l'allowlist. Les marques multi-cuisines qui déclarent NDG gardent le checkout sur NDG uniquement.
- Coolify #285 `49179497139`, #286 `49179589158`, #287 `49179658211` : completed/skipped. Aucun déploiement réel récent établi. Dernier contrôle actif du secret #230 : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Les runs suivants n'ont pas exécuté ce contrôle; présence actuelle du secret inconnue. Aucune valeur inspectée/entrée/affichée.
- Capture crawler récente (Crawled yesterday) de popoulet.ca : en-tête dit Saint-Léonard, mais sections plus basses encore `Po Poulet NDG`, « cuisine NDG sur Somerled », adresse NDG 6280 Somerled, 2 emplacements ouverts, `Appeler BMBD`; menu 17 catégories /196 produits et texte promo BMBD NDG; home 193. bmbd.ca root 193, menu 17/195. Ces valeurs sont des snapshots de page, non des réponses HTTP fraîchement horodatées.
- GET /healthz sur bmbd.ca, www.bmbd.ca, popoulet.ca, www.popoulet.ca; GET /api/mobile/v1/catalog et /api/public/clover-menu sur les apex; /terms; et root/menu www : lecteur web non accessible, aucun statut HTTP/SHA récent. Les tentatives curl ont aussi échoué avant HTTP par résolution locale; ne pas appeler cela une panne publique. Ancien run #230 : bmbd.ca /healthz HTTP200/ok SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`, pas main actuel. Ancien run #274 : Clover feed 503 / mobile catalog 193 /17 et checkout off; données historiques uniquement.
- Drive : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune écriture miroir possible. Aucun connecteur Coolify/Clover.
- Bloqueurs pour certification 100 % LIVE : credential Coolify configuré par l'admin; review/autorisation et merge contrôlé de PR #55; vrai CD; preuve GET exact-SHA sur trois domaines; preuve routes/menu/catalogue/Clover. Aucun email, achat, paiement, commande réelle, signature, reset, changement DNS, secret ou envoi externe effectué.


## BMBD — reprise de finalisation — 2026-12-13 20:26 HNE

### Sources et continuité
Notes GitHub relues avant intervention : HANDOFF.md, NOTES.md, STATUS.md, WORKLOG.md, TASK-QUEUE.md, BLOCKERS.md, COOLIFY-RUNBOOK.md, COMPETITOR.md, docs/INSTRUCTIONS-MATT.md, ON2GO-SOUS-DOMAINES-2026-12-11.md, ON2GO-CANONICALS-2026-12-11.md, issue #20 et PR #55. Notes Drive relues : journal BMBD, notes de finalisation, état vérifié du 11 décembre, certification LIVE du 11 décembre, fiche maître et instructions Matt. Le connecteur Google Drive est accessible dans cette session; les anciennes mentions DISABLED_BY_ADMIN sont historiques. Le journal Drive a été mis à jour et relu : document 1NuVxwERIRRAWxpj2Zw8crCdr0KJtVW2wcsg2UT3mQV0, révision AIABs58Cbi6J1Ec6jYlHLL2O5JChPWKKuMzMOZFLJrMSiBtM8Xk1VN9iQDbaLp3ptmdNswBTQ1S9hxtcIXRLbjthWjZyvxo92PWDDm9Eegs.

### Main, CI et CD
- Main courant : `8f7a3d00afcfb8d229b58c8eaabd339fa252972e`. Dernier commit applicatif : `230531df132cf5aec0dad768a5dfc06f22b3b585`; les commits ultérieurs de cette passe portent sur documentation/tests, pas sur le code servi.
- CI #352 / run `49191402209` : échec du test de garde-fou nouvellement ajouté (syntaxe invalide dans une assertion). Corrigé dans le commit `8f7a3d00`.
- CI #353 / run `49191594444` : SUCCESS 2/2; PostgreSQL/isolation et typecheck/lint/tests/build + test Coolify hors ligne réussis.
- Deploy #292 / run `49191681584` : SUCCESS comme changement documentation/tests uniquement. Log : `deploy_required=false`; credential, synchronisation Coolify, queue, observation et preuve exact-SHA SKIPPED. Aucun déploiement applicatif.
- Deploy #291 / run `49191493210` : SKIPPED. Les anciens #289/#290 étaient aussi des contrôles documentaires/skipped; aucun n'est un CD applicatif.
- PR #55 demeure OPEN/DRAFT, tête `069c9c5af2e190d3f5720f72ee66a04c4bf26cf6`, CI #348 SUCCESS 2/2. La PR exige une revue et une autorisation humaines avant merge; aucun merge n'a été effectué.

### Vérification publique et limites
- Le lecteur web a récupéré l'accueil bmbd.ca (crawl indiqué « today ») : 193 articles annoncés et deux emplacements. Le menu bmbd.ca/menu (crawl indiqué « 2 days ago ») : 17 catégories / 195 produits. Les récompenses sont encore annoncées « en préparation »; l'achat web de cartes-cadeaux n'est pas disponible. La page confidentialité a un crawl de trois jours.
- Ce sont des instantanés de contenu, pas des réponses HTTP horodatées. Le lecteur web n'a pas pu ouvrir /healthz, /api/public/clover-menu, /api/mobile/v1/catalog, /terms, /order, /offers, /rewards, /locations, /checkout, /data-deletion.html ni les actifs de logo. Une erreur du lecteur ne vaut pas HTTP 404/503. Le parcours /order et le panier n'ont pas été certifiés; le portail Clover hébergé charge seulement son enveloppe JavaScript.
- Dernière preuve directe historique, non renouvelée dans cette passe : 13 décembre vers 03 h 42 HNE, 170 GET sur 34 hôtes / cinq chemins, tous HTTP 200 avec SHA servi `2d547be0f50e200a4da926d0d208ee5696ef772a`; catalogue mobile 193 articles / 17 catégories, indicateurs onlineOrdering/card/interac désactivés; quatre lectures du feed Clover bmbd.ca et www ont répondu HTTP 503. Ne pas traiter ces valeurs comme actuelles. SHA exact actuellement servi inconnu.
- Dernier contrôle actif du secret Coolify (#230) : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Les workflows suivants ont sauté le credential gate; présence actuelle du secret inconnue. Ne jamais lire/copier un secret dans le chat ou les notes.
- Les 19 références Clover déjà cartographiées existent dans l'inventaire historique et sont raccordées au code; ne pas les recréer. Feed public non certifiable, dernier GET direct 503. Variables marchand/Hosted Checkout/DB et checkout restent à provisionner/valider directement par l'administrateur. Aucune commande ni paiement effectué.
- Divergence à confirmer avant toute correction : ancienne certification Clover indique 6284 av. Somerled; l'accueil BMBD actuel affiche 6280. Aucune adresse marchande n'a été modifiée.
- /terms : dernier GET direct historique 404; aucun texte FR/EN, délégation Loi 25 ni EFVP approuvée n'a été fourni. Les récompenses et cartes-cadeaux restent incomplètes.

### Protection source et concurrent
- Le Dockerfile main (blob `f91b98fac04dd2c31af333a67721faedc3bb9f1d`) applique déjà un checkout détaché du `SOURCE_COMMIT`, valide le SHA 40 caractères et compare le vrai HEAD. Le runbook COOLIFY-RUNBOOK.md a été corrigé; test de régression ajouté dans scripts/test_bmbd_deploy.py et vérifié par CI #353. Ceci prouve le garde-fou source, pas un build/deploy LIVE.
- COMPETITOR.md actualisé avec la page officielle La Diperie : personnalisation base/enrobage/garnitures, options végétaliennes/sans lactose, nutrition, traiteur, ramassage planifié, programme de loyauté et cartes-cadeaux. Recommandations BMBD limitées aux modificateurs Clover vérifiés, matrice ingrédients/allergènes approuvée, règles de fidélité et textes légaux. Aucun changement visuel du site vivant.

### Gates P0/P1 restant
1. Admin provisionne le secret Coolify directement dans GitHub Actions, à portée minimale.
2. Revue/autorisation PR #55.
3. CD applicatif contrôlé, puis GET exact-SHA sur bmbd.ca et www.bmbd.ca.
4. Variables Clover/DB et feed 200; vérifier catalogue et checkout sans soumettre de commande ni paiement.
5. Fournir textes FR/EN, délégation Loi 25 et EFVP approuvée avant d'activer /terms.
6. Rendre réellement opérationnels récompenses et cartes-cadeaux.
7. Vérifier le parcours Clover et confirmer l'adresse du marchand (6280 vs 6284) avant toute correction.

**VERDICT : BMBD NON FINALISÉ 100 % LIVE.** Aucun changement applicatif/production démontré dans cette passe. Aucun courriel, achat, paiement, commande, envoi externe, reset, changement DNS, modification Coolify, mutation Clover, consultation de secret, merge PR #55 ou changement visuel n'a été effectué.

Signé pour le suivi technique — ChatGPT pour Taktak. Aucune signature au nom de Matt.


## BMBD — contrôle direct et relève de finalisation — 2026-12-13 21:04 HNE (lecture API horodatée 2026-12-14T02:04:50Z)

### Sources / continuité
- Reprise depuis le dernier addendum du 13 décembre 20:26 HNE; notes GitHub relues : HANDOFF.md, NOTES.md, STATUS.md, WORKLOG.md, TASK-QUEUE.md, BLOCKERS.md, COOLIFY-RUNBOOK.md, COMPETITOR.md et docs/INSTRUCTIONS-MATT.md. Drive : journal BMBD, notes de finalisation, état vérifié 11 décembre et certification LIVE 11 décembre.
- Main documentaire au début du contrôle : `2b575846b6c2490d14b0a86b8490d051ed280699`; dernier commit applicatif : `230531df132cf5aec0dad768a5dfc06f22b3b585`.
- CI main #354 / run `49191942392` : SUCCESS 2/2. Les jobs TypeScript/lint/tests/build, garde-fous Coolify hors ligne et PostgreSQL/tenant isolation ont réussi.
- PR #55 reste OPEN / DRAFT / non fusionnée, HEAD `9577e81d550167c71e460e616bf990e52b1d5c5f`; CI #358 / run `49193576250` : SUCCESS 2/2. La description et la relève exigent une revue et une autorisation humaines. Ne pas fusionner ni déployer cette PR.
- Deploy #293 / run `49192025545` : job terminé SUCCESS comme documentation seulement; `deploy_required=false`; credential Coolify, sync, queue, observation et preuve exact-SHA tous SKIPPED. Deploy #297 / run `49193668572` : job SKIPPED. Aucun déploiement applicatif prouvé.
- Le dernier contrôle actif connu du secret (#230) avait retourné `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Les runs documentaires récents sautent ce contrôle : présence actuelle inconnue. Aucun secret lu, demandé, copié ou modifié.

### Vérification publique GET — lecture seule
- GET `https://bmbd.ca/healthz` et `https://www.bmbd.ca/healthz` : contenu reçu sur les deux hôtes, `status=ok`, `service=bmbd`, SHA servi `2d547be0f50e200a4da926d0d208ee5696ef772a`. Ce SHA ne correspond pas au dernier commit applicatif `230531df132cf5aec0dad768a5dfc06f22b3b585`. Les deux domaines servent le même ancien SHA; exact-SHA LIVE du candidat absent.
- GET `/api/public/clover-menu` sur apex et www : HTTP 503 sur les deux hôtes.
- GET `/api/mobile/v1/catalog` : réponse JSON reçue; horodatage du payload `2026-12-14T02:04:50.244Z`; 17 catégories visibles. L'extracteur a coupé le payload à 1 000 000 sur 1 021 476 caractères : ne pas certifier le nombre total d'articles, les flags de paiement ou le checkout à partir de cette lecture partielle. La page publique `/menu` affiche 17 catégories / 196 produits; l'accueil annonce 193 articles. Divergence à réconcilier, sans modifier le catalogue.
- GET `/terms` : HTTP 404.
- GET `/order` : page accessible; titre « Commander NDG », section Desserts en premier (16 articles), choix populaires et option « Appeler pour commander »; emplacement NDG 6280 Av. Somerled, téléphone 450-999-4999. Aucun panier soumis, commande réelle ou paiement testé.
- Accueil public : 193 articles annoncés, deux emplacements, récompenses « en préparation » (aucun point comptabilisé / inscription non disponible), achat web de cartes-cadeaux non disponible. Menu public : 17 catégories / 196 produits. Ces pages sont des lectures de contenu public, pas une preuve de transaction.
- L'adresse publique affichée est 6280 Av. Somerled; une ancienne note Clover indique 6284. Ne pas corriger sans confirmation du marchand.
- Aucune action POST/PATCH, authentification, commande, paiement, mutation Clover, DNS ou Coolify n'a été effectuée.

### Concurrent direct — La Diperie et résultat utile
- Recontrôle du site officiel français : https://ladiperie.com/fr/ . La Diperie rend accessibles menu, succursales, commande en ligne, promotions, cartes-cadeaux, programme de loyauté, nutrition et traiteur. Son menu et sa FAQ mettent en avant garnitures/trempages, crèmes glacées, gâteaux, gaufres, desserts, options végétaliennes/sans lactose, personnalisation base/enrobage/garnitures et ramassage planifié.
- BMBD possède déjà un élément concurrentiel utile et vérifié en direct : la page `/order` expose la catégorie Desserts en premier et 16 articles. Cette amélioration est déjà présente; aucun doublon de code n'a été créé.
- Limites avant de pousser plus loin : Clover feed 503 bloque la validation des vrais modificateurs/checkout; aucune matrice ingrédients/allergènes approuvée pour les filtres alimentaires; Rewards et cartes-cadeaux non opérationnels; /terms 404; traiteur et ramassage planifié à confirmer.
- Ne pas ajouter de bloc desserts sur l'accueil sans approbation visuelle par Matt (instruction par item). Ne pas afficher d'allégations vegan/sans lactose/nutrition sans données vérifiées. Ne pas activer fidélité, gift cards ou commande planifiée avant intégration, règles et validations légales.
- Référence concurrentielle : https://ladiperie.com/fr/ ; BMBD : https://bmbd.ca/ , https://bmbd.ca/menu , https://bmbd.ca/order .

### Verdict et blocages P0/P1
**BMBD NON FINALISÉ 100 % LIVE.** Le site public répond, mais sert un ancien SHA; le feed Clover répond 503; /terms répond 404; le catalogue présente une divergence de compte; le checkout, les paiements, Rewards et cartes-cadeaux ne sont pas certifiés.
1. Admin propriétaire : configurer directement le secret Coolify BMBD à portée minimale; ne jamais communiquer sa valeur.
2. Mainteneur/Matt : revue et autorisation de PR #55; ne pas contourner le brouillon.
3. Opérateur autorisé : CD applicatif contrôlé, puis GET exact-SHA sur bmbd.ca et www.bmbd.ca.
4. Admin/merchant Clover : rétablir le feed 200, réconcilier IDs/inventaire, checkout et modificateurs sans commande ni paiement; confirmer 6280 vs 6284.
5. Propriétaire / responsable vie privée : fournir les textes FR/EN, délégation Loi 25, inventaire et EFVP approuvée; publier /terms seulement après validation.
6. Propriétaire / intégrateur : implémenter Rewards et cartes-cadeaux seulement quand backend, règles, conditions et paiement sont réellement prêts.
7. Réconcilier 193 articles accueil, 196 produits menu et payload catalogue; ne pas modifier les articles sans rapprochement.
8. Décision Matt requise pour tout changement visuel d'accueil; les filtres alimentaires attendent la matrice validée.
- Aucun code applicatif modifié dans cette passe; seules les notes sont mises à jour. Aucun courriel, paiement, achat, commande, envoi externe, secret lu, reset, changement DNS/Coolify/Clover, merge PR #55, changement visuel ou intervention sur inntime.ca.
- Signature de suivi technique : ChatGPT pour Taktak; aucune signature ni approbation personnelle de Matt n'est affirmée.



## BMBD — blocages actuels revalidés — 13 décembre 2026, 23 h 28 HNE

### P0 — déploiement
- Run #323 / 49212454408 échoue au credential gate : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.`
- Le secret doit être configuré par l'administrateur GitHub, strictement limité à l'app Coolify BMBD `td7hwku7bjyfq5gb82fotapc`; valeur jamais exposée.
- Sync Coolify, queue, observation et déploiement sont SKIPPED; health public demeure à l'ancien SHA `2d547be0...`.

### P0 — Clover / checkout
- Sonde #379 / 49210321320 : Clover feed HTTP 503; mobile catalogue 193/17; checkout flags false.
- Admin/marchand doit confirmer les variables runtime et les permissions, puis items/modifier_groups/categories à HTTP 200. La parité snapshot doit être calculée uniquement sur un feed complet.
- Les deux gâteaux entiers montrent 0 groupe dans la projection publique; confirmation marchand nécessaire avant toute option de saveur. PR #60 protège maintenant les exigences obligatoires côté normalisation/tarification; cela ne provisionne pas Clover.
- Aucun test de commande, paiement ou transaction.

### P1 — légal / catalogue / opération
- /terms 404; conditions FR/EN, délégation Loi 25, inventaire de collecte/tiers et EFVP approuvée manquants.
- Comptes 193 articles / 196 éléments menu / 198 lignes snapshot à réconcilier (193 disponibles + 3 offres téléphoniques; 2 références historiques retirées).
- Adresse publique 6280 vs ancienne référence Clover 6284 à confirmer par marchand.
- Rewards/cartes-cadeaux et checkout intégré non actifs/non certifiés.

### Hors périmètre BMBD direct
- Plusieurs domaines d'alias .ca de franchises ENOTFOUND et labels BMBD sur Place Afrique/Po Poulet dans la sonde #379; conserver comme blocages multi-marques distincts.
- BMBD NDG et Saint-Léonard : 11 h–23 h; 16 h–3 h concerne PPP NDG seulement.

## Reprise vérifiée — 14 décembre 2026

### Main, candidat applicatif, CI/CD
- Main documentaire : 0417c7dcecf206c0ed1fe2b1ccc9fba9d4fda3c4. Dernier candidat applicatif fusionné : c392a7812bf3ffc2a3f499fd7e687c26b0d94c27 (PR #60); les commits ultérieurs de main sont documentaires.
- CI main #409 / run 49226846560 : COMPLETED / SUCCESS, 2/2.
- CD candidat #323 / run 49212454408 : FAILURE. Credential gate exact : "Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret." Sync, queue et observation Coolify SKIPPED. La preuve publique exacte-SHA a échoué : bmbd.ca n'a jamais servi c392a7812bf3ffc2a3f499fd7e687c26b0d94c27; dernier health reçu : status=ok, service=bmbd, commit=2d547be0f50e200a4da926d0d208ee5696ef772a. Le statut actuel du secret est inconnu; aucune valeur n'a été consultée.
- CD #348 / run 49226972378 : SUCCESS documentaire seulement; credential, sync, queue, observe et exact-LIVE proof SKIPPED. CD #349–#351 sont SKIPPED. Aucun déploiement app certifié.
- PR #59 est fusionnée en 28a132cc0280d86a1294d7109c4049abd0a9b93b; PR #60 en c392a7812bf3ffc2a3f499fd7e687c26b0d94c27. PR #60 rend un item non disponible lorsque son groupe Clover obligatoire manque ou lorsque la cardinalité min/max est impossible; le pricing serveur rejette aussi les références de groupes manquants ou réduits. Tests offline verts. Le runtime public observé n'a pas encore ce SHA.
- Synchronisation additive des trois PR brouillons avec main, sans merge des PR vers main, sans force-push et sans changement applicatif : #61 head 57ea5d9e1680c14657e89f05b6ba436c1ffc66bb; #62 head e3afe4db5b4b72f8a8123bb6833c1525e3e9d742; #63 head 028f22d060811e039aea834a17828f2d8c6c508d. Les trois restent OPEN/DRAFT/non fusionnées, base 0417c7dcecf206c0ed1fe2b1ccc9fba9d4fda3c4, mergeable=true, zéro review.
- CI post-synchronisation : #410 / 49231634185 (#61), #411 / 49231636631 (#62), #412 / 49231645611 (#63) : toutes COMPLETED/SUCCESS, 2/2 jobs chacune. Aucun merge, approbation ou sortie de Draft.
- PR #61 prépare un workflow manual-only owner-only/main-only avec SHA exact, attestations Coolify/DB/sauvegarde/restauration/rollback et approbation juridique FR/EN/Loi 25/EFVP; il référence uniquement le secret dédié BMBD_COOLIFY_API_TOKEN. Ce workflow n'est pas encore sur main : main conserve le workflow_run automatique. Les CD récents main ont sauté le déploiement parce que le changement était documentaire.

### LIVE public
- Lecture web directe le 14 décembre : https://bmbd.ca/ affiche H1 « Envie de BMBD? », 193 articles; le titre HTML reste « desserts à NDG ». Le texte d'accueil présente poulet, pizza et poutine. https://bmbd.ca/menu affiche 17 catégories / 196 produits. https://bmbd.ca/order affiche « Commander NDG », 17 catégories et 16 desserts listés en premier. Rewards indique que points/inscription ne sont pas actifs; cartes-cadeaux : aucun achat en ligne. Pages : https://bmbd.ca/rewards et https://bmbd.ca/gift-cards.
- Au contrôle web actuel, /terms, /healthz, /api/public/clover-menu et /api/mobile/v1/catalog n'étaient pas accessibles au lecteur. Cette limite du lecteur n'est pas un code HTTP.
- Dernière observation GET/DNS détaillée disponible : PR #50, CI #379 / run 49210321320, horodatée 2026-12-14T04:10:42.960Z. bmbd.ca, www.bmbd.ca et placeafrique.on2go.ca retournaient health 200, status=ok, service=bmbd, SHA 2d547be0f50e200a4da926d0d208ee5696ef772a; feed Clover HTTP 503; API mobile HTTP 200, 193 articles/17 catégories, onlineOrdering=false, card=false, interac=false; /terms HTTP 404. Place Afrique /menu et Po Poulet / détectaient encore une fuite de libellé BMBD. Cette observation est historique, pas une vérification HTTP fraîche du présent checkpoint.
- La même sonde #379 a observé ENOTFOUND pour placeafrique.ca et www, boloncafe.ca et www, nutritionshake.ca et www, dejeunermontreal.ca et www, pitalibanais.ca et www, mythosgo.ca et www, pizzaalgerie.ca et www, pouletexpress.ca et www. Les sous-domaines on2go.ca ne prouvent pas les domaines commerciaux .ca.
- Sur l'ancien SHA, gateau-entier-au-choix et cheesecake-entier-au-choix étaient orderable=true avec zéro groupe d'options; dans la même sonde, checkout online/card/interac était false. Le correctif #60 est fail-closed en CI, mais n'est pas prouvé LIVE. Ne pas réactiver checkout avant preuve du SHA exact et confirmation des groupes/options Clover réels.

### Conditions de vente, checkout, Loi 25
- Arbre source complet de main : aucun src/routes/terms.tsx, aucun public/terms.html, aucune route /terms dans src/routeTree.gen.ts. public/privacy.html existe; site-legacy/mentions-legales.html est legacy, pas des conditions actuelles.
- LOI25-PREASSESSMENT.md porte explicitement le statut préparation interne, non signé, non approuvé, non substitut d'EFVP finale ou d'avis juridique. Le dossier relève une divergence de gouvernance : notes propriétaire indiquent Matthieu Wallace-Bernard comme président/exploitant, tandis que COMPANY-INFORMATION v3 indique Pierre Lévesque président depuis 2024-10-01 et Matthieu décideur opérationnel. Il faut une preuve corporative à jour de la plus haute autorité de Quadro Holdings Ltée avant de présumer qui peut signer une délégation.
- public/privacy.html identifie Quadro Holdings Ltée / Groupe TAKATAK et Pierre Lévesque comme responsable de la protection. Elle affiche 5837 rue Jean-Talon E, alors que la succursale publique Saint-Léonard est 5839 rue Jean-Talon E. Confirmer siège/adresse légale et adresse de remise séparément.
- PlaceOrderInput dans src/lib/orders/orders.functions.ts ne contient aucun champ d'acceptation ni version/hash des conditions. placeOrder est un handler POST qui crée puis soumet une commande au fournisseur. src/routes/checkout.tsx ne transmet aucun consentement/version. Ne jamais appeler placeOrder ni cliquer « Commander » pour vérifier : cela peut créer une commande réelle.
- Le pré-vol PR #61 exige que la production existante ait déjà health 200, feed Clover HTTP 200 avec items/categories/modifierGroups, checkout online/card=true et une route candidate /terms. Cela peut bloquer une release corrective si Clover, le checkout ou /terms sont justement à réparer. Il exige seulement l'existence d'une route candidate; la preuve finale ne vérifie /terms qu'avec HTTP 200 et corps >100 caractères, pas l'identité, la version ni l'empreinte du texte approuvé FR/EN.
- Risque rollback PR #61 : comparaison GET puis PATCH non atomique; un opérateur externe peut encore modifier la config entre ces deux appels. Exiger verrou opérateur exclusif ou mécanisme conditionnel/ETag côté API avant usage réel.

### Drive, signature, périmètre
- Google Drive est actuellement DISABLED_BY_ADMIN, installation_policy=NOT_AVAILABLE, installed=false; aucune action Drive n'est exposée dans le connecteur de ce contexte. Aucun upload ou read-back Drive effectué dans cette reprise. Un commentaire antérieur du ticket indiquait une mise à jour Drive; cette session ne peut pas revérifier son contenu, donc aucune synchronisation Drive n'est revendiquée ici.
- Attribution textuelle de suivi : Taktak, opérateur sous l'autorité permanente de Matt déclarée par le demandeur. Mention non cryptographique; aucune signature personnelle de Matt n'est affirmée.
- Aucun courriel, brouillon, achat, paiement, commande, reset, approbation, merge, workflow_dispatch, déploiement, migration, lecture/modification de secret, mutation DNS/Coolify/Clover ou action sur inntime.ca / Délices d'Aden effectué.

**Verdict : NON CERTIFIÉ 100 % LIVE / NO-GO production.** CI #410–#412 prouvent les branches, pas la production. Suite exacte : revue humaine #61–#63; admin GitHub provisionne le secret dédié sans révéler sa valeur; responsable Quadro prouve l'autorité corporative et valide la délégation; responsable vie privée approuve inventaire/EFVP/conditions FR/EN; marchand rétablit Clover et confirme les groupes/options; mainteneur corrige le pré-vol de release corrective, la preuve de version légale et le risque GET/PATCH; après approbation, ajouter /terms et l'acceptation versionnée côté web/API/mobile; recette mobile réelle; release manuelle expressément autorisée; exact-SHA public sur apex/www, feed Clover et parité, sans soumettre de commande.

## Vérification finale des relances CI — 14 décembre 2026, 07:08 UTC

- Main documentaire avant ce dernier addendum : dc89b6bf02964bba3ac8b2996655f9ee7452a839. CI #413 / 49232485112 : SUCCESS. CD #353 / 49232652355 : SUCCESS documentaire uniquement; source menu, credential Coolify, sync, queue, observe et exact-LIVE proof sont SKIPPED.
- Après la seconde synchronisation des notes depuis main dc89b6b, branches brouillons : #61 head 1a4d849300980c68addc8503f402db2c76c8d57c; #62 head e4d9f3765c890eb5f2c1a4a7fd3befbb64d630ff; #63 head 5e01c9bebbcd58242e20859595d378721957ac52. Les trois bases étaient dc89b6bf02964bba3ac8b2996655f9ee7452a839, mergeable=true lors du contrôle, OPEN/DRAFT, 0 review.
- CI après cette seconde synchronisation : #414 / 49231668445 sur #61, #415 / 49231675054 sur #62, #416 / 49231680432 sur #63 : COMPLETED/SUCCESS, 2/2 chacune.
- Les notes principales ont été relues après publication; voir les SHA des six blobs relus dans le contrôle de retour. La note conserve l'attribution textuelle Taktak, non cryptographique; aucune signature de Matt n'est revendiquée.
- Google Drive demeure DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; aucune écriture ni relecture Drive vérifiable dans cette session.

**Aucun changement applicatif, merge, review, approbation, dispatch manuel, déploiement ou action commerciale n'a été effectué. Statut de service inchangé : NO-GO / non certifié 100 % LIVE.**

## Têtes finales des PR synchronisées — 14 décembre 2026, 07:13 UTC

- Le main 6c302094bfcfa409ac63fbcca647eb9ba1253074 a été intégré comme second parent dans chacune des trois branches Draft, avec force=false et sans modifier les fichiers applicatifs des PR.
- PR #61 : head 48b9376787852685722077f5619ebc1c12ee29cb, base 6c302094bfcfa409ac63fbcca647eb9ba1253074, CI #419 / run 49233223470 SUCCESS 2/2.
- PR #62 : head 736fe03c282706b4fe656e79c4fc6e98ed1d3681, base 6c302094bfcfa409ac63fbcca647eb9ba1253074, CI #420 / run 49233231955 SUCCESS 2/2.
- PR #63 : head 0aaebf75e6b19250abdd963ae3820ae35c7b747c, base 6c302094bfcfa409ac63fbcca647eb9ba1253074, CI #421 / run 49233235133 SUCCESS 2/2.
- Les trois PR restent OPEN/DRAFT/non fusionnées, zéro review; mergeable=true lors de la vérification immédiatement après la synchronisation.
- Aucune action ultérieure n'a modifié les branches applicatives. Le rapport de release principal et la conclusion NO-GO restent inchangés.

## PR #64/#65 — vérification conditions et isolement mobile, 14 décembre 2026

### PR #64 — preuve publique GET-only
- PR #64 reste TEST ONLY / OPEN / DRAFT / ne pas fusionner ni déployer. CI #417 / run 49232691162 : COMPLETED / SUCCESS, 2/2.
- L'observation en lecture seule utilise GET anonyme, redirect=manual, credentials=omit; aucune soumission de panier, POST, commande, paiement, login, cookie ou accès admin.
- Résultats à l'horodatage du run : bmbd.ca et www.bmbd.ca, /checkout HTTP 200 avec titre « Checkout | Bin Molle & Bin Dure NDG »; /terms HTTP 404 sur les deux. Le 200 de /checkout atteste seulement que la route répond, pas que la commande est possible ni que le paiement est prêt. /terms 404 confirme qu'aucune page publique de conditions n'était exposée au moment de ce GET.
- Le run teste les routes publiques sans exécuter d'action de commande. Aucun panier, commande ni paiement n'a été créé.

### PR #65 — brouillon /terms et sécurité mobile
- PR #65 : OPEN / DRAFT / non fusionnée; branche `draft/bmbd-terms-mobile-safety-20261214`; tête finale `5ccd737aa5842dd1705dcec5b96da187c4f122e7`; base de départ actuelle documentée `73b44464d2e5a891d2cbeee2ab9f9cc307f7074a`. Elle n'est pas sur main ni en production.
- La page `src/routes/terms.tsx` est un canevas FR/EN/ES noindex,nofollow, avec avertissement visible « BROUILLON INTERNE — NON APPROUVÉ — NE PAS PUBLIER ». Les sections opérateur, identité, adresse, acceptation, paiement, livraison, remboursement, allergènes, vie privée, responsabilité et droit applicable restent des champs de validation, pas des clauses approuvées. Aucun consentement ni version de termes n'est recueilli.
- Première CI #423 / run 49233673882 : job Typecheck/lint/tests a échoué au lint Prettier avec 34 erreurs de formatage sur les deux nouveaux fichiers; aucune erreur sémantique de build n'a été signalée dans ce journal. Correction de formatage seule publiée dans commit `a282bb88eafbea318c673a996a94d8a32ba57ebe`; CI #429 / run 49234497363 : COMPLETED / SUCCESS, 2/2.
- Revue de sécurité supplémentaire : le brouillon chargeait initialement PPPHeader, PPPFooter et MobileOrderBar, exposant les boutons/liens de navigation vers le parcours de commande sur une page de conditions non approuvée. Le commit `5ccd737aa5842dd1705dcec5b96da187c4f122e7` retire ces composants partagés et ajoute des assertions source-level interdisant PPPHeader, PPPFooter, MobileOrderBar et openOrderSheet dans la page. Il ne modifie pas le checkout ni le handler placeOrder.
- CI finale #432 / run 49234785880 sur `5ccd737...` : COMPLETED / SUCCESS, 2/2 (Build/TypeScript/Lint/tests/Coolify safeguards offline + PostgreSQL schema/tenant isolation).
- Limite explicite : le test mobile est une vérification statique de contrats (viewport, safe area, minimum tap targets) et non une recette sur vrai appareil, navigateur mobile, rotation, clavier, zoom ou overflow runtime.
- La route et son avertissement restent dans une branche Draft. Ne pas supprimer le noindex ou l'avertissement, ne pas ajouter de lien client ni de consentement tant que l'autorité corporative, le marchand et le responsable vie privée/conseiller juridique n'ont pas approuvé le texte exact.

### Blocages / décision
- Le besoin de conditions FR/EN/ES ne se transforme pas en texte contractuel par le seul fait que la page fonctionne en CI. LOI25-PREASSESSMENT reste interne, non signé, non approuvé; identité juridique, signataire autorisé, adresse légale/notification, délégation Loi 25, EFVP finale et inventaire de traitement demeurent à confirmer.
- Le code PlaceOrderInput et le checkout web ne prouvent toujours aucune acceptation/version de conditions. Ne pas appeler placeOrder ni tester « Commander » dans cette mission.
- /terms public était HTTP 404 lors du run #417; le brouillon #65 n'est pas live. Aucun déploiement n'a été fait.

**Statut : PR #64/#65 sont des preuves/tests et un canevas non approuvé, pas une mise en conformité. BMBD reste NON CERTIFIÉ 100 % LIVE / NO-GO.** Drive demeure DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false. Aucune commande, paiement, achat, email, merge, approbation, workflow_dispatch ou mutation production effectuée.

## Dernier audit public et fermeture des CI — 14 décembre 2026, 07:29 UTC

### Versions et validations
- Main documentaire courant avant cet append : `bceac64f2df8deebb9e17d41af166432a00e56fa`. CI main #434 / run `49235066114` : COMPLETED / SUCCESS, 2/2.
- Branches Draft synchronisées non-forcées avec main (même checkpoint de notes, deux parents, fichiers applicatifs préservés) :
  - PR #61 `codex/bmbd-manual-release-gate-20261214` head `33909ba7e1850e604e73e5b842b120b05e83e628`, CI #436 / run `49235228486` SUCCESS 2/2.
  - PR #62 `codex/bmbd-fr-metadata-menu-order-20261214` head `27cae29ff2b645e5ae24b3d99d698f1b92251528`, CI #437 / run `49235232264` SUCCESS 2/2.
  - PR #63 `codex/bmbd-fr-secondary-metadata-20261214` head `824a523e43ad7d38dc2f6d247f0a3081243d04ef`, CI #438 / run `49235241263` SUCCESS 2/2.
  - PR #65 `draft/bmbd-terms-mobile-safety-20261214` head `75b4d5fdcd19757505604c8c665c59472c021f8c`, CI #439 / run `49235246471` SUCCESS 2/2.
- #61/#62/#63/#65 demeurent OPEN/DRAFT/non fusionnées, base main `bceac64f...`, mergeable=true lors du dernier contrôle, zéro review. Aucun code de ces PR n'a été fusionné vers main.
- PR #64 `TEST ONLY — BMBD public checkout and terms proof`, head `485ec022bd82e72e00ebf1e0e491e371323f5cee`, reste OPEN/DRAFT / DO NOT MERGE OR DEPLOY. CI #440 / run `49235482780` SUCCESS 2/2 après correction du nettoyage de Chrome. Son test crée le navigateur Chrome headless, ne clique pas, ne suit pas les redirections, n'utilise aucun cookie/login et ne soumet aucun checkout.
- Le premier run mobile #435 / `49235101119` avait échoué après les observations, uniquement parce que `rm()` rencontrait `ENOTEMPTY` sur le profil Chrome. Le commit `485ec022...` ajoute attente du processus + SIGKILL de secours et retries de suppression; CI #440 passe maintenant.
- PR #65 : premier lint #423 / `49233673882` échouait sur 34 erreurs de formatage Prettier; correction formatage commit `a282bb88eafbea318c673a996a94d8a32ba57ebe`, CI #429 / `49234497363` SUCCESS 2/2. Puis le brouillon a été isolé des contrôles de commande partagés dans `5ccd737aa5842dd1705dcec5b96da187c4f122e7`: retrait de PPPHeader/PPPFooter/MobileOrderBar, assertions contre PPPHeader/PPPFooter/MobileOrderBar/openOrderSheet. CI #432 / `49234785880` SUCCESS 2/2; la synchronisation documentaire ultérieure est validée par #439.
- PR #65 reste un canevas de termes FR/EN/ES noindex,nofollow, avertissement visible `BROUILLON INTERNE — NON APPROUVÉ — NE PAS PUBLIER`; pas de clauses approuvées, pas de consentement/version de termes, pas de code de commande; elle n'est pas sur main et n'est pas LIVE. Les contrôles mobiles de ce PR sont statiques source-level, pas une recette matérielle.
- PR #64 reste TEST ONLY; aucune route, donnée ou commande n'a été changée sur main.

### Dernière preuve publique mobile / checkout — CI #440
Horodatage de la sonde : `2026-12-14T07:29:12Z`; navigateur Chrome headless, Android user agent, sans interaction (aucun clic).
- GET anonyme sur `bmbd.ca` et `www.bmbd.ca` : `/checkout` HTTP 200; `/terms` HTTP 404 pour les deux hôtes. Un 200 sur /checkout signifie seulement que la route répond, pas que l'inventaire Clover, les paiements ou une commande sont prêts.
- 8 observations route/viewport :
  - `/`, `/menu`, `/order`, `/checkout` à 360×800 : HTTP 200, largeur document égale à 360, `overflow=false`, `lang=fr-CA`, meta viewport présente, contrôles EN/FR/ES visibles (sauf checkout où le test ne les exige pas), aucune exception JS.
  - Mêmes quatre routes à 390×844 : HTTP 200, largeur égale à 390, `overflow=false`, `lang=fr-CA`, meta viewport présente, zéro exception JS.
- La preuve ne clique pas, ne suit pas les liens, ne remplit aucun champ et ne soumet rien. Elle ne certifie pas le clavier système, la rotation réelle, le zoom, les grands textes/accessibilité, la géolocalisation, les performances ou un appareil physique.
- Titres incohérents encore observés : à 360×800, accueil `Bin Molle & Bin Dure : desserts à NDG, ouvert jusqu’à 23 h`; à 390×844, accueil `Bin Molle & Bin Dure | Gaufres et desserts à Montréal`. /menu et /order affichent parfois un titre en anglais alors que `lang=fr-CA`. Le contenu et les titres doivent être harmonisés par PR #62 après validation éditoriale; ne pas modifier les textes commerciaux sans validation.
- Le probe public ne répare pas l'absence de /terms, le feed Clover 503 du dernier probe détaillé, les flags checkout false ou l'ancien SHA LIVE.

### Déploiement / légal / Drive — rappel actuel
- Dernier candidat app reste `c392a7812bf3ffc2a3f499fd7e687c26b0d94c27`; le CD #323 avait échoué sur le message exact `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` et avait lu sur health le SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`, pas le candidat. Le statut actuel du secret n'est pas connu et sa valeur n'a pas été lue. Les CD de notes (#362 et suivants) sautent les étapes app.
- /terms public demeure 404 lors du GET #440. Le code main n'a toujours ni route terms, ni acceptation/version/hash des conditions dans PlaceOrderInput/checkout. Ne jamais appeler le handler POST placeOrder ou cliquer Commander.
- Clover feed détaillé dernier 503; options/groupes, checkout online/card/interac non certifiés. PR #60 fail-closed sur les modifier groups requis est testée offline, mais n'est pas prouvée LIVE.
- LOI25-PREASSESSMENT est interne/préparatoire, non signé, non approuvé; preuve de l'autorité corporative Quadro, délégation Loi 25, inventaire/tiers, EFVP finale et textes FR/EN doivent être fournis par les responsables avant toute publication.
- Google Drive reste `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucun sync ou read-back Drive confirmé dans cette session.
- Attribution textuelle de suivi : Taktak; non cryptographique, pas de signature personnelle de Matt.
- Aucun courriel/draft, achat, paiement, commande, login, reset, merge, approbation, workflow_dispatch, déploiement, migration, secret lu/modifié, DNS/Coolify/Clover muté, ni action sur inntime.ca ou Délices d'Aden.

**Verdict : NO-GO / NON CERTIFIÉ 100 % LIVE.** Les tests mobiles montrent un rendu sans overflow sur deux viewports simulés; ils ne réparent pas les défauts de checkout/Clover/terms et ne prouvent pas le candidat app LIVE.


## Cycle 5 — revue exacte du diff PR #61 — 14 décembre 2026

- Comparaison GitHub entre main `4b3e48f015e9364966d57a7170b029bbccb9a536` et HEAD PR #61 `bdfd836f5eb27546ac65f075a209596e39174ccf` : status `diverged`, 33 commits ahead / 6 behind, 5 fichiers changés, aucune possibilité de considérer la branche comme déjà synchronisée.
- Diff exact sur `BLOCKERS.md` : 0 addition / 114 suppressions. Diff exact sur `HANDOFF.md` : 0 addition / 114 suppressions. Les deux fichiers perdent chacun le bloc « Reprise vérifiée — 14 décembre 2026 » (historique main, CI/CD, LIVE, conditions de vente/Loi 25, Drive, gouvernance et procédure de clôture). Le workflow manuel et tests offline ne remplacent pas ce contenu historique.
- PR #61 reste OPEN / DRAFT / non fusionnée, sans review, `mergeable=false`. Les jobs CI #479 SUCCESS 2/2 prouvent uniquement le build et les garde-fous offline; ils ne réconcilient pas les suppressions de notes.
- Action sûre réalisée : lecture complète du patch cumulatif et comparaison avec la tête main courante; aucun changement de branche, rebase, force-push, merge ou suppression de note. Conserver l'état de main comme référence.
- Prochaine étape précise propriétaire/mainteneur : restaurer ou déplacer explicitement ces sections historiques dans la branche PR #61, comparer le diff final à main, puis demander une revue séparée. Aucun changement de workflow release ou approbation ne doit être accepté avant cela.
- Main CI #486 / run `49245338527` sur SHA `4b3e48f015e9364966d57a7170b029bbccb9a536` : COMPLETED / SUCCESS 2/2. CD #425 / `49245363706` : COMPLETED / SKIPPED; aucun déploiement déclenché.

## Cycle 7 — fresh exact production snapshot and release blockers — 2026-12-14 07:41 EST / 12:41:09Z (test run #558; current follow-up checkpoint 07:45 EST)

### Fresh anonymous GET evidence
Source: TEST-ONLY PR #70, head `c1922c6be592ecb75bce9c877906f466b1b2d8e8`, CI #558 / run `49288416942`, job logs at `2026-12-14T12:41:09Z`. This probe uses anonymous GET only; it does not submit a form, POST an order, pay, log in, follow redirects or mutate production. Keep PR #70 OPEN / DRAFT / DO NOT MERGE OR DEPLOY.

- `https://bmbd.ca/healthz` and `https://www.bmbd.ca/healthz`: HTTP 200, `status=ok`, `service=bmbd`, both serve SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`.
- Current GitHub `main`: `240dcb32b4be4fa8e0647c3677d8e38b7ad3116d`; the commit changes only `TASK-QUEUE.md`. Push CI #490 / run `49245846662` is SUCCESS. This public runtime SHA is not the current main SHA.
- `/api/mobile/v1/catalog` on both hosts: HTTP 200; 193 items, 17 categories, 18 brands; `checkout.onlineOrdering=false`, `card=false`, `interac=false`.
- `/api/public/clover-menu` on both hosts: HTTP 503, message `Live Clover menu unavailable`; live item/category/modifier-group counts are absent.
- `/terms` on both hosts: HTTP 404.
- `/`, `/menu`, `/order`, `/checkout` on both hosts: HTTP 200, HTML language `fr-CA`. SSR titles remain English on menu, order and checkout.
- A separate current public page crawl also reads `/offers`, `/locations` and `/privacy.html`. Homepage count is 193 versus menu page 196 (17 categories); /order shows 17 categories and 16 desserts first. The privacy page says Clover processes card payments while the live mobile flags are false, and names Pierre Lévesque as privacy officer; reconcile the representation and the legally authoritative responsible person before sign-off. No business copy, price, legal term or operational state was changed.

### Deployment route diagnosis
- Deploy workflow `Deploy BMBD to Coolify` run #506 / `49289200065` is COMPLETED / SKIPPED; runs #491–#506 against the same main SHA are also SKIPPED. No deployment job or exact-SHA post-deploy proof was executed in these runs.
- The last actual credential-gate failure remains run #323 / `49212454408`: exact error `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` This is historical evidence; the current secret presence is unknown. No secret value was read.
- The GitHub connector does not expose the repository Actions secrets/variables endpoint in this session (request rejected as unsupported endpoint). No value or metadata was obtained. The public Coolify application API was not readable by the web reader; the container runtime also failed DNS resolution. No alternate Coolify connector is available. Do not bypass the fail-closed deployment gate or invent a token.
- The test-only CI #558 validates source tests plus this GET-only runtime observation; it does not deploy. Its CI result (54 test files passed, 4 skipped; 379 tests passed, 14 skipped) is not production certification.
- Google Drive plugin check is exact: `google-drive`, `DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`. No Drive read/write tool is available; no Drive sync/read-back is claimed. Do not use Gmail or another account as a workaround.

### Remaining release gates / next actions
1. Provision the least-privilege BMBD Coolify Actions secret through the authorized GitHub administrator, without disclosing its value; then use the controlled, approved deployment path and prove exact SHA on apex + www.
2. Restore/authorize Clover inventory access so the feed returns 200 with items, categories and modifier groups; reconcile item IDs, required modifiers, availability and the 6280/6284 location mapping. Do not create a real order/payment.
3. Keep direct checkout fail-closed until mobile flags and server/provider readiness are legitimately true; verify durable order storage, migrations, backups, restore and rollback before enabling it.
4. Obtain legally authorized FR/EN/ES terms, corporate signing authority, signed Loi 25 delegation, final EFVP and vendor/data-location inventory. Only then publish a versioned /terms page and acceptance mechanism. Do not publish PR #65's visible internal draft.
5. Reconcile the privacy-policy officer identity and its Clover-card-payment wording with the approved production state.
6. Administrator must enable Google Drive and make the connector installable; after an explicit authorized connection, sync `HANDOFF.md`, `STATUS.md`, `TASK-QUEUE.md`, `WORKLOG.md` (and `BLOCKERS.md`) and perform read-back.
7. Review Draft PRs #61–#72 under their stated conditions; do not merge or release a draft merely because its offline CI is green. PR #70 is test-only.

### Completion accounting
A defensible whole-project percentage is not available because the acceptance checklist has no agreed weighting. The **100%-LIVE release certification remains 100% outstanding**: current exact-main SHA, Clover feed, online/card checkout, terms/EFVP approvals, and the authorized production-release proof have not passed together. Public pages being HTTP 200 do not reduce those critical gates.

No email, purchase, payment, order, sign-out, reset, secret access/change, merge, workflow dispatch, deployment, migration, DNS/Coolify/Clover mutation or action on another project was performed in this cycle.

## Cycle 8 — Clover 503 source diagnosis against the served revision — 14 December 2026

The fresh LIVE SHA is 2d547be0f50e200a4da926d0d208ee5696ef772a.

Source comparison at that exact SHA confirms:
- src/routes/api/public/clover-menu.ts blob 2e483d45b570192c18b3eb2539fcfe3ccc7f1026 returns HTTP 503 with 'Live Clover menu unavailable' whenever fetchLiveInventory() returns null.
- src/lib/integration/providers/clover/config.server.ts blob 5d506bdd9b87095e38615d1d93d4d2c140aa3db3 obtains the merchant ID from CLOVER_MERCHANT_ID and REST token from CLOVER_API_TOKEN or CLOVER_API_KEY.
- src/lib/integration/providers/clover/api.server.ts blob cb9cf60034c6dd152da82ba4edb863253c8edb56 returns null immediately when REST token or merchant ID is absent. Otherwise it reads items, modifier_groups and categories. Any non-200 response, no response/timeout, or invalid parsed collection causes null.
- The route collapses all those causes to the same public 503. The public response cannot prove which one occurred.
- Current main API implementation blob e72295bb5bebd4ff210373277d564abdf874e15a adds sanitized internal failure classes (missing config, no response, HTTP error, invalid payload, pagination limit), but this improved observability is not in the running build.

The precise failing component is therefore the Clover live-inventory readiness path. A single underlying cause is NOT proven: possibilities remain missing runtime settings, rejected credentials/permissions, upstream Clover HTTP failure, timeout/network failure or invalid response. Authorized internal non-secret readiness/event access is required to distinguish them.

Safest next steps:
1. Authorized operator reads only non-secret credential-presence flags and sanitized integration events from the BMBD Coolify app. Never retrieve or expose secret values.
2. If merchant ID or REST token is missing, authorized admin/merchant provisions least-privilege production settings directly in Coolify. If present, validate read-only GETs to items, modifier_groups and categories, capturing status codes only.
3. Deploy diagnostics-enabled code only through an approved release path with required credential, backup/restore/rollback evidence. Then confirm exact SHA and feed 200 on apex/www.
4. Keep customer checkout disabled until inventory parity, durable database, Hosted Checkout private key, webhook secret and NDG mapping are truly verified.

Main remains documentation-only at 68b7f59bdf41b8c4cdb5832c2600d94b49623c0d; CI #574 / 49289765501 was pending on last read. Deploy runs #509–#516 were skipped. Google Drive remains DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false. No application code, secret, Coolify, Clover, DNS, DB, payment or order mutation occurred.

Verdict: NO-GO / NON CERTIFIÉ 100% LIVE. No weighted whole-project percentage is defined.

 
## Cycle 9 — blocages et constats d'angle B — 14 décembre 2026
- **Release proof:** main app SHA at audit start `187046c6c61ef1856f1e21f04b423d5f8f4ef0e0`; deploy #552 / `49297518670` fails with `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Public health GET returned status ok/service bmbd but old `2d547be0f50e200a4da926d0d208ee5696ef772a`. No production change or secret access.
- **Scope exclusion:** angle A Draft PR #73 (mobile metadata), #74 (mobile accessibility/usability), #75 (GET exact-SHA test) left untouched.
- **SEO:** source sitemap omits /offers, /rewards, /faq, /help; public robots/sitemap not readable by current web reader. Canonical helper relies on allowlisted origins; runtime tags and www redirects remain unverified.
- **Security:** application helper sends XFO, CSP frame-ancestors, nosniff, Referrer-Policy and route-sensitive no-store/noindex. HSTS and Permissions-Policy are absent from that helper; edge/CDN headers are unknown because raw response headers were unavailable.
- **Accessibility/performance:** source positives documented, but no live WCAG/axe/screen-reader or Lighthouse/CrUX/Core Web Vitals results. Do not represent as passed.
- **Content/provider reconciliation:** 193 home count vs 196 menu count; BMBD Direct CTA vs checkout fail-closed path/phone ordering; site hours/address vs Uber Eats listing; legal entity 5837 Jean-Talon vs Saint-Léonard store 5839; /support/ old crawler snapshot vs current /support page. Owner/provider review required.
- Evidence and prioritized queue: `PUBLIC-AUDIT-ANGLE-B-2026-12-14.md`. No code/prod/edge/Coolify changes, no order/payment, no email. Drive unavailable.


## Pointeur Cycle 10 / angle C — 14 décembre 2026
- Rapport canonique : PUBLIC-AUDIT-ANGLE-C-2026-12-14.md (20 cycles + seconde passe). Ne pas créer un claim angle C duplicatif.
- Main pré-pointeur 4a721eb8e683ec62bc5b5e6798c9f414d70c51fb; CI #624 49302663458 SUCCESS 2/2; CD #564 49302846771 SUCCESS doc-only, steps de credential/sync/queue/observe/exact-LIVE SKIPPED.
- Release gate et secrets restent non résolus; le workflow garde des références génériques; PR #61 Draft, review/decision owner requise. Aucun secret lu.
- Issue #20 OPEN; PR #73/#74/#75 Draft, sans revue, #75 test-only; Clover 503 et /terms 404 restent preuves historiques, non fraîches; Drive désactivé.
- Verdict NON FINALISÉ / NO-GO 100 % LIVE.

## Cycle 11 — BMBD Deployment Recovery — 14 décembre 2026, 12 h 46 HNE

- **CI vs deploy :** CI #625 / run 49303642197 SUCCESS 2/2 sur main SHA 2059c6b8a72dd0c1f003ff5d9be387d151b6735f. CD #565 / 49303779726 marqué SUCCESS mais toutes les étapes de credential/synchronisation/queue/observation/exact-LIVE sont SKIPPED en raison du commit documentaire. CD #567 / 49304865603 SKIPPED. Ne pas considérer ces runs comme un déploiement.
- **Production :** pas de nouveau GET à ce contrôle. Web reader inaccessible et DNS curl local non résolu; ce sont des limites de cette session, pas une preuve d'indisponibilité publique. Dernier GET-only historique #558 / 49288416942 (2026-12-14 12:41:09Z) : santé 200 mais SHA servi 2d547be0f50e200a4da926d0d208ee5696ef772a; Clover 503; `/terms` 404; mobile checkout flags false. Exiger nouvelle preuve après accès réseau autorisé.
- **Coolify credential :** statut actuel INCONNU. Le run #565 n'a pas évalué le secret, car la portée était doc-only. L'ancien run #552 a échoué sur « Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret »; ne pas extrapoler cet ancien état comme état courant.
- **Clover :** `fetchLiveInventory` échoue si configuration merchant/token absente ou si l'un des GET items/modifier_groups/categories échoue (pas de réponse/timeout, HTTP non-200, payload invalide, limite pagination). La route expose 503 indistinct. Main a des événements assainis par ressource (blob e72295bb5bebd4ff210373277d564abdf874e15a), mais aucune preuve de déploiement ni accès aux événements internes. Cause particulière non prouvée.
- **Drive :** `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; synchronisation et read-back impossibles.
- **PR / approbations :** #61 Draft, non mergeable/dirty; #70 Draft test-only. Aucune approbation juridique de `/terms` attestée. Checkout demeure fail-closed jusqu'à preuve d'inventaire, de stockage durable, de secrets et de sécurité opérationnelle.
- **Aucune mutation production, aucun secret consulté, aucun envoi, aucune commande/paiement.**

## Cycle 12 — BMBD Deployment Recovery — 14 décembre 2026 — reprise suivante

- **Fresh LIVE unavailable:** direct Web open on apex/www healthz, Clover feed, mobile catalog and /terms returned inaccessible-tool errors. These are not HTTP codes and do not prove site downtime. Last usable read-only probe remains #558 (Cycle 11).
- **Latest automation:** CI #632 pending/no jobs exposed, CI #631 in progress with its PostgreSQL job cancelled, preceding doc commits canceled; deploy #568–#570 skipped. No deployment SHA or production verification.
- **Governance:** issue #20 open (123 comments); PR #61 and #70 remain drafts; no new release approval confirmed. Keep all drafts unmerged.
- **Coolify:** no Coolify connector surfaced. Alternative hosting plugins are not the existing Coolify account and must not be substituted. Current Actions secret presence unknown; no secret was read.
- **Drive:** Google Drive remains `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; sync/read-back blocked by admin policy.
- **Clover and legal blockers remain unresolved:** route 503 root cause not isolated; `/terms` approval/status not freshly checked; checkout remains fail-closed. No production, secret, DNS, Clover, payment or DB changes.

## Cycle 12 — précision des preuves — 14 décembre 2026

- **Latest usable LIVE proof:** PR #75 CI #605 / run 49292687608, timestamp `2026-12-14T13:12:06Z`; both hosts healthy HTTP 200 but serving stale SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`; catalog 193/17/18; online/card/interac false; Clover 503; /terms 404; /menu, /order, /checkout titles still English. No newer read-only GET accessible in Cycle 12.
- **Count reconciliation:** source test file proves 196 menu entries = 193 available Clover-linked items + 3 phone/takeout promotion entries without Clover IDs; three Choix du Chef bowls are excluded. Not a missing-product defect.
- **CI/CD:** CI #633 SUCCESS 2/2 exact notes SHA; CD #573 SUCCESS doc-only with all credential/deploy/exact-LIVE steps SKIPPED. Not deployed.
- **PR #75 test fix:** two stale offline test workflow markers corrected on Draft branch only, commit `5a8827ecd819408e525b3b9b4b250f358a8457ed`; no merge. New PR CI not yet visible; PR remains non-mergeable at last check.
- Coolify, Clover 503, legal /terms, checkout, Drive and exact-SHA production certification blockers remain open.

## Cycle 13 — fleet supervisor / deployment recovery — 14 décembre 2026, 17 h 48 HNE

- **Fresh production probe obtained:** PR #75 test-only CI #605 attempt 2, run 49292687608, at `2026-12-14T22:50:25.776860Z`. Apex + www /healthz HTTP 200 but served SHA is stale `2d547be0f50e200a4da926d0d208ee5696ef772a`. Mobile catalog HTTP 200, 193/17/18; online/card/interac false. Clover feed HTTP 503 (`Live Clover menu unavailable`). `/terms` HTTP 404. Four pages HTTP 200; French language, English SSR titles on menu/order/checkout. GET test passed; broader quality job fails later on offline Python test marker mismatch.
- **Current Coolify gate is unverified:** exact historical #552 error: `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Current CD #574 docs-only skipped credential step; no Coolify tools/connector/API exposed. Do not infer the current secret value/status and do not read secrets.
- **Clover diagnostics blocked:** no Clover tool or authorized internal logs/readiness exposed. Public 503 is confirmed but not its underlying reason (missing settings vs REST upstream/no-response/payload).
- **PRs:** #61 OPEN/DRAFT, last exposed CI #402 SUCCESS; #70 OPEN/DRAFT, #558 SUCCESS test branch; #75 OPEN/DRAFT/dirty, corrected HEAD `5a8827ec...` has no new check-run. No merges.
- **Drive exact blocker:** `DISABLED_BY_ADMIN`; `installation_policy=NOT_AVAILABLE`; `installed=false`. No Drive tools exposed; no read/write/sync/read-back.
- CI #634 SUCCESS 2/2 on main `3078b9a...`; CD #574 SUCCESS documentary, all production actions SKIPPED. No production deployment.

## Cycle 13 — clôture CI/CD et read-back — 14 décembre 2026, 17 h 52 HNE

- Main Cycle 13 notes commit `7bf9119ece7696638c4f4b04e1c6239ff55dc490` successfully read back from all six files (HANDOFF, STATUS, BLOCKERS, TASK-QUEUE, WORKLOG, NOTES).
- CI #635 / [49413197601](https://github.com/takatakca/BMBD.CA/actions/runs/49413197601), exact SHA `7bf9119ece7696638c4f4b04e1c6239ff55dc490`: COMPLETED / SUCCESS, 2/2. Quality job and PostgreSQL schema/tenant isolation both success; offline Coolify safeguard tests success.
- CD #576 / [49413344739](https://github.com/takatakca/BMBD.CA/actions/runs/49413344739), same SHA: COMPLETED / SUCCESS documentary-only. Coolify credential check, sync, deploy queue, observation and exact LIVE proof all SKIPPED; documentation-only record succeeded. No production deployment.
- Latest production probe remains the single GET-only attempt #605 attempt 2 at `2026-12-14T22:50:25.7768600Z` (details immediately above). Exact-SHA LIVE remains NO-GO.
- Drive remains `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; no read/write sync/read-back. Coolify/Clover internal read-only access unavailable; current secret status not checked. Exact historical credential error from #552 retained verbatim above.
- No merge, deployment, checkout enablement, order, payment, email, external send, purchase, reset, logout, secret read, or production mutation.

**Final status: NON FINALISÉ / NO-GO / 100 % LIVE non certifié.**

## Cycle 14 — AVANT intervention / Fleet continuation — 15 décembre 2026

- **Référence de départ main:** `f3d61954bb458e9a1d957f804b48da31f5c90d83` (relevé GitHub 15 déc. 2026, dernier commit signé « Taktak »). CI #641 run [49455027519](https://github.com/takatakca/BMBD.CA/actions/runs/49455027519) SUCCESS; le CD #584 run [49488998532](https://github.com/takatakca/BMBD.CA/actions/runs/49488998532) SKIPPED (doc-only). Les PR #78 et #79 sont intégrées au main; aucune modification BMBD additionnelle n'est supposée publiée.
- **Blocage déploiement actuel confirmé par CD #582** run [49455144449](https://github.com/takatakca/BMBD.CA/actions/runs/49455144449): étape credential échoue exactement sur `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.`; sync et queue sautées. La preuve publique du même run indique que le main attendu `f3d61954bb458e9a1d957f804b48da31f5c90d83` n'est pas servi; dernier `/healthz` dans ce contrôle = `fea42c0d65ad962fe8734bd994b183201f8bbcb3`.
- **Sonde anonyme GET fraîche** via PR #75 CI #644 / run [49510261571](https://github.com/takatakca/BMBD.CA/actions/runs/49510261571), horodatage `2026-12-15T09:41:35.362Z`: apex `bmbd.ca` et `www.bmbd.ca` identiques. `/healthz` 200, service bmbd, SHA `fea42c0d65ad962fe8734bd994b183201f8bbcb3` (différent du main `f3d61954bb458e9a1d957f804b48da31f5c90d83`); catalogue mobile 200, 193 items / 17 catégories / 18 marques; flags `onlineOrdering=false`, `card=false`, `interac=false`; Clover feed 503 `Live Clover menu unavailable`; `/terms` 404; `/`, `/menu`, `/order`, `/checkout` 200, `lang=fr-CA`; titres SSR /menu, /order, /checkout en anglais.
- **PR de travail:** #75 reste OPEN/DRAFT / TEST ONLY, head resynchronisé `2f2f23e61f34318ac64d395cbbf7c7ace8bf2157`, base actuelle `f3d61954bb458e9a1d957f804b48da31f5c90d83`, un seul fichier GET-only ajouté; CI #644 SUCCESS 2/2. #73 et #74 restent Draft et en conflit avec le main actualisé; leurs anciens CI échouaient à Prettier (PR73 : une erreur dans `menu-seo.ts`; PR74 : deux erreurs dans le test mobile et une indentation dans `ppp-header.tsx`). Aucune revue approuvante publiée. #61/#70 sont aussi Draft/test-only. #80 Café Bolon et les PR d'autres marques restent hors périmètre.
- **Drive:** recontrôle Google Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucun outil Drive et aucun fichier Drive lisible/écrivable dans cette session. Aucune synchronisation/lecture retour n'est revendiquée.
- **Coolify/Clover interne:** aucun connecteur/action/API autorisé en lecture seule n'est exposé. Aucun secret ne sera lu ou copié. Les logs de test d'intégration simulés ne sont pas une preuve d'événement production.
- **Garde-fous:** aucun merge, déploiement, activation de checkout, commande, paiement, achat, courriel, envoi externe, reset, déconnexion, mutation de secret, DNS, Coolify, Clover ou DB à ce stade.
- **Attribution d'audit:** ChatGPT (assistant) — note de continuité automatisée, horodatée par les preuves GitHub; attribution non cryptographique, ne constitue ni signature personnelle de Matt ni approbation du propriétaire/marchand/juridique.

**État avant intervention : NON FINALISÉ / NO-GO / 100 % LIVE non certifié.**

## Cycle 14 — PENDANT / APRÈS intervention — 15 décembre 2026, 04 h 54 HNE

- **Fusion applicative autorisée, contrôlée et confirmée :** PR #82 [consolidated current-main French metadata and mobile accessibility](https://github.com/takatakca/BMBD.CA/pull/82), 29 fichiers, 403 ajouts / 186 suppressions. Exact head `2556ca5b63616fcf24fb892c03b4bdde645ab0b1`, CI PR #648 / [49511904884](https://github.com/takatakca/BMBD.CA/actions/runs/49511904884) SUCCESS 2/2; merge squash le 15 déc. à 09:51:19Z, merge SHA `a186a6bf05a57df98e62b2bc44cd5e3cdd11a554`. PR #82 est CLOSED/MERGED. Le diff consolidé ne contient ni workflow Coolify, ni scripts de déploiement, ni code Clover/checkout transactionnel; garde les contrôles fail-closed et les autres marques.
- **Main après fusion :** `a186a6bf05a57df98e62b2bc44cd5e3cdd11a554`. CI push #649 / [49512143882](https://github.com/takatakca/BMBD.CA/actions/runs/49512143882) SUCCESS 2/2 (quality + PostgreSQL). Build, TypeScript, Prettier/lint, tests de sécurité/marque/intégration et guards offline verts; migrations/isolation PostgreSQL, paiements atomiques et fulfillment leases testés en DB CI seulement.
- **CD main exact-SHA #591 :** [49512296164](https://github.com/takatakca/BMBD.CA/actions/runs/49512296164) COMPLETED / FAILURE. L'étape Coolify échoue exactement sur `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.`; synchronisation Coolify, queue deploy et observation SKIPPED. La preuve de livraison a été tentée et a retourné : `bmbd.ca never served verified SHA a186a6bf05a57df98e62b2bc44cd5e3cdd11a554; last health={'status': 'ok', 'service': 'bmbd', 'commit': 'fea42c0d65ad962fe8734bd994b183201f8bbcb3'}`. Aucun déploiement effectif.
- **Sonde GET-only après fusion :** PR #75 / CI #650 / [49512491797](https://github.com/takatakca/BMBD.CA/actions/runs/49512491797), tête test-only resynchronisée `20d42467cabf8a5716207f1dcf5b83f31736f0a6`, SUCCESS 2/2. Observation `2026-12-15T09:53:57.224Z` : apex et www identiques; `/healthz` 200, status ok/service bmbd, SHA servi `fea42c0d65ad962fe8734bd994b183201f8bbcb3` (ancien par rapport au main `a186a6...`); catalogue mobile 200, 193 items / 17 catégories / 18 marques; `onlineOrdering=false`, `card=false`, `interac=false`; Clover feed 503 `Live Clover menu unavailable`; `/terms` 404; /, /menu, /order, /checkout 200, `lang=fr-CA`; titres SSR /menu, /order et /checkout en anglais. La sonde utilise GET anonyme sans cookies/credentials ni soumission.
- **PR de sonde #75** reste OPEN/DRAFT/TEST ONLY, resynchronisée sur main après fusion; ne pas fusionner (outil de preuve seulement). PR #73/#74 sont remplacées par la PR consolidée #82, dont le code est désormais dans main. #61 et #70 restent Draft; aucune approbation de release supplémentaire.
- **Google Drive :** toujours `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucun outil Drive n'est disponible. Les notes GitHub sont actualisées, mais le journal Drive n'a pas été lu ni écrit et aucun read-back Drive n'est revendiqué.
- **Accès interne :** aucun connecteur/API Coolify ou Clover autorisé en lecture seule n'est exposé. L'état du credential ne doit pas être contourné ni sa valeur lue; le gate exact ci-dessus est la preuve courante. L'erreur Clover public 503 persiste; les journaux d'intégration internes ne sont pas accessibles dans cette session.
- **Garde-fous respectés :** aucun achat, envoi externe, courriel, reset, déconnexion, commande réelle, paiement réel, activation checkout, mutation Clover/DNS/DB ou lecture/modification de secret. La fusion #82 n'a modifié aucun comportement transactionnel; le checkout reste fail-closed.
- **Attribution de note :** ChatGPT (assistant), audit/checkpoint automatisé, horodatage par runs GitHub et probes CI. Attribution non cryptographique; ne vaut ni signature personnelle de Matt ni approbation du marchand/propriétaire/juridique.

**État après intervention : CODE main + CI validés, mais NON FINALISÉ / NO-GO / 100 % LIVE non certifié.** Le seul bloqueur de livraison immédiat est le credential Coolify manquant; Clover HTTP 503 et /terms HTTP 404 restent des gates de production indépendants.


## Cycle 15 — 2026-12-15 07:57 HNE — métadonnées françaises fusionnées, LIVE toujours NO-GO

### AVANT
- `main` avant checkpoint applicatif : `f166326909a66731768783d4b67ed36350aed061`.
- Dernier runtime public vérifié : `fea42c0d65ad962fe8734bd994b183201f8bbcb3`, déjà obsolète par rapport au code fusionné `a186a6bf05a57df98e62b2bc44cd5e3cdd11a554`.
- Google Drive : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`. Aucun outil Drive connecté dans cette session; aucune lecture, écriture ou relecture Drive possible.

### PENDANT
- PR #83, `fix/bmbd-secondary-page-metadata-current-main-20261215`, créée depuis le SHA exact `f166326...`, validée puis fusionnée par squash le 15 décembre à 07:54 HNE. Merge SHA : `2ffb36db5ccb9792fe95d9fffa7975011ba1751f`.
- Portée stricte de PR #83 : titres, descriptions et Open Graph français pour `/locations`, `/rewards`, `/gift-cards`; tests de non-régression BMBD / PPP / Place Afrique / Inntime. L’overlay courant de 72 emplacements a été conservé. Aucun prix, contenu transactionnel, panier, checkout, commande, paiement, Clover ou configuration serveur modifié.
- CI PR #653 / run `49544494267` : SUCCESS 2/2 sur le head exact `8a6184b6af1da14a20f51b6d8a44995fb06a4141`.
- CI main push #654 / run `49544739545` : première tentative bloquée avant les dépendances par HTTP 403 lors du téléchargement public de Bun v1.4.5; relance de ce seul job, tentative 2 : SUCCESS 2/2 sur merge SHA `2ffb36db...`. Build Nitro, TypeScript, lint, tests, garde-fous Coolify offline et tests PostgreSQL/isolement réussis.
- Preuve menu dérivée du source dans CD #598 : 17 catégories, 196 produits source (193 disponibles + 3 offres téléphoniques). Ce chiffre est une attente dérivée du dépôt, pas une lecture Clover LIVE.
- CD #598 / run `49545105341`, sur le SHA exact `2ffb36db...` : FAILURE au contrôle d’identifiants. Message exact : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Les trois variables d’environnement du job sont vides. Synchronisation Coolify, queue de déploiement et observation Coolify : SKIPPED. La preuve post-déploiement a également échoué : `bmbd.ca never served verified SHA 2ffb36db...; last health ... commit fea42c0d65ad962fe8734bd994b183201f8bbcb3`. Aucun changement Coolify ni déploiement effectif.
- Sonde publique GET-only, PR de test #75 / CI #650 / run `49512491797`, tentative 3 SUCCESS 2/2. Observation horodatée `2026-12-15T12:57:37.707Z` (07:57:37 HNE), anonyme, sans cookies/credentials, aucun POST ni soumission; les valeurs sont identiques sur `bmbd.ca` et `www.bmbd.ca` :
  - `/healthz` HTTP 200, `status=ok`, `service=bmbd`, SHA servi `fea42c0d65ad962fe8734bd994b183201f8bbcb3`, pas `2ffb36db...`.
  - `/api/mobile/v1/catalog` HTTP 200 : 193 articles, 17 catégories, 18 marques; `onlineOrdering=false`, `card=false`, `interac=false`; livraison NDG seulement, frais 500 cents.
  - `/api/public/clover-menu` HTTP 503, message `Live Clover menu unavailable`.
  - `/terms` HTTP 404.
  - `/`, `/menu`, `/order`, `/checkout` HTTP 200, `lang=fr-CA`; titres SSR de `/menu`, `/order`, `/checkout` encore en anglais.
- Revue des brouillons bloquants : PR #61 (workflow manuel de récupération) demeure Draft/stale et non fusionnable lors du dernier contrôle. Son pré-vol exige notamment Clover HTTP 200 et `onlineOrdering/card=true` avant d’écrire dans Coolify, conditions actuellement non satisfaites; ne pas fusionner ce candidat tel quel. PR #65 reste un canevas `/terms` noindex avec avertissement non approuvé et champs juridiques; ne pas publier ni retirer les avertissements sans approbation corporative/juridique/vie privée.
- L’ancien brouillon #63 de métadonnées secondaires n’a pas été fusionné; PR #83 est le successeur propre basé sur current main.

### APRÈS
- `main` confirmé par relecture au SHA `2ffb36db5ccb9792fe95d9fffa7975011ba1751f`; PR #83 CLOSED/MERGED. CI push #654 tentative 2 SUCCESS 2/2.
- Code des métadonnées secondaires désormais dans main, mais NON LIVE : le runtime public sert encore `fea42c0d...`.
- Bloqueurs indépendants toujours ouverts : secret Actions Coolify dédié absent; Clover public 503; route publique `/terms` 404 et texte juridique non approuvé; checkout / paiements désactivés; preuve exacte-SHA LIVE échouée; absence de recette mobile réelle.
- Google Drive toujours `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; seule la mise à jour GitHub peut être revendiquée ici. Aucun read-back ni miroir Drive.
- Garde-fous : aucun secret lu ou divulgué; aucun workflow_dispatch manuel; aucun PATCH/POST Coolify; aucune mutation DNS/Clover/DB; aucune commande ou paiement réel; aucun achat, email, envoi externe, reset, logout ou activation de checkout.
- Attribution : ChatGPT (assistant), audit/checkpoint automatisé, horodatage par commits et runs GitHub Actions/sonde. Attribution non cryptographique; ne vaut ni signature personnelle de Matt, ni approbation du propriétaire, du marchand, ni avis juridique.

**Verdict : CODE main + CI validés; NON CERTIFIÉ / NO-GO / 100 % LIVE non atteint.** Le déploiement exige un jeton Coolify autorisé provisionné par un administrateur dans le secret Actions dédié, sans jamais le coller dans le chat; Clover, approbations légales et conditions de vente doivent ensuite être traités indépendamment.

## Taktak — reprise 2026-12-16 04:30 HNE (AVANT / PENDANT / APRÈS)

**AVANT.** Relu : BLOCKERS.md, PR #3 (fusionnée, tête 4eaa61c, contient bd18731), notes Drive. Aucune nouvelle décision documentée de Matt pour : texte des Conditions, documents Loi 25, logo officiel (déjà dans main, PR #4 du 12-10), accès Coolify. Les « 19 articles Clover » : les relèves du 12-10 (PR #12) confirment qu'ils existent déjà dans Clover — rien à créer (corrige ma note « 25/19 à créer »).

**PENDANT (lecture seule, GET).**
- main = 837ff34, 17 commits au-delà du code servi. CI de main verte selon les relèves.
- LIVE bmbd.ca : /healthz service bmbd, commit fea42c0d (dans main, contient mes correctifs bd18731). Chaînes « PPP » : 0 sur /, /menu, /connect, /checkout, /about. Titre d'accueil BMBD ; /menu et /connect en anglais en SSR. Bouton Commander → Clover. /privacy.html 200 avec lien de pied de page.
- /terms 404. /api/public/clover-menu 503.
- Infolettre : le composant n'est rendu que si marketingPersistenceEnabled — absent du live ; la case de consentement obligatoire est en place dans le code si on l'active.
- Local (main) : typecheck OK ; vitest 421 réussis / 14 ignorés (58 fichiers).
- Navigateur : /connect rendu, lang fr-CA, aucune case (composant masqué, normal).

**APRÈS — reste.** Aucun code modifié. Fusion/déploiement : le code live est déjà celui de la PR #3 ; main a 17 commits de plus non déployés (secret Actions Coolify absent : CD échoue sur « Missing BMBD_COOLIFY_API_TOKEN ») — je n'ai aucun accès Coolify. À fournir par Matt : texte validé des Conditions (puis /terms), pièces Loi 25 (délégation, inventaire, EFVP), jeton Coolify dans le secret Actions, Clover feed 503 à rétablir. Aucun courriel, achat, reset, fusion ni déploiement. Signé Taktak.

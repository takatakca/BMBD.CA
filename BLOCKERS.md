# BLOCKERS — BMBD (état vérifié)

Signé Taktak. Seulement du vérifié. Dernière mise à jour : 2026-12-10.

## Fait et vérifié (sur cette branche)
- Base de code de takatakca/pppmtl copiée telle quelle (TanStack Start, Postgres, Clover) ; seules les marques/données changent.
- `bun run typecheck` : OK. `bunx vitest run` : 285 réussis, 14 ignorés, 0 échec. `vite build` : OK (dernier passage avant ces derniers correctifs ; à relancer en CI).
- Marque par défaut = BMBD ; adresses NDG 6280 Somerled et Saint-Léonard 5839 Jean-Talon E ; 450-999-4999 ; 11 h–23 h ; Hochelaga retiré ; « breuvage » dans le texte affiché.
- Anciennes pages statiques déplacées dans `site-legacy/`.
- Menu : 198 articles du v3 (`src/data/bmbd-v3.ts`), prix magasin renseignés 198/198 depuis 2026-12-10 (voir § Réponses de Matt, point 6).
- Textes de marque BMBD : fiche `src/config/brands.ts` (description + à propos FR/EN), affichés par le site (section « À propos », `src/components/franchise/brand-store.tsx`).
- Exploitant légal inscrit dans `public/privacy.html` et `public/data-deletion.html` (voir § Réponses de Matt, point 2).
- Photos : bmbd.ca/images/... répond 404 (vérifié), donc seules les photos Clover sont utilisées ; les articles sans photo s'affichent sans image.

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

### 5. Déploiement — PROCÉDURE (vérifiée dans Coolify 2026-12-10)
- Procédure (Matt, 2026-12-10) : copier PPPMTL.com à grandeur et ne changer que le logo ; l'accès suit cette procédure, ne pas redemander.
- Vérifié dans Coolify (API, 2026-12-10) : l'app `pppmtl` (uuid `r13hz1mmbi4eeoc6ssxbvxnv`, saine) = repo takatakca/pppmtl, branche main, nixpacks, install `npm install -g bun && bun install --frozen-lockfile`, build `bun run build`, start `node .output/server/index.mjs`, domaines pppmtl.com + www. L'app BMBD à créer est la copie exacte : repo takatakca/BMBD.CA, branche main, mêmes commandes, domaines bmbd.ca + www.bmbd.ca. Le build local `bun run build` produit bien `.output/server/index.mjs` (vérifié 2026-12-10).
- bmbd.ca aujourd'hui : page « bientôt » statique de 1 933 o servie par l'app Coolify `static-sites` (`g3v2a2r0xohtcpsdnmkjk4ip`), qui recopie les pages live à chaque build (nginx + curl depuis 209.42.24.127). Après création de l'app BMBD et vérification saine sur son URL d'aperçu, déplacer bmbd.ca + www.bmbd.ca de `static-sites` vers l'app BMBD, puis revérifier en direct.
- État : PR #2 toujours brouillon, non fusionnée ; rien n'est LIVE.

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
3. **Fusion PR #2 puis déploiement Coolify** — app BMBD à créer comme copie exacte de l'app `pppmtl` (voir §5) ; déplacer bmbd.ca + www.bmbd.ca de `static-sites` vers l'app BMBD après vérification saine ; revérifier bmbd.ca en direct (menu 195, Oréo 7,99 $, bols absents, promos téléphone).
4. Loi 25 : délégation écrite, inventaire des collectes/tiers, EFVP (volet C4ISSE).
5. Divergence /about (Sainte-Catherine E) à corriger en passe dev.
6. Autres marques dans `src/config/brands.ts` : fiches héritées de pppmtl toujours présentes (non servies par défaut) ; à retirer si Matt le demande (touche beaucoup de tests).
7. Concurrent : voir COMPETITOR.md (Atlas Pizza).

## Mise à jour 2026-12-10 (Taktak)
Vérifié : CI GitHub « PPPMTL CI » verte sur dd5b1c3 (lint corrigé, typecheck, 285 tests, build). Popup d'inscription activé pour BMBD, trilingue FR/EN/ES, sans montant de rabais (aucun montant canonique trouvé dans GitHub/Drive — point retiré depuis par Matt, voir §4). Textes i18n « PPP » → « BMBD ». Aucun traceur tiers (GTM, pixel, etc.) trouvé dans src/ ni public/ (recherche de code, pas un audit réseau).

### Non vérifié (aucun navigateur/réseau live ici)
Chevauchement bulle d'aide / CTA sur mobile, préférence de langue par navigateur, refus/retrait de consentement, parcours de paiement. Ratio ×1,15 ramassage non attesté au checkout.

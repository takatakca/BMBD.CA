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

### 1. Logo officiel — DÉSIGNÉ
- Fichier désigné : Drive, dossier BMBD, « Logo BMBD.png » (PNG, 68 Ko, 2026-12-08) — export du design Canva « BMBD 24/7 » (DAGVZ7GkR2U). Variante mascotte seule : Canva DAFno_bcYog (validée B4, 2026-10-22 ; contient un QR code). Source : librairie ChatGPT du compte takatak.ca@gmail.com → extrait dans Canva et dans Google Drive, dossier propre à la marque (fichier retrouvé dans le Drive connecté, dossier BMBD).
- ⚠️ CONDITION VÉRIFIÉE (à respecter avant mise sur le site) : le visuel exporté porte « 6241 BLVD LÉGER » et « 24/7 ». Or 6241 boul. Léger est FERMÉ (fiche maître BMBD) et la règle maître (COMPANY-INFORMATION v3) interdit le « 24/7 » dans les noms. La version mise sur le site doit donc être réexportée SANS l'adresse 6241 ni le 24/7 (mascotte cornet + « BMBD » seulement) ; à défaut, utiliser la variante mascotte seule DAFno_bcYog. En attendant, le site affiche un logo texte. Icônes PWA = favicon.png provisoire.

### 2. Exploitant légal — DÉSIGNÉ ET INSCRIT
- Exploitant : **Matthieu Wallace-Bernard, président de Quadro Holdings Ltée** (décision Matt, 2026-12-10). Entité légale : Quadro Holdings Ltée, NEQ 1176760537. Inscrit dans `public/privacy.html` et `public/data-deletion.html` (FR + EN).
- Note de divergence (consignée, pas une question) : COMPANY-INFORMATION.md v3 (2026-10-31, fichier maître) nomme Pierre Lévesque président depuis 2024-10-01 et « Matthew Wallace Barnard » Décideur (opérations, comptes plateformes). La désignation de Matt prime pour le site ; COMPANY-INFORMATION.md reste à réconcilier.

### 3. Liens de commande — CLOVER, rien d'autre à valider
- La commande du site = Clover uniquement. Système unique : marchand maître On2GO.CA (YJ4W50YPJQSQ1), même menu partout ; le site commande déjà via Clover.
- Les mentions Uber Eats / DoorDash / Skip du pied de page et du checkout sont des données héritées de la copie PPPMTL (fiches cuisines, `src/config/brands.ts`) ; elles ne font pas partie de la commande du site et ne sont pas à valider comme liens de commande.

### 4. Rabais d'inscription — RETIRÉ
- Matt n'a jamais demandé d'inscription ni de rabais pour le restaurant : aucun montant, point fermé (2026-12-10).
- La popup d'inscription est celle de PPPMTL.com, copiée à l'identique (`src/components/acquisition/acquisition-popup.tsx`, trilingue FR/EN/ES, sans montant — vérifié dans le code) — elle reste telle quelle, comme sur PPPMTL ; le point « montant du rabais » n'existe plus.

### 5. Déploiement — PROCÉDURE
- Procédure (Matt, 2026-12-10) : copier PPPMTL.com à grandeur et ne changer que le logo ; l'accès suit cette procédure, ne pas redemander.
- État : toujours non déployé (Coolify) ; le déploiement suit la procédure PPPMTL. Rien n'est LIVE.

### 6. Menu — IDENTIQUE PARTOUT + liste exacte des 25 + prix corrigés
- Règle (Matt, 2026-12-10) : le menu est IDENTIQUE dans les 18 franchises — mêmes 198 articles, mêmes prix, partout, toujours. Les noms de marques sont des noms de marketing enregistrés ; les opérations sont les mêmes (mêmes adresses, même caisse Clover unique).
- Vérifié par le code du dépôt (exécution de `src/data/bmbd-v3.ts`, 2026-12-10, recoupé avec `data/menu.json`) : 198 articles v3, 173 commandables en ligne via Clover, 25 sans article Clover (commande par téléphone 450-999-4999 en attendant).

## Les 25 articles du menu maître v3 sans créneau Clover (affichés, commande par téléphone seulement)
Liste exacte, générée du site (`menuItems` sans `cloverItemId`) et recoupée avec data/menu.json (même prix, même catégorie v3 : « Menu promotionnel » est affichée sous Promo Pizza, « EXTRA » sous Extras, « Bol Choix du Chef » sous Salades). **Matt indique lesquels confirmer pour création dans Clover.**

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
  - Gâteau Oréo : v3 8,00 $ ; Clover 7,99 $ → **à corriger dans Clover : 7,99 → 8,00 $** (écriture externe ; le site affiche déjà 8,00 $). Sur les 172 articles commandables avec prix magasin v3, 171 sont au prix exact dans Clover ; le seul écart de 1¢ est celui-ci.
  - (2) FROMAGE FETA : prix magasin **2,79 $** (Clover SH6288Z189A7W, 279¢ ; confirmé identique dans pppmtl). Corrigé dans `src/data/menu.v3.json` (était null ; l'article est bien dans le v3, commandable en ligne). Livraison v3 3,99 $ inchangée (ratio ×1,43, exception à la règle ×1,20 — laissé tel quel).
  - Bol Choix du Chef — Salade grecque : prix magasin **10,99 $** (Clover S4ER0SF250TRM, 1099¢ ; ligne 25 du tableau ci-dessus, corrigée de « prix à confirmer »). Corrigé dans `src/data/menu.v3.json` (était null). Vérification : 10,99 × 1,40 = 15,39 $ = livraison v3 (règle Bol Choix du Chef ×1,40).
  - Depuis cette correction : prix magasin renseignés 198/198, aucun null dans le v3.

### 7. Textes de marque + Loi 25 — SOURCES TROUVÉES (GitHub + Drive)
- Textes de marque (source : fiche BMBD, `src/config/brands.ts`) — à propos FR :
  - « Une slush bleue ou rouge, du petit au grand format, une gaufre ou une crêpe avec le coulis de votre choix : le dessert parfait après le souper. »
  - « Pour fêter : cheesecake Oreo ou aux brisures de chocolat, à la pointe ou en gâteau complet. Et un root beer, un cream soda ou un breuvage gazeux bien froid. »
  - Versions EN dans le même fichier ; description FR/EN dans la même fiche. Page /about : « Notre histoire | Bin Molle & Bin Dure ». Année d'établissement : 2019 (règle COMPANY-INFORMATION v3 — premier restaurant de Matt).
  - Divergence repérée (à corriger en passe dev, pas une question) : la méta-description de /about (`src/routes/about.tsx`) mentionne encore Sainte-Catherine E (Hochelaga), hors périmètre BMBD.
- Loi 25 : responsable = **Pierre Lévesque** (confirmé par Matt, 2026-12-10 ; dossier C4ISSE « Finalisation Loi 25 » 2026-12-09 : politique FR/EN/ES et conditions FR/EN, responsable Pierre Lévesque ; responsable de la protection des renseignements personnels depuis 2026-11-09). Appliqué : le paragraphe « Responsable de la protection des renseignements personnels » de `public/privacy.html` (FR) nomme désormais Pierre Lévesque (l'exploitant-président reste Matthieu Wallace-Bernard dans l'introduction). Reste (hors Matt, volet Loi 25) : délégation écrite, inventaire des collectes/tiers, EFVP — non trouvés dans BMBD.CA ni dans le Drive consulté le 2026-12-10 ; le dossier Loi 25 vit dans C4ISSE.

## Ce qui reste
1. **Matt : lesquels des 25 articles ci-dessus confirmer/créer dans Clover** (création = écriture externe ; liste exacte ci-dessus).
2. **Clover : corriger Gâteau Oréo 7,99 → 8,00 $** (go de Matt enregistré ; écriture externe, Matt est dans Clover lui-même).
3. Logo : réexport Canva sans « 6241 BLVD LÉGER » ni « 24/7 » (ou variante DAFno_bcYog), puis pose sur le site (remplace le logo texte).
4. Déploiement Coolify selon la procédure PPPMTL (copie à grandeur, logo seul change) — rien n'est LIVE.
5. Loi 25 : délégation écrite, inventaire des collectes/tiers, EFVP (volet C4ISSE).
6. Divergence /about (Sainte-Catherine E) à corriger en passe dev.
7. Autres marques dans `src/config/brands.ts` : fiches héritées de pppmtl toujours présentes (non servies par défaut) ; à retirer si Matt le demande (touche beaucoup de tests).
8. Concurrent : voir COMPETITOR.md (Atlas Pizza).

## Mise à jour 2026-12-10 (Taktak)
Vérifié : CI GitHub « PPPMTL CI » verte sur dd5b1c3 (lint corrigé, typecheck, 285 tests, build). Popup d'inscription activé pour BMBD, trilingue FR/EN/ES, sans montant de rabais (aucun montant canonique trouvé dans GitHub/Drive — point retiré depuis par Matt, voir §4). Textes i18n « PPP » → « BMBD ». Aucun traceur tiers (GTM, pixel, etc.) trouvé dans src/ ni public/ (recherche de code, pas un audit réseau).

### Non vérifié (aucun navigateur/réseau live ici)
Chevauchement bulle d'aide / CTA sur mobile, préférence de langue par navigateur, refus/retrait de consentement, parcours de paiement. Ratio ×1,15 ramassage non attesté au checkout.

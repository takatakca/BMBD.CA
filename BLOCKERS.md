# BLOCKERS — BMBD (état vérifié)

Signé Taktak. Seulement du vérifié. Dernière mise à jour : 2026-12-06.

## Fait et vérifié (sur cette branche)
- Base de code de takatakca/pppmtl copiée telle quelle (TanStack Start, Postgres, Clover) ; seules les marques/données changent.
- `bun run typecheck` : OK. `bunx vitest run` : 285 réussis, 14 ignorés, 0 échec. `vite build` : OK (dernier passage avant ces derniers correctifs ; à relancer en CI).
- Marque par défaut = BMBD ; adresses NDG 6280 Somerled et Saint-Léonard 5839 Jean-Talon E ; 450-999-4999 ; 11 h–23 h ; Hochelaga retiré ; « breuvage » dans le texte affiché.
- Anciennes pages statiques déplacées dans `site-legacy/`.

## Bloqué / à décider
1. **Déploiement Coolify** : bloqué (non déployé).
2. **Logo BMBD** : aucun fichier logo validé dans le dépôt. Canva contient trois visuels (DAFno_bcYog mascotte cornet, DAGVZ7GkR2U « BMBD 24/7 » avec adresse 6241 boul. Léger — hors périmètre —, DAFj-9u1sjg bannière). Le site affiche un logo texte en attendant ; Matt doit désigner le fichier officiel. Icônes PWA = favicon.png provisoire.
3. **Autres marques dans `src/config/brands.ts`** : le fichier hérité de pppmtl contient encore les fiches des autres marques du groupe (PPP, Po Poulet, O'Crêpe, etc.). Elles ne sont pas servies par défaut (domaine BMBD) mais n'ont pas été supprimées ; à retirer si Matt le demande (touche beaucoup de tests).
4. **Menu** : le site affiche maintenant les 198 articles du v3 (`src/data/bmbd-v3.ts`). 173 sont commandables en ligne (créneau Clover) ; 25 n'ont pas d'article Clover → affichés, commande par téléphone 450-999-4999 ; **créer ces 25 dans Clover = écriture externe, attend l'« oui » de Matt**. Un seul écart de prix vérifié : Gâteau Oréo (v3 8,00 $ vs Clover 7,99 $) — le site affiche le prix Clover (= facturé) tant que Clover n'est pas corrigé. 2 articles v3 sans prix magasin (Fromage feta, Bol salade grecque) restent « prix à confirmer ». Photos : bmbd.ca/images/... répond 404 (vérifié), donc seules les photos Clover sont utilisées ; les articles sans photo s'affichent sans image.
8. **Concurrent** : voir COMPETITOR.md.
5. **Textes de marque** BMBD (à propos, histoire) : le contenu PPP a été retiré, pas inventé ; à fournir par Matt.
6. **Liens de commande** externes : à confirmer par Matt (aucun envoi externe sans « oui »).
7. Pages légales : l'exploitant cité (Quadro Holdings) vient de pppmtl ; à confirmer pour BMBD.

## Mise à jour 2026-12-10 (Taktak)
Vérifié : CI GitHub « PPPMTL CI » verte sur dd5b1c3 (lint corrigé, typecheck, 285 tests, build). Popup d'inscription activé pour BMBD, trilingue FR/EN/ES, sans montant de rabais (aucun montant canonique trouvé dans GitHub/Drive). Textes i18n « PPP » → « BMBD ». Aucun traceur tiers (GTM, pixel, etc.) trouvé dans src/ ni public/ (recherche de code, pas un audit réseau).

### Ce que Matt doit fournir ou décider (tout le reste est fait)
1. Logo officiel BMBD (fichier désigné parmi les visuels Canva ; DAFno_bcYog = candidat non validé).
2. Textes de marque BMBD pour les pages à propos et histoire.
3. Clover : créer les 25 articles v3 manquants (écriture externe) et corriger Gâteau Oréo (7,99 → 8,00) — « oui » requis par item. Prix magasin manquants : Fromage feta, Bol salade grecque.
4. Exploitant légal à confirmer (pages confidentialité / suppression de données).
5. Loi 25 : responsable Pierre Lévesque (délégation écrite, coordonnées), inventaire des collectes/tiers, EFVP — documents à fournir.
6. Liens de commande externes (ON2GO, Uber Eats, etc.) à valider.
7. Déploiement Coolify : non fait, accès requis ; aucune vérification LIVE possible avant.
8. Remise de rabais d'inscription : montant à fournir (sinon la mécanique reste sans montant).

### Non vérifié (aucun navigateur/réseau live ici)
Chevauchement bulle d'aide / CTA sur mobile, préférence de langue par navigateur, refus/retrait de consentement, parcours de paiement. Ratio ×1,15 ramassage non attesté au checkout.

## Réponses de Matt appliquées (2026-12-10)
- Exploitant légal : Matthieu Wallace-Bernard, président de Quadro Holdings Ltée — inscrit dans privacy.html et data-deletion.html.
- Liens de commande : Clover (même système, même menu partout) ; le site commande déjà via Clover.
- Aucun rabais d'inscription : le popup n'en contient aucun (vérifié dans le code).
- Menu identique dans toutes les franchises (198 articles, mêmes prix).
- Logo : à extraire de la bibliothèque ChatGPT de takatak.ca@gmail.com. Je n'ai pas d'accès à ChatGPT depuis cette session (seulement Canva et le Drive connecté) ; le logo reste un logo texte. Canva : DAFno_bcYog (mascotte cornet, contient un QR code) reste un candidat non validé.

## Les 25 articles du menu maître v3 sans créneau Clover (affichés, commande par téléphone seulement)
Liste exacte, générée du site (`menuItems` sans `cloverItemId`) et recoupée avec data/menu.json (même prix, même catégorie v3 : « Menu promotionnel » est affichée sous Promo Pizza, « EXTRA » sous Extras, « Bol Choix du Chef » sous Salades). Matt indique lesquels confirmer pour création dans Clover.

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
| 25 | Bol Choix du Chef — Salade grecque | Salades | prix à confirmer |

Rappel : 173 articles sont commandables en ligne (198 − 25). Aussi à décider : Gâteau Oréo (v3 8,00 $ vs Clover 7,99 $) et prix magasin de (2) Fromage feta (absent du v3, article commandable) et Bol salade grecque (voir ligne 25).

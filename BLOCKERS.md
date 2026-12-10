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

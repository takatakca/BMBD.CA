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
4. **Menu** : le site a 175 articles (overlay Clover) contre 198 au menu maître v3 ; 3 prix diffèrent (Gâteau Oréo 7,99 vs 8,00 ; 2 bols) ; 34 articles v3 sans correspondance exacte ; 2 prix magasin non réversibles ; 7 articles sans photo réelle (affichés sans image) ; 2 indisponibles.
5. **Textes de marque** BMBD (à propos, histoire) : le contenu PPP a été retiré, pas inventé ; à fournir par Matt.
6. **Liens de commande** externes : à confirmer par Matt (aucun envoi externe sans « oui »).
7. Pages légales : l'exploitant cité (Quadro Holdings) vient de pppmtl ; à confirmer pour BMBD.

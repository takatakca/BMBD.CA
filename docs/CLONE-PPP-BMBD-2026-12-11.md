# BMBD = clone PPP — prouvé en direct 2026-12-11 ~01:17 EST — Taktak

Ordre Matt 2026-12-11 00:52 EST : « Bmbd est loin d'être un clone ».

## Fait
- Correctif v2 poussé sur clone-ppp-accueil-2026-12-10 (123fc5f6), 2 correctifs de tests périmés (hub sans mention PPP d3da2e43 ; bmbd-only multi-marques + mobile 18 marques 20e51b44).
- CI PPPMTL #113 verte (run 48725135356, Success 41 s). PR #28 fusionnée, main 2636ee3a.
- Déploiement Coolify bmbd : 2 déploiements finished sans effet (couche Docker `git fetch main` en cache, asset inchangé index-Cc7jm8bU.js, accueil 60 621 o). Cause : Dockerfile clone lui-même le dépôt, cache de couche. Correctif : env buildtime SOURCE_COMMIT=2636ee3ae4bd45339a880833088623901a0fc24d posée sur l'app td7hwku7bjyfq5gb82fotapc + force_rebuild. Déploiement djlnidthwnsfshe56rayhcf9 finished 06:17 UTC.
- ATTENTION relais : SOURCE_COMMIT fige la révision. Au prochain déploiement BMBD, mettre à jour SOURCE_COMMIT au nouveau main (ou retirer l'env et reconstruire sans cache), sinon l'ancien code ressort.

## Preuve en direct (bmbd.ca, 2026-12-11 ~01:17 EST)
- Accueil 200, 138 456 o (avant 60 621), nouvel asset index-AER3Yy3H.js.
- Français par défaut : « Envie de BMBD? Poulet · pizza · poutine, de notre cuisine NDG — 192 articles, cueillette ou livraison. »
- Même structure que pppmtl.com : ticker, header, hero, Les plus commandés, offres, Parcourir toute la cuisine (toutes catégories), commande en ligne, récompenses, emplacements, franchise, footer.
- Menu complet sur l'accueil (catégories + prix, ex. Poutine classique 6,99 $, 3 MCX 14,99 $), /menu 200, /order 200.
- Commander Clover présent : clover.com/online-ordering/6280.
- 0 mention PPP, 0 pppmtl dans l'accueil BMBD.
- Différences restantes vs pppmtl.com : logo/nom BMBD, français par défaut (PPP encore anglais par défaut), 192 articles affichés NDG vs 173 PPP, titre SEO BMBD desserts. Le reste = même cuisine, même menu, mêmes prix.

## Prochain pas autres sites (même app multi-marques, pas exécuté ici)
1. Coolify : retirer les 7 resto de static-sites (garder canadatoken/havanapromo/register.mimt), retirer cubafood.ca de l'app cubafood, ajouter à l'app bmbd apex+www des 11 .ca + 6 sous-domaines on2go, redémarrer, SOURCE_COMMIT à jour.
2. DNS cPanel : repointer bolon.ca, inntime.ca, placeafrique/pouletexpress/pizzaalgerie/pitalibanais.on2go.ca vers 209.145.49.63 ; créer dejeunermontreal.on2go.ca, mythosgo.on2go.ca.
3. Vérifier chaque site : 200, clone FR, menu, 0 mention PPP hors PPP.

Aucun courriel, aucun achat, aucun reset. — Taktak

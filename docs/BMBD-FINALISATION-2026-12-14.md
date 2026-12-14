# BMBD — finalisation indépendante — 14 décembre 2026

## Portée et garde-fous

État consolidé à partir des notes Google Drive, du dépôt GitHub et des preuves publiques GET-only. Aucun accès en écriture à la production n'a été effectué. Aucun merge, déploiement, changement de configuration Coolify, commande, paiement, courriel, message externe, achat, reset ou déconnexion. `inntime.ca` est resté intact.

## Références exactes

- Dépôt : `takatakca/BMBD.CA`
- `main` observé : `5f0bd97f4b6b603b2661aa01744d3d6efca9bd77`
- PR #61, release workflow : tête `bdfd836f5eb27546ac65f075a209596e39174ccf`, base `5f0bd97f`, CI #479 SUCCESS (PostgreSQL schema/tenant isolation et typecheck/lint/tests/server build).
- PR #64, preuve catalogue mobile : tête `a2d56670fbeac9682d6806a6647e006b43944626`, base `dc89b6bf02964bba3ac8b2996655f9ee7452a839` (base plus ancienne que main), CI #489 SUCCESS. La tête ajoute l'inventaire complet des 193 articles aux logs GET-only.
- PR #65, conditions FR/EN : tête `1c4b640376871ceff8e159f4d4b9a4675071f388`, base `5f0bd97f`, CI #471 SUCCESS.
- Preuve publique GET-only antérieure : CI #470, run `49242045971`, job `151490679086`, exécutée le 2026-12-14 vers 08:14:58 UTC.

## Preuve publique — santé, Clover et conditions

CI #470 a interrogé les deux hôtes sans authentification, uniquement par GET :

| Contrôle | bmbd.ca | www.bmbd.ca |
|---|---|---|
| `/healthz` | HTTP 200, service `bmbd` | HTTP 200, service `bmbd` |
| SHA servi | `2d547be0f50e200a4da926d0d208ee5696ef772a` | même SHA |
| `/api/public/clover-menu` | HTTP 503 | HTTP 503 |
| `/terms` | HTTP 404 | HTTP 404 |

Le SHA servi est différent du SHA actuel de `main` (`5f0bd97f`). Le site n'est donc pas prouvé comme servant le candidat actuel. L'endpoint Clover renvoie « Live Clover menu unavailable »; aucune parité de prix, disponibilité ou modificateurs en temps réel ne peut être certifiée. La route publique des conditions n'existe pas encore sur les hôtes live.

## Catalogue mobile — preuve GET-only

CI #470 a récupéré `/api/mobile/v1/catalog` sur apex et www :

- HTTP 200 sur les deux hôtes.
- 193 articles, 17 catégories, 18 marques.
- 193 articles marqués `orderable`; 33 n'ont aucun groupe de modificateurs sélectionnable.
- Le hash de contrat normalisé est identique sur les deux hôtes : `27adade1612883322a3cc3e76ec504371f6869be75c9236e2ef0838ff718274a`.
- Hash du corps JSON apex : `0056de9817191209f348c4e83f4518c3aa645183b6b1e89a2008957959981d95`.
- Hash du corps JSON www : `e20df1ab2b19f75e9280ff30b1bd0ecf146c8f4e6b29990cf6a62d9231fd85ae`.
- `checkout.onlineOrdering=false`, `checkout.card=false`, `checkout.interac=false`. Aucun panier n'a été soumis et aucun paiement n'a été tenté.

### Vérification hors ligne des 33 articles sans modificateur

Sur le SHA servi `2d547be0`, la carte Clover et l'instantané local ont été comparés :

- 33/33 identifiants de site ont une correspondance Clover.
- 33/33 sont présents dans l'instantané et marqués disponibles dans cet instantané.
- 30 n'ont aucun groupe Clover.
- 3 (`1-pilon-de-poulet`, `1-ail-de-poulet`, `salade-de-choux`) portent uniquement les groupes suggérés « Accompagnements suggérés », « Breuvages suggérés » et « Desserts suggérés », exclus intentionnellement des modificateurs obligatoires par la logique du site.
- L'instantané est daté du 2026-12-10 (198 articles, 226 groupes). Ce contrôle n'est pas une preuve de disponibilité ou de prix Clover en direct; le flux live demeure HTTP 503.

PR #64 a été renforcée pour valider la structure des groupes (identifiants, libellés FR/EN, min/max, choix et suppléments), les références des marques/rails et la cohérence des drapeaux de paiement. La CI #480 est encore en file. Sa base PR reste `dc89b6bf`, donc le résultat ne doit pas être présenté comme une validation sur le `main` actuel.

## Conditions FR/EN et preuve juridique

La recherche Drive ciblée n'a pas trouvé de source contractuelle FR/EN distincte, approuvée et signée, ni de preuve d'approbation légale authentifiée. Le journal BMBD demeure la seule source de suivi retrouvée. Aucun texte juridique n'a été inventé, copié d'un concurrent ou marqué approuvé.

PR #65 ajoute une route `/terms` versionnée qui ne peut rendre le texte comme approuvé qu'après validation structurelle et vérification SHA-256 exacte du manifeste via `verifyBmbdTermsManifest`. Le loader de la route vérifie maintenant le hash avant le rendu. CI #471 est SUCCESS sur la tête exacte `1c4b6403`.

Limite : le contrôle de hash prouve l'intégrité du texte par rapport au manifeste, pas l'authenticité des signatures ou des approbations. Il manque toujours les textes FR et EN approuvés, la preuve d'approbation signée, l'EFVP et les éléments d'autorité/délégation requis. PR #65 est un draft non fusionné; le site live répond encore 404 sur `/terms`.

## Workflow release — GET/PATCH

PR #61 ajoute une lecture GET après PATCH et compare la configuration retournée aux seuls champs allowlistés du PATCH avant de laisser la suite du workflow poursuivre. Les tests offline couvrent le readback, le drift pré-PATCH et la protection du rollback. CI #479 est en attente sur la tête exacte `bdfd836f`.

Limite fondamentale confirmée dans le contrôleur API Coolify inspecté : aucun mécanisme atomique `ETag`/`If-Match` ou compare-and-swap n'est documenté/implémenté dans le chemin d'update examiné. Une lecture pré-PATCH et une lecture post-PATCH ne ferment pas la fenêtre TOCTOU entre GET et PATCH pour un autre écrivain modifiant les mêmes champs. Le verrou exclusif opérateur reste obligatoire; le groupe `concurrency` ne sérialise que les exécutions de ce workflow. Aucun PATCH Coolify de production n'a été exécuté.

## Vérification concurrentielle

- PR #61 : CI #479 en attente; le précédent run #478 a été annulé pendant la mise à jour de la tête.
- PR #64 : CI #480 en file; le run #475 a échoué au lint Prettier sur le test mobile, puis la tête a été mise à jour. Le run #480 doit être lu sur sa tête exacte.
- PR #65 : CI #471 SUCCESS sur la tête exacte.
- Aucun run ancien ou vert sur un SHA précédent n'est utilisé comme preuve pour une tête plus récente.

## Concurrence — spot check

La page publique BMBD `/marques` présente 17 marques, indique des heures de 11 h à 23 h et affiche PPP Pizzeria avec 0 plat. L'API mobile annonce 18 marques. Il faut réconcilier le compte public/mobile et corriger la fiche PPP avant de présenter le catalogue comme complet.

Repères locaux pertinents autour de Somerled/NDG : CA LEM Crèmerie, Pâtisserie Che Churro, Souvenir Sucré, Baskin-Robbins, Shawarmaz NDG, Boustan, Pizza Prima, Pizzeria Melrose, DaWa Chicken et Freakin' Poulet. Che Churro est un concurrent direct notable pour les churros et empanadas : sa fiche Uber Eats affiche 4,8/5 sur 410+ évaluations, churros remplis à 2,50 $ et plusieurs empanadas à 5,25 $. La Diperie se différencie par la personnalisation (base, trempage chocolat, garnitures), une gamme comprenant crème molle/dure, sundaes, laits frappés, gaufres, mini-beignets et gâteaux, ainsi que la commande anticipée et le service traiteur. Ses modalités de fidélité identifient Paystone/DataCandy comme partenaire; le consentement marketing est distinct et révocable, et les renseignements des membres sont partagés avec La Diperie.

Implication : BMBD peut se différencier par son catalogue multi-marques et la commodité inter-catégories, mais l'avantage ne convertira pas tant que Clover n'est pas lisible en direct et que le catalogue mobile n'est pas réconcilié avec la page publique. Ne pas activer les commandes/paiements sur la base du seul instantané.

Sources publiques :
- BMBD : https://bmbd.ca/marques
- Catalogue mobile : https://bmbd.ca/api/mobile/v1/catalog
- Santé : https://bmbd.ca/healthz
- Flux Clover : https://bmbd.ca/api/public/clover-menu
- Conditions : https://bmbd.ca/terms
- La Diperie : https://ladiperie.com/ et https://ladiperie.com/fr/menu/
- Conditions de fidélité La Diperie : https://ladiperie.com/wp-content/uploads/2025/12/2025-05-08-LOYALTY-TCS-La-Diperie-EN.pdf
- Pâtisserie Che Churro : https://www.ubereats.com/ca/store/patisserie-che-churro/xO-4VqRpTVm94AnqUBIa5g

## Prochaines actions

1. Lire les résultats CI #479 et #480 sur les têtes exactes; corriger uniquement les erreurs confirmées sur les branches existantes, sans rerun aveugle.
2. Obtenir de l'opérateur une lecture Clover authentifiée en lecture seule, puis comparer les 193 articles, identifiants Clover, prix, disponibilité et groupes de modificateurs. Ne pas commander ni payer.
3. Obtenir les textes FR/EN approuvés, les références de signature/approbation vérifiables, l'EFVP et la délégation; intégrer uniquement le texte autorisé dans le manifeste versionné.
4. Pour toute future modification Coolify, obtenir et conserver le verrou exclusif opérateur; demander un mécanisme upstream CAS/ETag/If-Match si une garantie atomique est requise.
5. Réconcilier les 17 marques publiques et 18 marques mobiles, corriger PPP Pizzeria (0 plat) et vérifier les heures affichées.
6. Après toute autorisation distincte de déploiement, revalider le SHA servi, `/terms` 200 avec version/hash attendus, Clover 200 et tous les contrôles d'acceptation. Aucune de ces étapes n'est autorisée dans cette passe.

**État global : NOT LIVE / non certifié.**


### Mise à jour CI — 14 décembre 2026, 08:32 UTC

- PR #61 : run #479 SUCCESS sur la tête exacte bdfd836f. Les deux jobs sont verts, y compris les tests offline du workflow Coolify après ajout du readback GET.
- PR #64 : run #480 a échoué uniquement au lint Prettier dans l'assertion des rails de marque. Correctif de formatage sur la branche existante; run #484 SUCCESS sur la tête intermédiaire bcbb0f06. Le run #489 SUCCESS sur la tête actuelle a2d56670 ajoute le dump compact des 193 articles. La base PR reste ancienne (dc89b6bf).
- PR #65 : run #471 SUCCESS sur la tête exacte 1c4b6403.


## Vérification complète du catalogue — CI #489

CI #489 (run `49245699260`, job `151502930555`) a réexécuté les probes GET-only et consigné un inventaire compact des 193 articles publics.

- Santé : HTTP 200 sur apex et www; les deux servent toujours le SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`, différent du `main` actuel.
- Clover : HTTP 503 sur les deux hôtes.
- `/terms` : HTTP 404 sur les deux hôtes.
- Catalogue mobile : HTTP 200 sur les deux hôtes; 193 articles, 17 catégories, 18 marques, 193 orderable, 33 sans modificateurs; checkout/card/Interac restent désactivés.
- Hash de contrat normalisé apex/www : `27adade1612883322a3cc3e76ec504371f6869be75c9236e2ef0838ff718274a`.

Réconciliation des 193 articles de l'API contre la carte Clover et l'instantané au SHA servi :
- 193/193 identifiants mappés à un Clover ID et 193/193 trouvés dans l'instantané.
- 193/193 prix publics identiques au prix de l'instantané (conversion cents CAD).
- 193/193 marqués disponibles dans l'instantané.
- 193/193 ensembles d'identifiants de groupes de modificateurs identiques après les règles du site (exclusion des groupes « suggérés » et des groupes sans choix disponibles).
- Deux slots de la carte ne figurent pas dans l'API mobile : `cheesecake-chocolat-chips` (Cheesecake CHOCOLAT CHIPS, 8,25 $) et `clean-water` (CLEAN WATER, 0,42 $). Les deux sont `available=false` dans l'instantané et sont donc exclus par le filtre `isAvailable`.

La page publique `/menu` annonce 195 produits et 17 catégories, tandis que l'API mobile sert 193 articles et 17 catégories. Les deux slots indisponibles ci-dessus expliquent plausiblement le delta de deux produits; confirmer que le compteur public inclut volontairement les articles indisponibles. La page `/marques` affiche 17 marques alors que l'API mobile en annonce 18 : cet écart reste à réconcilier.

Autre incohérence publique : le répertoire BMBD annonce 11 h–23 h et PPP Pizzeria affiche 0 plat; la page officielle PPP pour NDG annonce plutôt 16 h–3 h. Aligner les horaires et les assortiments par marque et par emplacement avant communication publique.

Sources additionnelles :
- Catalogue public : https://bmbd.ca/menu
- Répertoire des marques : https://bmbd.ca/marques
- Horaire PPP : https://pppmtl.com/
- Che Churro : https://www.ubereats.com/ca/store/patisserie-che-churro/xO-4VqRpTVm94AnqUBIa5g

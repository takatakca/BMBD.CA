# HANDOFF — BMBD.CA

Date de reprise : 2026-12-10  
Dépôt : https://github.com/takatakca/BMBD.CA  
Branche : `main`  
HEAD au passage de relais : `31fbf9e35db0e3be0f92167be3f3adf8b5cdded8`

## Relève prioritaire après le rapprochement Clover

Les 19 identifiants sont confirmés et raccordés. Leur liste figure dans [NOTES.md](NOTES.md). Le journal Drive est synchronisé. Les tâches opérationnelles sont de rétablir la file Coolify si nécessaire, de livrer la révision testée et de vérifier `/healthz`, `/api/public/clover-menu`, les 192 produits disponibles et le parcours jusqu’à la caisse sur les deux domaines. Les pièces de confidentialité approuvées restent à fournir. Les indications de création Clover et d’accès Drive ci-dessous décrivent la situation antérieure.

## Résultat de cette passe
PR #4 (logo officiel) fusionnée à la main courante. Les changements de logo sont intégrés sans écraser les six commits des PR #5–#7; les fichiers modifiés depuis la base de la PR #4 ne se chevauchaient pas. Le commit de merge est `31fbf9e`. Le logo officiel et ses variantes sont maintenant dans `public/brand/`, `public/favicon.png` et le manifeste PWA.

La CI de la PR #4 a réussi (run `48658433436`, deux jobs); la CI main précédant la fusion a réussi (run `48660658510`). Le run main après fusion, `48661079192` (#31), était en attente au dernier contrôle.

## Reprise opérateur — ordre recommandé
1. **Fermer la CI post-fusion** : vérifier le résultat du run `48661079192` pour le commit `31fbf9e`. Corriger et tester tout échec avant un déploiement.
2. **Déployer depuis le dépôt courant** : obtenir l'accès autorisé à l'application Coolify BMBD `td7hwku7bjyfq5gb82fotapc` (ancien identifiant enregistré). Le Dockerfile actuel clone `main`; les notes antérieures demandent un rebuild forcé pour prendre le HEAD. Confirmer que le clone de build et le conteneur sont au moins au SHA `31fbf9e`. Ne pas modifier ou déplacer les domaines si cela n'est pas nécessaire; en cas de changement d'affectation de domaine, suivre les précautions de `BLOCKERS.md` et vérifier les deux applications concernées.
3. **Certifier LIVE** : vérifier `https://bmbd.ca/`, `https://www.bmbd.ca/`, `/healthz` (HTTP 200, JSON `service=bmbd`, SHA courant), `/menu` (H1 BMBD, catalogue conforme), les chemins logo `/brand/bmbd-logo-badge-256.webp`, `/brand/bmbd-logo-badge-512.png`, `/brand/icon-192.png`, `/brand/icon-512.png`, `/brand/apple-touch-icon.png`, `/favicon.png` et `/manifest.webmanifest`. Vérifier langues, mobile, adresses, téléphone et lien Clover. Parcours de commande : s'arrêter avant « Commander »; aucun paiement.
4. **Clover (bloqué sans accès)** : créer uniquement les 19 items listés dans `BLOCKERS.md`, dans le marchand On2GO.CA `YJ4W50YPJQSQ1`; récupérer les vrais IDs; générer snapshot; mettre à jour `src/config/clover-item-map.ts`; vérifier 192 articles commandables, 3 promos téléphone seulement et 3 bols toujours exclus; reconstruire, tester, redéployer.
5. **Loi 25 / conditions (bloqué par documents sources)** : récupérer la délégation signée, l'inventaire collectes/tiers, l'EFVP et le texte FR/EN validé des conditions. Ne rien fabriquer.
6. **Drive** : mettre en miroir les notes actuelles et lier le logo officiel au dossier BMBD. Aucun connecteur Drive ni onglet Drive n'était disponible dans cette session.
7. **Clôture** : seulement après preuves, actualiser toutes les notes GitHub et Drive, vérifier les parcours de production sans paiement, puis envoyer à `takatak@muse.ai` l'objet exact « TERMINÉ — BMBD ». Aucun email de fin n'a été envoyé.

## Bloqueurs connus
- Accès Coolify / contrôle du routage live absent dans cette session.
- Connecteur/jeton Clover absent pour 19 créations et leurs IDs.
- Documents Loi 25 et texte contractuel FR/EN approuvé à récupérer.
- Accès Google Drive absent pour mise à jour miroir.


## Addendum — CI finale de la fusion
Correction : le run main #31 `48661079192` est terminé avec succès sur `31fbf9e`. Les jobs build/typecheck/lint/tests et PostgreSQL sont tous verts. Le commit documentaire de base est `1027f332360b2469e5b2a6412984cbde930aba2a`.
Google Drive est `DISABLED_BY_ADMIN / NOT_AVAILABLE` dans le répertoire; aucun plugin Coolify/Clover pertinent n'a été trouvé. Les étapes LIVE, Clover, documents juridiques et miroir Drive restent dans la queue.


## Relève actualisée après les merges #12/#13 — 2026-12-10
- PR #13 runbooks fusionnée: `4ba84bd084874e4f72aa75dd24c77fc57cde9bf6`; PR #12 mapping Clover fusionnée: `5088670396331d7d490f22afbbef797b4cb135bf`.
- CI PR #12 run #45 `48665227586` completed/success, deux jobs. CI post-merge main #50 `48667445724` pending au dernier contrôle.
- 19 items Clover existent déjà; mapping + snapshot + assertions ont été fusionnés. Ne pas créer de nouveaux articles. Cible 195 affichés, 192 commandables, trois promotions en téléphone uniquement et trois bols exclus.
- Runbooks d'exploitation dans le dépôt: LIVE-VERIFICATION-2026-12-10.md, COOLIFY-RUNBOOK.md, CLOVER-EXECUTION-PACK.md, LOI25-PREASSESSMENT.md. Voir aussi les commentaires PR #12/#13 sur la cause du 503 et /admin/integrations read-only.
- LIVE toujours non certifié: public bmbd.ca et /menu servent encore les anciens restes PPP et 173 produits; /healthz, www, API Clover, logos et pages privacy/data-deletion non vérifiés. Aucun accès Coolify et aucune réparation DNS/Redis dans cette session.
- Documents Loi 25 = préparation non signée/non approuvée. Le mail TERMINÉ n'a pas été envoyé.


## Addendum de relais — CD automatique tenté
- Le main CI #71 / `48670409149` pour SHA `8e3c319` est vert sur les deux jobs.
- Le CD run #1 / `48670622404` a passé la vérification du SHA mais s'est arrêté avant Coolify: `BMBD_COOLIFY_API_TOKEN` et `COOLIFY_TOKEN` sont absents ou vides. Il n'a envoyé aucun appel de changement ou de déploiement. Tout le reste a été skipped.
- Reprise requise : administrateur du dépôt ajoute le secret Actions `BMBD_COOLIFY_API_TOKEN` avec token Coolify à portée minimale sur app UUID `td7hwku7bjyfq5gb82fotapc`; ensuite relancer le CD sur le main courant. Ne jamais coller la valeur dans GitHub notes.
- Même après le CD, il reste à vérifier le feed Clover et ses trois credentials runtime, et les pièces Loi 25 non approuvées. Pas d'email TERMINÉ tant que la production n'est pas certifiée.


## Relais — reprise tardive du 10 décembre 2026
- Dernière CI main #73 `48670950255`: green (qualité + PostgreSQL) au SHA `1b3346809c1d47fd510c5dcf8426c4ec381f2131`.
- CD #3 run `48671193864` attempt 2 (rerun de job échoué) : SHA check green; credential step failure, secret repository `BMBD_COOLIFY_API_TOKEN` et fallback `COOLIFY_TOKEN` absents/vides. Aucun appel ou write Coolify; aucune nouvelle image publiée.
- Public : accueil récupéré mais titre SEO « Pizza, Chicken & Poutine in NDG » résiduel; H1 et adresses BMBD, footer BMBD Direct. Menu récupéré BMBD, 17 catégories / 195 produits; trois offres pickup par téléphone 16,99/40,99/59,99 et lien d'appel sans ajout au panier. www, /healthz, API Clover, logo et privacy non accessibles au lecteur.
- Google Drive demeure désactivé par admin, impossible à synchroniser. Voir NOTES, LIVE-VERIFICATION et COOLIFY-RUNBOOK.
- Aucun achat/paiement/commande; aucun email TERMINÉ.


## Relais actualisé après PR #21/#22 — 10 décembre 2026
- PR #21 (correctifs Coolify et preuve de live) fusionnée `83d75c9`; PR #22 (test offline à chaque CI) fusionnée `07b4a1e`.
- CI main #78 `48673762520`: success 2/2; le job qualité a exécuté et réussi le test `python3 scripts/test_bmbd_deploy.py`.
- CD #8 `48673968053`: SHA guard success, secret guard failure car `BMBD_COOLIFY_API_TOKEN` et `COOLIFY_TOKEN` absents; pas d'appel Coolify ni de déploiement.
- Public: /menu BMBD 17 catégories/195 produits et les 3 promos téléphone; home H1 et adresses BMBD, mais title SEO legacy « Pizza, Chicken & Poutine in NDG », alt PPP, footer PPP Direct. www, healthz, feed Clover, logo et pages privacy/deletion non vérifiables.
- Drive connector DISABLED_BY_ADMIN; note miroir non modifiée. Délégation/EFVP Loi 25 préparatoires seulement.
- Blocage propriétaire/admin: déposer `BMBD_COOLIFY_API_TOKEN` secret limité à l'app Coolify BMBD `td7hwku7bjyfq5gb82fotapc`, puis relancer CD. Ne pas envoyer TERMINÉ avant la preuve en production complète.


## Relève vérifiée — 10 décembre 2026, soirée (chat BMBD, sans reset)

**Lecture avant action :** notes GitHub HANDOFF, NOTES, STATUS, WORKLOG, TASK-QUEUE, LIVE-VERIFICATION et issue #20; notes Google Drive « BMBD — Notes de finalisation 2026-12-10 (Taktak).md » et le journal « BMBD — Journal de vérification du site et du logo — 10 décembre 2026 ». Google Drive est accessible **dans cette session** : le journal natif a reçu un addendum (ne pas reprendre l'ancien statut DISABLED_BY_ADMIN comme statut actuel).

**Quatre PR intégrées dans main après CI verte sur les têtes exactes :**
- #26 : placeholder factice « BMBD / NDG » absent pour produits sans photo, tests SSR; tête `0a7470e2`, CI `48676331670`, merge `feabb1233e7f1b6f217548668fa78c79d882cf6b`. CI post-merge `48683805277` a réussi.
- #23 : page offres et 3 offres téléphone, parcours de succursale fail-closed, prévention du faux checkout à Saint-Léonard, recherche/aide, correctifs confidentialité, contrôle CD public `always()`; ajout final du test `python3 scripts/test_bmbd_deploy.py` dans la CI après détection de sa suppression involontaire. Tête `03f9d392def9bd0b6cffd578402c50217e740f5e`, CI `48683758888` 2/2 et test CD offline OK, merge `ce579685831a9fb3e044c9ee76e2195237e9bbd8`.
- #25 : réserver l'espace aux boutons sur les fiches sans image; correction du seul échec de lint Prettier; tête `d2db416b86cdfe7331efa340eac75bcb6841a94f`, CI `48683757484` 2/2, merge `e4945e7499149431303cd5a5f94b66257c04d479`.
- #27 : cart et barre mobile respectent la succursale choisie, Saint-Léonard n'ouvre jamais le checkout intégré NDG; tête `a07cca9743b476a888ace7d0a9690f2735cb127d`, CI `48676389356` 2/2, merge `62cd024488284d62d32c2012aa9b6830e60c36fc`.
Les PR #23/#25/#26/#27 sont fermées/fusionnées; aucune autre PR ouverte au point du contrôle. Les CI intermédiaires de main peuvent être annulées par `cancel-in-progress:true`; seule la CI du HEAD final sert de référence.

**LIVE n'est PAS certifié.** Dernier contrôle HTTPS externe reproduit par l'équipe (issue #20, ~18 h 40 HNE) : deux domaines `/healthz` HTTP 200, `service=bmbd`, commit `8e3c31929ba248f1aed53be673cdda7d7a6fc236` alors que main a avancé; `/menu` 17 catégories / 195 produits, API mobile 192 articles; `/api/public/clover-menu` HTTP 503 sur apex + www, commande intégrée et carte désactivées. La présente session ne peut pas faire de GET fiable sur ces endpoints via le lecteur public (DNS local non résolu). Ne pas déduire une panne des sites du seul lecteur.

**Bloquants P0/P1 avant 100 % :** main 62cd0244 (ou descendant) : CI finale verte puis CD avec jeton Coolify BMBD autorisé et limité à l'app `td7hwku7bjyfq5gb82fotapc`; ne jamais réutiliser un jeton PPP/FoodHub ni publier sa valeur; prouver même SHA sur les deux domaines, assets/politiques HTTP 200, catalogue et panier pré-commande; rétablir les paramètres runtime Clover BMBD et `/api/public/clover-menu` 200; obtenir pièces finales Loi 25 (délégation signée, inventaire tiers/collectes, EFVP et conditions approuvées), valider les visuels manquants (notamment shawarma/shish taouk 14 po, doublon photo tacos/steak) et le ramassage NDG 6280/6284 avec le commerçant. Les 19 ID Clover ont déjà été raccordés : **ne pas créer des articles en double**. Ne jamais soumettre de commande ni effectuer d'achat, paiement, signature ou envoi externe. `TERMINÉ — BMBD` à takatak@muse.ai : **NON ENVOYÉ** tant que 100 % n'est pas prouvé.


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

### Ordre d’intervention pour la prochaine reprise
1. Commencer par le secret Actions Coolify côté administrateur (app BMBD uniquement), puis relancer le CD et vérifier que le healthcheck sert le SHA courant exact. Ne pas contourner la garde de déploiement.
2. Vérifier les variables Clover/DB depuis l’interface autorisée Coolify; ne jamais lire/coller les valeurs de secrets dans les notes. Obtenir l’accord de migration et ne faire aucun paiement de test.
3. Mettre à jour la branche PR #42 depuis le main actuel; vérifier les conflits et relancer tous les tests sur le HEAD final; conserver la PR en brouillon jusqu’à revue propriétaire.
4. Garder PR #34 et #36 non fusionnées/non activées en attendant leurs prérequis explicites. Le test vert n’est pas une autorisation de production.
5. Collecter les documents Loi 25 et conditions FR/EN auprès de Matt/Pierre; aucune rédaction juridique ne doit être improvisée.
6. Après publication : refaire les preuves exact-SHA, menu et inventaire Clover (195), ressources/checkout sans soumettre, liens marchands et pages légales.
7. Drive : ne pas tenter de sync tant que le connecteur reste `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`. Reprendre les notes miroir uniquement après réactivation explicite du connecteur.
8. Aucun email de clôture pendant la présente tâche; aucun email ne doit partir automatiquement.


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

### Prochaine intervention recommandée
1. Admin GitHub : fournir le secret Coolify scoped BMBD; aucune valeur dans le chat ou les notes.
2. Opérateur Coolify : vérifier variables runtime / DB et préparer un déploiement applicatif après CI réussie du SHA courant autorisé.
3. Propriétaire/mainteneur : examiner PR #42 sur head `dab609f` (base `c79dcb9`, CI #228 2/2, mergeable) et autoriser ou refuser explicitement la sortie de Draft / fusion. Ne pas fusionner à la place du propriétaire.
4. Matt/TAKATAK : transmettre les identifiants de provisioning dédiés requis par #34 par le canal sécurisé autorisé; ne pas transmettre les secrets au chat.
5. Matt/Pierre : fournir les pièces juridiques approuvées et les libellés finaux des données marchandes/ramassage.
6. Quand les actions précédentes sont autorisées : CD applicatif, healthz exact-SHA apex/www, Clover feed/inventaire, assets, checkout en arrêt avant soumission, et conformité.
7. Drive : attendre levée de `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`, puis synchroniser séparément et consigner le résultat.
8. Aucun mail d’achèvement pendant cette mission.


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



## Handoff à la reprise — 11 décembre 2026, 13 h 01 HNE

### Snapshot certifié côté GitHub
- Main avant cette note : `98dcc600fb0d3c139d7d90b59772a395c1284f04`; CI #235 `48840467503` success 2/2.
- PR #42 ouverte/brouillon; head `98f6cdd6004dc4ae64de79a7679371ab603afc91`, base main, behind 0, mergeable, reviews 0. CI #236 `48840566024` success 2/2. Ne pas sortir de Draft ni fusionner avant review propriétaire.
- CD #165 `48840592612` documentation-only (déploiement et preuve LIVE skipped); CD #166 `48840708833` skipped.
- Le CD applicatif #156 `48830291973` s’arrête sur le credential Coolify manquant. Dernier health JSON du run indique `f5b7aa2...`, pas le SHA applicatif `0079326...` attendu. Pas de preuve exact-SHA.

### Ce qui est visible sur le public
Accueil `bmbd.ca` = 192 articles; `/menu` = 17 catégories / 195 produits. Les pages /healthz, /api/public/clover-menu, /terms et Place Afrique ne sont pas lisibles par les outils du contrôle; aucune réponse HTTP nouvelle n’en est déduite. Ne pas confondre lecture inaccessible et site hors ligne.

### Actions suivantes — ordre strict
1. Admin GitHub : configurer `BMBD_COOLIFY_API_TOKEN`, un token limité à la seule application BMBD `td7hwku7bjyfq5gb82fotapc`; valeur secrète jamais au chat/notes.
2. Mainteneur/propriétaire : reviewer PR #42, confirmer comportement par marque, décider explicitement de sortir de Draft/merge.
3. Opérateur Coolify : vérifier variables Clover/DB et migrations; aucun changement de migration sans fenêtre approuvée.
4. Opérateur release : déployer seulement après CI et autorisation; prouver healthz 200 exact SHA apex et www, pages/assets, Clover feed 200 et parité inventaire, checkout en arrêt avant soumission.
5. Matt/TAKATAK : fournir provisioning master/vendor/tenant/source_merchants/read-only/migrations pour #34 par canal sécurisé.
6. Matt/Pierre : valider Loi 25, inventaire de données, EFVP et conditions FR/EN.
7. Admin intégrations : Google Drive est encore `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune sync avant réactivation.

Aucun email/draft, achat, paiement, commande, impression, review/approbation, partage de données, migration LIVE ou déploiement applicatif n’a été effectué. Verdict : pas 100 % LIVE.


## Reprise opérateur — 11 décembre 2026, observation la plus récente 18:12 UTC

### Etat actuel
- Main BMBD c750af5742ebaf98b03e5cdb844414ac7ade6d36; dernier app SHA 007932617ff5f6e41cd911555f3f80ed35316796; les commits intermédiaires sont uniquement Markdown suivi.
- CI main #239 48844081138 success 2/2. PR #42 OPEN/DRAFT, head 9fb0d7e3291d2664db59c151d3e1b0f8975b825b, behind 0, CI #240 48844707109 success 2/2, reviews 0, non fusionnée.
- CD #169 documentation-only success; #170 skipped. Dernier CD applicatif #156 credential gate failure (secret absent au moment de cette exécution); pas de nouvelle vérification secrète, car le CD documentaire saute ces étapes.

### Preuve Place Afrique — bornée à l'alias
Run PlaceAfrique CI #46 48844390072, head PR#1 7fe112c95bc1e44696b473f8127886911b82c27f, succès 3/3. À 18:12:52 UTC : DNS 209.145.49.63, GET six chemins HTTP 200, TLS vérifié (tls_verify=0), certificat Let's Encrypt placeafrique.on2go.ca valide jusqu'au 11 mars 2027. /healthz = ok/bmbd/SHA 0079326... Pages /,/menu,/order,/rewards,/gift-cards HTTP 200 via navigateur GET-only. Menu affiche 195 produits/17 catégories, contrairement au scope 10 plats décrit dans PR#1; décision Matt requise. Cette preuve alias ne vaut pas health exact SHA sur bmbd.ca/www.

### Actions suivantes, dans cet ordre
1. Admin GitHub vérifie/configure le secret Coolify app-scoped BMBD; valeur secrète hors chat/notes.
2. Matt/mainteneur examine PR BMBD #42 et décide explicitement du Draft/merge après review.
3. Matt arbitre Place Afrique : 10 plats ou catalogue commun 195, puis valide mapping Clover/prix/liens de commande.
4. Opérateur vérifie apex/www, Clover feed HTTP 200/parité, /terms et assets, après autorisation.
5. Matt/TAKATAK fournit provisioning de #34; Matt/Pierre fournit validations légales.
6. Admin des intégrations réactive Drive avant miroir.

Drive reste DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false, non synchronisé. Aucun mail/draft, review/approbation, merge, commande, paiement, achat, migration ou déploiement applicatif n'a été effectué. Verdict BMBD/Place Afrique : non finalisé 100 %.


## Handoff opérateur — 11 décembre 2026, état vérifié à 23:05 UTC

### Snapshot
- BMBD main 8049b3d7cb7f6657e9fcacdf34e3947e066c5cc8; application SHA courant attendu 984c7112f540485da55dc3e36093246f57b04954; application immédiatement antérieure 2d547be0f50e200a4da926d0d208ee5696ef772a.
- CI #259 main (8049) success 2/2; CI #258 app code (984c) success 2/2. CD #188 failed : secret Coolify manquant; exact health on bmbd.ca returned 2d547 not 984c. CD #189 docs-only success with all deploy steps skipped; #190 skipped.
- PR #42 HEAD d751f9b7 CI #260 green 2/2; PR #45 HEAD 0f1a578c CI #261 green 2/2; PR #47 HEAD 7f36dd55 CI #262 green 2/2. All OPEN/DRAFT, zero reviews, no merge; branches #45/#47 non-force synced to main.
- PR34 OPEN/DRAFT, not mergeable, missing merchant/vendor/tenant/source_merchants/key/migration provisioning. PR36 no merge/no deploy.
- Place Afrique PR#1 HEAD 3449615, CI #48 green 3/3; no review, remains draft.

### Public evidence
- bmbd.ca web reader : home 192 items, /menu 17 categories/195; /healthz, Clover API, /terms and www inaccessible in reader. CD #188 direct health got SHA 2d547 not expected 984c. Clover HTTP 200 not proven.
- placeafrique.on2go.ca CI #48 at 23:02:40 UTC: DNS 209.145.49.63, 6 GET HTTP 200, TLS verify 0, certificate valid until 2027-03-11, health ok/bmbd/SHA 2d547. Rendered home 193, /menu 17 categories/196; /order no external Clover/Uber/Doordash/Skip link sampled; rewards inactive and gift card terms unconfirmed. This is alias-only proof at old SHA, not the 984c domain routing change.
- .ca alias websites aren't proven live; web reader unable to open. registrar must verify A -> 209.145.49.63 with MX/SPF retained.
- The Place Afrique PR #1 old summary still claims 10 brand dishes, but BMBD current notes record Matt's newer instruction to clone all PPPMTL brands with shared menu/prices/Clover. Matt must reconcile the PR description and confirm.

### Strict next actions
1. Admin GitHub adds app-scoped BMBD_COOLIFY_API_TOKEN; secret never enters chat or notes.
2. Matt/maintainer review #42/#45/#47; explicitly decide if to exit Draft / merge.
3. Release operator, only after approval, deploy exact app SHA 984c and GET-verify healthz/TLS/pages/assets/Clover 200 + menu parity on bmbd.ca, www, 17 ON2GO subdomains and 8 .ca domains; verify /terms. Do not submit checkout.
4. Registrar/admin verifies eight .ca A records; preserve MX/SPF.
5. Matt confirms Place Afrique clone menu directive vs stale 10-dish PR description; validates item/prices/canals.
6. Matt/TAKATAK provides PR34 tenant provisioning; Matt/Pierre supplies Loi25/EFVP/FR-EN terms.
7. Drive remains DISABLED_BY_ADMIN/NOT_AVAILABLE/installed=false; admin re-enables before sync.

No email/draft, review/approval, merge, deploy, secret access, migration, order, purchase or payment performed. Verdict: not 100% LIVE.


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


## Relève exacte — BMBD — 2026-12-13 20:26 HNE

Lire d'abord le dernier addendum de BLOCKERS.md, WORKLOG.md, TASK-QUEUE.md et STATUS.md, ainsi que le journal Drive BMBD (ID 1NuVxwERIRRAWxpj2Zw8crCdr0KJtVW2wcsg2UT3mQV0, révision AIABs58Cbi6J1Ec6jYlHLL2O5JChPWKKuMzMOZFLJrMSiBtM8Xk1VN9iQDbaLp3ptmdNswBTQ1S9hxtcIXRLbjthWjZyvxo92PWDDm9Eegs). Ne pas recommencer de zéro.

Main actuel au moment de la relève : `8f7a3d00afcfb8d229b58c8eaabd339fa252972e`. Dernier commit applicatif `230531df132cf5aec0dad768a5dfc06f22b3b585`; commits suivants docs/tests seulement. CI #353 run `49191594444` SUCCESS 2/2. Deploy #292 run `49191681584` SUCCESS mais documentaire seulement (`deploy_required=false`, production SKIPPED). Le run #352 a échoué à cause d'une syntaxe de test ajoutée dans cette passe; correction faite dans le commit actuel, #353 confirme le succès.

Ne pas merger PR #55 : OPEN/DRAFT, tête `069c9c5af2e190d3f5720f72ee66a04c4bf26cf6`, review/autorisation humaines requises. Ne pas prétendre que le site sert le SHA main : dernière preuve directe historique = SHA `2d547be0f50e200a4da926d0d208ee5696ef772a` vers 03:42 HNE; aucun exact-SHA actuel obtenu. Le lecteur web n'accède pas à /healthz, Clover API, catalogue mobile, /terms ou /order.

Prochaines actions : obtenir le secret Coolify directement de l'admin dans GitHub Actions; après revue PR #55 et disponibilité du secret, CD contrôlé; GET exact-SHA sur bmbd.ca/www; rétablir et vérifier Clover feed/checkout sans transaction; obtenir textes légaux FR/EN, délégation Loi 25 et EFVP; rendre Rewards/cartes-cadeaux opérationnels; confirmer 6280 vs 6284 avant correction. Aucun courriel, achat, paiement, commande, envoi externe, reset, changement DNS/Coolify/Clover ou modification visuelle sans autorisation.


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



## BMBD — relève exacte — 13 décembre 2026, 23 h 28 HNE

- Dépôt : `takatakca/BMBD.CA`; main `c392a7812bf3ffc2a3f499fd7e687c26b0d94c27`.
- PR #58, #59, #60 sont fusionnées. CI main #384 / 49212367404 SUCCESS 2/2.
- Déploiement #323 / 49212454408 FAILED au credential gate : secret Coolify manquant. Sync/queue/observation SKIPPED; aucun déploiement.
- Public bmbd.ca et www : /healthz 200, mais SHA servi `2d547be0f50e200a4da926d0d208ee5696ef772a`, non `c392a7812bf3ffc2a3f499fd7e687c26b0d94c27`. Clover 503, /terms 404, checkout flags false. Dernière sonde GET-only #379 / 49210321320.
- PR #50 demeure outil TEST ONLY / DRAFT, ne pas fusionner. Les autres PR de franchises ne font pas partie de ce déploiement BMBD.
- Prochaine étape exacte : l'administrateur configure directement le secret Actions app-scoped; l'opérateur/admin vérifie Coolify et les variables Clover (sans jamais lire/consigner les valeurs), rétablit les trois GET REST à 200; ensuite CD exact-SHA et preuve apex/www + parité Clover; checkout jusqu'avant soumission seulement.
- Le benchmark La Diperie est dans COMPETITOR.md; BMBD garde son positionnement multi-cuisine et les desserts en premier. Aucun groupe de saveur ne doit être inventé.
- Horaires BMBD : NDG et Saint-Léonard 11 h–23 h; 16 h–3 h = PPP NDG seulement.
- Aucun email, envoi externe, achat, paiement, commande, reset, secret lu, changement DNS/Coolify/Clover ou déploiement effectué dans cette phase.



## Correction de référence GitHub — après miroir des notes
Le SHA `c392a7812bf3ffc2a3f499fd7e687c26b0d94c27` est le dernier SHA applicatif fusionné et testé par le CD #323; il demeure le candidat applicatif non déployé. Le commit `bfbb6a1cb9a03b4452616ba97f11e3cec0b93ed1` est un commit documentation-only de miroir des notes sur main, sans changement applicatif ni déploiement. Ne pas interpréter c392a comme la tête Git main après le commit documentaire.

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
 

## Cycle 2 — reprise BMBD, CI et état public — 14 décembre 2026 — vérification du checkpoint 08:xx UTC

- Dépôt `takatakca/BMBD.CA`, branche `main`, HEAD documentaire `fe3cf29be2ca9965babbbc70d08aa4442f046598`. CI main #477 / run `49243964403` : COMPLETED / SUCCESS, 2/2 jobs. CD `Deploy BMBD to Coolify` #418 / run `49244279948` : COMPLETED / SUCCESS, mais `deploy_required=false`; les étapes de preuve menu, lecture du secret Coolify, synchronisation, mise en file, observation et preuve LIVE sont toutes SKIPPED. Aucune publication/écriture de production.
- PR #61 `codex/bmbd-manual-release-gate-20261214` reste OPEN / DRAFT / non fusionnée / sans review. HEAD courant `bdfd836f5eb27546ac65f075a209596e39174ccf`; base PR encore `5f0bd97f4b6b603b2661aa01744d3d6efca9bd77` (avant le commit documentaire main ci-dessus). CI #473 / #474 / #476 : FAIL pour défauts successifs du harnais offline; le dernier log #476 a identifié les champs de fixture `dockerfile`, `git_commit_sha`, `disable_build_cache`. Le mock de la tête actuelle lit le nombre de GET depuis le journal de requêtes (pas une variable de sous-processus) et dérive la réponse post-PATCH du corps PATCH. CI #479 / run `49244036881` sur HEAD `bdfd836...` : PENDING à ce checkpoint. Le workflow reste manuel-only dans cette PR; aucun dispatch, accès Coolify, lecture de secret, merge ou déploiement exécuté.
- Vérification publique GET sans interaction : `https://bmbd.ca/` affiche « Envie de BMBD? » et 193 articles; `/menu` affiche 17 catégories / 196 produits; `/order` affiche 17 catégories avec 16 desserts en premier. `/rewards` indique qu'aucun point ni inscription n'est actif; `/gift-cards` indique que l'achat et l'envoi en ligne ne sont pas actifs et qu'aucun paiement ni envoi n'est réalisé par l'aperçu. `/terms` est inaccessible au lecteur web courant : aucun code HTTP récent ne peut être déduit de cette lecture; la dernière preuve réseau du run #440 est HTTP 404.
- Ces pages publiques ne démontrent ni l'état exact-SHA du serveur, ni le feed Clover, ni l'activation du checkout, ni un paiement. Le dernier détail Clover HTTP 503 / mobile onlineOrdering/card=false est un constat historique du probe #379, pas une mesure fraîche dans ce cycle.
- Google Drive vérifié via la recherche du connecteur : plugin `google-drive`, `status=DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`. Aucun connecteur Drive ni read-back disponible; aucune synchronisation effectuée.
- Aucun email ou brouillon, achat, paiement, commande, reset, merge, approbation, dispatch, lecture/écriture de secret, mutation DNS/Coolify/Clover ou modification applicative n'a été effectué.

**Verdict maintenu : NO-GO / NON CERTIFIÉ 100 % LIVE.**


## Cycle 3 — CI PR #61, revue des branches et preuves — 14 décembre 2026

- Main au départ de cette note : 1fe2eba3aab43759c32d03cf0127cddad708f7c6. CI #482 / run 49244631756 sur ce HEAD est encore PENDING à l’instant de rédaction; CD #419 / run 49244642826 est SKIPPED, job deploy skipped.
- PR #61, branche codex/bmbd-manual-release-gate-20261214 : OPEN / DRAFT, aucun review, HEAD bdfd836f5eb27546ac65f075a209596e39174ccf, base 5f0bd97f4b6b603b2661aa01744d3d6efca9bd77, mergeable=false. CI #479 / run 49244036881 sur ce HEAD : COMPLETED / SUCCESS, 2/2 jobs. Le succès couvre tests offline, build, TypeScript, lint, tests applicatifs et PostgreSQL; ce n’est pas une preuve LIVE.
- Historique du test #61 : CI #473 a échoué sur une ligne shell mal séparée (fi puis if); #474 a échoué sur une lecture post-PATCH simulée incohérente; #476 a identifié les champs de fixture dockerfile, git_commit_sha et disable_build_cache. Le mock a été corrigé pour compter les GET dans le journal partagé et produire la réponse post-PATCH à partir du payload PATCH local. #479 valide le correctif offline.
- Revue diff : PR #61 retire des sections de reprise de HANDOFF.md et BLOCKERS.md en plus du workflow manuel. La base est en retard sur main et GitHub indique mergeable=false. Ne pas fusionner ni rebaser à l’aveugle; réconcilier les suppressions de notes, réaligner sans reset et faire une revue propriétaire séparée.
- PR #62, #63 et #65 : OPEN / DRAFT, zéro review, mergeable=false, base antérieure au main courant. PR #64 reste TEST ONLY / OPEN / DRAFT / mergeable=true; CI #480 est encore en cours au point de contrôle. PR #50 reste TEST ONLY / OPEN / DRAFT / mergeable=false. Aucune fusion ou approbation n’a été effectuée.
- CD #418 sur le précédent commit documentaire a terminé SUCCESS avec deploy_required=false; les étapes de secret Coolify, synchronisation, queue, observation et exact-SHA proof étaient toutes SKIPPED. CD #419 sur le HEAD main courant est SKIPPED. Aucun déploiement ni accès Coolify réel.
- Blocage historique credential du CD #323 : Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret. Le statut actuel du secret reste inconnu; aucune valeur n’a été lue.
- État LIVE : pas de preuve fraîche exact-SHA. Le feed Clover 503 du probe #379 et le /terms HTTP 404 du probe #440 sont historiques seulement. Le lecteur web courant ne donne pas de statut HTTP pour /terms. Les pages publiques GET confirment accueil 193 articles, menu 17 catégories/196 produits, order 17 catégories/16 desserts exposés en premier; rewards et cartes-cadeaux en ligne demeurent non activés. Ces pages ne prouvent ni disponibilité Clover ni checkout/paiements.
- Google Drive : connecteur google-drive, status DISABLED_BY_ADMIN, installation_policy NOT_AVAILABLE, installed=false. Synchronisation et read-back impossibles; aucun miroir Drive effectué.
- Aucune commande, aucun paiement, aucun courriel/draft, achat, reset, merge, approbation, workflow_dispatch, lecture de secret, changement DNS, accès/écriture Coolify, mutation Clover ou production.

**Verdict maintenu : NO-GO / NON CERTIFIÉ 100 % LIVE.**


## Cycle 4 — clôture des CI et statut final — 14 décembre 2026

- Main HEAD au départ : 5586cc08e425a63c2b437a23a91074c9f731371e. CI #483 / run 49245053465 sur ce SHA : COMPLETED / SUCCESS, 2/2 jobs (PostgreSQL schema/tenant isolation; build Nitro, TypeScript, lint, tests et safeguards Coolify offline). CI #482 / run 49244631756 sur le HEAD précédent a été CANCELLED lors de la mise à jour qui a déclenché #483.
- CD #421 / run 49245054360 : SKIPPED. CD #423 / run 49245171448 : SUCCESS en mode documentation uniquement; deploy_required=false, credential, synchronisation Coolify, queue, observe et exact-LIVE proof SKIPPED. Aucune mutation ou publication de production.
- PR #61 : OPEN / DRAFT, zéro review, mergeable=false, HEAD bdfd836f5eb27546ac65f075a209596e39174ccf, base 5f0bd97f4b6b603b2661aa01744d3d6efca9bd77. CI #479 / run 49244036881 : SUCCESS 2/2. Le diff supprime néanmoins des sections de reprise dans HANDOFF.md et BLOCKERS.md; il faut préserver/réconcilier ces notes et réaligner la branche sans reset avant toute revue/approbation. Aucun merge ni rebase fait.
- PR #64 : OPEN / DRAFT / TEST ONLY, HEAD bcbb0f066b6634a1555affb75dd641560545d1f1, mergeable=true. CI #484 / run 49245104524 sur ce nouveau HEAD : SUCCESS 2/2. L’ancien run #480 / run 49244169231 sur le précédent HEAD d2de5367d1ddae003625cd9cb3cd45da569fcd63 a échoué au lint Prettier dans src/lib/brand/__tests__/bmbd-mobile-catalog-proof.test.ts (lignes 192–193); la branche a ensuite avancé et le nouveau HEAD est vert. Aucun correctif par ce fil sur cette piste test-only distincte.
- PR #62/#63/#65 restent OPEN / DRAFT, zéro review et mergeable=false; PR #50 reste TEST ONLY / OPEN / DRAFT / mergeable=false. Toutes ces branches sont derrière ou fondées sur des bases antérieures à main; aucune fusion/approbation.
- Le blocage credential historique #323 reste le message exact : Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret. La présence actuelle du secret n’est pas connue; aucune valeur n’a été consultée.
- Les pages publiques GET montrent accueil 193 articles, menu 17 catégories/196 produits, order 17 catégories/16 desserts; rewards et achat/envoi en ligne de cartes-cadeaux non activés. Ces affichages ne prouvent ni Clover live ni checkout/paiement. Clover 503 (#379) et /terms 404 (#440) sont des mesures historiques; la lecture web courante ne fournit pas de statut HTTP actuel pour /terms.
- Google Drive reste DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; aucun connecteur Drive utilisable, aucune synchronisation ni read-back.
- Aucun email/draft, achat, paiement, commande, reset, merge, approbation, dispatch manuel, lecture/écriture de secret, changement DNS, accès ou modification Coolify/Clover/production.

**Verdict final de ce checkpoint : NO-GO / NON CERTIFIÉ 100 % LIVE.**

## Successor checkpoint — BMBD — 2026-12-14 07:41 EST / 12:41:09Z (test run #558; current follow-up checkpoint 07:45 EST)

- Main: `240dcb32b4be4fa8e0647c3677d8e38b7ad3116d`; push CI #490 / `49245846662` SUCCESS. Main commit is documentation-only.
- Fresh TEST-ONLY GET probe: PR #70 head `c1922c6be592ecb75bce9c877906f466b1b2d8e8`, CI #558 / `49288416942` SUCCESS. Both apex/www health 200 but serve `2d547be0f50e200a4da926d0d208ee5696ef772a`, not current main. Mobile API 193/17/18 with online/card/interac false; Clover feed 503; /terms 404; home/menu/order/checkout 200, but titles stale English on menu/order/checkout.
- Deploy workflow runs #491–#506 for the observed SHA are skipped; no deploy or exact-SHA post-deploy proof. Historic real credential gate #323 failed with missing-token message; current secret state unknown, value not read. GitHub connector cannot retrieve Actions secret metadata; no Coolify connector is available.
- Drive: google-drive `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; no sync/read-back.
- Next: preserve fail-closed state; authorized admin provisions app-scoped token; fix Clover auth/inventory and legal gates, verify DB/backup/rollback, then approved manual deployment + exact-SHA apex/www + Clover and /terms proof. Do not send email, purchase, pay, order, reset, sign out, read secrets, merge draft PRs or change another project.
- Certification remaining: 100% of the 100%-LIVE release sign-off; no defensible project-wide weighted percentage exists.

## Successor checkpoint — BMBD Cycle 8 — 14 December 2026

- Current main: 68b7f59bdf41b8c4cdb5832c2600d94b49623c0d (documentation-only); CI #574 pending at last read; deploy runs #509–#516 skipped.
- Fresh PR #70 / CI #558 GET-only proof: apex/www health 200 but old LIVE SHA 2d547be0f50e200a4da926d0d208ee5696ef772a; mobile catalog 193/17/18; online/card/Interac false; Clover 503; /terms 404.
- Clover source diagnosis: public route maps null inventory to 503. The served API returns null if CLOVER_MERCHANT_ID or CLOVER_API_TOKEN/CLOVER_API_KEY is missing, or if any items/modifier_groups/categories read fails, times out or returns invalid data. Public response hides the exact class; no single underlying cause is proven.
- Current main adds sanitized internal failure-event classes, but that code is not deployed. Obtain authorized non-secret readiness-presence flags and sanitized event details, then check Clover with read-only GETs.
- If settings are missing, authorized admin/merchant provisions least-privilege values directly in Coolify. Then use approved controlled release and exact-SHA proof. Keep checkout disabled until PostgreSQL durability, Clover hosted checkout/webhook config and NDG mapping are verified.
- Drive remains DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; no sync/read-back.
- No emails, purchases, payments, orders, sign-outs, resets, secret access, merges, deployments or production mutations were performed.

## BMBD LIVE — reprise successor slot 5/15 — angle A — 2026-12-14

Portée : notes de continuité, dépôt, branches/SHAs, PR, CI/CD, issue P0 et file d'attente. Aucun correctif mobile ou applicatif n'est revendiqué dans cet angle A; ne pas dupliquer la reprise mobile déjà enregistrée dans l'issue #20, commentaire #7699865936 (13:05:57Z), qui suit notamment #73/#74/#75.

### Dix cycles indépendants de lecture seule effectués
1. Reprise des journaux HANDOFF/STATUS/TASK-QUEUE/WORKLOG et repérage des checkpoints antérieurs.
2. Recherche GitHub de marqueurs de claim parallèle « slot 5/15 », « angle A », « BMBD parallel claim » : aucun résultat correspondant.
3. Revalidation du catalogue Google Drive : google-drive = DISABLED_BY_ADMIN, installation_policy=NOT_AVAILABLE, installed=false; aucun connecteur/outillage Drive utilisable, aucun read/write/read-back.
4. Métadonnées du dépôt : takatakca/BMBD.CA public, branche par défaut main, autorisations repo admin/push; main non protégée au contrôle.
5. Lecture du commit parent avant cette note : 187046c6c61ef1856f1e21f04b423d5f8f4ef0e0; message « style(popoulet): format route assertion for Prettier » (2026-12-14T13:27:16Z); un seul fichier touché, src/components/home/__tests__/popoulet-brand-isolation.test.ts.
6. CI sur le SHA main 187046c6c61ef1856f1e21f04b423d5f8f4ef0e0 : « PPPMTL CI » run #612 / 49297102635 COMPLETED/SUCCESS, deux jobs (PostgreSQL/schema/tenant isolation; typecheck/lint/tests/build/safeguards offline).
7. PR/queue : 20 PR ouvertes dans le snapshot; elles sont DRAFT. Issue P0 #20 reste OPEN, 121 commentaires au dernier relevé. Les PR récentes #73/#74/#75 et le commentaire parallèle de l'issue sont conservés sans modification.
8. CI exact-SHA des têtes sélectionnées : #73 head 385f4f534715b2a78adf068943231db2c6054e9f, run #601 failed au lint (1 erreur Prettier); #74 head 933d6223ed6d91504cd8fa5139fde0073873190a, run #603 failed au lint (3 erreurs Prettier); #75 head 2e4ed18bdf00379a38e78824a6fd2074c693f096, run #605 failed au test offline de déploiement (IndexError: list index out of range); #64 head 0623a312192c4ba0d7913e4836495173c5b09032, run #544 failed au test d'interaction mobile (langues English/Spanish et nom accessible du menu); #61 head bdfd836f5eb27546ac65f075a209596e39174ccf, run #479 success 2/2, mais PR non mergeable.
9. Issue #20/commentaire récent, workflow de déploiement, package.json et Releases : workflow déclenché après push CI réussi sur main; root-level Markdown est document-only; package inclut pg et scripts build/lint/test/typecheck; aucune GitHub Release retournée.
10. Recontrôle de la tête main, de la liste PR/issues et du run de déploiement avant écriture; une nouvelle vérification après append est requise à la clôture de ce checkpoint.

### État exact vérifié
- Branche main avant l'append documentaire : 187046c6c61ef1856f1e21f04b423d5f8f4ef0e0. Le checkpoint HANDOFF antérieur mentionnait 240dcb32b4be4fa8e0647c3677d8e38b7ad3116d; cette référence est dépassée.
- CI main #612 vert 2/2 ne signifie pas déploiement.
- CD « Deploy BMBD to Coolify » run #552 / 49297518670 sur le SHA ci-dessus : FAILED au contrôle du credential, message exact : « Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret. » La synchronisation Dockerfile/SOURCE_COMMIT, la queue Coolify et l'observation Coolify sont SKIPPED; la preuve LIVE est également en échec. Aucun déploiement n'est établi. La présence actuelle du secret n'a pas été lue; aucune valeur n'a été consultée.
- Le dernier probe GET-only préexistant consigné au commentaire #7699865936 / run #595 a observé apex/www health 200 mais SHA servi 2d547be0f50e200a4da926d0d208ee5696ef772a, Clover 503, /terms 404 et flags onlineOrdering/card/interac=false. C'est un relevé daté, pas un contrôle LIVE fait par ce checkpoint.
- Drive : une note/commentaire parallèle (#7699865936) disait « Google Drive is reachable in this session ». Le catalogue des plugins recontrôlé dans cette session dit cependant DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false. L'état présent accessible à cet opérateur est donc non connecté/non disponible; aucun sync ou read-back ne peut être revendiqué.
- #73/#74/#75 restent OPEN/DRAFT/non fusionnées/non mergeables au contrôle. #66–#72 sont indiquées superseded dans le commentaire de continuité; ne pas les fusionner en plus des successeurs. #64 demeure TEST ONLY/DRAFT; #61 DRAFT/non mergeable et son historique de suppression de sections HANDOFF/BLOCKERS doit être préservé/revu.
- Aucun GitHub Release visible. Le workflow déclenche le CD après le CI push main; une entrée sous src/ comme le test ci-dessus est classée source change et déclenche le gate de déploiement, contrairement à un append Markdown racine.

### Queue / décisions non présumées
1. Administrateur autorisé : vérifier/provisionner le secret Coolify limité à l'application BMBD si et seulement si Matt/admin le décide; ne jamais lire/écrire sa valeur en notes/chat.
2. Mainteneur/owner : corriger et relancer les CI de #73/#74/#75/#64; réconcilier les bases et relire les diffs; demander revue humaine; aucun merge automatique de Draft.
3. Propriétaire/opérateur autorisé : après autorisation explicite, résoudre Clover feed/options, /terms approuvées, flags checkout, backup/restore/rollback, puis seulement release contrôlée et preuve exact-SHA apex/www. Ne pas tester de commandes/paiements réels.
4. Administrateur d'espace : rendre Google Drive disponible/activable; seulement après cela et connexion autorisée, synchroniser les notes et effectuer un read-back.
5. Matt : décisions d'autorité/release et approbations légales/commerciales demeurent en attente; aucune décision n'est inférée.

Verdict maintenu : NON FINALISÉ / NO-GO / non certifié 100 % LIVE. Aucun email/draft, achat, paiement, commande, reset, logout, secret consulté, merge, review/approval, workflow_dispatch, deployment, migration, DNS/Coolify/Clover/production write ou action hors BMBD effectué. Attribution de continuité : Taktak (textuelle, non cryptographique; aucune approbation Matt affirmée).


## Angle A — vérification finale post-écriture — 2026-12-14
- Commit documentaire précédent confirmé sur main : 9e1e90b95efbb5cb56e93eb10681da634c9f3863, parent 187046c6c61ef1856f1e21f04b423d5f8f4ef0e0; seuls HANDOFF.md, STATUS.md, TASK-QUEUE.md, WORKLOG.md modifiés, additions uniquement (34/10/17/15 lignes, aucune suppression).
- Read-back des quatre fichiers effectué après le commit : contenu angle A et queue présents; blobs : HANDOFF 28f3d30424685b1e78221c1818469b4a89a70a3b; STATUS b4291d2e6517594cfbc51e7d82106eb7c3bf6903; TASK-QUEUE 582ddf83846f8262fec2bb7a09ecfce339add77f; WORKLOG 3e17bd0cb7b59e27c10fe1b93916ebf8c6fb5714.
- Le push CI déclenché par l'append documentaire est run #613 / 49300238535, status queued au moment de la vérification; aucun résultat n'est présumé.
- HEAD main relu à 9e1e90b95efbb5cb56e93eb10681da634c9f3863; 20 PR toujours ouvertes dans le dernier snapshot; issue #20 reste la piste P0 de gouvernance et source du workstream mobile parallèle. Google Drive toujours non disponible dans le catalogue de cette session.
- Cet append de vérification ne modifie pas le code, workflow, production ni Coolify. NON FINALISÉ / NO-GO maintenu.


## Précision de périmètre — supersession des PR mobiles — 2026-12-14
Le commentaire de continuité #7699865936 énumère exactement les PR #66, #68, #69, #70, #71 et #72 comme « superseded ». Il n'inclut pas la PR #67; ne pas la regrouper avec cette liste sans autre preuve. Cette précision prévaut sur toute formulation abrégée « #66–#72 » dans les entrées précédentes.

 
## Successor checkpoint — Cycle 9 / angle B public audit — 14 December 2026
- Detailed evidence: `PUBLIC-AUDIT-ANGLE-B-2026-12-14.md` (ten read-only cycles; routes, links, canonical/robots/sitemap source, metadata, security, accessibility, performance, mobile/content consistency, prioritized queue).
- Application main at audit start: `187046c6c61ef1856f1e21f04b423d5f8f4ef0e0`. Main CI #612 / `49297102635`: SUCCESS 2/2. Deploy #552 / `49297518670`: FAILURE; exact gate: `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.`
- Read-only health check in #552: `bmbd.ca/healthz` returned status ok/service bmbd but served old `2d547be0f50e200a4da926d0d208ee5696ef772a`, not the audited main SHA. No deploy/Coolify call was made. Exact-SHA LIVE certification remains blocked.
- Parallel angle A owns Draft PRs #73 (mobile metadata), #74 (mobile accessibility/usability) and #75 (exact-SHA probe). All remain untouched; no duplication.
- B findings: menu/order and several informational page titles remain English while rendered copy is French; source sitemap omits /offers, /rewards, /faq, /help; helper sets CSP frame-ancestors, XFO, nosniff, Referrer-Policy and no-store rules but no HSTS/Permissions-Policy in application helper (edge headers unverified); real CWV and assistive-technology audits not performed.
- Public content flags for owner review: 193 home vs 196 menu count; BMBD Direct CTA vs checkout fail-closed/phone ordering; Uber Eats listing's hours/address/availability differ from site data; legal address 5837 vs Saint-Léonard location 5839; /support/ stale crawler result vs current /support link. See report for exact URLs and careful qualifications.
- Google Drive connector remains `DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`; no Drive read/write/read-back. No email, order, payment, reset, secret access, production mutation, Coolify action, deploy or restart.
- Verdict: NON FINALISÉ / NO-GO 100% LIVE. Continue with angle-B queue in the audit report after authorized owner confirmation and after angle-A PR scope is resolved.


## Cycle 10 / angle C — rapport canonique et reprise — 14 décembre 2026
- Claim déjà enregistré sans doublon dans PUBLIC-AUDIT-ANGLE-C-2026-12-14.md (20 cycles indépendants + seconde passe); cette note est un pointeur de continuité, pas un second claim.
- Main avant ce rattachement : 4a721eb8e683ec62bc5b5e6798c9f414d70c51fb. Le rapport a été créé sur c4d6434ab4f6230b24484f59809563aef453a1fc puis sa seconde passe consignée par 4a721eb8e683ec62bc5b5e6798c9f414d70c51fb.
- CI #624 / run 49302663458 sur 4a721eb8e683ec62bc5b5e6798c9f414d70c51fb : SUCCESS 2/2. CD #564 / run 49302846771 : SUCCESS documentaire seulement; credential, sync, queue, observe et preuve LIVE SKIPPED. Aucun déploiement.
- Issue #20 reste OPEN, 122 commentaires. PR #73/#74/#75 restent OPEN/DRAFT, sans review; PR #75 TEST ONLY / DO NOT MERGE OR DEPLOY. Aucun PR ni issue modifié.
- Google Drive reste DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; aucune sync ni read-back.
- Voir le rapport canonique pour les SHAs, PR, logs exacts, public routes, sécurité, SEO, accessibilité, performance, limitations, risques et queue. NON FINALISÉ / NO-GO.

## Cycle 11 — BMBD Deployment Recovery — 14 décembre 2026, 12 h 46 HNE

- Point de reprise : main `2059c6b8a72dd0c1f003ff5d9be387d151b6735f`, commit documentaire uniquement; CI #625 vert 2/2. Le CD #565 est « success » seulement parce que les étapes deploy sont SKIPPED pour docs-only. Le CD #567 est SKIPPED. Ne pas rapporter ces runs comme déploiement.
- Dernière lecture LIVE encore disponible : #558 / 49288416942, 12:41:09Z (14 déc.) : SHA servi ancien `2d547be0f50e200a4da926d0d208ee5696ef772a`; health 200; Clover 503; mobile 193/17/18, online/card/interac=false; /terms 404. Aucun nouveau GET n'a pu être exécuté depuis cette session (DNS local non résolu/lecteur web inaccessible); une nouvelle mesure doit être faite depuis un runner réseau autorisé.
- Main a un logger Clover assaini par ressource, non prouvé en production. L'étape suivante est la lecture autorisée des indicateurs de présence non secrets et des événements internes après déploiement; ne jamais révéler token/merchant id.
- Déblocages requis : administrateur autorisé décide et configure lui-même credential Coolify app-scoped; opérateur Clover/merchant diagnostique seulement par GET les ressources items, modifier_groups et categories; propriétaire/juridique approuve textes FR/EN et conformité; ops prouve PostgreSQL, backups/restore et rollback; ensuite release autorisée, exact-SHA GET health et Clover HTTP 200 + parité sur apex/www, /terms, pages/assets, flags checkout.
- Drive reste `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; administrateur d'espace doit rétablir disponibilité avant toute sync/read-back.
- Ne pas merger #61 (Draft, mergeable=false/dirty) ni #70 (TEST ONLY / DO NOT MERGE OR DEPLOY). Pas de release implicite, aucune approbation de Matt supposée.

## Cycle 12 — BMBD Deployment Recovery — 14 décembre 2026 — reprise suivante

- HEAD main unchanged at `35e7f804fb8f10fd8271e2eb3aa48ba8f6c395b0`. Latest CI #632 is pending and #631 is still in progress/partially cancelled; #568–#570 deployments are skipped (docs-only). Do not report a deployment.
- Public endpoints could not be fetched again through the current Web reader; its errors are not HTTP results. Last usable production probe is still the historical GET-only #558 recorded in Cycle 11.
- Issue #20 OPEN / 123 comments. PR #61 and #70 are still Draft; do not merge or dispatch. PR #73–#75 remain Draft, and PR #76/#77 are separate Po Poulet/O'Crêpe scope.
- No Coolify connector/API or account connection is available; do not route production to a different hosting provider. Admin-only secret configuration remains blocked and secret state unknown.
- Google Drive still disabled by admin. Admin must restore connector availability before any Drive sync/read-back.
- Continue only with authorized, non-secret readiness/event inspection and read-only Clover checks when a legitimate access route is supplied. Keep checkout fail-closed until Clover, legal, durable DB, backup/restore/rollback and exact-SHA proof are met.

## Cycle 12 — précision des preuves — 14 décembre 2026

- Newest usable production evidence is PR #75 CI #605 / [49292687608](https://github.com/takatakca/BMBD.CA/actions/runs/49292687608) at `2026-12-14T13:12:06Z`: apex/www health 200, served SHA old `2d547be0f50e200a4da926d0d208ee5696ef772a`; catalogue 193 items / 17 categories / 18 brands; checkout flags false; Clover 503; /terms 404; menu/order/checkout titles EN. No fresher GET possible from this session.
- 193 vs 196 is not a missing-product issue: source test contract confirms 193 Clover-linked available items plus 3 phone-only takeout promos = 196 menu entries.
- CI #633 success 2/2, but CD #573 is documentary-only and skips all production steps. No deployment.
- PR #75 offline guard test marker corrected (two references) on Draft test branch at commit `5a8827ecd819408e525b3b9b4b250f358a8457ed`; not merged/deployed. Fresh CI for that head is not yet visible.
- Remaining P0 gates: authorized Coolify credential and release, Clover readiness + HTTP 200/parity, approved legal terms, durable DB/backup/rollback and exact-SHA GET proof. Drive remains disabled by admin.

## Cycle 13 — fleet supervisor / deployment recovery — 14 décembre 2026, 17 h 48 HNE

- Relu les dernières sections de HANDOFF, STATUS, BLOCKERS, TASK-QUEUE, WORKLOG et NOTES sur GitHub avant toute action. Revalidation Drive : Google Drive `DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`; aucun outil Drive n'est exposé et aucune note Drive n'a pu être lue/écrite.
- Main confirmé : `3078b9a5675c6e3d44b508593b9dbc1ead813792`. CI #634 / [49354316424](https://github.com/takatakca/BMBD.CA/actions/runs/49354316424) SUCCESS 2/2. CD #574 / [49354469827](https://github.com/takatakca/BMBD.CA/actions/runs/49354469827) SUCCESS documentaire seulement; le contrôle du credential, la synchronisation, la mise en file, l'observation Coolify et la preuve LIVE sont tous SKIPPED. Aucun déploiement.
- État PR : #61 OPEN/DRAFT, aucun HEAD récent (dernier CI exposé #402 run 49244036881 SUCCESS 2/2); #70 OPEN/DRAFT, CI #558 run 49288416942 SUCCESS 2/2 mais branche test ancienne; #75 OPEN/DRAFT, HEAD `5a8827ecd819408e525b3b9b4b250f358a8457ed`, `mergeable=false / dirty`, base `ed1680abb5649f3ac9a0ca603cfd5cd0df15045e`. Les check-runs du HEAD 5a8827ec sont à zéro; aucun nouveau CI de PR n'apparaît après le correctif. Ne fusionner aucun PR.
- **Sonde publique fraîche GET-only** : relance du seul job de la PR #75 run #605 / [49292687608](https://github.com/takatakca/BMBD.CA/actions/runs/49292687608), tentative 2, job qualité 152092578236, observation `2026-12-14T22:50:25.7768600Z` (17:50:25 HNE). Apex + www identiques : `/healthz` 200, status ok/service bmbd, SHA servi `2d547be0f50e200a4da926d0d208ee5696ef772a`; mobile catalog 200, 193 items / 17 categories / 18 brands; checkout onlineOrdering/card/interac false; Clover feed 503 `Live Clover menu unavailable`; /terms 404; /, /menu, /order, /checkout 200 avec `lang=fr-CA`; titres SSR /menu, /order et /checkout en anglais. La sonde GET test elle-même est SUCCESS.
- La relance complète du job quality est FAILURE après la sonde, à deux assertions obsolètes dans `scripts/test_bmbd_deploy.py` sur l'ancien SHA `2e4ed18bdf00379a38e78824a6fd2074c693f096`: elles attendent le marqueur `Prove exact LIVE SHA, BMBD pages, assets and Clover inventory` plutôt que le libellé courant `Prove exact LIVE SHA, BMBD + Po Poulet pages, assets and Clover inventory`. Les deux références ont été corrigées sur la tête actuelle #75 `5a8827ec...`, mais GitHub n'a pas publié de nouvelle exécution CI pour ce head. PostgreSQL job de la tentative 2 SUCCESS.
- Diagnostic Coolify autorisé impossible : aucune action/connecteur/API Coolify n'est exposé. Le dernier message d'erreur d'exécution observé en CD #552 / [49297518670](https://github.com/takatakca/BMBD.CA/actions/runs/49297518670) reste exactement : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Le CD #574 saute le contrôle car doc-only; l'état du secret actuel est donc inconnu. Aucune valeur secrète n'a été lue.
- Diagnostic Clover interne impossible : aucune action/connecteur Clover ni accès autorisé aux événements/readiness internes n'est exposé. La preuve publique confirme 503, sans cause racine particulière prouvée.
- Issue #20 toujours OPEN, 124 commentaires; aucun nouveau feu vert Matt / propriétaire marchand / légal identifié dans les derniers éléments consultés. Les commentaires les plus récents visibles concernent des sujets O'Crêpe, pas une autorisation BMBD.
- Aucun merge, déploiement, activation checkout, ordre, paiement, achat, reset, déconnexion, email, envoi externe, DNS/Coolify/Clover/DB write ou accès secret.

**Verdict : NON FINALISÉ / NO-GO / 100 % LIVE non certifié.**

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

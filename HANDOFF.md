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

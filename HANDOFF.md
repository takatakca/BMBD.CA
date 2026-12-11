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

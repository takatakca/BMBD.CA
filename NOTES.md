# BMBD.CA — notes de continuité et reprise

## Rapprochement de l’inventaire Clover du 10 décembre 2026

Le flux public du marchand partagé, généré à 17 h 37 HNE et lu via la source documentée dans `scripts/clover/snapshot.ts`, contient les 19 articles. Nom, prix magasin, catégorie et disponibilité ont été contrôlés pour chacun. Les 176 autres entrées communes, les 18 catégories et les 226 groupes de modificateurs correspondent à l’instantané précédent. Les deux références retirées restent indisponibles.

| Article du catalogue BMBD | Identifiant Clover | Prix magasin |
|---|---|---:|
| Sous-marin Pepperoni — 14" | MA94T8HJVCM40 | 16,00 $ |
| Sous-marin Shawarma — 14" | CH90NGA9NDR7W | 17,50 $ |
| Sous-marin Shish Taouk — 14" | 1K48X4WH0KPB0 | 17,50 $ |
| Sous-marin Steak — 14" | QFCRG1Q716GVR | 16,75 $ |
| Sous-marin Poulet — 14" | 55JQW3ETTZRHW | 16,75 $ |
| Sous-marin Gyros — 14" | XATXFN638RDTT | 16,75 $ |
| Sous-marin Tacos — 14" | F2P3J8SMZ6B2A | 16,75 $ |
| Sous-marin Végétarienne — 14" | BXFGTD1EFK3XC | 16,00 $ |
| Brochette de Poulet | A2NDPMHHJ1HXG | 5,00 $ |
| Brochette de Porc | KWV4YK19EB2SP | 5,00 $ |
| Gâteau entier — au choix | S0FPE1V152D96 | 58,95 $ |
| Cheesecake entier — au choix | 2AGCM8TRCJ4H2 | 60,00 $ |
| Sauce extra | 035CF7FXSVT8M | 1,50 $ |
| Extra garniture — salades | NCE8SSAC7AZPM | 3,50 $ |
| Extra sauce — burgers | 417DVN1P6BRQ0 | 1,00 $ |
| Extra pizza — Fromage | QSDKK3V7G0QVM | 3,99 $ |
| Extra pizza — Garniture | HPQVSR4FMTAYT | 2,00 $ |
| Extra pizza — Viande | RFM3JDQDXNE56 | 3,99 $ |
| Substitution — petite poutine | 0R7QXJAEN3YBE | 4,00 $ |

Cette révision associe 192 des 195 articles affichés. Les trois promotions emporter restent téléphoniques et les trois bols restent hors du menu en ligne. Le maître garde ses 198 entrées. Aucun article créé dans le marchand et aucune transaction. La lecture publique sur BMBD répondait HTTP 503 pendant cette vérification. Le fonctionnement de la caisse BMBD dépend du rétablissement de cet accès et du déploiement de la révision.


**Dernière consolidation : 2026-12-10.** Source de vérité du code : `takatakca/BMBD.CA`, branche `main`, HEAD `31fbf9e35db0e3be0f92167be3f3adf8b5cdded8`.

## État actuel
Le projet est **partiellement finalisé, mais pas certifié 100 % LIVE**. Les PR applicatives #3, #5, #6 et #7 sont fusionnées; la PR #4 a maintenant été fusionnée au commit `31fbf9e` et apporte le logo officiel et ses icônes. La CI de la PR logo a réussi; le run CI déclenché après fusion sur le nouveau HEAD (`48661079192`) était encore `queued` au dernier contrôle.

La version publique répond, mais sa page menu affiche encore le titre hérité « The full PPP menu » et d'autres références PPP. Le code `main` indique « The full BMBD menu » et `service: "bmbd"` pour le healthcheck. Aucun contrôle fiable du commit servi ni redéploiement n'a été possible faute d'accès Coolify/DNS.

## Notes de continuité
- [HANDOFF.md](HANDOFF.md) — reprise opérateur et procédure de vérification.
- [STATUS.md](STATUS.md) — statut consolidé et preuves.
- [TASK-QUEUE.md](TASK-QUEUE.md) — tâches classées, bloqueurs et critères de fermeture.
- [WORKLOG.md](WORKLOG.md) — journal chronologique des actions/SHAs/tests.
- [BLOCKERS.md](BLOCKERS.md) — décisions métier, prix/IDs attendus, historique et bloqueurs détaillés.
- [COMPETITOR.md](COMPETITOR.md) — analyse concurrente existante.

## Garde-fous
Aucun achat, aucun paiement, aucune commande réelle ni soumission de commande de production. Ne pas réutiliser l'ancien logo « BMBD 24/7 ». Ne pas créer de faux IDs Clover. Ne pas déclarer le projet terminé, envoyer l'avis « TERMINÉ — BMBD » ou annoncer le déploiement tant que le site live ne sert pas un commit connu et que les tâches externes P0/P1 ne sont pas closes.

Signé : Taktak — 2026-12-10.


## Addendum CI et accès — 2026-12-10
Le run main post-fusion `48661079192` (#31), pour le commit applicatif/logo `31fbf9e35db0e3be0f92167be3f3adf8b5cdded8`, est terminé avec succès. Les deux jobs sont verts : build Nitro, typecheck, lint, tests applicatifs, migrations et tests PostgreSQL/isolement.
Le précédent commit documentaire `1027f332360b2469e5b2a6412984cbde930aba2a` a créé les quatre notes de continuité et actualisé NOTES/BLOCKERS. Le présent addendum met à jour le constat CI.
Google Drive est présent dans le répertoire de plugins mais désactivé par l'administrateur (`DISABLED_BY_ADMIN`, `NOT_AVAILABLE`). Aucun connecteur Clover ni Coolify pertinent n'a été trouvé; aucune connexion ne peut être déclenchée depuis cette session.


## Reprise continue — après fusion Clover #12, 2026-12-10
- PR #12 est fusionnée dans main au commit `5088670396331d7d490f22afbbef797b4cb135bf`. Le run PR #45 `48665227586` sur sa tête `a25c9e8d7d0971377539c5efc93bb5c9dc15854d` a terminé avec succès sur les deux jobs (build/typecheck/lint/tests et PostgreSQL). La fusion raccorde les 19 IDs Clover déjà présents; aucune création d'article ni transaction n'a eu lieu.
- PR #13 runbooks est fusionnée au commit `4ba84bd084874e4f72aa75dd24c77fc57cde9bf6`. Runbooks publiés: LIVE-VERIFICATION-2026-12-10.md, COOLIFY-RUNBOOK.md, CLOVER-EXECUTION-PACK.md, LOI25-PREASSESSMENT.md. WORKLOG/COOLIFY-RUNBOOK ajoutent le diagnostic interne read-only /admin/integrations et les causes codées du 503 Clover.
- HEAD main applicatif actuel: `5088670396331d7d490f22afbbef797b4cb135bf`. Le workflow post-merge main #50 `48667445724` est encore `pending` au dernier contrôle; ne pas annoncer sa CI verte.
- Lecture publique réessayée: bmbd.ca répond, mais garde le titre « Pizza, Chicken & Poutine in NDG », des labels PPP, « PPP Pizzeria » et « PPP Direct ». /menu sert H1 « The full PPP menu », 17 catégories et 173 produits. /healthz, www, API Clover, assets logo, privacy et data-deletion n'ont pas été obtenus. curl échoue par résolution DNS dans cet environnement.
- Aucun accès Coolify, aucune correction de DNS/Redis, aucun déploiement ni test checkout pré-paiement. La production n'est pas certifiée LIVE. Email TERMINÉ non envoyé.


## CD automatique — résultat vérifié du 10 décembre 2026
- CI main #71 / run `48670409149` pour SHA `8e3c31929ba248f1aed53be673cdda7d7a6fc236`: completed/success, les deux jobs qualité et PostgreSQL verts.
- Workflow `Deploy BMBD to Coolify` #1 / run `48670622404` a été déclenché automatiquement pour le même SHA. La vérification de la tête CI a réussi; `Check Coolify deployment credential` a échoué, car `BMBD_COOLIFY_API_TOKEN` et `COOLIFY_TOKEN` étaient tous deux absents/vides. Les étapes synchronisation Dockerfile, POST de déploiement, observation et preuve LIVE ont été ignorées. **Aucun appel d'API Coolify, aucune mise à jour de configuration et aucun déploiement n'ont eu lieu.**
- Action requise d'un administrateur : ajouter le secret GitHub Actions de dépôt `BMBD_COOLIFY_API_TOKEN`, avec un jeton Coolify autorisé sur la seule app BMBD `td7hwku7bjyfq5gb82fotapc`; ne jamais coller sa valeur dans un commentaire ou un fichier. Puis relancer le workflow sur le SHA main courant.
- Les variables Clover runtime restent indépendantes : `CLOVER_MERCHANT_ID`, `CLOVER_API_TOKEN` (ou `CLOVER_API_KEY`) et `CLOVER_ENV`; l'API publique renvoie 503 si un paramètre manque ou si une des trois lectures Clover échoue.
- L'email final reste NON ENVOYÉ; la production n'est pas certifiée.


## Vérification BMBD reprise — 10 décembre 2026, contrôle tardif
- Main SHA au contrôle : `1b3346809c1d47fd510c5dcf8426c4ec381f2131`; CI main run #73 `48670950255` completed/success, deux jobs.
- Nouvelle tentative CD #3 `48671193864`, attempt 2, après relance du seul job échoué : SHA check success, échec de credentials avec `Missing BMBD_COOLIFY_API_TOKEN or COOLIFY_TOKEN repository secret.` Aucun PATCH/POST Coolify, aucun rebuild; les étapes de déploiement et de preuve LIVE ont été skipped. Le secret reste indisponible au moment de ce recheck.
- Lecture publique du jour : /menu renvoie le titre « Full menu | Bin Molle & Bin Dure Montréal », H1 « The full BMBD menu », 17 catégories et **195 produits**. La section « Pickup offers by phone » affiche trois offres (16,99 $, 40,99 $, 59,99 $), appel (450) 999-4999, sans bouton Add sur ces trois offres. Les 14" et extras nouvellement mappés apparaissent dans le menu.
- Accueil bmbd.ca récupéré : H1 BMBD et deux adresses correctes; le titre HTML reste « Bin Molle & Bin Dure | Pizza, Chicken & Poutine in NDG ». La section « Same kitchen, more restaurants » liste PPP Pizzeria (à distinguer du titre SEO résiduel); le footer affiche maintenant BMBD Direct. Des labels « PPP » restent accolés à des images dans l'extraction web, à revalider après déploiement.
- www.bmbd.ca/ et www.bmbd.ca/menu sont inaccessibles au lecteur web; /healthz sur les deux domaines, /api/public/clover-menu, logo PNG et pages privacy/data-deletion restent également inaccessibles. Curl local ne résout ni bmbd.ca ni www.bmbd.ca. Donc pas de preuve TLS/health/SHA ni du feed Clover.
- Google Drive connector recontrôlé par Plugin Management : `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`. Aucun miroir Drive ne peut être écrit/révisé via les outils disponibles. GitHub notes restent la source de continuité accessible.
- **Verdict : NON CERTIFIÉ LIVE.** Aucun achat, paiement, commande ou transaction. Courriel TERMINÉ non envoyé.


## Reprise continue après PR #21/#22 — 10 décembre 2026
- PR #21 fusionnée au commit `83d75c9c3c11110946e5f688d489b79accfa09a0`: Dockerfile Coolify envoyé en base64, variable SOURCE_COMMIT créée seulement après 404 qui confirme exactement "Environment variable not found", meilleure preuve du lien Clover, du checkout et du menu dans une langue cohérente.
- PR #22 fusionnée au commit `07b4a1ed5734292c62ed9177c6bc07f37d6f6e13`: le test offline `python3 scripts/test_bmbd_deploy.py` est maintenant exécuté dans la CI générale. Le run PR #77 `48673599065` a réussi sur les deux jobs; le run main #78 `48673762520` a réussi sur les deux jobs et a réellement exécuté le test offline.
- CD run #8 `48673968053` pour le SHA exact `07b4a1e`: contrôle SHA réussi, échec au contrôle credentials : `Missing BMBD_COOLIFY_API_TOKEN or COOLIFY_TOKEN repository secret.` Les étapes de synchronisation Coolify, POST deploy, observation et preuve LIVE ont toutes été skipped. Aucun appel Coolify, aucun rebuild, aucun changement de configuration, aucune publication.
- Action d'administrateur toujours requise : ajouter le repository Actions secret `BMBD_COOLIFY_API_TOKEN` avec un token Coolify autorisé à la seule app `td7hwku7bjyfq5gb82fotapc`, puis rerun le workflow. Ne jamais écrire la valeur du secret dans les notes ou le chat.
- Lecture publique : bmbd.ca/menu répond avec 17 catégories, 195 produits et H1 BMBD; trois offres téléphone 16,99 $, 40,99 $, 59,99 $, appel (450) 999-4999, séparées du panier. Accueil bmbd.ca répond, H1/adresses BMBD, mais le title reste `Pizza, Chicken & Poutine in NDG`, les images sont exposées avec alt `PPP`, et le footer public affiche `PPP Direct`; le bloc groupe liste aussi PPP Pizzeria comme marque sœur. La source main actuelle produit BMBD Direct et SEO desserts, ce qui indique encore une production/cache non aligné.
- www root/menu, /healthz sur les deux domaines, /api/public/clover-menu, logo PNG et pages privacy/data-deletion non accessibles au lecteur. Curl direct échoue en résolution DNS dans ce runtime. Aucune preuve de SHA servi, de feed Clover live ou de TLS www.
- Google Drive connector reste `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune synchronisation Drive réalisable ici. Les notes GitHub de continuité sont à jour.
- Verdict toujours NON CERTIFIÉ LIVE. Aucun achat, paiement, création Clover, commande ou transaction. Courriel TERMINÉ non envoyé.


## Reprise vérifiée — 11 décembre 2026, 10 h 36 HNE

- Main = `f64026f247b3b754ba35ab0286882b29e48d809e`; le code applicatif confirmé en production est `0a6e474638ca4d4496ffa8e75adc63cdca684f20` (seul BLOCKERS.md diffère entre ce code et main, PR #37 documentaire).
- CI main run `48813556669` (#190) : les deux jobs terminés avec succès.
- PR #23 et #25 sont fusionnées. PR #34 (scheduler désactivé par défaut) et #36 (CI de test uniquement, explicitement sans merge ni déploiement) restent des brouillons et ne doivent pas être fusionnées sans les validations/autorisation du propriétaire. PR #38 documente les bloqueurs; vérification CI #191 verte sur son HEAD `95b4569` avant cet addendum.
- Live : le lecteur web a relu l'accueil et le menu; celui-ci affiche 17 catégories / 195 produits. Le relevé curl/Chromium 10 h 30 de BLOCKERS.md est la preuve en place pour les healthchecks et les 66 URL. L'accès de mon lecteur web à `/healthz`, aux deux API et à `/terms` a échoué comme lecture, sans constituer un statut HTTP.
- Reste : CD sans `BMBD_COOLIFY_API_TOKEN`; variables Clover / Hosted Checkout / webhook / DB / secret d'accès commande non provisionnées ou non validées; feed public 503 et checkout carte direct désactivé; Loi 25 et conditions FR/EN non approuvées; décision de Matt sur les mentions de succursale des autres marques.
- Google Drive est `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, non installé. Aucune synchronisation Drive. Aucun achat, paiement, commande, changement DNS/Coolify/Clover ou courriel final.


## Blocage CD et test scheduler — 11 décembre 2026, 10 h 42 HNE

Le run CD #120 48813704298 a validé la tête CI mais s'est arrêté avant toute API Coolify, faute des trois secrets candidats BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN ou COOLIFY_API_TOKEN. Sa preuve publique a échoué car /healthz sert le code applicatif 0a6e474 alors que main f64026f est un commit documentaire; ce n'est pas une panne, mais le workflow ne distingue pas encore une modification documentation-only. CD #121/#122 skipped. PR #34 reste ouverte car son test « does not retry a physical print with an uncertain response » échoue (expected undefined to be false); ne jamais affaiblir la protection de non-réimpression. PR #36 test-only est vert mais DRAFT et explicitement no-merge/no-deploy. Actions et responsables exacts dans BLOCKERS.md.


## Actualisation PR scheduler — 11 décembre 2026, 10 h 52 HNE

Le test rouge historique de PR #34 a été corrigé sur la branche canonique avec la seule modification du sélecteur de requête dans le test. CI #203 48818108427 sur HEAD 99fefeb est green 2/2; toutes les assertions de non-réimpression restent. Le scheduler reste non activé et PR #34 DRAFT, car les identifiants du master marchand, local_vendor_id, tenant PostgreSQL, enregistrement source_merchants, clé BMBD read-only, configuration prod et migrations 0001-0003 autorisées restent à fournir. La base de PR #34 (a0d25e9) et la base de PR #36 (0a6e474) sont en retard sur main; ne pas fusionner avant réalignement, revue et autorisation Matt. PR #36 CI #188 green 2/2, mais no-merge/no-deploy reste la règle.


## Recontrôle du 11 décembre 2026 — 10 h 56 HNE

- #40 fusionné 77bbc3647cd668527dcae7837ba222630a814451. Sa CI #208 48818992546 est 2/2 verte; elle vérifie les chemins Markdown imbriqués (docs/guide.md et src/content/terms.md) comme nécessitant déploiement strict, alors que seuls Markdown racine restent docs-only. CI main push #209 48819182773 pending à la dernière lecture.
- CD #137 48819195234 skipped est le workflow_run du CI PR #40, pas du main push; ne le signaler ni comme échec ni comme confirmation de production. Le CD déclenché par le CI main #209 doit être revu après son achèvement.
- PR34 canonical HEAD 99fefeb CI #203 48818108427 success 2/2, test selector only; PR remains draft, base outdated and owner identifiers/config/migration authorizations missing. PR36 remains draft, no merge/deploy, CI #188 green 2/2, integration base outdated.
- Main application code still 0a6e474; root/menu public today readable. Homepage exposes Get our offers / Subscribe despite no clear code-path mapping (StayInTheLoop mounted on /connect only), so it remains an anomaly to identify, not a safe blind deletion. /menu lists 17 categories / 195 products.
- Current web reader can't open /healthz, /api/public/clover-menu, /api/mobile/v1/catalog or /terms. Earlier independent direct probe in BLOCKERS remains explicit: health 0a6e474, Clover API 503, terms 404. Do not infer new status from web-reader errors.
- Google Drive rechecked DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false, not synced. No email, order, print, purchase or payment.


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

### Rappel de clôture
Les 19 références Clover déjà connues/mappées ne doivent pas être recréées; la preuve LIVE de leur disponibilité actuelle reste à refaire après déploiement. Le courrier de clôture mentionné dans des notes historiques n’est pas autorisé par la présente reprise et reste non envoyé.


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

### Rappel de continuité
Les 19 identifiants Clover déjà cartographiés ne doivent pas être recréés. La page publique compte toujours 195 produits, tandis que la page d’accueil annonce 192 articles commandables; le flux d’inventaire direct reste à confirmer après déploiement.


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



## Reprise de contrôle — 11 décembre 2026, 13 h 01 HNE (18 h 01 UTC)

- Main vérifié en lecture seule avant cette note : `98dcc600fb0d3c139d7d90b59772a395c1284f04`; CI main #235 / run `48840467503` : completed/success, 2/2 jobs. Le dernier SHA applicatif fusionné reste `007932617ff5f6e41cd911555f3f80ed35316796`; les commits depuis sont documentaires.
- PR #42 : OPEN / DRAFT / non fusionnée, head `98f6cdd6004dc4ae64de79a7679371ab603afc91`, base `98dcc600fb0d3c139d7d90b59772a395c1284f04`, comparaison GitHub ahead 33 / behind 0 / mergeable. Reviews : 0. CI #236 / run `48840566024` sur ce head : completed/success, 2/2 (TypeScript, lint, tests, build Nitro, PostgreSQL/tenant isolation et gardes Coolify offline). Il reste interdit de sortir de Draft ou de fusionner sans revue/décision propriétaire.
- CD #165 / run `48840592612` : succès uniquement parce que l’étape documentation-only a été enregistrée; vérification credentials, sync Coolify, queue deployment, observation et preuve LIVE étaient SKIPPED. CD #166 / run `48840708833` : skipped. Aucun déploiement applicatif.
- Dernier CD applicatif vérifié #156 / run `48830291973` : échec au contrôle du secret requis; log exact indique l’absence des secrets candidats `BMBD_COOLIFY_API_TOKEN`, `COOLIFY_TOKEN` ou `COOLIFY_API_TOKEN`. Son healthcheck lisait le SHA `f5b7aa2a20bdf1d4bd7cbca76e446d80810a8580`, pas le SHA applicatif attendu `007932617ff5f6e41cd911555f3f80ed35316796`. Le LIVE exact-SHA n’est donc pas certifié.
- Relecture publique du jour : accueil `bmbd.ca` affiche 192 articles; `/menu` affiche 17 catégories / 195 produits. Les récompenses restent en préparation et l’achat web de cartes-cadeaux indisponible. Les chemins `/healthz`, `/api/public/clover-menu`, `/terms` et Place Afrique ne sont pas lisibles par l’outil actuel; aucune réponse HTTP fraîche ni Clover 200 ne peut être affirmé. L’échec de lecture n’est pas un HTTP 404/503.
- Google Drive recontrôlé : `DISABLED_BY_ADMIN`, policy `NOT_AVAILABLE`, `installed=false`. **Non synchronisé**; seule la note GitHub est mise à jour.
- Actions exactes : administrateur GitHub ajoute le secret Actions repository `BMBD_COOLIFY_API_TOKEN` avec token Coolify limité à l’application BMBD `td7hwku7bjyfq5gb82fotapc` (valeur jamais dans chat/notes); opérateur vérifie variables Clover/DB et migrations sans migrer en LIVE sans fenêtre approuvée; opérateur release prouve healthz HTTP 200 exact-SHA apex + www, assets, Clover feed 200 et inventaire après autorisation; propriétaire/mainteneur relit #42 et décide explicitement de sortir Draft; Matt fournit provisioning sécurisé #34; propriétaires valident les pièces Loi 25/EFVP/conditions FR-EN; admin réactive Drive avant miroir.

**Verdict : BMBD n’est pas certifié 100 % LIVE.** Aucun mail, brouillon, review/approbation, partage de données personnelles, secret lu/divulgué, déploiement applicatif, changement Coolify/DNS/Clover, migration, commande, impression, achat ou paiement n’a été effectué.


## Recontrôle public Place Afrique / état BMBD — 11 décembre 2026, 18 h 12 UTC

### Main / PR #42 / CI-CD BMBD
- main au début de ce checkpoint : c750af5742ebaf98b03e5cdb844414ac7ade6d36, commit docs(bmbd): refresh current PR42 CI and release blockers. La comparaison du SHA applicatif 007932617ff5f6e41cd911555f3f80ed35316796 à ce main donne 7 commits d'avance, avec uniquement les six fichiers Markdown NOTES.md, BLOCKERS.md, STATUS.md, WORKLOG.md, TASK-QUEUE.md, HANDOFF.md modifiés. Le dernier code applicatif main reste 007932617ff5f6e41cd911555f3f80ed35316796.
- CI main #239 / run 48844081138 sur c750af5 : completed/success, 2/2 jobs. CI PR #42 #240 / run 48844707109 sur 9fb0d7e3291d2664db59c151d3e1b0f8975b825b : completed/success, 2/2 jobs.
- PR #42 : OPEN / DRAFT / non fusionnée, head 9fb0d7e3291d2664db59c151d3e1b0f8975b825b, base c750af5742ebaf98b03e5cdb844414ac7ade6d36, compare 35 ahead / 0 behind, mergeable=true, aucune review. Le propriétaire/mainteneur doit relire et donner une review/décision métier avant sortie de Draft ou merge.
- CD #169 / run 48844221573 : completed/success uniquement pour la branche documentation-only; credential, sync Coolify, queue deploy, observe et exact-LIVE proof SKIPPED. CD #170 / run 48844830443 : skipped. Aucun déploiement applicatif.
- Le dernier CD applicatif encore pertinent #156 / run 48830291973 a échoué à son contrôle d'identifiant avec le message Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret. Son healthcheck apex historique lisait f5b7aa2a20bdf1d4bd7cbca76e446d80810a8580, non 007932617ff5f6e41cd911555f3f80ed35316796. Le secret n'a pas été relu directement; les derniers CD documentaires sautent cette étape. L'admin doit confirmer/configurer un token app-scoped, sans le copier au chat.

### Preuve publique — Place Afrique (read-only, workflow CI #46)
- Dépôt takatakca/PLACEDAFRIQUE.CA, PR #1 OPEN/DRAFT/non fusionnée, HEAD 7fe112c95bc1e44696b473f8127886911b82c27f, CI #46 / run 48844390072 completed/success, 3/3 jobs. Cette PR de site Place Afrique reste un brouillon distinct; sa CI est une observation GET-only, pas un déploiement.
- Dans le job navigateur read-only de run #46, à 2026-12-11T18:12:52Z, DNS placeafrique.on2go.ca = 209.145.49.63; GET /, /menu, /order, /robots.txt, /sitemap.xml, /healthz = HTTP 200, remote_ip identique, tls_verify=0 pour chaque curl HTTPS. Certificat peer : CN/SAN placeafrique.on2go.ca, Let's Encrypt YR2, valable du 11 déc 2026 06:07:54 UTC au 11 mars 2027 06:07:53 UTC.
- /healthz : status=ok service=bmbd commit=007932617ff5f6e41cd911555f3f80ed35316796. C'est une preuve exacte-SHA pour l'alias Place Afrique seulement, et cela correspond au dernier SHA applicatif fusionné BMBD; ce n'est PAS une preuve actuelle pour bmbd.ca / www.bmbd.ca.
- Rendu GET-only Playwright 390 px, sans connexion, soumission, checkout, API externe ni ordre : /, /menu, /order, /rewards, /gift-cards chacun HTTP 200, FR-CA, identité Place Afrique, aucun texte PPP Pizzeria / PPP Direct, aucun débordement horizontal, aucune erreur de page. L'accueil et le menu contiennent chacun une mention BMBD; /menu expose 17 catégories / 195 produits; l'accueil 192 articles. /order ouvre « Commander NDG » mais aucun href Clover/UberEats/DoorDash/Skip trouvé dans l'échantillon DOM. Rewards est marqué « s'en viennent » sans points/inscription; Gift Cards indique disponibilité/conditions non confirmées, aucun achat/émission/envoi possible ici.
- Écart de décision propriétaire : la description de la PR Place Afrique #1 spécifie un menu de 10 plats marque; le menu public observé affiche 195 produits / 17 catégories et le contenu d'accueil inclut des articles génériques BMBD (poulet frit, sous-marin Steak, poutine). Matt doit décider explicitement si Place Afrique doit avoir 10 plats ou le catalogue partagé 195, puis valider les prix/IDs Clover et les liens marchands avant toute modification commerciale. Ne pas réduire le menu ou changer des prix à l'aveugle.
- BMBD apex/www : le lecteur web ne peut pas ouvrir /healthz, /api/public/clover-menu, /terms; curl depuis l'environnement actuel renvoie une erreur de résolution DNS (curl: (6) Could not resolve host) pour bmbd.ca et www.bmbd.ca. Ce n'est pas un code HTTP et ne démontre pas une panne. Aucun HTTP 200 Clover ni état de conformité /terms n'est actuellement attesté.

### Drive et propriétaires
- Google Drive : DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; non synchronisé, aucune note miroir écrite.
- Admin GitHub : vérifier/configurer BMBD_COOLIFY_API_TOKEN limité à l'app BMBD td7hwku7bjyfq5gb82fotapc; dernier échec #156, secret non relu dans ce checkpoint.
- Mainteneur + Matt : review PR BMBD #42; Matt : arbitrage explicite 10-vs-195 pour Place Afrique + validation mapping/prix/canaux; opérateur : après autorisation, preuve apex/www exact SHA, Clover feed 200/parité catalogue et /terms; Matt/TAKATAK : provisioning #34; Matt/Pierre : B12/Loi 25/EFVP/conditions FR/EN; admin intégrations : réactiver Drive.

**Verdict : progrès réel sur Place Afrique — alias HTTPS/healthz exact-SHA prouvé — mais BMBD non certifié 100 % LIVE.** Aucune fusion #42/#34/#36/PR Place Afrique, review/approbation, courriel/brouillon, commande, achat/paiement, migration ou déploiement applicatif effectué.

## 2026-12-11 — Produit Clover « service traiteur NOEL » ajouté (ordre Matt)

- Article Clover 7X4NWSHNHSJTM, 434,88 $, description « SERVICE TRAITEUR COMPLET 15 PERSONNE », sans catégorie ni modificateurs dans Clover ; photo Clover affichée via son URL cloverstatic (repli v.image dans bmbd-v3.ts, aucun binaire poussé).
- Ajouté sans doublon au menu partagé (menu.v3.json 198→199, menu en ligne 195→196, commandables 192→193) : visible sur PPP et tous les sous-domaines on2go.ca servis par cette app, catégorie site « Family Combos ».
- Snapshot Clover et clover-item-map mis à jour à la main avec les données exactes de Matt ; à régénérer au prochain `clover:snapshot`.
- Aucun courriel, aucun paiement. — Taktak

## Alias .ca clones PPP — 2026-12-11 (Taktak)
Ordre Matt clones PPPMTL partout. CA_DOMAIN_BRANDS: boloncafe.ca->Bolon, nutritionshake.ca->NutriShake, dejeunermontreal.ca->Déjeuner Montréal, pitalibanais.ca->Pita Libanais, mythosgo.ca->Mythos, pizzaalgerie.ca->Pizza Algérie, pouletexpress.ca->Poulet Express, placeafrique.ca->Place Afrique (+www). Même menu traiteur NOEL 434,88. inntime.ca exclu intouché. Coolify bmbd sert déjà ces hôtes; DNS morts = parent navigateur Mochahost, A -> 209.145.49.63, MX intacts. (garde : alias-ca-clones-ppp-2026-12-11)
— Taktak


## Reprise vérifiée depuis zéro — 11 décembre 2026, 23:05 UTC

### Main, application et déploiement
- Main actuel avant ce relevé : 8049b3d7cb7f6657e9fcacdf34e3947e066c5cc8, commit documentaire sur l'application 984c7112f540485da55dc3e36093246f57b04954.
- Le dernier commit applicatif précédent est 2d547be0f50e200a4da926d0d208ee5696ef772a : article Clover « service traiteur NOEL » ID 7X4NWSHNHSJTM, 434,88 $, description « SERVICE TRAITEUR COMPLET 15 PERSONNE ». Données ajoutées au menu partagé dans menu.v3.json et au snapshot Clover / mapping; entrée Clover documentée sans catégorie ni modificateurs.
- Commit applicatif 984c7112f540485da55dc3e36093246f57b04954 ajoute CA_DOMAIN_BRANDS pour boloncafe.ca, nutritionshake.ca, dejeunermontreal.ca, pitalibanais.ca, mythosgo.ca, pizzaalgerie.ca, pouletexpress.ca et placeafrique.ca; les hôtes www sont normalisés par resolveBrandId. inntime.ca demeure exclu. Ce code est testé, mais pas encore prouvé déployé.
- CI main #259 / run 48893757012 sur 8049 : completed/success 2/2. CI applicative main #258 / run 48885378095 sur 984c : completed/success 2/2.
- CD applicatif #188 / run 48885495194 sur 984c : FAILURE. Étape « Check Coolify deployment credential » échoue avec le message exact : Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret. Synchronisation Coolify, mise en queue, observation : SKIPPED. La preuve d'exact SHA échoue aussi : le health de bmbd.ca renvoie service=bmbd, commit 2d547be0f50e200a4da926d0d208ee5696ef772a, non le commit visé 984c7112f540485da55dc3e36093246f57b04954. Aucun déploiement du commit 984c prouvé.
- CD #189 / run 48893844841 : success documentaire seulement; credential, sync, queue, observation et exact-LIVE proof tous SKIPPED. CD #190 / run 48893956377 : skipped. Aucun déploiement applicatif depuis le dernier commit.

### PR ouvertes BMBD
- PR #42 : OPEN/DRAFT, HEAD d751f9b717c26bae0230aca8e2069b0569c7fc3f; comparaison main 8049 → head = 38 ahead / 0 behind; mergeable. CI #260 / run 48893833248 success 2/2. Reviews = 0. Le maintien doit vérifier sélecteur/cuisine et la portée des données par marque; pas de sortie Draft ni merge sans review propriétaire.
- PR #45 : CTA aide téléphonique par marque, OPEN/DRAFT, nouvelle tête synchronisée 0f1a578c7498bfbe2ac909cb418069ec76662c50; CI #261 / run 48894677487 success 2/2; base main 8049, mergeable, reviews 0. Elle conserve le lien tel existant et change le libellé selon la marque.
- PR #47 : offres de ramassage téléphoniques par marque, OPEN/DRAFT, nouvelle tête synchronisée 7f36dd55f1b59624115c7ddb212f584e29ef8def; CI #262 / run 48894683711 success 2/2; base main 8049, mergeable, reviews 0. Elle conserve le texte/téléphone BMBD et utilise l'identité/téléphone connus de chaque franchise, sans inventer marketplace, prix ni disponibilité.
- Les synchronisations #45/#47 avec main sont des merges de branche non forcés. Aucune PR n'a été fusionnée.
- PR #34 : OPEN/DRAFT, head 99fefeb8dcfb7ba79569e79ab26f715d4de1c55b, base historique a0d25e9c3c0f49d352bb6e051a6bd2f00a6564b5, mergeable=false. Manquent master merchant UUID, local_vendor_id source_application=bmbd, tenant PostgreSQL autorisé, ligne source_merchants préprovisionnée, clé TAKATAK_BMBD_API_KEY read-only dédiée, config de production et fenêtre autorisée migrations 0001–0003.
- PR #36 : OPEN/DRAFT, base historique, mergeable=false, consigne explicite NE PAS FUSIONNER / NE PAS DÉPLOYER.

### LIVE lu en lecture seule
- bmbd.ca/ et /menu, via lecteur web du 11 déc. : accueil Envie de BMBD, 192 articles; menu 17 catégories / 195 produits. Le titre HTML affiché au lecteur indique « desserts à NDG » malgré le contenu général BMBD. /healthz, /api/public/clover-menu, /terms et www /healthz ne sont pas lisibles par le lecteur web; aucune conclusion HTTP n'est tirée de ces erreurs de lecture.
- Le log CD #188 a toutefois lu bmbd.ca/healthz : health service=bmbd, SHA 2d547..., différent de la cible 984c. Cette observation est une preuve que le SHA visé n'était pas servi, pas une preuve du feed Clover.
- Place Afrique alias, CI PR #1 run #48 / 48894085576 sur head 3449615b9d439021109cac0d125977f8d3270b1e : completed/success 3/3. Observation GET du 11 déc. à 23:02:40 UTC : DNS 209.145.49.63; /, /menu, /order, /robots.txt, /sitemap.xml, /healthz HTTP 200; curl HTTPS tls_verify=0; certificat Let's Encrypt CN/SAN placeafrique.on2go.ca valide jusqu'au 11 mars 2027. /healthz = status ok, service bmbd, SHA 2d547be0f50e200a4da926d0d208ee5696ef772a, pas le 984c alias .ca attendu.
- Rendu navigateur GET-only du même run : /,/menu,/order,/rewards,/gift-cards HTTP 200 en FR-CA, sans PPP Pizzeria/PPP Direct, aucun overflow ni erreur page. Accueil 193 articles; menu 17 catégories / 196 produits. Un seul hit BMBD dans le texte de / et /menu; zéro PPP. /order affiche Commander NDG mais aucun href externe Clover/UberEats/DoorDash/Skip dans l'échantillon; Rewards en préparation; Gift Cards disponibilité/conditions non confirmées, aucun achat possible.
- Le public Place Afrique est donc au SHA 2d547 (article traiteur inclus), tandis que le changement de routage .ca 984c n'est pas certifié live. Les domaines .ca placeafrique.ca, boloncafe.ca, nutritionshake.ca, dejeunermontreal.ca, pitalibanais.ca, mythosgo.ca, pizzaalgerie.ca et pouletexpress.ca n'ont pas pu être ouverts par le lecteur web; ces échecs ne donnent pas de code HTTP. Action registrar à vérifier : A vers 209.145.49.63 pour chaque alias approuvé, MX/SPF préservés, puis TLS/brand/health par alias.
- Écart d'inventaire à réconcilier : lecteur bmbd.ca affiche 192 articles / 195 produits; l'alias Place Afrique CI #48 affiche 193 articles / 196 produits. Ne pas supposer que c'est une simple cache ou changer le catalogue sans rapprochement des pages/domains et du feed Clover.

### Drive et décisions externes
- Google Drive : DISABLED_BY_ADMIN, installation policy NOT_AVAILABLE, installed=false. Notes GitHub non synchronisées dans Drive; aucun accès d'écriture disponible.
- Admin GitHub : créer/vérifier BMBD_COOLIFY_API_TOKEN scoping minimal app Coolify BMBD td7hwku7bjyfq5gb82fotapc; valeur secrète jamais dans chat/notes.
- Mainteneur/Matt : revue #42, #45, #47 et décision explicite Draft/merge.
- Matt : confirmer l'ordre catalogue partagé pour toutes les marques et clarifier la description Place Afrique PR #1 qui contient encore l'ancien texte « menu limité aux 10 plats » alors que directive d'alias partagée du 11 décembre clone le même menu/prix/Clover.
- Opérateur release : après secret et autorisation, déployer exact app SHA 984c; vérifier health exact-SHA sur bmbd.ca, www, 17 aliases on2go et 8 domaines .ca, TLS, pages/assets, Clover feed HTTP 200 et parité IDs/inventaire; vérifier /terms et arrêter le checkout avant toute soumission.
- Matt/TAKATAK #34 : fournir provisioning dédié via canal sécurisé. Matt/Pierre : délégation Loi 25 signée, inventaire final des données/finalités/tiers, EFVP approuvée, conditions FR/EN validées. Admin intégrations : réactiver Drive avant miroir.

**Statut : NON CERTIFIÉ 100 % LIVE.** Aucun merge, review/approbation, déploiement, changement DNS/Coolify/Clover, migration, commande, achat, paiement, mail/brouillon ou partage de données personnelles effectué dans cette reprise.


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



## BMBD — Phase 7 finalisation / contrôle du 13 décembre 2026, 23 h 28 HNE (2026-12-14 04:28 UTC)

### État GitHub vérifié
- Dépôt : https://github.com/takatakca/BMBD.CA ; branche `main` = `c392a7812bf3ffc2a3f499fd7e687c26b0d94c27`.
- PR #58 fusionnée, commit `f8494e36c5c5cd0230719e6882472e164222aa3a` : vérificateur du menu dérivé du SHA source, FR/EN/ES, compte calculé depuis le catalogue; les fichiers de preuve ne déclenchent pas de déploiement à eux seuls.
- PR #59 fusionnée, commit `28a132cc0280d86a1294d7109c4049abd0a9b93b` : lecture Clover fail-closed, pas de cache d'inventaire partiel, diagnostics bornés et expurgés (aucune URL, réponse, ID marchand ou valeur secrète).
- PR #60 fusionnée, commit `c392a7812bf3ffc2a3f499fd7e687c26b0d94c27` : refus des articles lorsque les groupes obligatoires manquent ou ne peuvent satisfaire le minimum marchand; vérification côté tarification serveur avant préparation du paiement. Aucun modificateur, saveur, article, prix ou donnée Clover inventé.
- CI main #384 / run 49212367404 : COMPLETED / SUCCESS, 2/2 jobs. Build, TypeScript, lint, tests métier/sécurité, garde-fous Coolify offline, PostgreSQL, isolation tenant, commandes durables et dispatch simulé réussis.

### Preuve de production — distinction stricte entre site accessible et version LIVE
- Sonde GET/DNS #50, CI #379 / run 49210321320, observation 2026-12-14 04:10:41–04:10:51 UTC : `bmbd.ca/healthz` et `www.bmbd.ca/healthz` = HTTP 200, `status=ok`, `service=bmbd`, SHA servi `2d547be0f50e200a4da926d0d208ee5696ef772a`.
- La sonde #379 a aussi observé `/api/public/clover-menu` HTTP 503 sur apex/www, `/terms` HTTP 404, catalogue mobile HTTP 200 avec 193 articles / 17 catégories et drapeaux `onlineOrdering=false`, `card=false`, `interac=false`. Le menu rend 17 catégories / 196 éléments (193 articles disponibles + 3 offres téléphoniques). Les deux articles « gâteau entier au choix » et « cheesecake entier au choix » ont chacun `modifierGroups=0` dans la projection publique; cela ne prouve pas les groupes disponibles côté caisse puisque le feed Clover est 503.
- DNS des domaines d'alias .ca observés dans la sonde : plusieurs domaines de marques (Place Afrique, Café Bolon, Nutrition Shake, Déjeuner Montréal, Pita Libanais, Mythos, Pizza Algérie, Poulet Express) sont ENOTFOUND. Ce périmètre de franchises reste distinct de bmbd.ca; aucune correction DNS faite.
- Déploiement #322 / run 49212300137 (main `28a132cc...`) et #323 / run 49212454408 (main `c392a7812bf3ffc2a3f499fd7e687c26b0d94c27`) : échec au contrôle de credential, message exact `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Synchronisation Coolify, mise en file et observation de déploiement : SKIPPED. La preuve exact-SHA a échoué : le health public répond toujours avec `2d547be0...`, pas avec le SHA candidat `c392a7812bf3ffc2a3f499fd7e687c26b0d94c27`. Aucun déploiement applicatif n'a été effectué.
- Conclusion : BMBD n'est PAS certifié 100 % LIVE. HTTP 200 ne signifie pas que le bon SHA est déployé ni que Clover/checkout fonctionnent.

### Concurrent direct — recontrôle
- La Diperie : https://ladiperie.com/menu/ . Le menu officiel met en avant le choix du produit, du trempage (« DIP ») et des garnitures; glaces molles/dures, sorbets, Razzle, sundae, milkshakes, sandwichs glacés, donuts, gâteaux, cheesecakes, biscuits, gaufres/crêpes, options vegan et boissons. La navigation officielle expose aussi commande en ligne, fidélité, cartes-cadeaux et traiteur; le site annonce la possibilité de planifier le ramassage.
- BMBD conserve un avantage différent : menu multi-cuisine de 17 catégories, deux succursales et desserts placés en premier dans /order (16 articles). Amélioration pertinente uniquement après rétablissement du feed : relier des choix de dessert réels à des groupes Clover validés, sans copier les catégories/programmes du concurrent ni inventer saveurs, prix, allergènes ou ingrédients.
- BMBD NDG et Saint-Léonard : horaires publics 11 h–23 h; la plage 16 h–3 h est l'exception PPP NDG seulement. Aucune correction d'heures nécessaire.

### Blocages / prochaine séquence
1. Administrateur GitHub : configurer directement `BMBD_COOLIFY_API_TOKEN` limité à l'application Coolify BMBD `td7hwku7bjyfq5gb82fotapc`. Ne jamais demander, lire, copier ou consigner sa valeur.
2. Administrateur/opérateur Coolify : confirmer l'application existante, le pré-vol image/rollback et la présence (booléens seulement) des variables runtime Clover; aucune session admin accessible dans ce Chat.
3. Marchand/admin Clover : rétablir les lectures REST `items`, `modifier_groups`, `categories` à HTTP 200; vérifier les permissions et rapprocher IDs, catégories, groupes et prix du snapshot 198 lignes (196 disponibles + 2 références historiques retirées). Confirmer les groupes de choix pour les deux gâteaux entiers; ne pas créer de choix sans confirmation.
4. Après provisioning et feed 200, exécuter le CD contrôlé sur le SHA approuvé, puis prouver SHA complet identique sur apex et www, pages/assets, feed Clover et parité. Vérifier le checkout uniquement jusqu'avant soumission; aucune commande/paiement.
5. Propriétaire / responsable vie privée : fournir les conditions FR/EN, délégation Loi 25, inventaire de collecte/tiers et EFVP approuvée avant de créer /terms; endpoint actuel 404.
6. Réconcilier 193 / 196 / 198 (articles, offres téléphoniques, références retirées) et confirmer l'adresse marchande 6280 vs ancienne référence Clover 6284 avant toute modification.
7. Rewards, cartes-cadeaux, checkout et commandes intégrées restent inactifs/non certifiés jusqu'au backend, règles, conditions et paiements approuvés. Les fuites de marque Place Afrique / Po Poulet et les domaines d'alias ENOTFOUND restent des tâches distinctes, ne pas les traiter comme BMBD livré.
- Aucun courriel, brouillon, achat, paiement, commande, envoi externe, reset, lecture/modification de secret, changement DNS/Coolify/Clover, migration ou déploiement applicatif dans cette phase. Les seules écritures effectuées sont les merges demandés et les notes de projet.

Signature de suivi technique : ChatGPT pour Taktak; aucune signature personnelle ou approbation personnelle de Matt n'est affirmée.



## Correction de référence GitHub — après miroir des notes
Le SHA `c392a7812bf3ffc2a3f499fd7e687c26b0d94c27` est le dernier SHA applicatif fusionné et testé par le CD #323; il demeure le candidat applicatif non déployé. Le commit `bfbb6a1cb9a03b4452616ba97f11e3cec0b93ed1` est un commit documentation-only de miroir des notes sur main, sans changement applicatif ni déploiement. Ne pas interpréter c392a comme la tête Git main après le commit documentaire.


## BMBD mobile / sécurité — relève du 14 décembre 2026

### Contrôle public GET-only (instantané du lecteur web, 14 décembre)
- https://bmbd.ca/ est consultable; page d'accueil en français, 193 articles annoncés, succursales NDG et Saint-Léonard. Rewards indique explicitement que les points ne sont pas actifs; l'achat de cartes-cadeaux en ligne n'est pas disponible.
- https://bmbd.ca/menu est consultable; 17 catégories / 196 produits. Le titre public retourné reste « Full menu | Bin Molle & Bin Dure Montréal » alors que le H1 est français.
- https://bmbd.ca/order est consultable; 16 desserts sont affichés en premier, mais le titre public reste « Order online | Bin Molle & Bin Dure — Pickup & Delivery ».
- Le lecteur web ne peut pas ouvrir /healthz, /api/public/clover-menu, /api/mobile/v1/catalog ou /terms. Ce résultat est une limite du lecteur, pas un statut HTTP. Les dernières mesures HTTP brutes conservées dans le journal restent historiques : health 200 sur l'ancien SHA 2d547be0f50e200a4da926d0d208ee5696ef772a, Clover 503 et /terms 404 à 00:09 HNE; les tentatives suivantes ont échoué en DNS/timeout (HTTP 000). Aucun statut serveur frais ni SHA exact LIVE n'est revendiqué.
- Les lectures publiques n'ont pas exécuté d'interaction panier, de commande ou de paiement; aucun appareil mobile réel n'a été testé dans cette passe.

### Correctifs de travail — branche Draft existante
- PR #61 https://github.com/takatakca/BMBD.CA/pull/61 demeure OPEN / DRAFT / non fusionnée. Le hardening de cette passe avance sa tête à 011f2363bdb7eb760b62265e26e38cce1ebd65be.
- Nouveau garde-fou de rollback compensatoire : avant de restaurer la configuration Coolify allowlistée, le workflow relit la configuration actuelle et compare les champs contrôlés à la charge PATCH attendue. Si un changement externe est intervenu, il refuse d'écraser cet état et demande une réconciliation opérateur.
- Le paramètre cancel_previous=queued a été retiré de l'appel de mise en file afin de ne pas annuler une autre release déjà en attente.
- Tests offline ajoutés pour vérifier le refus d'écraser une modification concurrente et l'absence d'annulation des déploiements déjà en file. Fichiers modifiés uniquement : .github/workflows/deploy-bmbd-coolify.yml et scripts/test_bmbd_deploy.py.
- CI PR #61 sur le nouveau HEAD : run 49225708680, IN_PROGRESS au moment de cette note. Ne pas annoncer succès avant résultat final.
- PR #62 https://github.com/takatakca/BMBD.CA/pull/62 : OPEN / DRAFT, HEAD acc9a65f93ddbdb692eab688faf0881e3b6753c5; CI 49223648740 SUCCESS. Métadonnées françaises ciblées menu/commande.
- PR #63 https://github.com/takatakca/BMBD.CA/pull/63 : OPEN / DRAFT, HEAD 3ca5bb657ea7b3297c1445a90f6f5865441f97cb; CI 49224579883 SUCCESS. Métadonnées françaises ciblées emplacements/récompenses/cartes-cadeaux.
- Les PR #62/#63 ne modifient pas les fonctionnalités de commande ni l'activation des services; elles ne sont pas déployées. Aucun changement de code n'a été poussé sur main.

### Blocages LIVE et sécurité
1. Secret Actions dédié BMBD_COOLIFY_API_TOKEN : présence/portée effective inconnue; le dernier échec applicatif historique indiquait exactement « Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret. » Ne jamais lire ni exposer la valeur.
2. Feed Clover items/categories/modifierGroups HTTP 200 + parité complète non prouvés; dernière mesure historique HTTP 503.
3. Checkout mobile onlineOrdering/card actifs non prouvés; le dernier relevé historique indiquait false/false.
4. /terms HTTP 200 et contenu FR/EN approuvé non prouvés; dernier code historique 404. Délégation Loi 25, inventaire de collecte/tiers/durées et EFVP approuvée restent exigés.
5. Exact SHA LIVE apex + www, sauvegarde/restauration/rollback et recette sur appareil mobile réel restent non certifiés.
6. Revue propriétaire indépendante et synchronisation PR #61 avec main requises avant toute fusion; aucune release manuelle n'a été lancée.

### Résultat de cette passe
- Travail applicatif limité à la branche Draft #61 et à des tests de régression offline; aucune fusion, dispatch workflow, mutation Coolify/Clover/DNS, migration, commande, achat, paiement, reset, lecture/modification de secret, courriel ou envoi externe.
- Notes de suivi mises à jour. Verdict : BMBD NON CERTIFIÉ 100 % LIVE / NO-GO production. Les pages publiques consultables ne constituent pas une preuve de runtime exact-SHA, de feed Clover, de checkout ou de fonctionnement mobile réel.


### Correctif de test PR #61 — 14 décembre 2026
- La première CI après le hardening, run 49225708680, a échoué uniquement dans le test offline « test_restores_allowlisted_configuration_when_queue_was_not_attempted » : le mock de test ne simulait pas la nouvelle relecture GET de comparaison avant rollback. Les tests applicatifs (378 passés, 14 ignorés), lint, TypeScript et build étaient verts; le job PostgreSQL/isolation était vert.
- Fixture corrigée dans le même brouillon PR #61, commit 2132d6558faf47ae9cc70dfe6673c74ecc5efe48 : le test fournit maintenant la configuration courante attendue et simule séparément GET puis PATCH.
- La CI du commit correctif n'est pas encore visible au moment de cet addendum. Statut : EN ATTENTE, ne pas revendiquer succès.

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


## BMBD mobile / conditions — checkpoint superviseur 14 décembre 2026

### CI et exact-SHA
- PR Draft #61 : le run demandé 49225900506 sur le commit 2132d6558faf47ae9cc70dfe6673c74ecc5efe48 est COMPLETED / SUCCESS, 2/2 jobs : Typecheck/lint/tests/build et PostgreSQL schema/tenant isolation.
- La tête actuelle de #61 a avancé à 48b9376787852685722077f5619ebc1c12ee29cb; CI 49233223470 est aussi COMPLETED / SUCCESS, 2/2. PR reste OPEN / DRAFT / non fusionnée.
- PR test-only #64, SHA 6f4e40ed7b620052a41d3b445472205e9a5023f0, run 49232691162 SUCCESS 2/2. Logs exacts : GET anonyme, redirect=manual, credentials=omit, apex et www. /checkout HTTP 200 sur les deux; /terms HTTP 404 sur les deux. Aucune soumission de panier, commande ou paiement.
- Le titre de /checkout observé : « Checkout | Bin Molle &amp; Bin Dure NDG ». Le 200 n'atteste ni la disponibilité du checkout ni un achat. /terms 404 confirme l'absence de page publique sur les deux hôtes au moment du test.

### Travail de cette passe — PR Draft #65
- PR https://github.com/takatakca/BMBD.CA/pull/65, branche draft/bmbd-terms-mobile-safety-20261214, tête exacte a0c7f7f5558f134480abcda2ce8fbfd902f4b75c, base 73b44464d2e5a891d2cbeee2ab9f9cc307f7074a. OPEN / DRAFT / mergeable=true à la dernière lecture.
- Route de travail src/routes/terms.tsx, blob 4180962863a383acb7a7ebb89a04dc68523ca817. Ajoute un canevas FR/EN/ES visible et explicitement « BROUILLON INTERNE — NON APPROUVÉ — NE PAS PUBLIER », robots noindex,nofollow. Les sections exploitant, admissibilité, prix/catalogue, acceptation commande, paiement/livraison, annulation/remboursement, allergènes, comptes/sécurité, vie privée, propriété intellectuelle, responsabilité/droit applicable et coordonnées restent en attente de validations; aucun terme juridique factuel ou date d'entrée en vigueur n'est inventé.
- Test src/lib/brand/__tests__/bmbd-terms-mobile-safety.test.ts, blob 6b1cc04c3981c2599c129cdaee9f41b7eef7faff. Contrats source-level : avertissement non opérant et trois langues, absence de consentement/commande, liens privacy/data deletion, dock mobile accessible avec safe-area et min-h-11, checkout noindex, soumission uniquement via action explicite, viewport responsive.
- CI PR #65 : run 49233673882 QUEUED au moment de la note. Aucun résultat de test encore revendiqué. Les tests sont statiques/source-level; aucun vrai appareil mobile, navigateur mobile ou test de débordement runtime n'est revendiqué.
- La route est seulement dans une branche/PR Draft; aucun changement de route LIVE, aucun lien client et aucun mécanisme de consentement n'est activé.

### Revue sécurité / points encore ouverts
- Le garde-fou rollback de #61 (relecture + comparaison avant PATCH) reste non atomique : une mutation externe peut survenir entre GET et PATCH. Exiger verrou opérateur exclusif ou mécanisme conditionnel/ETag prouvé côté Coolify avant usage réel.
- Ne pas appeler placeOrder pour tester. Le code serveur crée et soumet une commande; le test public ne fait que GET anonyme et aucun redirect.
- Les pages privacy/data-deletion contiennent une divergence d'identité de dirigeant et l'adresse 5837 vs l'adresse de succursale 5839; identité légale, adresse de notification et autorité signataire doivent être prouvées avant de remplir les conditions.
- Les sections de conditions restent à valider par représentant corporatif autorisé, marchand et responsable vie privée/conseiller juridique; EFVP finale, inventaire des traitements, fournisseurs, rétention et politique FR/EN cohérente non certifiés.
- La recette responsive réelle aux largeurs mobiles, orientation, safe-area, zoom, clavier et débordements demeure à exécuter dans un navigateur/appareil mobile réel.

### Sécurité des actions
Aucun secret lu ou modifié, aucune fusion, aucun déploiement, aucun workflow de release lancé, aucune commande, aucun paiement, aucun achat, aucun reset, aucun changement DNS/Coolify/Clover, aucun courriel ni message externe. Verdict : NON CERTIFIÉ 100 % LIVE / NO-GO production.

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

 
## Angle B — 14 décembre 2026 — rapport de contrôle public
Rapport complet : `PUBLIC-AUDIT-ANGLE-B-2026-12-14.md`.
- 10 cycles en lecture seule; pages, liens, canonical/robots/sitemap source, metadata, header helper, accessibilité/performance source, cohérence mobile/contenu et queue priorisée.
- Main au début `187046c6c61ef1856f1e21f04b423d5f8f4ef0e0`; CI #612 success 2/2; deploy #552 failed au credential gate; healthz public dans son log a servi ancien SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`.
- A : PR #73/#74/#75, Draft et non modifiées. B ne duplique pas leur portée.
- Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune synchronisation.
- Site non certifié 100% LIVE; détails, URLs et limites exactes dans le rapport.


## BMBD LIVE — Cycle 10 / angle C — rapport canonique — 14 décembre 2026
Le claim existant et sa seconde passe sont consignés dans PUBLIC-AUDIT-ANGLE-C-2026-12-14.md (20 cycles indépendants). Main avant ce pointeur 4a721eb8e683ec62bc5b5e6798c9f414d70c51fb; CI #624 49302663458 SUCCESS 2/2; CD #564 49302846771 SUCCESS documentaire seulement, étapes Coolify et exact-SHA SKIPPED. P0 issue #20 OPEN; aucune décision de Matt supposée. Drive indisponible. NON FINALISÉ / NO-GO.

## Cycle 13 — fleet supervisor / deployment recovery — 14 décembre 2026, 17 h 48 HNE

- Reprise supervisée : relecture GitHub faite; Drive indisponible `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`.
- Main `3078b9a5675c6e3d44b508593b9dbc1ead813792`, CI #634 SUCCESS 2/2; CD #574 doc-only SUCCESS, production steps skipped.
- Sonde GET-only la plus fraîche: run #605 / 49292687608 attempt 2 à 22:50:25.776860Z; apex et www identiques : health 200 ancien SHA 2d547be..., mobile 193/17/18, checkout flags false, Clover 503, /terms 404, pages clés 200 et titles /menu /order /checkout EN. GET test passé; job overall échoue ensuite sur deux marqueurs offline obsolètes de l'ancien SHA testé.
- PR #75 Draft branch current head 5a8827ec contient marker fix; aucune CI fraîche attachée à ce nouveau head, mergeable=false/dirty. #61/#70 Draft, leurs anciennes checks CI vertes ne valent pas revue/autorisation de production.
- Coolify exact error historique #552 : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` L'étape actuelle a été ignorée par CD #574, donc secret actuel non revalidé.
- Clover internal readiness inaccessible; public 503 only. Legal /terms 404; checkout disabled. **NO-GO.**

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

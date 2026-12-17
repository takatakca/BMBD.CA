# STATUS — BMBD.CA

## Mise à jour de continuité — 11 décembre 2026, 10 h 36 HNE

État source : `takatakca/BMBD.CA`, branche `main`, HEAD documentaire `f64026f247b3b754ba35ab0286882b29e48d809e`. Le code applicatif servi est `0a6e474638ca4d4496ffa8e75adc63cdca684f20`; la différence entre les deux est documentaire (BLOCKERS.md via PR #37). CI de main : run `48813556669` (#190), terminé avec succès pour les deux jobs (PostgreSQL/tenancy et build/typecheck/lint/tests + garde-fous Coolify offline).

Vérification publique disponible :
- `bmbd.ca/` et `bmbd.ca/menu` relus aujourd'hui par le lecteur web : accueil BMBD et deux succursales; menu 17 catégories / 195 produits.
- Le relevé curl/Chromium à 10 h 30 HNE consigné dans BLOCKERS.md atteste `/healthz` = `0a6e474` sur apex, www et alias, et 66 URL internes en HTTP 200.
- Le lecteur web de la présente reprise ne peut pas charger `/healthz`, `/api/public/clover-menu`, `/api/mobile/v1/catalog` ni `/terms`; ne pas convertir cette limite d'accès en constat de panne.
- La page d'accueil publique expose encore « Get our offers / Subscribe » dans le texte extrait. Aucun formulaire soumis.

Toujours PAS TERMINÉ : feed Clover direct 503 et commande intégrée désactivée selon le relevé 10 h 30; commande possible via boutique Clover hébergée, sans transaction effectuée; déploiement CD nécessite le secret Actions `BMBD_COOLIFY_API_TOKEN`; `/terms` attend les textes FR/EN validés, la délégation écrite, l'inventaire et l'EFVP; la décision de Matt sur le libellé de lieu des 16 autres marques reste distincte de BMBD. Google Drive recontrôlé : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucun miroir Drive synchronisé. Pas de courriel envoyé.


Date : 2026-12-10  
Référence applicative vérifiée : `5eb290fccd0bf4fd14b0da0d5c9da484e0045593`
État global : **PAS TERMINÉ — déploiement live et éléments externes non certifiés**.

| Domaine | État | Preuve / commentaire |
|---|---|---|
| Code principal BMBD | Fusionné | PR #3, merge `2e15114ec81ad061ed48debd31bf270da51ef883` |
| SEO / marque accueil | Fusionné | PR #5, merge `da53b464f7745d6f33459922ac2897c48b22676b` |
| Contraste succursales/footer | Fusionné | PR #6, merge `2f4b82bc5a91fe66f7308c464e2f5557f3118692` |
| Rappel / sélecteur / photo réelle | Fusionné | PR #7, merge `b4985333d7e9b7045a541383bf80ca7512ffd7d2` |
| Logo officiel + PWA | Fusionné | PR #4, merge `31fbf9e35db0e3be0f92167be3f3adf8b5cdded8`; assets inspectés dans GitHub |
| CI PR logo | Réussie | Run `48658433436`, deux jobs réussis, 289 réussis / 14 ignorés selon le corps de PR |
| CI main avant merge logo | Réussie | Run `48660658510`, deux jobs réussis sur `b4985333...` |
| CI main après merge logo | Réussie | Run `48661079192`, deux jobs réussis |
| Code healthcheck | Prêt dans main | `src/routes/healthz.ts` renvoie `service: "bmbd"` |
| Code titre menu | Prêt dans main | `src/routes/menu.tsx` rend « The full BMBD menu » |
| Site public | Répond mais non conforme | Lecture publique du 2026-12-10 : H1 /menu « The full PPP menu », alt/labels PPP et footer « PPP Direct » |
| Commit servi en production | Confirmé sur les deux domaines | `/healthz` a renvoyé 200 au SHA `d4425854` |
| Coolify | Bloqué | Aucun outil/jeton de déploiement disponible |
| 19 articles Clover | Identifiés et raccordés | 19 noms, prix et catégories confirmés dans le flux partagé. 192 articles disponibles dans la révision. Le flux BMBD renvoie encore 503 en production. |
| Loi 25 / conditions | Bloqué | Délégation, inventaire, EFVP et texte conditions FR/EN validé à obtenir |
| Notes Google Drive | À jour pour cette reprise | Note canonique et journal BMBD mis à jour dans le dossier client. Le logo y a été copié et vérifié. |
| Avis de fin | NON ENVOYÉ | Condition : 100 % finalisé et vérifié en production |

## Critère de clôture
Le dépôt à jour et la CI seule ne suffisent pas. Le déploiement doit servir le HEAD ou un descendant explicitement identifié; les endpoints, logo, menu, commande et adresses doivent être revérifiés en production; Clover et les livrables juridiques doivent être achevés et les notes miroir Drive actualisées. Aucun achat ou paiement ne doit être initié pendant la validation.


## Historique de la session précédente — 2026-12-10
Run #31 `48661079192` sur `31fbf9e` : **completed/success**, deux jobs verts (build, typecheck, lint, tests et PostgreSQL). Le code applicatif/logo est donc CI-vert après fusion.
Google Drive : connecteur référencé mais `DISABLED_BY_ADMIN`, installation `NOT_AVAILABLE`; aucune note Drive n'a été écrite. Les recherches Coolify et Clover n'ont retourné aucun connecteur correspondant. La tâche P0 de contrôle CI est fermée; redéploiement/verifications LIVE restent ouverts.


## État vérifié après PR #12/#13 — 10 décembre 2026
- Commit main de mapping Clover: `5088670396331d7d490f22afbbef797b4cb135bf`; PR #12 fermée/mergée. Run PR #45 `48665227586`: les deux jobs (qualité et PostgreSQL) ont réussi. Run post-merge main #50 `48667445724`: pending au dernier contrôle.
- PR #13 runbooks fusionnée au commit `4ba84bd084874e4f72aa75dd24c77fc57cde9bf6`; quatre runbooks ajoutés et relus.
- Code menu a maintenant mapping des 19 références Clover existantes; aucune création Clover. Cible 195 articles, dont 192 commandables; trois promotions phone-only et trois bols exclus.
- Contrôle public après merge: home accessible mais conserve titre SEO Pizza/Chicken/Poutine, alt labels PPP, entrée PPP Pizzeria, footer PPP Direct. /menu reste 17 catégories, 173 produits et H1 PPP. /healthz, www, feed Clover, assets logo et privacy/data deletion restent inaccessibles à ce lecteur; curl direct ne résout pas DNS.
- /api/public/clover-menu 503 est déclenché dans le code si le token/merchant id est absent ou si une requête REST items/modifier groups/categories échoue/timeout. /admin/integrations est protégé admin et read-only; il peut afficher les bits booléens sans secrets.
- Live deployment inaccessible faute d'accès Coolify; le job Redis pending décrit par commentaire PR #10 reste à diagnostiquer avant un nouveau rebuild. Aucun paiement/commande, aucun email final.


## Livraison CD — résultat de run #1
- Run main #71 / `48670409149` sur SHA `8e3c31929ba248f1aed53be673cdda7d7a6fc236`: completed/success, 2 jobs CI verts.
- CD run #1 / `48670622404`: SHA check success, puis échec à `Check Coolify deployment credential`; les secrets GitHub `BMBD_COOLIFY_API_TOKEN` et `COOLIFY_TOKEN` sont vides/absents. Les étapes Coolify et la preuve publique sont skipped. Aucun appel Coolify ni déploiement.
- Blocage exact : un administrateur doit ajouter `BMBD_COOLIFY_API_TOKEN` dans Settings → Secrets and variables → Actions du dépôt, avec un token Coolify à portée minimale sur app `td7hwku7bjyfq5gb82fotapc`, puis relancer CD. Secret jamais inscrit en clair dans GitHub notes ou conversation.
- Les variables Clover `CLOVER_MERCHANT_ID`, `CLOVER_API_TOKEN`/ `CLOVER_API_KEY` et `CLOVER_ENV` doivent séparément être validées dans l'application; feed public actuel signalé 503.
- Aucun LIVE certifié; email TERMINÉ non envoyé.


## Dernier état vérifié — 10 décembre 2026
- Main SHA `1b3346809c1d47fd510c5dcf8426c4ec381f2131`; CI run #73 `48670950255` completed/success, deux jobs.
- CD run #3 `48671193864`, rerun attempt 2 : contrôle de SHA réussi; credential check failure car les deux secrets attendus `BMBD_COOLIFY_API_TOKEN`/ `COOLIFY_TOKEN` sont absents/vides. Pas de contact Coolify, pas de rebuild.
- Accueil : contenu BMBD et adresses correctes, footer BMBD Direct, mais titre HTML legacy Pizza/Chicken/Poutine et labels image PPP résiduels.
- Menu : 17 catégories, 195 produits, titre BMBD; 3 offres de ramassage par téléphone (16,99 $, 40,99 $, 59,99 $) sans bouton d'ajout. API feed et /healthz non vérifiables.
- www root/menu, /healthz des deux domaines, feed Clover, logo et privacy/data-deletion non accessibles. LIVE reste non certifié.
- Drive connector = DISABLED_BY_ADMIN / NOT_AVAILABLE, aucune mise à jour miroir Drive possible.


## État de vérification — après PR #21/#22 — 10 décembre 2026
- PR #21 `83d75c9` fusionnée; PR #22 `07b4a1e` fusionnée. CI main #78 `48673762520`: completed/success 2 jobs, y compris le test offline Coolify.
- CD #8 `48673968053` pour le SHA `07b4a1e`: credential step failure explicite `Missing BMBD_COOLIFY_API_TOKEN or COOLIFY_TOKEN repository secret.` Aucun appel Coolify, aucun rebuild; LIVE proof ignorée.
- Menu public: 17 catégories, 195 produits, 3 offres par téléphone hors Add/panier. Accueil: titre HTML legacy Pizza/Chicken/Poutine et footer PPP Direct; source attend title desserts et BMBD Direct.
- www, healthz, API Clover, logo, privacy/deletion non accessibles au lecteur; aucun SHA LIVE vérifié. NON CERTIFIÉ LIVE.
- Google Drive non disponible car disabled by admin.


## CD et PR techniques revérifiés — 11 décembre 2026, 10 h 42 HNE

- Main CI #190: successful 2/2.
- CD #120: SHA guard passed, credential guard failed (missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN, COOLIFY_API_TOKEN); no Coolify API write/deploy. Its public proof ran anyway and found live app SHA 0a6e474 vs docs-only main SHA f64026f; this is a docs-only exact-SHA mismatch, not site outage. #121 and #122 skipped.
- PR #34 scheduler: current head CI run #182 has one failing test for uncertain physical print result; PostgreSQL and static checks pass. PR #36 offline integration test CI #188 is green but deliberately draft/no merge/no deploy. Missing master merchant UUID, BMBD source vendor ID, tenant mapping, read-only API key and production DB migrations remain owner/operator blockers.
- This update leaves overall result NOT 100%: production hosted Clover checkout works as fallback according to prior direct verification, but embedded card checkout/menu API remains disabled, legal/EFVP documents unapproved, Actions deployment secret absent, and non-BMBD franchise location labels await Matt.


## Correctif du test de fulfillment — 11 décembre 2026, 10 h 52 HNE

PR #34 head 99fefeb, CI #203 48818108427 = success 2/2. L'échec « uncertain physical print » était un mauvais sélecteur de test (sonde de schéma au lieu de SELECT ppp.finish_fulfillment(...)); un changement d'une ligne test-only a corrigé le sélecteur, sans changer le worker ni les assertions false qui empêchent la réimpression. PR #34 reste DRAFT : informations master/vendor/tenant manquantes, source_merchants à pré-provisionner, clé read-only, configuration Clover et migrations PostgreSQL 0001-0003 non autorisées en production. Sa base est plus ancienne que main et doit être réalignée avant toute future fusion. PR #36 reste DRAFT no-merge/no-deploy.


## État de reprise — 11 décembre 2026, 10 h 56 HNE

Main HEAD : 77bbc3647cd668527dcae7837ba222630a814451 (PR #40, workflow/test only). PR #40 CI #208 48818992546 successful 2/2; main push CI #209 48819182773 pending à dernière lecture. Run CD #137 48819195234 skipped car lié au CI PR #40, pas une preuve de CD main; attendre workflow_run de #209.

Live : accueil bmbd.ca relu aujourd'hui et montre BMBD, NDG + Saint-Léonard, heures 11:00–23:00, Clover/UberEats et toujours « Get our offers / Subscribe » (anomalie à mapper sans supprimer par supposition). Menu public = 17 catégories / 195 produits. Le lecteur web actuel ne récupère pas /healthz, API Clover, catalogue mobile ou /terms; ces erreurs ne prouvent pas une panne. Derniers probes independants 10 h 30 consignés dans BLOCKERS.md : /healthz SHA 0a6e474; /api/public/clover-menu 503; /terms 404; 66 URL internes HTTP 200.

CD : PR39 fixe docs-only; PR40 restreint l'exception aux Markdown racine et deux fichiers workflow/test nommés, tout Markdown imbriqué basculant en mode déploiement strict. Secret Actions requis selon log CD #120 mais état courant de la valeur non lisible; ne jamais coller le jeton dans chat.

Toujours PAS 100% LIVE : Clover API/feed et carte intégrée; variables/DB/migrations production; legal Loi25/EFVP/delegation/terms; PR34 scheduler DRAFT; décisions franchise multi-marques Matt. Drive DISABLED_BY_ADMIN/NOT_AVAILABLE/non installé, aucun sync.


## Résultats CI/CD définitifs de cette reprise — 11 décembre 2026, 11 h 01 HNE

- Merge PR #40 : 77bbc3647cd668527dcae7837ba222630a814451; PR #40 close/merged et diff de 2 fichiers uniquement, garde CD + tests.
- CI PR #40 #208 (48818992546) : success 2/2.
- CI merge main #209 (48819182773) : canceled pendant lint après un push plus récent; PostgreSQL avait fini success. Il n'est pas compté comme succès.
- CI main le plus récent avant ce relevé #213 (48819565855), sur HEAD documentaire 1f9e9d6 : success 2/2. PostgreSQL, build/Nitro, TypeScript, lint, tests de comportement et garde-fous CD offline ont tous réussi.
- CD main #143 (48819696640) : success. Garde CI-current-main passée; scope a émis deploy_required=false; credential, sync, queue, observe et preuve exact-SHA ont été skipped; message du job : « Documentation/deploy-workflow regression-test changes only; no production deployment is required. » Aucun appel Coolify et aucun déploiement prod.
- CD #137/#140/#141/#142 skipped étaient des événements antérieurs (CI PR #40, pushes antérieurs/cancelled); #143 est le résultat main push après CI #213 et confirme que le correctif docs-only fonctionne.
- Le SHA applicatif live prouvé au dernier probe direct indépendant reste 0a6e474; les commits 77bbc et les notes docs n'ont pas changé le code app. Le lecteur web actuel confirme accueil et menu mais ne peut pas lire /healthz/API/terms. Le feed Clover direct 503 et /terms 404 restent les derniers statuts HTTP indépendamment relevés à 10 h 30 HNE.
- PR #34 : HEAD 99fefeb, CI #203 2/2 green, mais draft/non fusionnée; IDs marchand master, vendor local, tenant, source_merchants bmbd, clé read-only, paramètres Clover prod et fenêtre de migration autorisée absents. PR #36 reste draft no-merge/no-deploy, CI #188 2/2 green.
- Drive recontrôlé DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; non synchronisé. Aucun email, ordre, impression, transaction, changement de prod.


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



## Contrôle de statut — 2026-12-11 13:01 HNE

**Verdict actuel : NON CERTIFIÉ 100 % LIVE.**

- Main avant ce relevé : `98dcc600fb0d3c139d7d90b59772a395c1284f04`; CI #235 `48840467503` success 2/2. Dernier SHA applicatif fusionné : `007932617ff5f6e41cd911555f3f80ed35316796`.
- PR #42 : OPEN / DRAFT, head `98f6cdd6004dc4ae64de79a7679371ab603afc91`, base main `98dcc600...`, GitHub comparison behind 0, mergeable. CI #236 `48840566024` success 2/2. Reviews 0; décision propriétaire requise.
- CD #165 `48840592612` documentation-only; toutes les étapes réelles Coolify et exact-LIVE sont skipped. CD #166 `48840708833` skipped.
- CD applicatif #156 `48830291973` : échec au secret Coolify absent. Son healthcheck expose `f5b7aa2...`, différent de `0079326...`. Aucune preuve de publication exacte.
- Public : accueil 192 articles; menu 17 catégories / 195 produits. Healthz, Clover feed, terms et Place Afrique non lisibles par le contrôle actuel; pas de code HTTP frais à conclure.
- Drive : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`, non synchronisé.

**P0 :** admin ajoute le secret `BMBD_COOLIFY_API_TOKEN` dédié à l’app `td7hwku7bjyfq5gb82fotapc`; propriétaire révise #42 avant tout merge; opérateur fait la preuve exact-SHA/Clover après autorisation. #34 attend les identifiants et provisioning approuvés; #36 ne doit pas être fusionnée; conformité Loi 25/EFVP/termes attend les validations Matt/Pierre. Aucun email, achat, paiement, commande, migration, approbation, partage de données ou déploiement n’a eu lieu.


## Recontrôle actuel — 11 décembre 2026, dernier constat 18:12 UTC

- Main BMBD c750af5742ebaf98b03e5cdb844414ac7ade6d36; CI #239 48844081138 success 2/2. Dernier SHA applicatif 007932617ff5f6e41cd911555f3f80ed35316796; depuis, uniquement six fichiers Markdown de suivi.
- PR #42 OPEN/DRAFT, head 9fb0d7e3291d2664db59c151d3e1b0f8975b825b, base c750, 35 ahead / 0 behind, mergeable, reviews 0; CI #240 48844707109 success 2/2. Attente review/décision propriétaire.
- CD #169 48844221573 documentation-only; credential/sync/deploy/observe/proof skipped. CD #170 48844830443 skipped.
- Place Afrique alias : workflow CI #46 48844390072 de la PR #1, success 3/3, observation publique 18:12:52 UTC. DNS 209.145.49.63, six GET 200 dont /healthz, TLS vérifié par curl tls_verify=0, Let's Encrypt CN/SAN placeafrique.on2go.ca (11 déc 2026–11 mars 2027); health status ok/service bmbd/SHA exact 0079326... C'est une preuve positive pour cet alias uniquement.
- Place Afrique / et /menu : branding affiché, mais /menu 17 catégories / 195 produits vs demande de PR#1 limitée à 10 plats; accueil 192. Le menu garde des plats génériques BMBD. Matt doit arbitrer 10 vs 195 et approuver le mapping/prix/canal.
- BMBD apex/www : /healthz, Clover feed et /terms non lisibles; curl runtime DNS resolution exit 6; aucun code HTTP à conclure, aucun feed Clover 200 vérifié.
- Dernier credential gate applicatif #156 échoué sur secret Coolify à l'époque; secret non relu directement; CD récents documentaires ignorent ce check.
- Drive DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false, non synchronisé.

Actions : admin secret Coolify scoped BMBD; mainteneur/Matt review PR #42; Matt choix menu Place Afrique; opérateur preuves apex/www + Clover + /terms; Matt/TAKATAK provisioning #34; Matt/Pierre compliance; administrateur intégrations réactive Drive. Aucun mail, merge, approbation, transaction, migration ou déploiement applicatif.


## Statut actualisé — 11 décembre 2026, 23:05 UTC

**NON CERTIFIÉ 100 % LIVE.**

- Main 8049b3d7cb7f6657e9fcacdf34e3947e066c5cc8; app SHA visé 984c7112f540485da55dc3e36093246f57b04954. CI main #259 / 48893757012 success 2/2; CI app #258 / 48885378095 success 2/2.
- CD app #188 / 48885495194 failed : secret Coolify repository manquant; bmbd.ca health renvoie 2d547be0f50e200a4da926d0d208ee5696ef772a au lieu de 984c. Aucun deploy/sync. CD #189 documentation-only; #190 skipped.
- PR #42 OPEN/DRAFT, head d751f9b717c26bae0230aca8e2069b0569c7fc3f, CI #260 success 2/2, 0 reviews. PR #45 OPEN/DRAFT head 0f1a578c7498bfbe2ac909cb418069ec76662c50, CI #261 success 2/2, 0 reviews. PR #47 OPEN/DRAFT head 7f36dd55f1b59624115c7ddb212f584e29ef8def, CI #262 success 2/2, 0 reviews. Toutes attendent revue/décision propriétaire.
- Le code app 2d547 ajoute le service traiteur NOEL (Clover ID 7X4NWSHNHSJTM, 434,88 $) au menu partagé; le code app 984c ajoute les 8 domaines .ca allowlistés.
- Place Afrique alias run #48 / 48894085576 success 3/3 : GET /,/menu,/order,/robots,/sitemap,/healthz HTTP 200, TLS vérifié, health SHA 2d547, accueil 193 / menu 17 catégories 196. No external order href sampled; rewards/gift cards not active/confirmed. PR#1 still DRAFT.
- bmbd.ca current web reader : 192 articles / menu 17 catégories-195 products. Clover feed, /terms, www and /healthz not readable by web reader; CD#188 saw apex health old SHA. Counts differ between apex and alias.
- Eight .ca aliases in code not proven LIVE; direct web reader couldn't open them. Registrar action A->209.145.49.63 (keep MX/SPF) then operator verifies.
- Drive DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; no mirror sync.
- #34 missing master/vendor/tenant/source_merchants/read-only key/prod config/approved migration window; #36 no-merge/no-deploy; Matt/Pierre legal validation still outstanding.

Actions: admin provisions Coolify token scoped only BMBD; operator release 984c and checks apex/www/aliases/TLS/Clover feed parity/terms; Matt/maintainer reviews #42/#45/#47; Matt resolves Place Afrique PR #1 description against clone-all/shared-menu order; registrar admin checks .ca DNS; Matt/TAKATAK #34 provisioning; Matt/Pierre legal approvals; admin re-enables Drive.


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


## Mise à jour de continuité — 2026-12-13 20:26 HNE

**Verdict : NON CERTIFIÉ 100 % LIVE.** Main `8f7a3d00afcfb8d229b58c8eaabd339fa252972e`; dernier commit applicatif `230531df132cf5aec0dad768a5dfc06f22b3b585`. CI #353 / run `49191594444` SUCCESS 2/2. Deploy #292 / run `49191681584` SUCCESS documentaire seulement; `deploy_required=false`, tous les gestes de production SKIPPED. PR #55 OPEN/DRAFT, CI #348 vert, revue/autorisation requises.

Accueil public (crawl « today ») : 193 articles, deux lieux. Menu (crawl « 2 days ago ») : 17 catégories / 195 produits. Rewards en préparation, achat de cartes-cadeaux indisponible. Le lecteur web ne permet pas de lire /healthz, Clover API, catalogue mobile, /terms ni /order; aucune réponse HTTP/SHA actuelle n'est revendiquée. Dernière preuve directe historique 03:42 HNE : SHA 2d547be0, feed Clover 503, checkout flags false.

Dockerfile exact-SHA déjà correct; runbook corrigé et test de régression ajouté. Concurrent La Diperie documenté dans COMPETITOR.md. Restent le secret Coolify admin, la revue PR #55, CD réel, preuve exact-SHA, Clover/checkout, textes légaux/Loi 25/EFVP, Rewards/cartes-cadeaux et confirmation adresse 6280/6284. Journal Drive synchronisé et relu (révision AIABs58Cbi6J1Ec6jYlHLL2O5JChPWKKuMzMOZFLJrMSiBtM8Xk1VN9iQDbaLp3ptmdNswBTQ1S9hxtcIXRLbjthWjZyvxo92PWDDm9Eegs).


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



## BMBD — statut courant — 13 décembre 2026, 23 h 28 HNE
**VERDICT : NON CERTIFIÉ 100 % LIVE / NO-GO PRODUCTION.**

- main `c392a7812bf3ffc2a3f499fd7e687c26b0d94c27`; PR #58/#59/#60 fusionnées; CI main #384 / 49212367404 SUCCESS 2/2.
- Déploiement #323 / 49212454408 FAILED : secret Actions Coolify absent. Aucun sync Coolify ni déploiement n'a été exécuté.
- Production apex/www : health HTTP 200 mais SHA servi `2d547be0f50e200a4da926d0d208ee5696ef772a`, pas `c392a7812bf3ffc2a3f499fd7e687c26b0d94c27`.
- Clover feed HTTP 503; /terms HTTP 404; catalogue 193/17; menu 17/196; checkout onlineOrdering/card/interac false.
- Prochaine priorité : administrateur configure le secret app-scoped; opérateur admin vérifie la configuration Clover et rétablit les trois lectures REST; ensuite CD exact-SHA et contrôle pré-paiement. Aucune commande ni paiement.
- La Diperie reste le benchmark dessert; ne créer aucune variante ni allégation sans source Clover/marchand validée.



## Correction de référence GitHub — après miroir des notes
Le SHA `c392a7812bf3ffc2a3f499fd7e687c26b0d94c27` est le dernier SHA applicatif fusionné et testé par le CD #323; il demeure le candidat applicatif non déployé. Le commit `bfbb6a1cb9a03b4452616ba97f11e3cec0b93ed1` est un commit documentation-only de miroir des notes sur main, sans changement applicatif ni déploiement. Ne pas interpréter c392a comme la tête Git main après le commit documentaire.


## BMBD — continuation / contrôle de finalisation — 14 décembre 2026

**VERDICT : NON CERTIFIÉ 100 % LIVE / NO-GO production.**

- Dépôt : `takatakca/BMBD.CA`, branche `main` = `718baf0afe18f3f9d93be12ad70061378272fc2c` (documentation-only). Dernier SHA applicatif fusionné connu : `c392a7812bf3ffc2a3f499fd7e687c26b0d94c27`; il n'est pas prouvé en production.
- CI main #386 / run [49213401948](https://github.com/takatakca/BMBD.CA/actions/runs/49213401948) : SUCCESS. Deploy #330 / run [49219737482](https://github.com/takatakca/BMBD.CA/actions/runs/49219737482) : SKIPPED; aucun déploiement. Le dernier CD applicatif #323 / run [49212454408](https://github.com/takatakca/BMBD.CA/actions/runs/49212454408) a échoué au credential gate avec `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` La présence actuelle du secret n'a pas été vérifiée; sa valeur n'a jamais été lue.
- PR [#61](https://github.com/takatakca/BMBD.CA/pull/61) : OPEN / DRAFT / non fusionnée / mergeable=true, HEAD `3e8a8315ca657547cdb0cd913c681e565750d282`, base main `718baf0...`; aucune review enregistrée. CI #391 / run [49219651878](https://github.com/takatakca/BMBD.CA/actions/runs/49219651878) : SUCCESS, 2/2 jobs. Le dernier commit PR ne change que le test `scripts/test_bmbd_deploy.py`; il ne crée pas la route légale et ne déploie rien.
- Le workflow de release manuel existe seulement dans la PR #61 non fusionnée. Il exige le SHA exact de main, la CI push réussie, les confirmations pré-vol Coolify/DB/backup/restore/rollback, l'approbation légale FR/EN/Loi 25/EFVP et une confirmation explicite de release. Son pré-vol exige aussi un feed Clover complet (items/categories/modifierGroups) et le checkout mobile `onlineOrdering=true` / `card=true` avant toute écriture Coolify.
- Contrôle du code sur HEAD PR #61 : aucun fichier de route `terms` dans `src/routes`, aucune entrée correspondante dans `src/routeTree.gen.ts`. Le workflow vérifie la présence de `createFileRoute("/terms")` dans le candidat; le candidat actuel échoue donc aussi à ce contrôle. Les textes légaux FR/EN approuvés et les pièces Loi 25/EFVP ne sont pas fournis.
- Production publique : `https://bmbd.ca/` et `/menu` sont lisibles. La page d'accueil annonce 193 articles; `/menu` affiche 17 catégories / 196 produits. Rewards indiquées en préparation; l'achat en ligne de cartes-cadeaux est indisponible. Ces pages ne prouvent ni la santé API, ni le feed Clover, ni le checkout, ni la parité.
- Les GET bruts de `/healthz`, `/api/public/clover-menu` et `/terms` n'ont pas pu être remesurés dans cette passe (lecteur web inaccessible; curl runtime DNS exit 6 / HTTP 000, qui n'est pas un statut HTTP serveur). Dernière preuve HTTP brute conservée dans le journal à 00 h 09 HNE : apex/www `/healthz` 200 mais ancien SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`; Clover 503; `/terms` 404. Ne pas présenter ces anciens codes comme une mesure fraîche.
- Aucun avis/review opérationnel n'est apparu : PR #61 sans review; aucun workflow_dispatch de release; aucun déploiement.

### Blocages et suite exacte
1. Administrateur GitHub : provisionner directement un secret Coolify limité à l'application BMBD `td7hwku7bjyfq5gb82fotapc`; ne jamais lire, demander ou consigner sa valeur.
2. Opérateur Coolify autorisé : confirmer l'application, image/digest, variables runtime (présence booléenne seulement), PostgreSQL/migrations, sauvegarde, restauration isolée et rollback.
3. Admin/marchand Clover : rétablir items/categories/modifier_groups à HTTP 200, vérifier inventaire et parité complète; confirmer groupes/options/prix des deux gâteaux, adresse 6280 vs ancienne référence 6284 et succursales. Aucune commande ni paiement de test.
4. Propriétaire/responsable vie privée : fournir et approuver les conditions FR/EN, délégation Loi 25, inventaire des collectes/tiers/durées et EFVP; ajouter ensuite la route `/terms` au code avec contenu approuvé.
5. Faire revoir et approuver la PR #61; après les prérequis et une autorisation explicite de release, exécuter le workflow manuel sur le SHA exact de main, puis prouver apex/www, SHA complet, health, Clover 200 + parité, catalogue mobile, checkout et `/terms`. Arrêter avant toute soumission de commande.
6. Rewards, cartes-cadeaux, checkout/paiement et validation mobile réelle restent non certifiés.

Aucun merge/fermeture/review, déploiement, rerun manuel, migration, lecture/modification de secret, mutation DNS/Coolify/Clover, commande, achat, paiement, reset, courriel ou envoi externe effectué dans cette continuation. Les seules écritures de cette passe sont les notes GitHub et Drive.

## BMBD — PR #61 hardening follow-up — 14 décembre 2026

- PR [#61](https://github.com/takatakca/BMBD.CA/pull/61) reste OPEN / DRAFT / non fusionnée, sans review; HEAD `f0272045a86e483e72bcb0c7958727b7baa85909`. CI #393 / run [49221312924](https://github.com/takatakca/BMBD.CA/actions/runs/49221312924) : SUCCESS, 2/2 jobs. Aucun Deploy run n'est associé à ce HEAD PR.
- Sur la branche Draft existante, le workflow a été durci : suppression du déclencheur automatique `workflow_run`; release uniquement par `workflow_dispatch` sur main avec les trois confirmations exactes; relecture du SHA main immédiatement avant la première mutation Coolify et une seconde fois avant la mise en file du déploiement. Tests de régression ajoutés pour l'absence de déclencheur automatique et les deux gardes SHA. Aucun merge ni déploiement.
- Vérification du workflow sur le candidat : `workflow_run:` absent, `workflow_dispatch:` présent, deux gardes SHA présentes. Les tests CI du candidat sont verts.
- Main reste `2b93fde0317be2035e8c00f66339a5bae2f6d29e`; CI #392 / run `49220528560` SUCCESS. Le workflow actuellement sur main conserve encore l'ancien déclencheur `workflow_run` jusqu'à revue/merge de PR #61. Deploy #331 / run `49220629145` est SUCCESS documentaire seulement : les étapes credential Coolify, sync, queue, observation et preuve LIVE sont toutes SKIPPED. Aucun déploiement.
- PR #61 ne crée toujours pas la route `/terms`; le candidat en est dépourvu. Le pré-vol exige encore un feed Clover complet HTTP 200 et le checkout mobile `onlineOrdering=true` / `card=true` avant toute écriture Coolify. Les conditions FR/EN approuvées, délégation Loi 25, inventaire et EFVP restent requis.
- Dernier relevé direct consigné dans le journal Drive à 00 h 31 min 36 HNE : les GET bruts apex/www (`/healthz`, Clover, catalogue mobile, `/terms`) et l'accès Coolify ont échoué par DNS/timeout (curl exit 6 ou 28, HTTP 000, qui n'est pas un statut serveur). Derniers codes HTTP bruts antérieurs encore disponibles : à 00 h 09, health 200 sur ancien SHA `2d547be0...`, Clover 503, `/terms` 404. Aucun statut serveur frais certifié.
- Aucun avis opérationnel n'est apparu : aucune review PR #61; pas d'autorisation de release; PR toujours Draft. Le main reste sur l'ancien workflow jusqu'à décision propriétaire.

**VERDICT : NON CERTIFIÉ 100 % LIVE / NO-GO production.** Blocages inchangés : review/autorisation propriétaire, secret Coolify app-scoped et accès opérateur, rétablissement Clover/parité, documents juridiques approuvés et route /terms, puis preuve exact-SHA apex/www. Aucune commande, achat, paiement, reset, courriel, envoi externe ou mutation de production.

## BMBD — PR #61 CI finale du hardening — 14 décembre 2026

- PR [#61](https://github.com/takatakca/BMBD.CA/pull/61) toujours OPEN / DRAFT / non fusionnée / sans review; HEAD actuel `8726160afbe97bc3d08e319f2213325e9c41a9a1`, base main `718baf0...`. CI #394 / run [49221622440](https://github.com/takatakca/BMBD.CA/actions/runs/49221622440) : SUCCESS, 2/2 jobs.
- Le dernier commit de la branche ajoute des cas de tests hors ligne sur les deux gardes SHA : SHA identique, dérive, JSON invalide, SHA manquant et erreur réseau. Les tests vérifient que les deux étapes refusent toute continuation sauf réponse exacte correspondante. Le workflow candidat reste manuel uniquement, sans `workflow_run`, avec confirmations exactes et contrôles SHA avant mutation et queue.
- Main courant `df298247a9a671473fa3f51daa2ae7271c51c156`, commit documentaire uniquement. CI main #395 / run [49221717639](https://github.com/takatakca/BMBD.CA/actions/runs/49221717639) : SUCCESS 2/2. Deploy #334 / run [49221835143](https://github.com/takatakca/BMBD.CA/actions/runs/49221835143) : SUCCESS documentaire uniquement; credential Coolify, sync, queue, observation et preuve exact-LIVE tous SKIPPED. Aucun déploiement.
- Le workflow de `main` conserve encore l'ancien déclencheur automatique `workflow_run`; le correctif manuel-only est dans PR #61 seulement. Il ne sera actif sur main qu'après revue/merge. Aucune review n'est enregistrée et aucune approbation opérationnelle n'est apparue; ne pas fusionner ni publier sans décision propriétaire.
- Blocages de production inchangés : secret Coolify app-scoped / accès opérateur et pré-vol DB/backup/rollback; Clover complet HTTP 200 + parité et checkout actif; route `/terms` absente du candidat et textes FR/EN / délégation Loi 25 / inventaire / EFVP manquants; preuve HTTP fraîche exacte-SHA apex/www et test mobile réel absents. Dernières sondes brutes 00:36:32 HNE : DNS/timeout, HTTP 000; derniers statuts HTTP historiques 00:09 : health ancien SHA 200, Clover 503, terms 404.

**VERDICT : BMBD NON CERTIFIÉ 100 % LIVE / NO-GO production.** Aucun merge, review, dispatch, déploiement, migration, secret lu/modifié, mutation DNS/Coolify/Clover, commande, achat, paiement, reset, courriel ou envoi externe.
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

## Cycle 3 — relevé public indépendant et limites réseau — 14 décembre 2026

### Pages lisibles en GET anonyme
- https://bmbd.ca/ : page lisible. Titre HTML encore « Bin Molle & Bin Dure : desserts à NDG, ouvert jusqu’à 23 h »; H1 « Envie de BMBD? »; l'accueil annonce 193 articles et 17 catégories (lecture web du 14 décembre 2026, refs turn575235view0, lignes 11–15 et 61–65).
- https://bmbd.ca/menu : page lisible, 17 catégories / 196 produits; titre HTML encore anglais « Full menu | Bin Molle & Bin Dure Montréal » (ref turn575235view1, lignes 8–13). Écart affiché 193 vs 196 non résolu; aucune modification de catalogue effectuée.
- https://bmbd.ca/order : page lisible, H1 « Commander NDG », interface FR, 17 catégories et 16 desserts exposés dans le premier bloc; titre HTML anglais « Order online | Bin Molle & Bin Dure — Pickup & Delivery » (ref turn575235view2, lignes 7–18). PR #62 demeure brouillon; texte commercial non changé.
- /rewards : le site indique qu'aucun point n'est accumulé et que l'inscription n'est pas disponible (ref turn575235view3, lignes 8–13).
- /gift-cards : l'achat et l'envoi en ligne ne sont pas actifs; l'aperçu précise qu'aucun paiement n'est perçu et qu'aucune carte n'est envoyée (ref turn575235view4, lignes 8–13 et 31–43).
- Aucune navigation par clic, aucun formulaire, commande, panier soumis, achat ou paiement n'a été effectué.

### Endpoints / vérifiabilité
- Depuis le runtime de cette session, curl GET sur bmbd.ca et www.bmbd.ca a échoué avant HTTP : curl: (6) Could not resolve host, code HTTP 000. C'est un blocage DNS du runtime, pas une preuve que l'origine HTTP est hors service.
- Le lecteur web n'a pas pu ouvrir /healthz, /api/public/clover-menu, /api/mobile/v1/catalog, /checkout ni /terms; il n'en dérive aucun statut HTTP frais.
- Dernière preuve CI préexistante sur ces endpoints demeure celle documentée à 07:29 UTC (run #440) : /checkout 200 et /terms 404 sur apex/www, mais elle est historique et ne remplace pas une nouvelle sonde runtime. Le dernier feed Clover détaillé documenté demeure 503. Aucun exact-SHA LIVE actuel ne peut être revendiqué.

### Décision
- Conserver les écarts à corriger après revue éditoriale/propriétaire; ne pas éditer le catalogue, les prix, les fonctionnalités de récompenses/cartes-cadeaux ou le checkout sur la base de ces seules observations.
- Verdict maintenu : NO-GO / NON CERTIFIÉ 100 % LIVE.
 

## Cycle 2 — statut CI/CD et portée LIVE — 14 décembre 2026 — vérification du checkpoint 08:xx UTC

- `main` à `fe3cf29be2ca9965babbbc70d08aa4442f046598`; CI #477 / `49243964403` est SUCCESS 2/2. CD #418 / `49244279948` est SUCCESS comme contrôle documentaire uniquement : `deploy_required=false`, secret Coolify non lu, synchronisation/PATCH/queue/observation/preuve exacte-SHA tous SKIPPED. Aucun déploiement n'a eu lieu.
- PR #61 reste un brouillon owner-only/manual-only, ouvert et non revu; HEAD `bdfd836f5eb27546ac65f075a209596e39174ccf`, base `5f0bd97f4b6b603b2661aa01744d3d6efca9bd77`. Runs précédents #473/#474/#476 ont échoué dans le test de garde offline; l'erreur #476 est maintenant comprise comme compteur de GET perdu en substitution de commande Bash. Le mock actuel utilise le journal des requêtes et une réponse post-PATCH construite à partir du PATCH local. Run #479 / `49244036881` reste PENDING; le résultat n'est pas présumé.
- Lecture publique GET seulement : accueil 193 articles; menu 17 catégories / 196 produits; commande 17 catégories / 16 desserts listés; récompenses non activées; achat/envoi des cartes-cadeaux non activés. Ces pages montrent l'accessibilité éditoriale, pas la disponibilité des paiements.
- `/terms` non lisible par le lecteur web actuel (pas de statut HTTP obtenu); preuve réseau #440 antérieure : 404. Clover 503, API mobile checkout/card false et ancien SHA LIVE restent des observations historiques du probe #379; aucune mesure HTTP fraîche n'a été faite ici.
- Drive : `google-drive` `DISABLED_BY_ADMIN`, politique `NOT_AVAILABLE`, `installed=false`; synchronisation impossible et non effectuée.
- Blocage restant : aucun exact-SHA LIVE n'est prouvé, Clover/checkout non certifiés, /terms et l'approbation légale/EFVP manquantes, PR #61 non approuvée. Pas de secret lu; aucun accès ou changement Coolify, DNS, Clover ou production.

**Statut : NON CERTIFIÉ 100 % LIVE / NO-GO.**


## Cycle 3 — statut consolidé et décision — 14 décembre 2026

- HEAD main de référence : 1fe2eba3aab43759c32d03cf0127cddad708f7c6. CI #482 / run 49244631756 reste PENDING à l’instant de rédaction; CD #419 / run 49244642826 est SKIPPED, sans job de déploiement exécuté.
- PR #61 reste OPEN / DRAFT / sans review / mergeable=false. HEAD bdfd836f5eb27546ac65f075a209596e39174ccf; base 5f0bd97f4b6b603b2661aa01744d3d6efca9bd77. CI #479 / 49244036881 : SUCCESS 2/2. Le succès ne vaut pas approbation, fusion ou vérification live.
- Le diff de #61 supprime des sections historiques dans HANDOFF.md et BLOCKERS.md. Exiger une réconciliation de notes et une revue indépendante avant toute fusion. Ne pas force-push, reset ou merge.
- PR #62/#63/#65 restent Draft sans review et non mergeables; #64 est TEST ONLY, Draft, mergeable, CI #480 en cours; #50 test-only, Draft et non mergeable.
- Le CD #418 précédent a réussi uniquement en mode documentation (deploy_required=false, sync/credential/queue/observe/exact proof skipped). Le CD #419 actuel est skipped. Aucun changement de Coolify, DNS, Clover ou production.
- Le message exact du blocage credential historique #323 est : Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret. Secret actuel non lu et statut courant non connu.
- Clover 503 (#379) et /terms 404 (#440) sont des mesures historiques; aucun statut HTTP actuel n’est fourni par le lecteur web. Aucun exact-SHA LIVE démontré.
- Drive : DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false. Sync/read-back non disponibles.

**Statut : NO-GO / NON CERTIFIÉ 100 % LIVE.**


## Cycle 4 — validation finale des exécutions — 14 décembre 2026

- Main HEAD : 5586cc08e425a63c2b437a23a91074c9f731371e. CI #483 SUCCESS 2/2; le précédent run main #482 est CANCELLED. CD #421 SKIPPED; CD #423 SUCCESS doc-only, toutes les étapes liées à Coolify/production SKIPPED.
- PR #61 reste OPEN/DRAFT, base 5f0bd97..., HEAD bdfd836..., mergeable=false, sans revue. CI #479 SUCCESS 2/2, offline seulement. Sa suppression des sections de reprise HANDOFF/BLOCKERS reste un blocage de fusion à résoudre avant revue.
- PR #64 reste test-only et Draft; son HEAD a avancé à bcbb0f... et CI #484 SUCCESS 2/2. Le précédent CI #480 a échoué au lint sur l’ancien HEAD d2de536... à cause de deux lignes Prettier dans bmbd-mobile-catalog-proof.test.ts (192–193). Ne pas confondre le vieux run rouge avec le nouveau HEAD vert.
- PR #62/#63/#65 restent non fusionnables, Draft et sans review; PR #50 test-only non fusionnable. Aucun merge ou changement de ces branches dans ce fil.
- Coolify : erreur historique #323 exacte « Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret. »; statut du secret actuel inconnu, non consulté. CD #423 a ignoré credential/sync/queue/observe/proof.
- LIVE non certifié : pas d’exact-SHA fresh, Clover #379 HTTP 503 et /terms #440 HTTP 404 uniquement historiques; Drive DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false.

**Statut : NO-GO / NON CERTIFIÉ 100 % LIVE.**

## BMBD — current status — 2026-12-14 07:41 EST / 12:41:09Z (test run #558; current follow-up checkpoint 07:45 EST)

**Verdict: NO-GO / NOT 100% LIVE.** Main is `240dcb32b4be4fa8e0647c3677d8e38b7ad3116d` with push CI #490 SUCCESS, but production apex/www health still reports old SHA `2d547be0f50e200a4da926d0d208ee5696ef772a` (fresh GET-only CI #558, PR #70, 12:41:09Z). Clover feed is 503; mobile catalog 193/17/18 with online/card/Interac all false; /terms is 404. Main push did not deploy; workflow runs #491–#506 are skipped. Drive remains admin-disabled. Next release gates: Coolify credential via authorized admin, Clover live feed/option mapping, approved terms/Loi 25/EFVP, durable DB plus backup/restore/rollback, then exact-SHA proof. PR #70 is test-only, do not merge/deploy. No transaction, email, purchase, reset, sign-out, secret read or production mutation occurred.

## BMBD — status update — 14 December 2026, Cycle 8

**NO-GO / NOT 100% LIVE.** Fresh GET probe #558 shows both hosts healthy at old SHA 2d547be0f50e200a4da926d0d208ee5696ef772a, not current main 68b7f59bdf41b8c4cdb5832c2600d94b49623c0d. Clover feed HTTP 503; mobile catalog 193/17/18 and online/card/Interac false; /terms HTTP 404.

Source confirms the public Clover 503 masks missing REST merchant/token configuration or failure of any live inventory REST read. It does not prove which underlying cause occurred. Current main adds sanitized failure logs but has not been deployed. Deploy runs #509–#516 are skipped; CI #574 was pending at last read. Google Drive remains DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false. No app code or production changes.

## BMBD — état angle A, successor slot 5/15 — 2026-12-14

Main pré-append 187046c6c61ef1856f1e21f04b423d5f8f4ef0e0; CI #612 / 49297102635 SUCCESS 2/2. CD #552 / 49297518670 FAILED au gate Coolify; erreur exacte : Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret. Aucune synchro Dockerfile/queue/deploy/observation Coolify; preuve LIVE en échec.
20 PR ouvertes, toutes Draft. #73 CI #601 lint fail; #74 #603 lint fail; #75 #605 offline deploy-verifier fail; #64 #544 interaction fail; #61 #479 CI success mais mergeable=false. Les branches récentes sont non mergeables au relevé.
Drive recontrôlé : DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false. Le commentaire parallèle #7699865936 dit Drive accessible mais cette affirmation est contredite par le catalogue actuel; aucune sync/read-back.
Aucun marqueur slot 5/15/angle A exact trouvé; le workstream mobile parallèle #73–#75 est conservé et non dupliqué. Aucun GitHub Release listé.
Queue : correction CI des PR par mainteneur; revue/choix owner et décision Matt avant merge/release; admin pour credential sans exposer valeur; autorisations juridiques; Clover 200/parité, /terms approuvée, flags checkout, backup/restore/rollback, puis autorisation release + exact-SHA proof; Drive seulement après activation admin.

Statut : NON FINALISÉ / NO-GO / 100 % LIVE non certifié. Pas d'email, commande, paiement, secret lu, merge ou mutation production.

## Angle A — vérification finale post-écriture — 2026-12-14
- Commit documentaire précédent confirmé sur main : 9e1e90b95efbb5cb56e93eb10681da634c9f3863, parent 187046c6c61ef1856f1e21f04b423d5f8f4ef0e0; seuls HANDOFF.md, STATUS.md, TASK-QUEUE.md, WORKLOG.md modifiés, additions uniquement (34/10/17/15 lignes, aucune suppression).
- Read-back des quatre fichiers effectué après le commit : contenu angle A et queue présents; blobs : HANDOFF 28f3d30424685b1e78221c1818469b4a89a70a3b; STATUS b4291d2e6517594cfbc51e7d82106eb7c3bf6903; TASK-QUEUE 582ddf83846f8262fec2bb7a09ecfce339add77f; WORKLOG 3e17bd0cb7b59e27c10fe1b93916ebf8c6fb5714.
- Le push CI déclenché par l'append documentaire est run #613 / 49300238535, status queued au moment de la vérification; aucun résultat n'est présumé.
- HEAD main relu à 9e1e90b95efbb5cb56e93eb10681da634c9f3863; 20 PR toujours ouvertes dans le dernier snapshot; issue #20 reste la piste P0 de gouvernance et source du workstream mobile parallèle. Google Drive toujours non disponible dans le catalogue de cette session.
- Cet append de vérification ne modifie pas le code, workflow, production ni Coolify. NON FINALISÉ / NO-GO maintenu.


## Précision de périmètre — supersession des PR mobiles — 2026-12-14
Le commentaire de continuité #7699865936 énumère exactement les PR #66, #68, #69, #70, #71 et #72 comme « superseded ». Il n'inclut pas la PR #67; ne pas la regrouper avec cette liste sans autre preuve. Cette précision prévaut sur toute formulation abrégée « #66–#72 » dans les entrées précédentes.

 
## Contrôle public angle B — 14 décembre 2026 (Cycle 9)
- Audit détaillé et dix cycles : `PUBLIC-AUDIT-ANGLE-B-2026-12-14.md`.
- SHA applicatif main au départ : `187046c6c61ef1856f1e21f04b423d5f8f4ef0e0`; CI #612 / `49297102635` SUCCESS 2/2; deploy #552 / `49297518670` FAILURE au garde-fou `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.`
- GET public healthz dans #552 : status ok, service bmbd, ancien SHA servi `2d547be0f50e200a4da926d0d208ee5696ef772a`; le SHA main courant n'est pas certifié LIVE.
- Angle A réservé aux Draft PR #73 (métadonnées mobiles), #74 (accessibilité mobile), #75 (test exact-SHA); aucune duplication ni modification.
- Pages lues : /, /menu, /order, /offers, /locations, /about, /contact, /faq, /rewards, /gift-cards, /help, /support et /privacy.html. /robots.txt, /sitemap.xml et plusieurs endpoints n'ont pas été lisibles au lecteur public; ne pas en déduire 404.
- B : sitemap source incomplet pour routes éditoriales candidates; métadonnées encore EN sur plusieurs pages FR; HSTS/Permissions-Policy absents du helper applicatif mais présence edge inconnue; performance réelle et audit WCAG restent non mesurés. Réconciliation des heures/adresse/availability Uber Eats, compteurs catalogue, copy checkout et adresse légale en attente.
- Drive non disponible : DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false. Aucun changement de code/prod, Coolify, DNS, paiement ou commande. NON FINALISÉ.


## Cycle 10 / angle C — état canonique — 14 décembre 2026
- Rapport de référence : PUBLIC-AUDIT-ANGLE-C-2026-12-14.md (20 contrôles indépendants, seconde passe, queue décisionnelle).
- Main avant ce rattachement : 4a721eb8e683ec62bc5b5e6798c9f414d70c51fb; CI #624 / 49302663458 SUCCESS 2/2; CD #564 / 49302846771 SUCCESS documentaire, étapes Coolify et preuve LIVE SKIPPED.
- Le claim angle C existe déjà dans le rapport; ne pas en créer un autre ni modifier les PR des angles précédents.
- Issue #20 OPEN; Drive DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false. NON FINALISÉ / NO-GO.

## Cycle 11 — BMBD Deployment Recovery — 14 décembre 2026, 12 h 46 HNE

**État de livraison : NO-GO — 100 % LIVE non certifié.**
- Main : `2059c6b8a72dd0c1f003ff5d9be387d151b6735f` (commit documentaire).
- CI #625 / [49303642197](https://github.com/takatakca/BMBD.CA/actions/runs/49303642197) : SUCCESS 2/2 exact-SHA.
- CD #565 / [49303779726](https://github.com/takatakca/BMBD.CA/actions/runs/49303779726) : SUCCESS documentaire uniquement; credential, sync Coolify, deploy, observe et preuve LIVE SKIPPED. #567 / [49304865603](https://github.com/takatakca/BMBD.CA/actions/runs/49304865603) : SKIPPED. Aucun nouveau déploiement.
- Dernière observation production disponible : GET-only #558 / [49288416942](https://github.com/takatakca/BMBD.CA/actions/runs/49288416942), 12:41:09Z : health 200 mais ancien SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`; Clover 503; mobile catalogue 193 / 17 / 18 avec onlineOrdering/card/interac=false; `/terms` 404. Aucun GET frais disponible depuis cette session (DNS local échoue); ne pas présenter cette observation antérieure comme mesure instantanée.
- Main possède un logger Clover assaini mais pas de preuve qu'il est en production. Drive toujours `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; pas de sync/read-back.
- Les blocs P0 restent credential/autorisation Coolify, diagnostic Clover, textes légaux approuvés, checkout/DB/backup/rollback et exact-SHA live. Voir WORKLOG.md et BLOCKERS.md Cycle 11.

## Cycle 12 — BMBD Deployment Recovery — 14 décembre 2026 — reprise suivante

- HEAD main inchangé depuis Cycle 11 : `35e7f804fb8f10fd8271e2eb3aa48ba8f6c395b0`; aucun SHA récent démontré en production.
- CI #632 / [49352677127](https://github.com/takatakca/BMBD.CA/actions/runs/49352677127) toujours PENDING au dernier contrôle; CI #631 / [49352665740](https://github.com/takatakca/BMBD.CA/actions/runs/49352665740) en cours pour le job qualité, PostgreSQL annulé. Déploiements #568–#570 SKIPPED.
- Aucun nouvel accès public aux endpoints `/healthz`, Clover, catalogue mobile et `/terms`; le lecteur Web ne les a pas ouverts. La dernière preuve réseau disponible reste le run GET-only #558 (référence Cycle 11), pas une mesure du Cycle 12.
- PR #61/#70 restent OPEN/DRAFT; aucune approbation de release visible dans l'issue #20 (OPEN, 123 commentaires). PR #73–#75 non fusionnées. Aucun changement de portée BMBD.
- Google Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune synchro ni read-back.
- **NON FINALISÉ / NO-GO — 100 % LIVE non certifié.**

## Cycle 12 — précision des preuves — 14 décembre 2026

- Preuve GET-only la plus récente accessible : PR #75 CI #605 / [49292687608](https://github.com/takatakca/BMBD.CA/actions/runs/49292687608), `2026-12-14T13:12:06Z`. Apex + www : health 200, SHA servi `2d547be0f50e200a4da926d0d208ee5696ef772a`; catalogue 193/17/18; checkout désactivé; Clover 503; `/terms` 404; pages clés 200. Titres SSR menu/order/checkout EN.
- 193/196 réconcilié dans `src/lib/integration/__tests__/clover.test.ts` : 193 articles disponibles reliés à Clover + trois promotions téléphone/emporter seulement = 196 entrées de menu.
- CI #633 / [49353590662](https://github.com/takatakca/BMBD.CA/actions/runs/49353590662) SUCCESS 2/2 sur le commit documentaire `93882dbeaac89a5bf1a28fef547781cb2ca42d59`. CD #573 / [49353899560](https://github.com/takatakca/BMBD.CA/actions/runs/49353899560) SUCCESS doc-only, toutes étapes production SKIPPED.
- Test offline PR #75 corrigé sur sa branche Draft par commit `5a8827ecd819408e525b3b9b4b250f358a8457ed`; la sonde avait réussi; aucun merge/deploy. PR #75 toujours non mergeable/dirty au dernier GET.
- Aucun GET plus récent au contrôle; Drive reste désactivé admin. **NON FINALISÉ / NO-GO.**

## Cycle 13 — fleet supervisor / deployment recovery — 14 décembre 2026, 17 h 48 HNE

- Main `3078b9a5675c6e3d44b508593b9dbc1ead813792`; CI #634 SUCCESS 2/2; CD #574 doc-only SUCCESS, toutes étapes Coolify/deploy/exact-LIVE SKIPPED. [CI](https://github.com/takatakca/BMBD.CA/actions/runs/49354316424) · [CD](https://github.com/takatakca/BMBD.CA/actions/runs/49354469827)
- **GET probe fresh** via PR #75 #605 attempt 2 / [49292687608](https://github.com/takatakca/BMBD.CA/actions/runs/49292687608), observation 2026-12-14 22:50:25.776860Z, apex/www identiques : health 200 mais ancien SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`; catalogue 193/17/18; onlineOrdering/card/interac=false; Clover 503; /terms 404; pages / /menu /order /checkout 200, FR lang mais titres menu/order/checkout EN. Sonde GET réussie; le job quality échoue après coup sur deux marqueurs Python obsolètes du commit testé. PostgreSQL job SUCCESS.
- PR #61 et #70 toujours OPEN/DRAFT; #75 Draft, HEAD `5a8827ec...`, non mergeable/dirty, aucun check-run neuf après correction. Ne pas merger.
- Coolify : aucune action/API exposée. Blocage historique exact #552 : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.`; état courant secret non vérifié car CD #574 doc-only saute l'étape.
- Clover interne non accessible; feed public 503 sans cause unique prouvée.
- Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune sync/read-back.
- **NON FINALISÉ / NO-GO / 100 % LIVE non certifié.**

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

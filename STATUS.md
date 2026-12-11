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

## 2026-12-29 — Claude Opus 5.6 — noms de marque (claude/noms-de-marque-20261229)

Statut : done, NON déployé. Sur les 18 domaines autres que bmbd.ca, huit pages affichaient « BMBD » ou « Bin Molle & Bin Dure » : /account, /account/sign-in, /account/sign-up, /around-the-web, /connect, /orders, /phone-order et le titre de /terms. Chaque domaine affiche maintenant son nom, ses cuisines et son numéro ; Po Poulet n'annonce que Saint-Léonard. /connect ne reprend plus les fiches Google et réseaux de BMBD sur les franchises. routeTree.gen.ts régénéré (la route /terms y manquait). Contrôle : application compilée, 28 chemins × 19 domaines.
Reste : /privacy répond 404 sur les 19 domaines (texte légal à approuver par Matt). Déploiement manuel réservé au propriétaire (Deploy BMBD to Coolify).

## 2026-12-26 — Claude (Matt's order 19h06) — alertes de dépendances (claude/deps-audit-20261226)

Statut : done. `bun audit fix` (bun.lock seulement) : 30 alertes corrigées dans 10 paquets. Reste 5 (zod 1 haute, minimatch 4 modérées) : versions majeures, non faites. Local : 556 tests + 14 tests PostgreSQL, tests SQL, 31 tests de déploiement, typage, lint (0 erreur), build node-server. Aucun déploiement : le LIVE (d8788e6) n'est pas à jour.

## 2026-12-26 — Lane C4 (Claude Sonnet 5.6) — surlignage de recherche (fix/c4-search-highlight-20261226)

Statut : done. Surlignage corrigé (src/lib/search.ts + test). Aucun déploiement : le LIVE (d8788e6) n'est pas à jour.

## 2026-12-25 — Lane C1 (Claude) — XSS TanStack Start GHSA-qx66-fv34-fjm8

Versions épinglées : react-start 1.168.60, react-router 1.170.41, router-plugin 1.168.42. Type du composant d'erreur racine ajusté. Restent des avis hors portée (dont Vite, serveur de développement). Aucun déploiement : le LIVE n'est pas à jour.

---

## Mise à jour post-fusion et gate LIVE — 2026-12-12 (ChatGPT)

**Fusion :** PR #51 fusionnée, merge commit `018b120dbccfb715d2624807d9859f2361b704ff`; PR #51 fermée/merged=true. La CI post-fusion main run `49013699681` (#277) est COMPLETED/SUCCESS, 2/2 : qualité/build/typecheck/lint/tests/garde-fous Coolify hors ligne et PostgreSQL 16/migrations/isolation/commandes durables.

**Déploiement : NON EFFECTUÉ.** Le workflow `Deploy BMBD to Coolify` run `49013767695` a vérifié que la CI correspondait au HEAD actuel et a détecté les changements applicatifs, mais le contrôle de secret `BMBD_COOLIFY_API_TOKEN` a échoué car aucun secret reconnu n'est disponible. Les étapes de synchronisation Coolify, de mise en file du déploiement et d'observation sont SKIPPED : aucun appel API Coolify, aucune mise à jour de configuration ni aucun déploiement.

**Preuve LIVE exacte :** le GET public `/healthz` exécuté par le workflow a répondu avec `status=ok`, `service=bmbd`, mais le commit renvoyé reste `2d547be0f50e200a4da926d0d208ee5696ef772a`, différent du main fusionné `018b120dbccfb715d2624807d9859f2361b704ff`. Production reste donc NON LIVE au nouveau SHA. Le domaine vérifié dans le log de déploiement est `bmbd.ca`; la recette post-déploiement doit également contrôler explicitement `popoulet.ca` et `www.popoulet.ca`, avec /healthz exact-SHA, /locations et ses routes de détail, /menu et le catalogue mobile.

**Action Matt/admin seulement :** provisionner directement dans GitHub Actions le repository secret `BMBD_COOLIFY_API_TOKEN` (ou un des noms alternatifs déjà reconnus par le workflow). Ne jamais copier la valeur dans ChatGPT, GitHub Worklog ou Drive. Après configuration par le propriétaire, relancer le workflow et contrôler la preuve exacte. Clover MFA, secrets marchands et paiements demeurent réservés à Matt.

**Drive :** Google Drive est toujours `DISABLED_BY_ADMIN / NOT_AVAILABLE`; aucune lecture ou écriture Drive possible dans cette session, aucune synchronisation miroir n'est revendiquée.

Aucun paiement, commande, achat, transaction, MFA Clover, secret, changement DNS, changement de compte/e-mail, reset, déconnexion ou courriel effectué.

Signé : ChatGPT (assistant, session de projet déléguée) — 2026-12-12 EST.

---

## CI corrective pass — PR #51

CI pull-request run `49013444971` on `269cf639e0f449061fd897cb1491c2015dba96d7`: Nitro build and TypeScript passed; lint failed only on six Prettier formatting findings in the new alias-isolation test and `locations.index.tsx`. PostgreSQL migrations and tenant/integration steps showed no failures. A formatting-only follow-up commit is being prepared; no behavioral scope, migration, deployment or production operation added.

Signed: ChatGPT (assistant, delegated project session) — 2026-12-12 EST.

---

## Po Poulet — correctif résidu de marque, 2026-12-12 (ChatGPT)

Avant : main `e6af189d69385bc9b671c9ad243a45e4f9f13784`, CI push `49012534430` SUCCESS 2/2. PR #42/#45/#47 déjà fusionnées. La preuve de provenance consignée précédemment attribue `popoulet.ca` à l'app BMBD Coolify `td7hwku7bjyfq5gb82fotapc`, dernier SHA de santé observé `2d547be0f50e200a4da926d0d208ee5696ef772a`; PR #2 de POPOULET.CA est distincte et n'est pas la source servante. Le code propriétaire `src/config/brands.ts` limite Po Poulet à `st-leonard` et interdit toute mention NDG, mais plusieurs sections partagées utilisaient encore le registre global BMBD.

Pendant : branche `taktak/popoulet-remaining-brand-residue-2026-12-12` créée depuis ce main. Correctifs proposés : sélection de la cuisine déclarée par marque, carte sans listing Google BMBD, avis Google BMBD masqués sur alias, index/détail `/locations` limités aux cuisines déclarées, titres de marque et marketplace links filtrés selon la marque. Tests de non-régression ajoutés.

Aucune migration, écriture Clover, commande, paiement, achat, reset, changement DNS, secret, compte, déconnexion ni courriel. Le déploiement reste bloqué par le secret Actions `BMBD_COOLIFY_API_TOKEN` que Matt/admin doit saisir lui-même. Drive : `DISABLED_BY_ADMIN / NOT_AVAILABLE`; aucune écriture Drive possible, aucun miroir revendiqué. Après la CI, créer/relire PR, ne merger que si les checks sont verts, puis vérifier le CD (qui doit rester bloqué au secret s'il manque) et réactualiser la recette LIVE après déploiement autorisé.

Signé : ChatGPT (assistant, session déléguée par Matt) — 2026-12-12 EST.

---

# WORKLOG — BMBD.CA

Date : 2026-12-10  
Référence GitHub : `takatakca/BMBD.CA` / `main`

## Reprise et lecture
- Dépôt BMBD identifié par le nom exact : `takatakca/BMBD.CA`, ID `1440492549`, branche par défaut `main`.
- Relecture avant action : `NOTES.md`, `BLOCKERS.md`, `AUDIT-ETAT-2026-12-05.md`, `FINALISATION-2026-12-07.md`, `README.md`, structure `.github/workflows`.
- Connecteurs visibles dans la session : GitHub, Gmail, Browser, Files; aucun Google Drive, Clover, Coolify, DNS ou hébergement. Le navigateur connecté ne montrait aucun onglet Drive.
- Pas d'action sur les autres projets.

## Réconciliation GitHub
- PR #3 vérifiée fusionnée : `2e15114ec81ad061ed48debd31bf270da51ef883`.
- PR #5 vérifiée fusionnée : `da53b464f7745d6f33459922ac2897c48b22676b`.
- PR #6 vérifiée fusionnée : `2f4b82bc5a91fe66f7308c464e2f5557f3118692`.
- PR #7 vérifiée fusionnée : `b4985333d7e9b7045a541383bf80ca7512ffd7d2`.
- PR #4 logo revue : head `d57c56a1b6cea7209c3781adc9c5010c5aad8b78`; compare avec main `b4985333...` : 6 commits de retard et aucune collision de chemins (15 fichiers logo vs 9 fichiers des commits plus récents); image PNG d'origine récupérée depuis GitHub et inspectée visuellement.
- PR #4 fusionnée à `31fbf9e35db0e3be0f92167be3f3adf8b5cdded8`, avec main conservé comme premier parent. État PR #4 revérifié : closed, merged=true.
- Vérification de code main : `src/routes/healthz.ts` indique `service: "bmbd"`; `src/routes/menu.tsx` indique « The full BMBD menu »; logo et manifeste PWA référencent les nouveaux assets.

## Tests / CI vérifiés
- PR #4 head `d57c56a...`, run `48658433436` : jobs typecheck/lint/tests/build et PostgreSQL terminés avec succès; PR indique 289 réussis / 14 ignorés.
- Main `b4985333...`, run `48660658510` : les deux jobs CI terminés avec succès.
- Main post-logo `31fbf9e...`, run `48661079192` (#31) : état `queued` au dernier contrôle, deux jobs en attente. À recontrôler; pas de conclusion verte encore.
- Aucun test local lancé dans cette session (aucun clone de travail local accessible par les outils GitHub seuls).

## Contrôle public
- Ouverture de `https://bmbd.ca/` et `https://bmbd.ca/menu` le 2026-12-10 : le site répond; vitrine BMBD et adresses affichées, mais home conserve des références PPP et /menu sert H1 « The full PPP menu ». Menu indiqué : 17 catégories / 173 produits.
- `https://bmbd.ca/healthz` et les assets logos n'ont pas pu être certifiés par le lecteur web. `curl` local a échoué : `Could not resolve host: bmbd.ca`.
- Les observations publiques ne permettent pas d'identifier le commit de production; `d4425854a90098404fbb2e2410c26c8d35b3dc89` est uniquement le dernier SHA ancien consigné.
- Aucun accès Coolify, aucun redéploiement, aucun redémarrage, aucun changement DNS.

## Actions externes non exécutées
- Aucune écriture/lecture directe Google Drive; notes miroir non mises à jour.
- Aucune action Clover; 19 IDs non obtenus.
- Aucun paiement, achat ou commande réelle.
- Aucun document Loi 25 ni texte contractuel inventé.
- Aucun email d'achèvement envoyé; condition non remplie.

## Prochain point de reprise
Commencer par le workflow #31, puis accès et redéploiement Coolify, vérification de la version LIVE, Clover, documents Loi 25/conditions et mise à jour miroir Drive. Voir `HANDOFF.md` et `TASK-QUEUE.md`.


## Addendum — CI et disponibilité des intégrations
- Le workflow main #31 `48661079192`, associé au code `31fbf9e`, est terminé `completed/success`; les deux jobs et chaque étape sont verts.
- Le commit documentaire `1027f332360b2469e5b2a6412984cbde930aba2a` a créé HANDOFF/STATUS/TASK-QUEUE/WORKLOG et actualisé NOTES/BLOCKERS; la consultation GitHub des notes confirme leurs blobs et leur contenu.
- Plugin Google Drive découvert, mais état `DISABLED_BY_ADMIN`, politique d'installation `NOT_AVAILABLE`. Recherche plugin pour Coolify et Clover : aucun connecteur pertinent exploitable.

## Reprise du 10 décembre — après les PR nº 8 et nº 9

Les deux PR ont été fusionnées après réussite de leur CI. La politique conserve ses trois langues et le partage de l’accueil utilise les métadonnées du logo. Les fichiers de polices sont servis par BMBD dans la révision de la PR nº 10. Le contrôle de la note canonique Drive et de la copie du logo a réussi. Le journal privé du projet contient l’inventaire technique préliminaire. La tâche Coolify est déjà en file selon la relève. Le dernier contrôle HTTPS direct des deux domaines renvoie encore d4425854. Les 19 identifiants Clover et les validations documentaires demeurent ouverts.


## Addendum — runbooks et diagnostic technique (10 décembre 2026)

- PR #13 fusionnée au commit 4ba84bd084874e4f72aa75dd24c77fc57cde9bf6; quatre fichiers préparatoires relus et présents dans main : LIVE-VERIFICATION-2026-12-10.md, COOLIFY-RUNBOOK.md, CLOVER-EXECUTION-PACK.md, LOI25-PREASSESSMENT.md.
- Le runbook a été complété après inspection de src/lib/integration/integrations.functions.ts, src/lib/integration/core/credentials.server.ts, src/lib/integration/providers/clover/config.server.ts et api.server.ts.
- /admin/integrations est un écran admin read-only protégé par requireAdmin(); il présente uniquement les bits de présence de paramètres et la readiness/capacités des fournisseurs; aucun secret n'est rendu. Cet écran ne vérifie pas à lui seul que les API REST Clover répondent.
- Source du 503 : fetchLiveInventory retourne null si CLOVER_API_TOKEN/CLOVER_API_KEY ou CLOVER_MERCHANT_ID absent, ou si un des appels REST items, modifier_groups, categories échoue/non-200/timeout 12s. Cette explication est publiée comme commentaire sur PR #12 et #13.
- PR #12 Clover et PR #13 runbooks: PR #13 est fusionnée; PR #12 reste ouverte et CI run #45 encore queued/in_progress au dernier contrôle.
- Contrôle public et curl réessayés : domaine public partiellement accessible au lecteur (accueil et menu), mais stale PPP; curl n'a pas résolu les domaines dans ce runtime. Aucune vérification LIVE réussie des endpoints protégés/logo/healthz.
- Aucune action Coolify, aucune écriture Clover, aucune commande/paiement, aucune modification DNS. Aucun courriel TERMINÉ envoyé.
undefined

## Worklog — résultat réel du déploiement automatisé
- Main #71 / run `48670409149` sur `8e3c31929ba248f1aed53be673cdda7d7a6fc236`: les jobs qualité et PostgreSQL ont terminé success.
- Workflow CD #1 / run `48670622404`: workflow_run a confirmé le même SHA; l'étape de credentials a échoué avant appel Coolify, car `BMBD_COOLIFY_API_TOKEN` et `COOLIFY_TOKEN` étaient absents/vides. Toutes les étapes de modification Dockerfile inline, SOURCE_COMMIT, POST deploy, observe deployment et public proof ont été skipped. Aucun changement Coolify et aucun déploiement effectués.
- Action externe requise : administrateur ajoute repository Actions secret `BMBD_COOLIFY_API_TOKEN`, token Coolify à portée minimale sur la seule app `td7hwku7bjyfq5gb82fotapc`, puis relance le workflow. Valeur jamais affichée ou conservée ici.
- Variables Clover runtime indépendantes à vérifier une fois l'accès rétabli : `CLOVER_MERCHANT_ID`, `CLOVER_API_TOKEN`/ `CLOVER_API_KEY`, `CLOVER_ENV`.
- Toujours aucun paiement, commande, écriture Clover, changement DNS, ni email TERMINÉ.


## Reprise de contrôle public + CD — 10 décembre 2026
- CI main #73 `48670950255` sur `1b33468`: completed/success 2 jobs. CD run #3 `48671193864` attempt 2: rerun du job échoué; current-main SHA guard success, credential guard failure : `Missing BMBD_COOLIFY_API_TOKEN or COOLIFY_TOKEN repository secret.` Déploiement non lancé.
- Site web : home H1 BMBD et adresses correctes, mais HTML title legacy « Pizza, Chicken & Poutine in NDG »; labels PPP dans l'extraction. Footer BMBD Direct. Menu H1 BMBD, 17 catégories/195 produits, offres téléphoniques 3 et téléphone visible sans ajout panier.
- Healthz deux domaines, feed Clover public, www root, logo PNG, pages privacy/deletion non vérifiables. Curl local DNS impossible. Pas de SHA LIVE.
- Drive connector status : DISABLED_BY_ADMIN / NOT_AVAILABLE; pas de sync possible.


## Journal après PR #21/#22
- PR #21 fusionnée `83d75c9` : patch Dockerfile base64, SOURCE_COMMIT create only on exact missing-variable 404, preuve de contenu enrichie.
- PR #22 fusionnée `07b4a1e` : l'exécuteur CI appelle `python3 scripts/test_bmbd_deploy.py`. Run PR #77 et main #78 ont fini success; le test hors ligne a été exécuté et réussi sur main #78.
- CD run #8 `48673968053` pour `07b4a1e`: SHA guard success puis credentials failure `Missing BMBD_COOLIFY_API_TOKEN or COOLIFY_TOKEN repository secret.` Toutes les étapes Coolify et Live proof skipped; aucune opération/déploiement.
- Public: /menu affiche BMBD, 17 catégories/195 produits et 3 promos téléphoniques distinctes (16,99/40,99/59,99); home H1 et adresses BMBD mais title legacy et footer PPP Direct. www/healthz/feed/logo/privacy inaccessibles au lecteur.
- Drive connector DISABLED_BY_ADMIN. Notes GitHub actualisées; aucune commande, paiement ou création Clover. Mail TERMINÉ non envoyé.


## Reprise continue — 11 décembre 2026, 10 h 36 HNE

- Dépôt `takatakca/BMBD.CA`, main `f64026f247b3b754ba35ab0286882b29e48d809e`. PR #23 et #25 : fermées/mergées. Main app en production : `0a6e474638ca4d4496ffa8e75adc63cdca684f20`, attesté par le relevé curl/Chromium 10 h 30 HNE inclus dans BLOCKERS.md; #37 n'a changé que BLOCKERS.md.
- CI main run `48813556669` (#190): completed/success, jobs PostgreSQL schema/tenant et typecheck/lint/tests/build/deploy safeguards, 2/2.
- PR #38 documentaire : diff initial limité à BLOCKERS.md; run #191 `48814595877` terminé avec succès, 2/2. Cet addendum actualise BLOCKERS.md, STATUS.md, NOTES.md et WORKLOG.md sur la même branche avant la validation finale du nouveau HEAD.
- Contrôle public web aujourd'hui : accueil BMBD et menu 17 catégories / 195 produits. Le texte extrait de l'accueil conserve un champ « Get our offers / Subscribe »; aucune soumission. Le lecteur web courant ne charge pas /healthz, API Clover, catalogue mobile ni /terms; ce n'est pas un code HTTP. Voir BLOCKERS.md pour les preuves indépendantes de 10 h 30.
- Blocages opérateur : secret Actions `BMBD_COOLIFY_API_TOKEN`; variables Coolify `CLOVER_MERCHANT_ID`, `CLOVER_API_TOKEN`/clé, `CLOVER_ECOMM_PRIVATE_KEY`, `CLOVER_WEBHOOK_SECRET`, `DATABASE_URL`, `PPP_ORDER_ACCESS_SECRET`; documents Loi 25/conditions approuvés; décision de Matt sur les libellés multi-marques. Les actions précises sont dans BLOCKERS.md.
- Google Drive revalidé `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune écriture Drive possible. Aucun reset, achat, paiement, commande, changement Clover/DNS/Coolify ou courriel.


## Workflows du 11 décembre — 10 h 42 HNE

- Main CI run #190 48813556669 vert 2/2 sur f64026f.
- CD #120 48813704298 : garde SHA successful; garde secret en échec exact « Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret. » Synchronize/Queue/Observe skipped. Aucun appel Coolify. Public proof toujours exécutée: /healthz renvoie 0a6e474 au lieu de f64026f; la tête de main est documentaire et son diff applicatif nul. Fausse alarme de SHA exact sur commit docs, distincte du blocage de secret.
- CD #121 48814796367 et #122 48816170711: skipped.
- PR #34 CI #182 48810480240: PostgreSQL successful, build/TS/lint successful, un test échoue — assertion sur réponse d'impression incertaine, expected undefined to be false dans clover-fulfillment-worker.test.ts. Pas de désactivation/affaiblissement autorisé.
- PR #36 CI #188 48812080699: success 2/2, mais reste DRAFT avec consigne explicite de ne pas fusionner/déployer.
- Action exploitant/admin : ajouter le secret Actions BMBD limité à l'app Coolify, puis corriger le workflow pour ignorer proprement les merges docs-only sans confondre SHA documentaire et SHA applicatif. La CI d'un changement app doit toujours être alignée sur un exact SHA en production.


## Validation finale docs-only CD — 11 décembre 2026, 10 h 49 HNE

- PR #38 fusionnée : notes canoniques actualisées dans main (merge 346bc51d752d08036240353ddc7d0262e0cee785).
- PR #39 fusionnée : workflow CD détecte les diffs premier-parent → SHA vérifié et saute toutes les actions de production si seuls Markdown/workflow deployment/test offline changent (merge e23fe57ee8644de1c3950a686762d97e61dd5933).
- CI PR #39 run #199 48817443319 et CI main #200 48817689557 : completed/success, 2/2 jobs chacun. PostgreSQL, build, TS, lint, tests et offline deployment checks verts.
- CD #130 48817832009 : completed/success. Scope detection output deploy_required=false; log « Documentation/deploy-workflow regression-test changes only; no production deployment is required. » Credential, sync, queue, observe et live exact-SHA proof skipped; step documentation-only successful. Aucun appel API Coolify, aucun changement de configuration et aucun redéploiement.
- Ce résultat certifie uniquement le chemin sans déploiement pour les commits documentation/workflow-tests. Tout changement app/assets reste strictement exact-SHA et bloqué tant que le secret d'Actions BMBD_COOLIFY_API_TOKEN n'est pas fourni par l'administrateur.
- Drive toujours DISABLED_BY_ADMIN / NOT_AVAILABLE; aucune synchronisation. Aucun courriel, achat, commande, paiement, impression ou action Clover/DNS/production.


## PR scheduler — test réparé, activation toujours bloquée — 11 décembre 2026, 10 h 52 HNE

- PR #34 canonical branch changed only the test query selector to match SELECT ppp.finish_fulfillment(...). The safety assertions (args 3/5 false) were not weakened and the worker implementation was untouched.
- CI #203 48818108427 on HEAD 99fefeb: completed/success 2/2; TypeScript, build, lint, behavior/security tests, offline Coolify safeguards, PostgreSQL tenant isolation, limited role, durable-order/courier and leasing checks all pass.
- PR #34 remains draft/unmerged pending missing owner-provided master merchant UUID, BMBD local_vendor_id, approved tenant UUID, pre-provisioned source_merchants row for bmbd, read-only TAKATAK_BMBD_API_KEY, production Clover config, and authorized production migration window for PostgreSQL 0001–0003. Branch base a0d25e9 is behind current main; realign + rerun CI after owners supply config.
- PR #36 remains draft with explicit no-merge/no-deploy, CI #188 green 2/2 on its old integration head; it does not authorize merging/deploying the scheduler.
- No production migration, worker enablement, order, print or payment.


## Reprise post-PR #40 — 11 décembre 2026, 10 h 56 HNE

- PR #40 squash merged main at 77bbc3647cd668527dcae7837ba222630a814451; only deploy-bmbd-coolify.yml + test_bmbd_deploy.py changed. CI #208 48818992546 completed success 2/2 incl. PostgreSQL and security suite. Main push CI #209 48819182773 still pending at latest poll.
- CD #137 48819195234 completed/skipped because it is linked to PR #40 pull_request CI, not the push main run. No deployment performed. Must verify CD main after #209 completes.
- Scope now fails closed for nested Markdown: only .md at repository root and exact deployment workflow/test files skip app deploy. Nested Markdown examples trigger exact-SHA deployment path and require token.
- Read-only public: root has addresses, hours, phone, online Clover and UberEats. Still shows Get our offers/Subscribe in parsed page; its code source not yet determined (StayInTheLoop imported on /connect, not index/footer), don't make blind code deletion. Menu public = 17 categories / 195 products. Web reader unable to open healthz, two API endpoints, /terms; record prior direct probe instead: 0a6e474 health SHA, Clover menu API 503, /terms 404, 66 internal URLs HTTP 200.
- Secret absent at CD #120 guard (exact message); no current secret listing action available; next admin action: repository Actions secret BMBD_COOLIFY_API_TOKEN scoped to Coolify app td7hwku7bjyfq5gb82fotapc. Do not share value over chat.
- PR34 green CI #203 2/2 but draft/outdated base and pending owner IDs/source merchant pre-provision/tenant/key/config/migrations; PR36 draft/no merge/no deploy, CI #188 green. No scheduler activation/migrations LIVE.
- Drive disabled by admin / unavailable / not installed; no Drive update. No email, payments, orders, prints, production API writes or deployment.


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

### Actions réellement exécutées dans cette reprise
- Relu la branche main, les PR #42/#34/#36 et les exécutions Actions #225/#226/#156; confirmé la CI main verte et l’échec de CD avec logs.
- Relu le site public et /menu sans interaction de commande; relu le résultat exact du healthcheck dans le log du CD.
- Recherché Google Drive dans le répertoire d’intégrations; état toujours désactivé par l’administrateur.
- Mis à jour ces notes GitHub uniquement. Aucun courriel, aucune review/approbation, aucun accès secret, aucun write externe hors commit documentaire.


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

### Actions effectuées pendant cette reprise
- Relecture du main, de la CI #227, du CD #157, du CD #156, des PR #34/#36/#42 et des merges #43/#44.
- PR #42 mise à jour sur le main #c79dcb9 par merge commit non forcé sur sa branche; les deux fichiers en recouvrement réconciliés; branche validée comme mergeable et CI #228 verte 2/2. PR conservée en brouillon, sans review ni fusion dans main.
- Pages publiques racine, menu et promotions relues; endpoints non accessibles par le lecteur web notés comme non vérifiables, sans déduire de code HTTP.
- Google Drive recherché de nouveau : toujours désactivé par l’administrateur; pas de synchronisation.
- Notes GitHub mises à jour seulement. Aucun courriel, approbation, déploiement, migration, achat, paiement ou commande.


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



## 2026-12-11 — Reprise à 13 h 01 HNE / 18 h 01 UTC

1. Lecture GitHub : main `98dcc600fb0d3c139d7d90b59772a395c1284f04`; CI main #235 `48840467503` completed/success 2/2.
2. PR #42 relue : OPEN/DRAFT, head `98f6cdd6004dc4ae64de79a7679371ab603afc91`, base = main, GitHub compare ahead 33 / behind 0, mergeable; zéro review. CI #236 `48840566024` completed/success 2/2 sur ce SHA. Aucun statut Draft, review ou merge modifié.
3. CD #165 `48840592612` = documentation-only; credential, sync, queue, observe et proof skipped. CD #166 `48840708833` skipped.
4. Job/log du CD applicatif #156 `48830291973` relus : credential gate failure, message exact de secret Coolify absent; health check historique dans ce run = SHA `f5b7aa2a20bdf1d4bd7cbca76e446d80810a8580`, différent du SHA attendu `007932617ff5f6e41cd911555f3f80ed35316796`.
5. Lecture web publique : accueil 192 articles; menu 17 catégories / 195 produits; healthz, Clover feed, terms et Place Afrique non accessibles au lecteur. Aucune conclusion HTTP depuis ces échecs de lecture.
6. Plugin Google Drive recontrôlé : disabled by admin, policy non disponible, non installé; pas de sync.
7. Suivi GitHub actualisé; pas de commit applicatif, déploiement, migration, email, review/approbation, commande ou paiement.


---

## Reprise continue — 11 décembre 2026, snapshot 18:04 UTC

### État PR / CI / CD

- BMBD main = `1f05afc4d7d3496f5bbf385b4e123f6d247d0295`; CI main run `48843121395` completed/success 2/2.
- BMBD PR #42 = OPEN / DRAFT / non fusionnée, current HEAD `3a5da0da00b42d8065e20c3119211cc44facbba8`, base = main, GitHub compare 34 ahead / 0 behind, mergeable; aucune review. CI du HEAD courant : run `48843176615` completed/success 2/2.
- PR #42 demeure une modification de code à relire (sélecteur cuisine/brand picker pour franchises); l'exécution CI verte n'est pas une approbation humaine. Ne pas sortir Draft ni fusionner sans décision/revue du propriétaire/mainteneur.
- Place Afrique PR #1 = OPEN / DRAFT, HEAD `5f38cbe78b804c70af4b0ef585b4090b67f2786d`. Son run #45 `48843802439` était encore `in_progress` au dernier contrôle; CI #44 `48840939333` success 3/3 sur le HEAD précédent. Le run #45 ne doit pas être noté vert tant que sa conclusion finale n'est pas `success`.
- CD BMBD `48843291095` = completed/success, mais les étapes credential check, sync Coolify, queue, observation et preuve LIVE exact-SHA étaient toutes **skipped**; étape document-only réussie. CD `48843350126` = skipped. Aucun déploiement applicatif récent n'est démontré.

### Dernière preuve publique disponible

- La preuve publique Place Afrique la plus récente terminée dans le run #44 `48840939333`, à 17:54:15–22 UTC : DNS 209.145.49.63; six GET HTTP 200; certificat Let's Encrypt CN/SAN placeafrique.on2go.ca valide jusqu'au 11 mars 2027; validation TLS réussie; /healthz `status=ok service=bmbd commit=007932617ff5f6e41cd911555f3f80ed35316796`.
- Rendu GET-only : accueil 192 articles et une mention BMBD; menu 17 catégories / 195 produits et une mention BMBD; Order 200 mais aucun lien externe de commande trouvé dans l'échantillon; Rewards en préparation; Gift Cards disponibilité/conditions non confirmées. Aucune commande ou transaction testée.
- Cette mesure concerne l'alias Place Afrique. Aucun nouveau contrôle apex/www BMBD ou feed Clover 200 n'est inclus dans les runs CD documentaires.

### Owners / prochaines actions

1. **Matt** : arbitrer menu partagé 195 produits vs dix plats indiqués dans le descriptif Place Afrique, et confirmer modèle d'alias avant changement de configuration/menu/prix.
2. **Mainteneur + Matt** : actualiser la description PR #42 (anciens SHAs/runs), revoir head `3a5da0d...` et enregistrer une review; décision explicite requise avant sortie Draft/merge.
3. **Administrateur GitHub** : vérifier le secret de déploiement et, s'il manque, fournir `BMBD_COOLIFY_API_TOKEN` (ou alias accepté) scoped uniquement à l'app Coolify BMBD `td7hwku7bjyfq5gb82fotapc`. Dernière preuve CD applicative connue `48830291973` : credential gate a renvoyé le message de secret absent; l'état actuel du secret n'a pas été inspecté.
4. **Opérateur Coolify** : après autorisation et CI applicative, lancer release contrôlée; comparer exact SHA apex/www et alias; inspecter routes/assets. Pas de changement DNS/proxy dans cette reprise.
5. **Opérateur Clover** : GET-only /api/public/clover-menu; viser HTTP 200 et comparer l'inventaire approuvé; tester les CTA sans soumission de commande/paiement.
6. **Matt / Pierre / conformité** : finaliser pièces B12/Loi 25, EFVP, conditions FR/EN, heures/prix et données de succursales.
7. **Matt / TAKATAK** : #34 reste bloquée par master merchant UUID, local_vendor_id, tenant PostgreSQL approuvé, source_merchants pré-provisionné, clé read-only dédiée et fenêtre de migrations 0001–0003. PR #36 demeure marquée NE PAS FUSIONNER / NE PAS DÉPLOYER.
8. **Administrateur d'intégrations** : Google Drive re-vérifié par recherche de plugin : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucun accès Drive, aucune synchronisation.

**Verdict : BMBD / Place Afrique pas finalisé à 100 %.** CI BMBD main et PR #42 sont vertes, mais PR #42 attend une revue, le CD est documentaire/skipped pour déploiement, l'exact-SHA apex/www et Clover ne sont pas certifiés, menu/brand scope et les dossiers conformité/provisioning restent ouverts. Aucun email/draft, review/approbation, partage de données, accès secret, déploiement applicatif, changement Coolify/DNS/Clover, migration LIVE, commande, achat ou paiement effectué.


## 2026-12-11 — Recontrôle approfondi — 18:12 UTC

1. BMBD GitHub : main c750af5742ebaf98b03e5cdb844414ac7ade6d36; CI #239 48844081138 completed/success 2/2. Compare depuis le SHA app 007932617ff5f6e41cd911555f3f80ed35316796 : sept commits, uniquement six fichiers Markdown.
2. PR #42 : OPEN/DRAFT, head 9fb0d7e3291d2664db59c151d3e1b0f8975b825b, base main, behind 0, ahead 35, mergeable, 0 reviews; CI #240 48844707109 success 2/2.
3. CD #169 48844221573 success documentaire seulement; credential, sync, queue, observe et exact-LIVE skipped. CD #170 48844830443 skipped.
4. Place Afrique PR #1 : head 7fe112c95bc1e44696b473f8127886911b82c27f, run CI #46 48844390072 completed/success 3/3. Job navigateur / réseau consulté dans logs.
5. PlaceAfrique public GET du 2026-12-11T18:12:52Z : DNS 209.145.49.63; six paths /,/menu,/order,/robots.txt,/sitemap.xml,/healthz en HTTP 200; curl HTTPS ssl verify result 0; certificat Let's Encrypt YR2 CN/SAN placeafrique.on2go.ca, valid 11 Dec 2026–11 Mar 2027; health status ok, service bmbd, SHA 0079326...
6. Playwright GET-only sur /,/menu,/order,/rewards,/gift-cards, mobile 390px : HTTP 200, identité Place Afrique, pas PPP Pizzeria/PPP Direct, pas overflow ni page errors. Home 192 items; menu 17 catégories/195 produits; one BMBD mention on both pages; order route has no sample external Clover/Uber/Doordash/Skip href; rewards/gift-cards not active/confirmed. No auth, form submission, checkout or order.
7. Comparaison contrat PR#1 vs rendu : PR décrit 10 plats Place Afrique; site public affiche 195 produits et plats génériques BMBD. Noté comme décision Matt, aucun menu/prix modifié.
8. Bmbd.ca apex/www endpoints: web reader cannot fetch healthz/Clover/terms; direct curl current runtime cannot resolve apex/www/Place Afrique. This runtime failure is DNS and not HTTP proof. Public root and menu bmbd.ca still readable in web reader: 192 articles / 17 catégories-195 products.
9. Drive rechecked DISABLED_BY_ADMIN, NOT_AVAILABLE, installed=false; not synced. No email, purchase, merge/review, deploy, migration, order or payment.


---

## Reprise — état vérifié au 11 décembre 2026, 18:32 UTC

### Main / PR #42 / CI
- BMBD main : `1096275259d0ac5ce1e7757a3088bfd9c37c561e`. Le commit depuis `c750af5...` est documentaire (six fichiers Markdown seulement); le dernier code applicatif connu reste `007932617ff5f6e41cd911555f3f80ed35316796`.
- CI main `48848030297` : completed/success, 2/2.
- PR #42 : OPEN/DRAFT/non fusionnée, HEAD `3dd6aac72e2254d2e286ff76855ae61850703dc9`, base égale à main `1096275...`, 36 commits / 12 fichiers, mergeable=true, aucune review.
- CI PR #42 `48848099562` sur la tête actuelle : completed/success, 2/2.
- Les 12 fichiers du diff sont le correctif du sélecteur de cuisine / Brand Picker sur franchises. Le descriptif PR contient encore des références d'ancien HEAD/run et doit être rafraîchi avant la revue humaine; aucune review ni approbation n'a été soumise ici.

### CD / preuve de déploiement
- CD `48848178963` : completed/success seulement comme exécution documentation-only. Contrôle secret, sync Coolify, mise en file du déploiement, observation et preuve exact-SHA LIVE sont **skipped**.
- CD `48848277806` : completed/skipped.
- Le dernier CD applicatif historiquement observé, `48830291973`, avait échoué au contrôle du secret : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` C'est l'état du credential à ce moment précis; la valeur/l'existence actuelle du secret n'a pas été inspectée et ne doit pas être déclarée encore absente ou corrigée.
- Aucun nouveau déploiement applicatif n'est démontré par les runs listés ci-dessus.

### Preuve Place Afrique, strictement limitée à l'alias
- PR Place Afrique #1 HEAD `7fe112c95bc1e44696b473f8127886911b82c27f`; CI #46 `48844390072` completed/success, 3/3.
- Job public read-only à 18:12:52 UTC : DNS `placeafrique.on2go.ca` → `209.145.49.63`; GET /, /menu, /order, /robots.txt, /sitemap.xml, /healthz : HTTP 200; validation TLS curl réussie; certificat Let's Encrypt CN/SAN exact placeafrique.on2go.ca valide jusqu'au 11 mars 2027.
- Health = `status=ok service=bmbd commit=007932617ff5f6e41cd911555f3f80ed35316796`, conforme au modèle partagé des alias de la note Matt.
- Rendu navigateur GET-only : accueil 192 articles, menu 17 catégories / 195 produits, 1 mention BMBD sur chaque page; /order HTTP 200 sans lien externe marchand repéré dans l'échantillon; Rewards en préparation; Gift Cards conditions/disponibilité non confirmées. Aucun checkout ni flux Clover/paiement exercé.
- Cette preuve ne valide pas `bmbd.ca` apex ou `www.bmbd.ca`, ne prouve pas le feed Clover HTTP 200 et ne certifie aucune transaction.

### Actions exactes restantes
1. **Matt** : arbitrer explicitement Place Afrique menu de 10 plats (contrat PR #1) vs menu partagé 195 produits (note alias propriétaire); confirmer que l'architecture multi-alias partagée reste canonique avant changement de menu/prix/FQDN.
2. **Matt + mainteneur BMBD** : actualiser la description PR #42 avec HEAD `3dd6aac...` et CI `48848099562`, revoir le diff du Brand Picker, enregistrer une review formelle et décider Draft/merge. Aucun merge sans décision propriétaire.
3. **Administrateur GitHub BMBD** : vérifier si `BMBD_COOLIFY_API_TOKEN` est présent; si absent, créer un secret à moindre privilège, seulement pour l'app Coolify BMBD `td7hwku7bjyfq5gb82fotapc`. Ne jamais exposer sa valeur dans notes/logs/chat.
4. **Opérateur Coolify** : après décision/review/autorisation et CI, déclencher le CD applicatif autorisé; prouver SHA exact sur apex, www et alias, pages/assets, sans modifier DNS/proxy par supposition.
5. **Opérateur Clover** : GET-only `/api/public/clover-menu`, obtenir HTTP 200, comparer IDs et inventaire approuvés; vérifier CTA sans soumission de commande ou paiement.
6. **Matt / Pierre / conformité** : compléter délégation Loi 25, inventaire, EFVP, conditions FR/EN, prix/horaires et données des succursales.
7. **Matt / TAKATAK — PR #34** : fournir master merchant UUID, local_vendor_id de source_application=bmbd, tenant PostgreSQL approuvé, source_merchants pré-provisionné, clé read-only dédiée et fenêtre de migration 0001–0003. PR #36 demeure explicitement NE PAS FUSIONNER / NE PAS DÉPLOYER.
8. **Administrateur d'intégrations** : Google Drive toujours `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; réactiver avant miroir. Aucune synchronisation Drive n'est effectuée.

**Verdict : CI verte et preuve positive sur l'alias Place Afrique, mais BMBD / Place Afrique pas finalisé à 100 %.** PR #42 attend la revue propriétaire; CD applicatif exact-SHA, apex/www, Clover, résolution menu/brand, provisioning #34 et conformité restent à faire. Aucun email/draft, merge, review/approbation, déploiement applicatif, partage de données, achat, commande, paiement ou migration effectué.


## Recontrôle de relève — 2026-12-11 17 h 55 HNE (22:55 UTC)

- **Main / CI :** `main` = `984c7112f540485da55dc3e36093246f57b04954`. CI « PPPMTL CI » #258 / run `48885378095` : completed/success, 2/2 jobs.
- **Deux commits de code depuis le checkpoint précédent :** `2d547be0f50e200a4da926d0d208ee5696ef772a` ajoute l'article Clover « SERVICE TRAITEUR COMPLET 15 PERSONNE » (ID `7X4NWSHNHSJTM`, 434,88 $) et met à jour le snapshot/menu partagé; `984c7112f540485da55dc3e36093246f57b04954` ajoute les clones d'alias de domaines .ca pour les marques. Les changements ne sont pas seulement documentaires.
- **CD / production :** « Deploy BMBD to Coolify » #188 / run `48885495194` : completed/failure. Étape exacte « Check Coolify deployment credential » : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Les variables du log sont vides; aucune valeur de secret n'a été lue ou divulguée. Synchronisation Dockerfile/source, queue deployment et observation Coolify : skipped. La preuve publique interne du même run a lu `bmbd.ca/healthz` = commit `2d547be0f50e200a4da926d0d208ee5696ef772a`, différent du SHA attendu `984c7112f540485da55dc3e36093246f57b04954`; le CD n'a donc pas livré le dernier code .ca. Aucun déploiement de ce commit n'a été effectué par cette relève.
- **PR #42 :** reste OPEN / DRAFT / non fusionnée. HEAD `e4b3bdb60a9e1bab180d28f62ec64543e2a3ef73`, base enregistrée `aba55e10baaba5bfed511e4c064fb5581657ff59`; `main` a avancé de deux commits depuis. La comparaison actuelle indique 37 commits PR en avance et 2 main en retard. Les 12 chemins modifiés par la PR ne recoupent pas les 10 chemins touchés par les deux commits main récents; synchronisation de branche possible sans écrasement de ces changements, à vérifier après intégration. CI PR #244 / run `48848914765` reste verte (2/2) sur l'ancien HEAD uniquement; aucun review enregistré. La description PR mentionne toujours l'ancien HEAD/base et devra être rafraîchie par le mainteneur avant revue.
- **Place Afrique :** la dernière preuve publique disponible est l'exécution CI #47 / run `48848734527`, horodatée 18:36 UTC : six GET (/, /menu, /order, /robots.txt, /sitemap.xml, /healthz) en HTTP 200 sur `209.145.49.63`, TLS validé, alias health `service=bmbd`, commit `007932617ff5f6e41cd911555f3f80ed35316796`. Le navigateur avait relevé 192 articles en accueil, 17 catégories / 195 produits au menu, une mention BMBD sur accueil et menu, aucun lien externe Clover/UberEats/DoorDash/Skip dans l'échantillon /order, Rewards en préparation et Gift Cards non confirmées. Cette preuve est historique et ne certifie pas le SHA Place Afrique actuel; l'accès réseau direct de cette relève ne résout pas `placeafrique.on2go.ca`, `bmbd.ca` ou `www.bmbd.ca`, et le lecteur web ne peut pas ouvrir ces hôtes.
- **Décision métier non résolue :** la PR Place Afrique #1 décrit 10 plats propres à la marque; la directive alias partagée documentée dans `docs/ON2GO-SOUS-DOMAINES-2026-12-11.md` implique le catalogue commun BMBD (désormais mis à jour avec le traiteur NOEL et les alias .ca). Matt doit confirmer par écrit le modèle retenu et valider les IDs/prix/canaux avant toute modification du menu ou de Clover.
- **Actions externes :** (1) administrateur GitHub configure le secret repository `BMBD_COOLIFY_API_TOKEN` avec portée minimale sur l'application Coolify `td7hwku7bjyfq5gb82fotapc`; (2) opérateur relance le CD contrôlé et prouve le SHA exact sur `bmbd.ca`, `www.bmbd.ca` et les alias approuvés; (3) opérateur autorisé vérifie le feed Clover HTTP 200 et la parité des IDs/inventaire sans commande/paiement; (4) Matt/mainteneur review #42, rafraîchit sa description et décide de sortir du Draft; (5) Matt tranche 10 plats vs catalogue partagé pour Place Afrique; (6) Matt/Pierre fournissent délégation Loi 25, inventaire des collectes/tiers, EFVP et conditions FR/EN approuvées; (7) Matt/TAKATAK fournissent les IDs master/vendor/tenant et clé read-only dédiés pour PR #34; PR #36 reste « DO NOT MERGE / DO NOT DEPLOY ».
- **Google Drive :** revérifié via gestion des intégrations : `google-drive` = `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`. Pas de connecteur ni d'écriture Drive disponible; aucune copie miroir n'est affirmée. Un administrateur doit réactiver l'intégration avant synchronisation.

**Verdict : non finalisé à 100 % LIVE.** Aucun merge de PR, review/approbation, déploiement, changement DNS/Coolify/Clover, migration, achat, commande, paiement, email ou brouillon effectué. Aucun secret ou donnée personnelle partagé.


## 2026-12-11 — Reprise complète, snapshot 23:05 UTC

1. Relecture main BMBD : current 8049b3d7cb7f6657e9fcacdf34e3947e066c5cc8; app commit underneath 984c7112f540485da55dc3e36093246f57b04954, previous app commit 2d547be0f50e200a4da926d0d208ee5696ef772a. Main #259 CI 48893757012 success 2/2; app #258 48885378095 success 2/2.
2. CD #188 48885495194 log re-read: exact credential failure message Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret. No Coolify sync/deploy. Health proof exact target 984c failed because bmbd.ca returned SHA 2d547be0f50e200a4da926d0d208ee5696ef772a. CD #189 48893844841 docs-only, #190 48893956377 skipped.
3. App commit 2d547 added Clover service traiteur NOEL ID 7X4NWSHNHSJTM, price 434.88, description for 15 persons; v3 shared master menu 199, online catalog 196, commandable 193. App commit 984c added CA_DOMAIN_BRANDS entries for eight .ca hosts.
4. BMBD public web read: bmbd.ca home 192 articles, menu 17 categories / 195 products; title says desserts à NDG even though body identifies BMBD menu. /healthz / Clover feed /terms / www not readable in web reader. No HTTP status derived from reader failure.
5. Place Afrique CI #48 / 48894085576 completed success 3/3 on PR#1 head 3449615b9d439021109cac0d125977f8d3270b1e. Public observation at 23:02:40 UTC: DNS 209.145.49.63; GET /,/menu,/order,/robots.txt,/sitemap.xml,/healthz all 200, curl TLS verify 0, cert Let's Encrypt placeafrique.on2go.ca; health status ok/service bmbd/SHA 2d547be0f50e200a4da926d0d208ee5696ef772a.
6. Place Afrique rendered pages /,/menu,/order,/rewards,/gift-cards HTTP 200, FR-CA, zero PPP Pizzeria/Direct, one BMBD hit in home/menu, no overflow/error. Home 193 items, menu 17 categories / 196 products. Order no sample Clover/Uber/Doordash/Skip href. Rewards "coming soon", Gift Cards availability/terms unconfirmed.
7. BMBD PR42 #260 CI 48893833248 success 2/2 on d751f9b7; PR45 #261 48894677487 success 2/2 on new head 0f1a578; PR47 #262 48894683711 success 2/2 on new head 7f36dd5. #45/#47 branches synchronized to current main via non-force merge commits. All #42/#45/#47 remain DRAFT, zero reviews.
8. PR34/36 checked OPEN/DRAFT/non-mergeable; #36 no merge/no deploy. PR #1 Place Afrique remains OPEN/DRAFT, CI #48 green; its description still says 10 items despite current Matt order note for shared clone menu. Note for Matt review.
9. Google Drive rechecked DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; no sync. Web direct tests of .ca aliases could not open; this is not an HTTP status. No secrets or personal data read/shared, no mail, purchase, payment, order, migration, merge, approval or production deploy.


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


## Recontrôle opérationnel POPOULET.CA / BMBD.CA — 2026-12-13 11:17 EST (2026-12-13T16:17:51Z)

- Vérification GitHub de `main` par comparaison du SHA précédent : `230531df132cf5aec0dad768a5dfc06f22b3b585` est toujours le HEAD exact (`status=identical`, 0 ahead / 0 behind). Aucun nouveau commit depuis le contrôle précédent.
- Workflows `Deploy BMBD to Coolify` rattachés à ce SHA : #232 / run `49087488199` = `completed/skipped`; #231 / run `49080866672` = `completed/skipped`; #230 / run `49073132949` = `completed/failure`. Les jobs de #231 et #232 sont eux-mêmes `skipped`; aucun déploiement réel réussi n'est établi.
- Dernière preuve d'exécution du contrôle de credential : run #230, étape `Check Coolify deployment credential` = FAILURE. Le message de l'étape indiquait que les secrets Actions reconnus (`BMBD_COOLIFY_API_TOKEN`, `COOLIFY_TOKEN`, `COOLIFY_API_TOKEN`) manquaient. Les runs #231/#232 n'ont pas exécuté cette vérification; la présence actuelle du secret n'est donc pas confirmée. Aucune valeur de secret n'a été lue ni affichée.
- Dernière preuve de healthz dans #230 : `bmbd.ca/healthz` a retourné `status=ok`, `service=bmbd`, commit `2d547be0f50e200a4da926d0d208ee5696ef772a`, différent de `main` `230531df132cf5aec0dad768a5dfc06f22b3b585`. Cela reste une observation antérieure, pas une mesure actuelle.
- Nouvelle tentative GET HTTPS de `/healthz` sur `bmbd.ca`, `popoulet.ca` et `www.popoulet.ca` : les trois ont échoué avant HTTP avec `Temporary failure in name resolution` dans cet environnement. Lecteur Web également inaccessible. Aucun statut HTTP ni SHA courant n'est revendiqué pour ces trois hôtes; cet échec DNS local ne prouve pas une panne publique.
- Aucun déploiement confirmé : routes, menu, catalogue mobile et flux Clover ne sont pas retestés dans cette passe. La dernière photographie antérieure conservée (sonde #274 / run `49012971726`, 2026-12-12 18:56:49Z) indiquait Clover feed HTTP 503, catalogue mobile HTTP 200 / 193 articles / 17 catégories et checkout désactivé; elle n'est pas une preuve actuelle.
- Blocage exact restant : le dernier contrôle de credential réellement exécuté échoue sur l'absence du secret Actions Coolify; seule l'administration propriétaire peut le provisionner dans GitHub Actions. Une exécution réelle du CD, puis un GET de preuve exact-SHA sur les trois domaines, sont requis avant certification LIVE.
- Aucun accès à Coolify, aucune lecture/écriture Clover, commande, paiement, achat, email, reset, changement de compte, déconnexion ou divulgation de secret effectués. Note documentaire uniquement.


## Contrôle public et CI/CD — POPOULET.CA / BMBD.CA — 2026-12-13 17:56 EST (2026-12-13T22:56:50Z)

### Main et workflows
- GET GitHub branch API : `main` = `3ee5fa00bc5e0a34ed1d3a585430d92d663610b9`. CI #297 / run `49133255429` = completed/success sur ce SHA documentaire.
- Dernier inventaire GitHub Actions (`actions/runs?per_page=20`) : Coolify #235 / run `49133868907` (head `3ee5fa0`) = success **documentary-only**. Étapes `Check Coolify deployment credential`, synchronisation source/Dockerfile, mise en queue, observation et preuve LIVE exact-SHA : toutes SKIPPED; seule `Record documentation-only change without deploying production` est SUCCESS. Coolify #236 / run `49172534015` = completed/skipped; #234/#233 également skipped. Aucun déploiement réel réussi établi. Le workflow #235 est lancé à 16:24:54Z et #236 à 22:27:39Z.
- Aucune preuve nouvelle de secret : le dernier contrôle de credential réellement exécuté reste #230 / `49073132949`, FAILURE avec le message exact `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Dans #235 le contrôle a été sauté, dans #236 le job complet a été sauté. État actuel inconnu; aucune valeur de secret inspectée ou copiée.

### Relecture des notes
- Relus depuis `main` : `WORKLOG.md`, `TASK-QUEUE.md`, `BLOCKERS.md` et `docs/agent-notes/2026-12-12-popoulet-brand-residue.md`. La note dédiée décrit la correction de filtrage des lieux/cartes/avis/marketplace sous PR #51 et la politique propriétaire Po Poulet = Saint-Léonard uniquement; POPOULET.CA PR #2 reste un candidat distinct non fusionné/non source.
- Google Drive recherché de nouveau dans le catalogue : `status=DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`. Aucun connecteur Google Drive exploitable dans la session. Coolify : aucun connecteur trouvé. Clover : aucun connecteur POS dédié trouvé. Aucun miroir Drive revendiqué.

### Lecture publique GET-only
Les pages ci-dessous ont été récupérées par le lecteur Web durant ce contrôle; leur métadonnée indique « Crawled: yesterday ». Ce sont des instantanés de contenu récents, pas une réponse HTTP horodatée prise à l'origine.
- `https://bmbd.ca/` : page BMBD, H1 « Envie de BMBD? », annonce 193 articles et liste BMBD NDG + Saint-Léonard. `https://bmbd.ca/menu` : 17 catégories / 195 produits, titre BMBD et aucune mention Po Poulet trouvée dans la recherche texte.
- `https://popoulet.ca/` : le haut de page et le descriptif final disent Po Poulet / Saint-Léonard, mais le sélecteur public affiche encore `Po Poulet NDG`; le texte de commande renvoie à une cuisine NDG sur Somerled; la carte et la liste des lieux incluent Notre-Dame-de-Grâce / 6280 Av. Somerled en plus de Saint-Léonard; le contact du footer dit encore « Appeler BMBD ». Le compte d'accueil affiche 193 articles.
- `https://popoulet.ca/menu` : 17 catégories / 196 produits. La zone promotionnelle téléphonique dit encore d'appeler BMBD NDG pour commander et confirmer le ramassage. Aucun contenu PPP trouvé par recherche texte dans cette page. Compteur homepage 193 vs menu 196 à signaler comme écart, sans conclure qu'il s'agit du nombre d'articles réellement commandables.
- Les lectures des routes `/locations`, `/order`, `/terms`, de `/healthz`, de `/api/mobile/v1/catalog` et de `/api/public/clover-menu` n'ont pas été accessibles au lecteur Web. `www.popoulet.ca` et `www.bmbd.ca` root non accessibles au lecteur durant ce contrôle. Un échec du lecteur n'est pas un code HTTP et ne prouve pas une panne.
- Tentative réseau GET via curl dans le runtime : sortie exacte `curl: (6) Could not resolve host: bmbd.ca`, `curl: (6) Could not resolve host: popoulet.ca`, `curl: (6) Could not resolve host: www.popoulet.ca`; même résolution impossible pour les requêtes API sur popoulet.ca. Aucun statut HTTP ni SHA actuel attribuable aux endpoints dans cette session.
- Dernière preuve de healthz antérieure conservée : run #230 a reçu sur `bmbd.ca/healthz` `status=ok`, `service=bmbd`, SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`, différent du code applicatif main `230531df132cf5aec0dad768a5dfc06f22b3b585`. Ce résultat est historique, pas un relevé actuel des trois domaines. Dernière preuve Clover antérieure #274 / `49012971726` : API feed 503; catalogue mobile 200 / 193 items / 17 catégories avec checkout désactivé. Pas de mesure actuelle accessible.

### Verdict et action bloquante
- Le site public Po Poulet continue d'afficher des résidus NDG/BMBD malgré le correctif de séparation fusionné dans main; le SHA de production n'a pas été revérifié et aucun déploiement réel n'a été confirmé. Pas de certification 100 % LIVE.
- Blocage opérateur exact : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Matt/admin doit provisionner ce secret directement dans GitHub Actions. Ensuite : CD réel, healthz exact-SHA sur bmbd.ca / popoulet.ca / www.popoulet.ca, puis GET des routes, catalogue mobile et Clover. Secrets Clover/MFA et variables Coolify restent côté propriétaire/opérateur autorisé.
- Aucun achat, paiement, commande réelle, modification Clover, accès secret, changement DNS, reset, courriel ou envoi externe effectué. Aucun test de bouton Ajouter/Commander/checkout n'a été déclenché.


## Suivi CI et audit public — POPOULET.CA / BMBD.CA — 2026-12-13 18:06 EST (2026-12-13T23:06:05Z)

### Code, CI et PR #55
- `main` avant cette mise à jour reste `e4938d1511baf116acb8ac3f33691894d7e951ea` (CI main #300 / `49175870629` SUCCESS). Aucun correctif applicatif de cette passe n'est fusionné dans main.
- PR brouillon #55 : https://github.com/takatakca/BMBD.CA/pull/55 — `fix(popoulet): isolate homepage locations and franchise offers`, branche `fix/popoulet-franchise-home-isolation-20261213`, HEAD `5a204ee48345ee2d52df45097e4128a6bf91a369`, base `e4938d1511baf116acb8ac3f33691894d7e951ea`, OPEN / DRAFT / non fusionnée / mergeable=true / aucune review enregistrée. 9 fichiers, 134 additions / 57 suppressions.
- CI PR #302 / run `49176580122` : COMPLETED / SUCCESS 2/2 sur le HEAD `5a204ee...`. Build Nitro, TypeScript, lint, tests sécurité/commande/marque/intégration, safeguards Coolify hors ligne, PostgreSQL schema/migrations, tenant isolation, paiements simulés en DB de test, commandes Clover durables de test : réussis. CI #301 a échoué uniquement sur 2 règles Prettier; les deux formats ont été corrigés avant #302. La PR demeure volontairement en Draft, non fusionnée, non déployée.
- Le correctif propose : filtrer le bandeau d'accueil sur les cuisines approuvées pour la marque; retirer des franchises les promotions téléphone et rabais catalogues exclusivement BMBD non confirmés par leur propre marque; rendre les métadonnées Offres/Checkout propres à la marque; ajouter des tests de non-régression. Aucun checkout client n'a été appelé.

### Coolify et secret
- Dernier run de déploiement consulté : #241 / `49176666551` = COMPLETED / SKIPPED (job `deploy` sauté). #240 `49176542710` = skipped. #239 `49176517114` = global success, mais documentaire uniquement : contrôle credential, synchronisation, queue Coolify, observation et preuve exact-SHA tous SKIPPED; seule l'étape d'enregistrement note-only a réussi. Aucun déploiement réel n'a réussi.
- Dernière vérification active du credential : #230 / `49073132949`, échec exact : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Les runs suivants ont sauté ce contrôle; présence actuelle du secret inconnue. Aucune valeur lue, demandée, saisie ou affichée.

### Pages publiques relues (lecteur Web, métadonnée Crawled: yesterday)
- `popoulet.ca/` : en-tête et présentation initiale corrects « Po Poulet · Saint-Léonard »; néanmoins le rendu contient encore le sélecteur `Po Poulet NDG` (lignes 19 et 125), le texte « cuisine NDG sur Somerled » (ligne 88), une carte Notre-Dame-de-Grâce / 6280 Av. Somerled, une liste de deux emplacements ouverts (NDG + Saint-Léonard) et le bouton d'aide « Appeler BMBD » (ligne 196). Accueil : 193 articles.
- `popoulet.ca/menu` : 17 catégories / 196 produits; le bloc des promos téléphone dit encore exactement `Appelez BMBD NDG pour commander et confirmer le lieu de ramassage.`
- `bmbd.ca/` : contenu BMBD cohérent, 193 articles, NDG/Saint-Léonard. `bmbd.ca/menu` : 17 catégories / 195 produits. Écart à garder visible : Po Poulet 193 homepage vs 196 menu; BMBD 193 homepage vs 195 menu. Cela ne prouve pas le nombre d'articles réellement commandables.
- Citations Web de cette lecture : `turn105020view0` (Po Poulet accueil), `turn105020view1` (Po Poulet menu), `turn105020view2` (BMBD accueil), `turn105020view3` (BMBD menu), `turn716417view0` (tous résidus d'accueil Po Poulet), `turn716417view4` (copie téléphone BMBD NDG).

### Endpoints LIVE et intégrations
- Nouvelle ouverture Web de `https://bmbd.ca/healthz`, `https://popoulet.ca/healthz`, `https://www.popoulet.ca/healthz` : endpoints non accessibles par ce lecteur; aucun code HTTP ni SHA courant obtenu. Les tentatives curl runtime précédentes échouaient au DNS local avant HTTP. Ne pas présenter cela comme panne publique ni preuve d'un statut HTTP.
- Dernière preuve de santé antérieure seulement : run #230, `bmbd.ca/healthz` renvoyait HTTP 200 / `status=ok` / SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`, différent du main applicatif. Pas de SHA live actuel certifié pour les trois hôtes.
- Routes profondes, catalogue mobile et Clover feed non certifiés aujourd'hui. Dernière mesure historique #274 du 12 décembre : Clover feed 503; catalogue mobile 200 / 193 items / 17 catégories / flags checkout désactivés. Ne pas traiter cette mesure comme actuelle.
- Google Drive : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucun connecteur exploitable, donc aucune note miroir Drive. Aucun connecteur Coolify ou Clover disponible dans la session.

### Verdict / limites restantes
- La CI du correctif est verte, mais le rendu public contient encore des résidus de marque et la PR #55 n'est pas fusionnée. La production ne sert pas un SHA exact vérifié; pas de certification 100 % LIVE.
- Blocage opérateur exact inchangé : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` L'administrateur doit provisionner ce secret directement dans GitHub Actions; ensuite un opérateur autorisé doit lancer le véritable déploiement et prouver /healthz exact-SHA sur bmbd.ca, popoulet.ca et www.popoulet.ca. Après cela seulement : GET des routes, menu, catalogue mobile et Clover.
- Aucun achat, paiement, commande, écriture Clover, signature, courriel, partage, changement DNS, reset ou accès à un secret effectué. Tests CI limités à des fixtures et une base PostgreSQL éphémère.


## Reprise finale — audit public, correctif PR #55 et blocages LIVE — 2026-12-13 18:36 EST (2026-12-13T23:36Z)

### Code et CI
- Main confirmé : `43ad8e90dd8c56cdb047eb032bf07901ee58930b`. Le main est à 3 commits documentaires au-delà de la base PR `e4938d1511baf116acb8ac3f33691894d7e951ea` (WORKLOG.md, TASK-QUEUE.md, BLOCKERS.md seulement; aucun changement de code applicatif dans ces trois commits).
- PR #55 : https://github.com/takatakca/BMBD.CA/pull/55 — branche `fix/popoulet-franchise-home-isolation-20261213`, HEAD `069c9c5af2e190d3f5720f72ee66a04c4bf26cf6`, base `e4938d1511baf116acb8ac3f33691894d7e951ea`, OPEN / DRAFT / merged=false / mergeable=true, 32 fichiers (820 ajouts / 205 suppressions), aucun merge/deploy.
- CI #348 / run `49179571918` sur ce HEAD : COMPLETED / SUCCESS 2/2. Build Nitro, TypeScript, lint, tests sécurité/marque/commande/intégrations, safeguards Coolify offline, PostgreSQL migrations, tenant isolation, atomic payments en DB de test, durable Clover orders/courier dispatch en DB de test : tous verts.
- La description de PR #55 est à jour et explique le scope, la CI verte et les étapes de fermeture. La branche demeure Draft et exige revue/autorisation humaines; aucune fusion n'a été faite.

### Correctif préparé sur PR #55 (non publié)
- Le strip d'emplacements de la page d'accueil suit maintenant les cuisines déclarées par la marque; Po Poulet n'expose que Saint-Léonard.
- Home, menu, Hero, offres, bandeaux, app preview, support, suivi, compte, SEO et présence Web utilisent le contexte marque/cuisine au lieu des valeurs BMBD globales. Les promotions téléphoniques/rabais BMBD ne sont pas réutilisés par les franchises sans offre propre approuvée.
- Le panier Clover partagé est éligible seulement si la marque déclare la cuisine NDG ET si NDG est la sélection résolue. La sélection persistée est normalisée via l'allowlist de la marque, de sorte qu'une ancienne valeur NDG ne donne pas un panier NDG à Po Poulet, qui n'a que Saint-Léonard. Les marques multi-cuisines autorisées conservent le panier à NDG seulement.
- Lorsque le panier n'est pas disponible : cartes et feuilles produit en lecture seule/téléphone, pas de CartPanel/CartBar, aucune suggestion d'ajout. Les écritures `addToCart`/`reorderToCart`, la validation et `placeOrder` sont gardées côté serveur par le même helper. Routes `/order` et `/checkout` refusent le checkout intégré non supporté et proposent les canaux confirmés/le téléphone.
- La copie du checkout intégré est également générique au nom du restaurant pour les marques NDG autorisées; elle ne présente plus les explications de paiement comme propres à BMBD.

### Audit public GET-only (lecteur Web; instantanés « Crawled: yesterday »)
- `popoulet.ca/` : le titre et le premier bloc indiquent Po Poulet / Saint-Léonard, mais l'instantané montre encore `Po Poulet NDG`, texte « cuisine NDG sur Somerled », carte NDG/6280 Av. Somerled, deux emplacements ouverts (NDG + Saint-Léonard), et CTA `Appeler BMBD`. Il annonce 193 articles.
- `popoulet.ca/menu` : 17 catégories / 196 produits; le bloc promotions téléphone dit encore `Appelez BMBD NDG pour commander et confirmer le lieu de ramassage.` Les cartes produit affichent encore `Ajouter` dans cet instantané du rendu actuellement servi.
- `bmbd.ca/` : contenu BMBD et deux lieux BMBD dans l'instantané; 193 articles. `bmbd.ca/menu` : 17 catégories / 195 produits. Les écarts homepage/menu sont consignés tels quels, sans conclure au nombre commandable réel.
- Ces captures sont des snapshots du robot et non des réponses HTTP horodatées du moment. `www.popoulet.ca/`, `www.popoulet.ca/menu`, `www.bmbd.ca/` et `www.bmbd.ca/menu` n'ont pas pu être lus par le lecteur Web.
- GET explicites de `/healthz` sur `bmbd.ca`, `www.bmbd.ca`, `popoulet.ca`, `www.popoulet.ca`, de `/api/mobile/v1/catalog`, `/api/public/clover-menu` sur les deux apex et `/terms` : lecteur non accessible; aucune réponse HTTP ni SHA courant obtenu. Les tentatives curl antérieures ont échoué avant HTTP avec `curl: (6) Could not resolve host`; ceci n'est pas une preuve de panne publique.
- Dernière preuve positive historique de santé seulement : run #230, `bmbd.ca/healthz` renvoyait `status=ok`, `service=bmbd`, SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`, qui n'est pas le code main actuel. Dernière mesure Clover/catalogue historique #274 du 12 décembre : feed 503; catalogue mobile 200 / 193 articles /17 catégories / checkout flags faux. Ne pas traiter ces valeurs comme des mesures actuelles.

### CD, secrets et Drive
- Derniers Coolify workflows #285, #286 et #287 (`49179497139`, `49179589158`, `49179658211`) : completed/skipped. Les runs de documentation précédents sont également skipped ou documentaire-only. Aucun vrai déploiement Coolify réussi n'est établi depuis la reprise.
- Le dernier contrôle de credential réellement exécuté reste #230 / `49073132949`, avec le message exact : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Les runs suivants ont sauté ce contrôle; la présence actuelle du secret demeure inconnue. Aucune valeur lue, demandée, saisie ou affichée; l'administrateur doit le configurer directement dans GitHub Actions.
- Google Drive est toujours `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucun connecteur exploitable dans cette session et aucune note miroir écrite. Coolify et Clover connectors non disponibles.

### Verdict
- **Pas 100 % LIVE / pas de certification de production.** Le correctif PR #55 est CI-vert, mais reste non fusionné/non déployé; l'instantané public conserve les résidus NDG/BMBD et aucun SHA live actuel n'a pu être lu.
- Fermeture requise : propriétaire/admin provisionne le secret directement dans GitHub Actions; revue/autorisation de PR #55 et merge contrôlé; opérateur autorisé fait le vrai CD; GET exact-SHA sur `bmbd.ca`, `popoulet.ca`, `www.popoulet.ca`; ensuite seulement GET de routes, menu/catalogue mobile et Clover, sans soumission de commande.
- Aucun reset, achat, paiement, commande réelle, checkout, signature, email, partage, écriture Clover, DNS ou envoi externe effectué. Tous les tests de transactions/commandes de CI sont isolés dans la DB éphémère.


## Journal de reprise BMBD — 2026-12-13 20:26 HNE

- Reprise à partir des notes existantes GitHub + Drive; aucun redémarrage du projet.
- Lecture des notes de continuité, instructions Matt, état, queue, runbook, compétiteur, issue #20, PR #55 et documents Drive BMBD. Journal Drive mis à jour/relu (ID 1NuVxwERIRRAWxpj2Zw8crCdr0KJtVW2wcsg2UT3mQV0, révision AIABs58Cbi6J1Ec6jYlHLL2O5JChPWKKuMzMOZFLJrMSiBtM8Xk1VN9iQDbaLp3ptmdNswBTQ1S9hxtcIXRLbjthWjZyvxo92PWDDm9Eegs).
- Vérification publique du contenu : accueil crawl « today » (193 articles, 2 lieux); menu crawl « 2 days ago » (17 catégories/195 produits); récompenses en préparation, cartes-cadeaux non achetables. Pas de statut HTTP/SHA actuel déduit de ces instantanés.
- Analyse officielle La Diperie consignée dans COMPETITOR.md.
- Relecture Dockerfile : le pinning exact-SHA était déjà implémenté; correction du runbook obsolète et ajout d'un test de régression offline.
- Commit documentation/compétiteur/runbook : dfeaa2d7346881dc269e56b6225f00b18fc7b0c4. CI #352 a révélé une syntaxe invalide dans le test ajouté; corrigée dans 8f7a3d00afcfb8d229b58c8eaabd339fa252972e. CI #353 (49191594444) SUCCESS 2/2.
- Deploy #292 (49191681584) SUCCESS documentation-only, deploy_required=false; tous les gestes de production SKIPPED. Aucun CD réel.
- PR #55 reste OPEN/DRAFT, review/autorisation requises. Secret Coolify : dernier test actif #230 en échec; présence actuelle inconnue car les workflows suivants ont sauté ce gate.
- Reste : secret Coolify admin, revue PR #55, CD réel, exact-SHA live, feed Clover 200 et checkout sans transaction, /terms + Loi 25/EFVP, Rewards/gift cards, confirmation adresse Clover 6280/6284.
- Aucun courriel, paiement, commande, achat, envoi externe, reset, secret lu, changement DNS/Coolify/Clover, merge ou modification visuelle.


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



## BMBD — WORKLOG Phase 7 — 13 décembre 2026, 23 h 28 HNE

1. Relecture du dépôt `takatakca/BMBD.CA`, branche main, des notes GitHub et du journal Drive BMBD (document natif ID `1NuVxwERIRRAWxpj2Zw8crCdr0KJtVW2wcsg2UT3mQV0`). Main avant cette phase : `743a66dad125e6d7cafb934386d83638d6271284`.
2. Benchmark concurrent direct vérifié sur le site officiel La Diperie; les résultats et les améliorations sans dénaturation ont été conservés dans COMPETITOR.md.
3. Revue technique et fusion PR #58 (`f8494e36...`), #59 (`28a132cc...`) et #60 (`c392a7812bf3ffc2a3f499fd7e687c26b0d94c27`). Aucun changement de menu/prix/snapshot, aucune nouvelle option inventée.
4. CI main #384 / 49212367404 : SUCCESS 2/2; build, lint, tests et PostgreSQL/tenant isolation réussis.
5. Contrôle de production #322 et #323 : les deux échouent au credential gate Coolify; aucun PATCH/POST Coolify, sync ou queue. #323 prouve aussi que le health public sert encore `2d547be0...`, pas `c392a7812bf3ffc2a3f499fd7e687c26b0d94c27`.
6. Sonde publique GET-only #379 / 49210321320 : health apex/www 200, Clover 503, /terms 404, catalogue 193/17, flags checkout false, menu 17/196, deux gâteaux avec zéro groupe dans la projection publique. Aucune commande/paiement.
7. Aucune correction autonome ne peut rendre le site LIVE sans provisioning admin Coolify et rétablissement Clover. Les prochains gestes sont listés dans TASK-QUEUE et HANDOFF.


## BMBD — WORKLOG continuation / vérification PR #61 — 14 décembre 2026

- Relu le journal Drive BMBD et le checkpoint GitHub issue #20 avant toute action; confirmé le dépôt `takatakca/BMBD.CA` et la branche `main`.
- Vérifié main `718baf0afe18f3f9d93be12ad70061378272fc2c` (notes-only), CI push #386 SUCCESS 2/2, dernier code applicatif fusionné connu `c392a7812bf3ffc2a3f499fd7e687c26b0d94c27`. Deploy #330 / 49219737482 = SKIPPED; CD applicatif #323 / 49212454408 = FAILED au credential gate avec le message exact de secret Coolify manquant. Présence actuelle du secret non vérifiée.
- Recontrôlé PR #61 : OPEN/DRAFT, non fusionnée, HEAD `3e8a8315ca657547cdb0cd913c681e565750d282`, base `718baf0...`, aucune review; CI #391 / 49219651878 SUCCESS 2/2. Le dernier commit ne modifie que le test de déploiement. Aucune approbation opérationnelle n'est apparue.
- Lu le workflow de release manuel sur la branche PR #61 et la liste des routes : le workflow exige pré-vol Coolify/DB/backup/restore/rollback, documents légaux approuvés, Clover complet et checkout mobile actif avant toute écriture Coolify; il vérifie une route candidate `/terms`, absente de `src/routes` et de `src/routeTree.gen.ts`. Le workflow n'est pas sur main tant que la PR reste Draft/non fusionnée.
- Contrôle public en lecture seule : accueil BMBD accessible (193 articles annoncés); `/menu` accessible (17 catégories / 196 produits). Rewards en préparation et achat en ligne des cartes-cadeaux indisponible. Ces lectures ne prouvent pas Clover/checkout.
- Tentatives de lecture publique de `/healthz`, `/api/public/clover-menu` et `/terms` non concluantes dans cette passe : lecteur web inaccessible; curl runtime DNS exit 6 / HTTP 000. Dernière preuve HTTP brute antérieure au journal, 00 h 09 HNE : health 200 sur ancien SHA `2d547be0...`, Clover 503, `/terms` 404; état non remesuré.
- Aucun changement applicatif, aucun merge/review, aucun dispatch, aucun déploiement, aucun rerun manuel, aucun secret lu/modifié, aucune migration, mutation DNS/Coolify/Clover, commande, achat, paiement, reset, courriel ou envoi externe. Aucune modification à d'autres projets.
- Prochaine reprise : obtenir le secret app-scoped via administrateur, pré-vol Coolify/DB/backup/rollback, rétablir Clover et la parité, obtenir les textes et validations Loi 25/EFVP puis ajouter `/terms`, faire examiner PR #61, et seulement ensuite effectuer une release explicitement autorisée avec preuve exact-SHA apex/www et vérification sans soumission de commande.

**Verdict de la phase : BMBD reste NON CERTIFIÉ 100 % LIVE / NO-GO production.**

## BMBD — WORKLOG follow-up sécurité release — 14 décembre 2026

- Repris la PR #61 existante, sans nouvelle PR ni duplication. Le contrôle a révélé que le workflow candidat permettait encore un déploiement automatique via `workflow_run`, en contournant les attestations de `workflow_dispatch`; le main actuel conserve cette ancienne voie jusqu'à revue/merge.
- Modifié uniquement sur la branche Draft `codex/bmbd-manual-release-gate-20261214` : suppression du trigger `workflow_run`, release manuelle uniquement depuis main avec les trois confirmations exactes, deux recontrôles du SHA main (avant première mutation Coolify et avant queue), tests de régression correspondants.
- Nouveau HEAD PR : `f0272045a86e483e72bcb0c7958727b7baa85909`. CI PR #393 / 49221312924 SUCCESS 2/2. PR demeure OPEN/DRAFT, sans review et non fusionnée. Aucun déploiement déclenché depuis cette PR.
- Main `2b93fde0317be2035e8c00f66339a5bae2f6d29e`; CI #392 SUCCESS. Deploy #331 SUCCESS uniquement documentaire : credential/sync/queue/observe/preuve LIVE SKIPPED; aucun changement Coolify ni déploiement.
- Le candidat ne contient toujours pas de route `/terms`; le pré-vol requiert Clover complet HTTP 200 et checkout mobile actif avant écriture Coolify. Les textes légaux et attestations Loi 25/EFVP manquent. Les dernières tentatives GET brutes consignées dans Drive à 00:31:36 HNE ont échoué DNS/timeout (HTTP 000); les anciens statuts bruts 00:09 restent health ancien SHA 200, Clover 503, terms 404.
- Aucun review/merge, workflow_dispatch, déploiement, secret lu/modifié, migration, mutation DNS/Coolify/Clover, commande, achat, paiement, reset, courriel ou envoi externe. Aucun autre projet touché.

**Résultat : hardening de la voie de release préparé et CI verte; BMBD reste NON CERTIFIÉ 100 % LIVE.**

## BMBD — WORKLOG CI #394 / #395 et synchronisation finale — 14 décembre 2026

- PR #61 a avancé de `f0272045a86e483e72bcb0c7958727b7baa85909` à `8726160afbe97bc3d08e319f2213325e9c41a9a1`; ajout de tests offline fail-closed pour dérive SHA, réponse GitHub malformée, SHA absent et erreur réseau avant mutation/queue. CI PR #394 / 49221622440 SUCCESS 2/2.
- Vérification PR : toujours OPEN/DRAFT, non fusionnée, aucune review; workflow branch contient `workflow_dispatch` seulement, aucun `workflow_run`, et deux gardes SHA. Aucun run Deploy pour la tête PR.
- Main notes-only `df298247a9a671473fa3f51daa2ae7271c51c156`; CI #395 / 49221717639 SUCCESS 2/2. Deploy #334 / 49221835143 SUCCESS documentaire, mais credential/sync/queue/observe/proof exact-LIVE SKIPPED. Aucun déploiement.
- Main conserve l'ancien workflow automatique jusqu'à revue/merge de PR #61. La PR Draft ne peut pas être fusionnée ni mise en production sans décision/review propriétaire. Aucun avis opérationnel n'est apparu.
- Live demeure non certifié : public accueil/menu lisibles seulement; API brutes non remesurées (dernière sonde 00:36:32 HNE DNS/timeout, HTTP 000); anciens statuts 00:09 health ancien SHA 200, Clover 503, terms 404. Route /terms absente; Clover, checkout, conformité et preuve exacte-SHA restent bloqués.
- Aucune action de production, aucun secret lu/modifié, aucun email, envoi externe, commande, achat, paiement, reset ou intervention sur un autre projet.

**Verdict : hardening et CI terminés sur la branche Draft; BMBD reste NON CERTIFIÉ 100 % LIVE.**

## BMBD — contrôle indépendant LIVE et benchmark concurrent — 14 décembre 2026 (observations 06:06–06:07 UTC)

### État GitHub exact
- Main observé : `de49859ff134013be00147c92ac01e9a49c52c7f`. Dernier commit applicatif fusionné consigné : `c392a7812bf3ffc2a3f499fd7e687c26b0d94c27`.
- CI main #396 / run [49221947406](https://github.com/takatakca/BMBD.CA/actions/runs/49221947406) : SUCCESS 2/2.
- Dernier workflow Deploy #? / run [49224487957](https://github.com/takatakca/BMBD.CA/actions/runs/49224487957) : COMPLETED / SKIPPED, aucun job de déploiement exécuté. Le précédent run [49222029018](https://github.com/takatakca/BMBD.CA/actions/runs/49222029018) était documentaire seulement. Aucun déploiement applicatif n'est prouvé.
- PR [#61](https://github.com/takatakca/BMBD.CA/pull/61) : OPEN / DRAFT / non fusionnée, HEAD `defd8f95212d0d1231fc061dfaad83f0ca01cb3b`, 14 commits ahead / 3 behind main, CI [49222991783](https://github.com/takatakca/BMBD.CA/actions/runs/49222991783) SUCCESS 2/2. Le candidat contient un workflow de release manuelle avec attestations et rollback compensatoire; main conserve encore l'ancien `workflow_run`. Aucun dispatch ni review.
- PR [#62](https://github.com/takatakca/BMBD.CA/pull/62) : OPEN / DRAFT / non fusionnée, HEAD `acc9a65f93ddbdb692eab688faf0881e3b6753c5`, 4 ahead / 0 behind, CI [49223648740](https://github.com/takatakca/BMBD.CA/actions/runs/49223648740) SUCCESS 2/2.
- PR [#63](https://github.com/takatakca/BMBD.CA/pull/63) : OPEN / DRAFT / non fusionnée, HEAD `3ca5bb657ea7b3297c1445a90f6f5865441f97cb`, 6 ahead / 0 behind, CI [49224579883](https://github.com/takatakca/BMBD.CA/actions/runs/49224579883) SUCCESS. Métadonnées françaises des pages succursales, récompenses et cartes-cadeaux seulement. Aucun changement visuel ou activation.
- Ne pas fusionner ces brouillons ni déployer sur la seule base d'une CI verte. #61 doit être revue et synchronisée (3 commits derrière); #62/#63 restent indépendantes.

### Vérification publique indépendante, GET seulement
- `https://bmbd.ca/healthz` et `https://www.bmbd.ca/healthz` ont retourné le JSON `status=ok`, `service=bmbd`, SHA servi `2d547be0f50e200a4da926d0d208ee5696ef772a` sur les deux hôtes. Ce SHA est différent du dernier commit applicatif fusionné `c392a781...`.
- `/api/public/clover-menu` : HTTP 503. `/terms` : HTTP 404.
- `/api/mobile/v1/catalog` : JSON reçu, `generatedAt=2026-12-14T06:06:40.890Z`; extraction coupée à 1 000 000 sur 1 162 594 caractères. Ne pas certifier le compte total, les drapeaux checkout ou la parité à partir de ce payload tronqué.
- Pages publiques consultées : accueil = 193 articles annoncés; `/menu` = 17 catégories / 196 produits; `/order` = 16 desserts en premier. L'accueil a une description SEO « desserts » mais le texte visible du hero dit « poulet · pizza · poutine »; la fiche maître Drive définit BMBD comme une crèmerie. Écart de marque/contenu à arbitrer, sans changement visuel dans cette passe.
- `/privacy.html`, `/data-deletion.html`, `/offers`, `/rewards`, `/gift-cards`, `/locations` accessibles. Rewards n'est pas actif; l'achat/envoi web des cartes-cadeaux n'est pas actif. Les routes directes `/en` et `/es` retournent 404; les boutons de langue n'ont pas été cliqués, leur fonctionnement reste à vérifier.
- Les adresses publiques sont NDG 6280 av. Somerled et Saint-Léonard 5839 rue Jean-Talon E. Une ancienne référence 6284 reste non résolue; aucune adresse modifiée.

### Concurrent direct — La Diperie
- Recontrôle du site officiel français et de son menu : [site](https://ladiperie.com/fr/) · [menu](https://ladiperie.com/fr/menu/). La marque met de l'avant la personnalisation base / trempage / garnitures, les crèmes glacées et sorbets, gaufres, desserts, options végétaliennes, traiteur, commande en ligne avec ramassage planifié, cartes-cadeaux et programme de loyauté.
- Les conditions officielles du programme décrivent le partenariat Paystone / DATACANDY et une récompense liée aux achats ([conditions FR](https://ladiperie.com/wp-content/uploads/2025/12/2025-05-08-LOYALTY-TCs-REWARDS-La-Diperie-FR.pdf)). BMBD a déjà 16 desserts en tête du parcours `/order`, mais Rewards, cartes-cadeaux, traiteur et les options produits ne sont pas tous certifiés en production. Le feed Clover 503 empêche la validation des options/modificateurs réels; aucune allégation alimentaire ne doit être ajoutée sans matrice approuvée.

### Actions et verdict
- Aucun appel Coolify, lecture/écriture de secret, mutation Clover/DNS, merge, dispatch, déploiement, login, commande, achat, paiement, courriel ou envoi externe effectué.
- **BMBD reste NON CERTIFIÉ 100 % LIVE / NO-GO production.** Prochaines étapes : review et synchronisation contrôlée de #61; credential Coolify app-scoped provisionné par administrateur (présence actuelle inconnue); pré-vol Coolify/PostgreSQL/migrations/backup/restore/rollback; Clover GET 200 + parité complète; conditions FR/EN, délégation Loi 25, inventaire et EFVP approuvés avant `/terms`; test mobile/langues et preuve exact-SHA apex/www après release autorisée.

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


## Cycle 1 — point de départ GitHub / CI main — 14 décembre 2026

- Dépôt `takatakca/BMBD.CA`, branche `main`, HEAD vérifié avant cet addendum : `5f0bd97f4b6b603b2661aa01744d3d6efca9bd77`; commit précédent `bceac64f2df8deebb9e17d41af166432a00e56fa`. Le commit HEAD est documentaire (fichiers de suivi uniquement), il ne change pas le code applicatif.
- CI main #441 / run `49235842990` sur le HEAD exact : COMPLETED / SUCCESS, 2/2. Job « Typecheck, lint, tests and server build » : Build Nitro, TypeScript, lint, tests de sécurité/commande/marque/intégrations et safeguards Coolify offline tous SUCCESS. Job « PostgreSQL schema and tenant isolation » : migrations de test, rôle limité, isolation tenant, transactions et commandes Clover durables tous SUCCESS.
- CD `Deploy BMBD to Coolify` #414 / run `49243563576` sur le même SHA : COMPLETED / SKIPPED; job `deploy` SKIPPED, aucune étape de déploiement exécutée. Les runs #410–#413 du même checkpoint sont également SKIPPED. Ce n'est pas une publication LIVE.
- CI postérieure attendue après toute mise à jour documentaire : suivre le run associé au nouveau SHA jusqu'à conclusion terminale, sans relancer ni dispatcher un déploiement.
- Aucun changement de code applicatif, secret, DNS, Coolify, Clover ou production effectué; aucun achat, paiement, commande, courriel ou reset.
- Attribution de suivi : Taktak (opérateur), non cryptographique; aucune signature personnelle de Matt n'est affirmée.
 

## Cycle 2 — lecture publique, CI et connecteurs — 14 décembre 2026 — vérification du checkpoint 08:xx UTC

- Relecture faite : `HANDOFF.md`, `STATUS.md`, `TASK-QUEUE.md`, `WORKLOG.md`. HEAD main de départ du cycle `fe3cf29be2ca9965babbbc70d08aa4442f046598`; la note WORKLOG contient déjà l'append Cycle 1 concurrent (« point de départ GitHub / CI main »), conservé sans duplication.
- Main CI #477 / run `49243964403` terminé SUCCESS 2/2. CD #418 / run `49244279948` terminé SUCCESS en mode doc-only : `deploy_required=false`; credential, sync, queue, observe et exact-LIVE proof SKIPPED.
- PR #61 : HEAD courant `bdfd836f5eb27546ac65f075a209596e39174ccf`, base `5f0bd97...`, OPEN/DRAFT, zéro review. #473 initial a échoué sur `fi  if` dans le mock; #474 a ensuite échoué sur la comparaison post-PATCH; #476 a révélé que le GET mock répondait toujours avec l'ancien instantané, parce que son compteur shell était modifié dans une substitution de commande. Correction de la fixture : compter avec `grep -c '^GET '` sur le journal partagé et générer le JSON post-PATCH à partir du PATCH simulé. Le workflow Draft donne maintenant les noms de champs divergents sans exposer leurs valeurs. Run #479 / `49244036881` encore PENDING, à suivre.
- Lecture publique GET, sans aucune interaction : accueil « Envie de BMBD? », 193 articles; menu 17 catégories / 196 produits; ordre 17 catégories et 16 desserts dans la première catégorie; Récompenses indique aucun point/inscription disponible; Cartes-cadeaux indique pas d'achat/envoi en ligne et aucun paiement depuis l'aperçu. Les URLs publiques sont `https://bmbd.ca/`, `/menu`, `/order`, `/rewards`, `/gift-cards`. `/terms` non accessible au lecteur de cette session, donc aucun statut HTTP actuel n'est avancé; GET #440 antérieur avait rapporté 404. Le probe détaillé #379 avait observé Clover 503 et checkout mobile online/card=false; ces valeurs restent historiques.
- Google Drive : recherche du connecteur Google Drive, statut exact `DISABLED_BY_ADMIN`, politique `NOT_AVAILABLE`, `installed=false`. Aucun outil Drive n'est disponible; aucun upload, sync ou read-back.
- Aucun email/draft, achat, paiement, commande, reset, merge, review, dispatch, secret lu ou modifié, DNS/Coolify/Clover/production modifié. Aucune signature personnelle de Matt n'est prétendue.

**Verdict : NO-GO / NON CERTIFIÉ 100 % LIVE. Prochaine étape indépendante : conclure CI #479 et continuer les vérifications GET/notes sans toucher à la production.**


## Cycle 3 — conclusion et preuves — 14 décembre 2026

- Relecture des notes de continuité et comparaison des PR actives. Main de référence au début de l’addendum : 1fe2eba3aab43759c32d03cf0127cddad708f7c6.
- CI #479 / 49244036881 sur PR #61 : COMPLETED / SUCCESS, 2/2. Le test de récupération manuelle est validé hors ligne uniquement.
- CI main #482 / 49244631756 : PENDING à cet instant. CD #419 / 49244642826 : SKIPPED.
- PR #61 OPEN/DRAFT, sans review, mergeable=false, base antérieure à main. Son diff retire des sections des notes HANDOFF.md et BLOCKERS.md; ne pas fusionner avant réconciliation et revue.
- PR #62/#63/#65 sont aussi Draft et mergeable=false; PR #64 est une sonde TEST ONLY Draft, mergeable=true, CI #480 encore en cours; PR #50 est TEST ONLY Draft et mergeable=false.
- Blocage Coolify historique #323 : Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret. Aucune valeur consultée; statut actuel du secret inconnu.
- Dernier Clover 503 et /terms 404 proviennent de probes antérieurs (#379, #440), pas de mesures fraîches. L’accès de lecture web ne fournit pas de code HTTP actuel pour /terms.
- Google Drive confirmé DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; pas de sync ni read-back.
- Aucune action de production, commande, paiement, email/draft, reset, secret, DNS, déploiement, merge ou approbation.

**Verdict : NO-GO / NON CERTIFIÉ 100 % LIVE.**


## Cycle 4 — correction lint de la preuve test-only — 14 décembre 2026

- PR #64 reste OPEN / DRAFT / TEST ONLY, branche `test/bmbd-checkout-public-proof-20261214`, base `dc89b6bf02964bba3ac8b2996655f9ee7452a839`. Le HEAD final de ce cycle est `bcbb0f066b6634a1555affb75dd641560545d1f1`.
- CI #475 / `49243742370` a échoué sur deux problèmes Prettier du test `bmbd-mobile-catalog-proof.test.ts`. Le premier correctif `d2de5367d1ddae003625cd9cb3cd45da569fcd63` a retiré les parenthèses de `min > 0`, mais CI #480 / `49244169231` a encore échoué sur la mise en forme de `brand.rails.every`: Prettier demandait que `(rail) =>` suive `brand.rails.every(` et que l'expression reste sur la même ligne.
- Correction strictement de formatage dans le même fichier, commit `bcbb0f066b6634a1555affb75dd641560545d1f1`; relire après écriture : le snippet correspond à la forme attendue, sans changement de logique applicative.
- CI exacte #484 / run `49245104524`, HEAD `bcbb0f066b6634a1555affb75dd641560545d1f1` : COMPLETED / SUCCESS, 2/2. PostgreSQL schema/tenant isolation SUCCESS; build Nitro, TypeScript, lint, tests security/order/brand/integration et safeguards Coolify offline SUCCESS.
- CI PR #61 #479 / `49244036881` sur HEAD `bdfd836f5eb27546ac65f075a209596e39174ccf` : COMPLETED / SUCCESS 2/2; ce résultat valide seulement le harnais et les tests offline.
- Main au checkpoint : `1bbdfeb80c58bbd2bd4b9daf0b2ceafbc43a81e1`; CI #483 / `49245053465` SUCCESS 2/2. CD #422 / `49245071721` SKIPPED (job deploy sauté, zéro étape). Les CD #419–#421 sur des événements amont annulés ou non admissibles ont aussi été SKIPPED; aucun accès Coolify/secret, synchronisation, déploiement ou preuve LIVE.
- PR #64 reste non fusionnée et test-only; sa CI verte ne certifie ni commande ni paiement, ni /terms, ni Clover, ni le SHA de production. Aucun merge, dispatch, commande, paiement, email, reset, secret, DNS ou changement production.


## Cycle 4 — clôture et preuves terminales — 14 décembre 2026

- HEAD main avant cet append : 5586cc08e425a63c2b437a23a91074c9f731371e. CI #483 / 49245053465 SUCCESS 2/2; CI #482 / 49244631756 CANCELLED. CD #421 / 49245054360 SKIPPED et CD #423 / 49245171448 SUCCESS documentaire uniquement : deploy_required=false, credential, sync, queue, observe et preuve LIVE SKIPPED.
- PR #61 HEAD bdfd836f5eb27546ac65f075a209596e39174ccf, base 5f0bd97f4b6b603b2661aa01744d3d6efca9bd77, OPEN/DRAFT, zéro review, mergeable=false. CI #479 SUCCESS 2/2. Le patch efface des blocs de HANDOFF.md et BLOCKERS.md; ne pas fusionner sans réconciliation et review.
- PR #64 test-only : HEAD bcbb0f066b6634a1555affb75dd641560545d1f1, OPEN/DRAFT, mergeable=true; CI #484 SUCCESS 2/2. Run antérieur #480 sur HEAD d2de536... : FAIL Prettier, fichier src/lib/brand/__tests__/bmbd-mobile-catalog-proof.test.ts lignes 192–193; nouveau HEAD vert.
- PR #62/#63/#65 et #50 restent OPEN/DRAFT et mergeable=false. Aucun merge/rebase/approval effectué.
- Blocage exact historique credential #323 : Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret. Secret actuel non lu, état inconnu.
- Pages publiques lues en GET : home 193 articles, menu 17 catégories/196 produits, order 17 catégories/16 desserts; rewards non activés; achat/envoi de cartes-cadeaux en ligne non activés. Pas de preuve de paiement ou checkout. Clover HTTP 503 #379 et /terms HTTP 404 #440 restent historiques, pas de nouveaux status HTTP.
- Google Drive : DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; aucun sync/read-back.
- Aucune commande, aucun paiement, email/draft, achat, reset, secret, DNS, action Coolify/Clover/production ou fusion.

**Conclusion : NO-GO / NON CERTIFIÉ 100 % LIVE.**

## Cycle 7 — independent exact-SHA / provider / legal checkpoint — 2026-12-14 07:41 EST / 12:41:09Z (test run #558; current follow-up checkpoint 07:45 EST)

- Recovered BMBD package + repo notes. Active repo: `takatakca/BMBD.CA`.
- Main `240dcb32b4be4fa8e0647c3677d8e38b7ad3116d`; commit message `docs(bmbd): record cycle 6 google drive blocker`; changed file only TASK-QUEUE.md. CI push #490 / `49245846662` SUCCESS.
- Current GET-only read-only probe from TEST-ONLY PR #70 at head `c1922c6be592ecb75bce9c877906f466b1b2d8e8`; CI #558 / `49288416942` SUCCESS. Job emitted exact observations at 12:41:09Z: apex and www health 200 / old commit `2d547be0f50e200a4da926d0d208ee5696ef772a`; mobile 193/17/18; online/card/Interac false; Clover feed 503; /terms 404; home/menu/order/checkout 200, menu/order/checkout SSR titles English under fr-CA.
- Current deploy workflow run #506 / `49289200065` and prior #491–#505 are SKIPPED; no live deployment executed. Historic run #323 has exact missing Coolify Actions secret error; current secret state unknown. Actions secret metadata endpoint not exposed by GitHub connector. No secret values were read.
- Current page crawl: homepage says 193 items; menu 17 categories / 196 products; offers are phone-only; locations show NDG and Saint-Léonard; privacy copy names Pierre Lévesque and says Clover processes card payments, conflicting with live mobile flags false. Do not edit legal/commercial claims without authorized approval.
- Google Drive plugin state exact: DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; no read/write/read-back. No workaround attempted.
- No emails, purchases, payments, orders, sign-outs, resets, secret access/change, merge, dispatch, deployments, migrations or production mutations.

**Conclusion: NO-GO / NON CERTIFIÉ 100% LIVE. The 100%-LIVE release certification remains 100% outstanding; project-wide percentage is not computable without weighted acceptance criteria.**

## Cycle 8 — source-level Clover 503 diagnosis — 14 December 2026

- Checked files at exact production SHA 2d547be0f50e200a4da926d0d208ee5696ef772a and compared to current main.
- LIVE route blob 2e483d45b570192c18b3eb2539fcfe3ccc7f1026 maps null inventory to HTTP 503. LIVE config blob 5d506bdd9b87095e38615d1d93d4d2c140aa3db3 reads merchant and REST token (CLOVER_API_TOKEN or CLOVER_API_KEY). LIVE API blob cb9cf60034c6dd152da82ba4edb863253c8edb56: missing token/merchant returns null; otherwise any non-200/no-response/timeout/invalid parsed collection among items, modifier_groups, categories returns null.
- Current main API blob e72295bb5bebd4ff210373277d564abdf874e15a adds sanitized internal failure events; production's old code does not. This is observability improvement, not a live fix.
- Do not claim a single root cause from public 503: the exact cause (missing credentials vs Clover HTTP/permission vs network/timeout/invalid response) is not distinguishable from public output. Requires authorized non-secret presence flags and sanitized internal event access.
- Main 68b7f59bdf41b8c4cdb5832c2600d94b49623c0d is documentation-only; CI #574 pending at last read; deploy runs #509–#516 skipped.
- No application mutation, secret read/change, Coolify/Clover/DNS/DB write, deployment, order, payment, purchase, email, reset, sign-out, merge or workflow dispatch.

**Still NO-GO / NON CERTIFIÉ 100% LIVE.**

## BMBD — worklog vérifiable — successor slot 5/15, angle A — 2026-12-14

1. Lecture des 4 journaux de continuité : constaté que HANDOFF/STATUS/TASK-QUEUE/WORKLOG retenaient des snapshots de main antérieurs; HANDOFF citait 240dcb…, alors que main pré-append était 187046c6c61ef1856f1e21f04b423d5f8f4ef0e0.
2. Recherche GitHub sur BMBD + slot 5/15 + angle A + parallel claim : aucun résultat exact; aucune branche/PR créée pour ce claim.
3. Recherche plugin Google Drive : DISABLED_BY_ADMIN, installation_policy NOT_AVAILABLE, installed=false; conflit explicite avec le commentaire parallèle #7699865936 disant « Google Drive is reachable in this session »; le contrôle courant ne permet pas de confirmer accès Drive.
4. Lecture repo/branch : takatakca/BMBD.CA, public, main par défaut, non protégée; permissions admin/push constatées.
5. Commit main pré-update 187046c6c61ef1856f1e21f04b423d5f8f4ef0e0, message « style(popoulet): format route assertion for Prettier », un seul fichier modifié src/components/home/__tests__/popoulet-brand-isolation.test.ts.
6. CI push main #612 / run 49297102635 : SUCCESS 2/2; PostgreSQL schema/tenant isolation et build/typecheck/lint/tests/safeguards offline.
7. Deploy BMBD to Coolify #552 / run 49297518670 : FAILED; erreur exacte « Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret. »; sync Dockerfile, queue, observe SKIPPED; preuve LIVE failed. Aucun deploy établi.
8. PR queue snapshot : 20 PR ouvertes; #73 head 385f4f… / CI #601 lint fail (1 Prettier); #74 head 933d62… / CI #603 lint fail (3 Prettier); #75 head 2e4ed1… / CI #605 offline verifier fail IndexError; #64 head 0623a3… / CI #544 mobile interaction fail; #61 head bdfd83… / CI #479 success mais non mergeable.
9. Issue #20 demeure open P0 avec 121 commentaires; commentaire #7699865936 conserve le workstream mobile parallèle #73–#75 et un ancien claim Drive accessible. Workflow deployment listens to successful PPPMTL CI on push main; root Markdown docs skip app deploy gates. Package includes pg and build/lint/test/typecheck; aucun GitHub Release listé.
10. Recontrôle de branche/PR/issues/status effectué avant append; vérification finale de la nouvelle tête à effectuer après écriture.

Aucun code applicatif, workflow, secret, PR, production, DNS, Coolify ou Clover modifié. Aucun email/draft, achat, paiement, commande, logout, reset, merge, review/approval, deploy ou workflow_dispatch.


## Angle A — vérification finale post-écriture — 2026-12-14
- Commit documentaire précédent confirmé sur main : 9e1e90b95efbb5cb56e93eb10681da634c9f3863, parent 187046c6c61ef1856f1e21f04b423d5f8f4ef0e0; seuls HANDOFF.md, STATUS.md, TASK-QUEUE.md, WORKLOG.md modifiés, additions uniquement (34/10/17/15 lignes, aucune suppression).
- Read-back des quatre fichiers effectué après le commit : contenu angle A et queue présents; blobs : HANDOFF 28f3d30424685b1e78221c1818469b4a89a70a3b; STATUS b4291d2e6517594cfbc51e7d82106eb7c3bf6903; TASK-QUEUE 582ddf83846f8262fec2bb7a09ecfce339add77f; WORKLOG 3e17bd0cb7b59e27c10fe1b93916ebf8c6fb5714.
- Le push CI déclenché par l'append documentaire est run #613 / 49300238535, status queued au moment de la vérification; aucun résultat n'est présumé.
- HEAD main relu à 9e1e90b95efbb5cb56e93eb10681da634c9f3863; 20 PR toujours ouvertes dans le dernier snapshot; issue #20 reste la piste P0 de gouvernance et source du workstream mobile parallèle. Google Drive toujours non disponible dans le catalogue de cette session.
- Cet append de vérification ne modifie pas le code, workflow, production ni Coolify. NON FINALISÉ / NO-GO maintenu.


## Précision de périmètre — supersession des PR mobiles — 2026-12-14
Le commentaire de continuité #7699865936 énumère exactement les PR #66, #68, #69, #70, #71 et #72 comme « superseded ». Il n'inclut pas la PR #67; ne pas la regrouper avec cette liste sans autre preuve. Cette précision prévaut sur toute formulation abrégée « #66–#72 » dans les entrées précédentes.

 
## Cycle 9 — audit public angle B — 14 December 2026
- Read-only audit, ten independent cycles, recorded in `PUBLIC-AUDIT-ANGLE-B-2026-12-14.md`.
- Starting application main SHA `187046c6c61ef1856f1e21f04b423d5f8f4ef0e0`; CI #612 `49297102635` success 2/2. Deploy #552 `49297518670` failed before deployment at exact credential guard `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.`
- #552 public GET healthz found status=ok/service=bmbd but old commit `2d547be0f50e200a4da926d0d208ee5696ef772a`; exact-current-SHA proof failed. No secret values were queried and no Coolify call made.
- Public crawl read BMBD pages /, /menu, /order, /offers, /locations, /about, /contact, /faq, /rewards, /gift-cards, /help, /support and /privacy.html; exact destination verified for BMBD Direct (/order) and Uber Eats. Web reader could not provide raw HTTP statuses/headers for most pages or read robots/sitemap; this remains explicit uncertainty.
- Current source review: canonical URLs derive from allowlisted host origin; robots handler disallows /dev/, /account, /admin; sitemap omits /offers, /rewards, /faq, /help; language metadata mismatch persists on several routes; server header helper emits CSP frame-ancestors, XFO, nosniff, Referrer-Policy and appropriate no-store/noindex but not HSTS/Permissions-Policy. Edge state unverified.
- Accessibility positives source-level (labels, alt, semantic landmarks, focus class); no complete WCAG/axe/screen-reader run. Performance source has lazy/responsive images and async decoding; no real Lighthouse/CrUX/Core Web Vitals measurement.
- Provider/content cross-checks documented: counts 193 vs 196; Uber Eats hours/postal/delivery availability differ from site; legal address vs location address; current /support link versus stale /support/ crawler result. No correction assumed.
- Parallel angle A only: Draft #73, #74, #75; left untouched. All production and commercial actions untouched. Drive remains disabled. No email, order/payment or deployment.
- Verdict NON FINALISÉ. Follow-up queue appended to TASK-QUEUE.md.


## Cycle 10 / angle C — rattachement du rapport — 14 décembre 2026
- Claim canonique trouvé dans PUBLIC-AUDIT-ANGLE-C-2026-12-14.md; 20 cycles read-only et seconde passe déjà consignés. Aucun deuxième rapport ou PR n'a été créé.
- Read-back rapport au SHA 4a721eb8e683ec62bc5b5e6798c9f414d70c51fb : blob 2af5ea1b127f0972feda86dca3fabf8c76e23d06, 185 lignes.
- CI #624 / run 49302663458 : COMPLETED/SUCCESS 2/2. CD #564 / run 49302846771 : COMPLETED/SUCCESS mais documentation-only, tous les steps Coolify/deploy/observe/exact-SHA SKIPPED; log final confirme que production reste sur le dernier SHA applicatif vérifié.
- Issue #20 OPEN / 122 commentaires; les 20 PR snapshot restent Draft; #73/#74/#75 non revues et intouchées. Drive DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false.
- Aucun changement de code/PR, de workflow, de production, Coolify, DNS, DB, Clover, secret; aucun email, achat, commande, paiement, reset ou logout.

## Cycle 11 — BMBD Deployment Recovery — 14 décembre 2026, 12 h 46 HNE

- Relecture fraîche du dépôt : `main` = `2059c6b8a72dd0c1f003ff5d9be387d151b6735f`. Ce commit est documentaire seulement (BLOCKERS.md, HANDOFF.md, NOTES.md, STATUS.md, TASK-QUEUE.md); aucun code applicatif ou workflow n'a changé.
- CI exact `PPPMTL CI` #625 / run [49303642197](https://github.com/takatakca/BMBD.CA/actions/runs/49303642197), sur ce SHA : COMPLETED / SUCCESS, 2/2 jobs. Build, TypeScript, lint, tests, garde-fous Coolify offline, schéma/isolation PostgreSQL et tests DB durables ont réussi.
- CD #565 / run [49303779726](https://github.com/takatakca/BMBD.CA/actions/runs/49303779726), état COMPLETED / SUCCESS mais documentation-only : les étapes « Check Coolify deployment credential », sync Dockerfile/SOURCE_COMMIT, queue forcée, observation Coolify et preuve exact-SHA LIVE sont toutes SKIPPED. Ce n'est PAS un déploiement. CD #567 / [49304865603](https://github.com/takatakca/BMBD.CA/actions/runs/49304865603) est COMPLETED / SKIPPED; aucune preuve de prod.
- L'API Clover actuelle sur main (blob `e72295bb5bebd4ff210373277d564abdf874e15a`) consigne maintenant des événements internes assainis par ressource (`missing_config`, `no_response`, `http_error`, `invalid_payload`, `pagination_limit`) sans secret, URL ni corps de réponse. Cette version n'est pas confirmée déployée. Aucune lecture des journaux internes autorisés n'est disponible dans cette session.
- Tentative de GET fraîche depuis cet environnement : lecteur Web refuse ces URL et `curl` échoue à résoudre `bmbd.ca` / `www.bmbd.ca` (DNS local). Cela ne prouve PAS une panne du site. Dernière preuve LIVE disponible reste le run GET-only #558 / [49288416942](https://github.com/takatakca/BMBD.CA/actions/runs/49288416942), horodatée 2026-12-14 12:41:09Z : health 200 mais SHA servi `2d547be0f50e200a4da926d0d208ee5696ef772a`; catalogue mobile 193 articles / 17 catégories / 18 marques, flags onlineOrdering/card/interac=false; Clover feed 503; `/terms` 404. Cette mesure est historique au présent contrôle, pas un GET frais du moment.
- Le 503 Clover est causé par le chemin de readiness/inventaire qui renvoie null, mais la cause unique n'est pas établie sans journaux non secrets : configuration manquante ou un échec du GET items/modifier_groups/categories. Le nouveau logger permettra de distinguer la cause après déploiement autorisé.
- Recontrôle du catalogue de plugins : Google Drive `DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`. Aucun accès/écriture/read-back Drive possible; aucun stockage alternatif n'a été substitué.
- PR #61 reste Draft et `mergeable=false / dirty`; PR #70 reste Draft TEST ONLY / DO NOT MERGE OR DEPLOY. Aucune fusion, revue ou modification de PR.
- Aucune lecture de secret, opération Coolify, écriture production, commande, paiement, reset, déconnexion, courriel ou envoi externe.

**Verdict : NON FINALISÉ / NO-GO / 100 % LIVE non certifié.** Le succès CI ne vaut pas déploiement ni certification. Le statut courant des secrets Coolify est inconnu : le run #565 les a ignorés car le commit était documentaire; l'ancien échec credential demeure historique, non une preuve de la valeur actuelle.

## Cycle 12 — BMBD Deployment Recovery — 14 décembre 2026 — reprise suivante

- Contrôle GitHub suivant le Cycle 11 : `main` est toujours `35e7f804fb8f10fd8271e2eb3aa48ba8f6c395b0`; aucun nouveau commit d'application ou déploiement constaté.
- CI #632 / run [49352677127](https://github.com/takatakca/BMBD.CA/actions/runs/49352677127) est toujours `pending` au dernier GET (aucun job encore exposé). CI #631 / [49352665740](https://github.com/takatakca/BMBD.CA/actions/runs/49352665740) reste `in_progress` au niveau du job qualité et son job PostgreSQL a été `cancelled`; les CI intermédiaires #628–#630 ont été annulés lors des commits docs successifs. CD #568, #569, #570 sont `skipped` sur le SHA documentaire; aucun déploiement.
- Relecture PR / gouvernance : issue #20 toujours OPEN (123 commentaires); PR #61 et #70 toujours OPEN/DRAFT, sans nouvelle autorisation de release constatée. PR #73/#74/#75 sont aussi en Draft sur des bases main antérieures; aucune fusion/réconciliation entreprise. PR #76/#77 concernent Po Poulet/O'Crêpe et ne sont pas touchées dans cette reprise BMBD.
- GET Web frais essayé sur `/healthz` (apex + www), `/api/public/clover-menu`, `/api/mobile/v1/catalog` et `/terms`: les cinq URLs n'ont pas été accessibles au lecteur Web. Aucun code HTTP n'est déduit de l'erreur d'accès. Aucun nouvel état LIVE certifiable.
- Recherche d'intégration Coolify : aucune connexion/action Coolify disponible dans les connecteurs proposés; les alternatives listées (Railway, Render, Floot, etc.) ne sont pas le déploiement Coolify existant et ne seront pas utilisées comme substitut. Aucun accès API/panneau disponible.
- Recontrôle plugin Google Drive : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`. Pas de sync/read-back possible; l'administrateur d'espace doit rendre le connecteur disponible.
- Les notes du Cycle 11 restent valides : le CD « success » doc-only ignorait toutes les étapes production; le statut actuel du secret Coolify reste inconnu; le 503 Clover n'est pas isolé; /terms et checkout ne sont pas certifiés. Aucun code, production, Coolify, DNS, Clover ou DB modifié.

**Résultat Cycle 12 : NON FINALISÉ / NO-GO / 100 % LIVE non certifié.** Pas d'email, envoi externe, achat, paiement, commande, reset, déconnexion, secret lu, merge ou mutation production.

## Cycle 12 — précision des preuves — 14 décembre 2026

- **Correction sur la fraîcheur de la sonde :** preuve publique GET-only la plus récente disponible dans le dépôt = PR #75 CI #605 / run [49292687608](https://github.com/takatakca/BMBD.CA/actions/runs/49292687608), exécutée à `2026-12-14T13:12:06Z`. Le test `collects anonymous GET-only evidence for apex and www` a réussi (971 ms), avant l'échec distinct du garde-fou offline. Log exact : `healthz` HTTP 200 sur apex/www, SHA servi `2d547be0f50e200a4da926d0d208ee5696ef772a`; catalogue 193 / 17 / 18; checkout flags false; Clover 503; `/terms` 404; pages /, /menu, /order, /checkout 200, `fr-CA`. Titres SSR /menu, /order et /checkout restent EN.
- **Écart 193/196 résolu à la source :** `src/lib/integration/__tests__/clover.test.ts` blob `3e996ac1ac1fbbe4ac387d61245ebf2bd1b7b46b`, lignes 237–250 : 196 entrées menu; 193 disponibles reliées à `cloverItemId`; trois entrées sans `cloverItemId` sont les promotions repas familial, super familial et pizza large 14 po, téléphone / emporter seulement. Les trois bols Choix du Chef sont exclus. Ce ne sont pas trois produits perdus.
- **CI de main après Cycle 12 :** CI #633 / [49353590662](https://github.com/takatakca/BMBD.CA/actions/runs/49353590662) SUCCESS 2/2 sur le commit de notes `93882dbeaac89a5bf1a28fef547781cb2ca42d59`. CD #573 / [49353899560](https://github.com/takatakca/BMBD.CA/actions/runs/49353899560) SUCCESS documentaire seulement : credential, synchronisation, queue, observe et preuve LIVE sont SKIPPED. Aucun déploiement.
- **Réparation ciblée du test-only PR #75 :** la sonde GET avait réussi; deux tests Python échouaient ensuite car ils recherchaient le libellé précédent « Prove exact LIVE SHA, BMBD pages... » tandis que le workflow dit « Prove exact LIVE SHA, BMBD + Po Poulet pages... ». Mise à jour de deux marqueurs dans `scripts/test_bmbd_deploy.py` seulement, branche `test/bmbd-mobile-exact-sha-current-main-20261214`, commit `5a8827ecd819408e525b3b9b4b250f358a8457ed`. PR #75 reste DRAFT, non mergeable/dirty au dernier GET; aucune fusion ni publication. Aucune nouvelle exécution PR n'était visible dans le filtre Actions au contrôle.
- La limite de Cycle 12 demeure : aucun GET public plus récent ne peut être effectué depuis ce lecteur; run #605 est la dernière preuve accessible, pas une mesure de cet instant. Aucune modification applicative ou production.

**Verdict maintenu : NON FINALISÉ / NO-GO / 100 % LIVE non certifié.**

## Cycle 13 — fleet supervisor / deployment recovery — 14 décembre 2026, 17 h 48 HNE

- Initial source re-read: latest sections of HANDOFF/STATUS/BLOCKERS/TASK-QUEUE/WORKLOG/NOTES on main. Drive check: Google Drive plugin `DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`; no Google Drive actions exposed, so no Drive read or sync.
- Main #3078b9a5675c6e3d44b508593b9dbc1ead813792; CI #634 / 49354316424 SUCCESS 2/2; CD #574 / 49354469827 SUCCESS documentary only; every Coolify/deploy/observe/exact-live step SKIPPED. No deploy.
- PR status exact: #61 OPEN/DRAFT, checks #402 both SUCCESS; #70 OPEN/DRAFT, checks #558 both SUCCESS; #75 OPEN/DRAFT, head 5a8827ecd819408e525b3b9b4b250f358a8457ed, base ed1680abb5649f3ac9a0ca603cfd5cd0df15045e, mergeable=false/dirty, no check runs. PR #75 corrected two old test markers only; no merge.
- One fresh GET-only probe run through the existing PR #75 quality job rerun (run #605 / 49292687608, attempt 2, new job 152092578236). At 2026-12-14T22:50:25.7768600Z both domains gave the following identical observations:
  - /healthz 200, status=ok, service=bmbd, commit 2d547be0f50e200a4da926d0d208ee5696ef772a (not current main).
  - /api/mobile/v1/catalog 200; 193 items, 17 categories, 18 brands; onlineOrdering=false, card=false, interac=false.
  - /api/public/clover-menu 503; text `Live Clover menu unavailable`.
  - /terms 404.
  - /, /menu, /order, /checkout 200, htmlLang=fr-CA. Titles on /menu, /order, /checkout in English.
  - Test named `collects anonymous GET-only evidence for apex and www` passes. GET request source has method GET, no credentials/cookies, and no form submission.
- Overall quality job after GET fails in offline test step (2 IndexErrors in scripts/test_bmbd_deploy.py on old tested SHA 2e4ed18bdf00379a38e78824a6fd2074c693f096). The expected marker is stale; current Draft PR #75 HEAD 5a8827ecd819408e525b3b9b4b250f358a8457ed contains a two-occurrence marker fix, but GitHub has no check-run on that new commit. PostgreSQL job on retry passed.
- Coolify: no authorized read-only connector/API available. Last exact credential-gate error from run #552 / 49297518670: `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Current status unknown since #574 skipped credential check (docs-only). No secrets viewed.
- Clover internal diagnostics: no Clover connector or internal integration log access available; public 503 observed; root cause still not isolated.
- Issue #20 OPEN with 124 comments; no new BMBD release decision visible. Latest comment at the current read concerns unrelated O'Crêpe PR #77.
- No code/main deployment/production/configuration changes, no merge, checkout, order, payment, purchase, email, external send, reset, logout, secret read or DNS/Coolify/Clover/DB write.

**Verdict: NON FINALISÉ / NO-GO / 100 % LIVE non certifié.**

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

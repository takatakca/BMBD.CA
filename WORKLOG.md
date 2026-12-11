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

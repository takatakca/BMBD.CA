# BMBD LIVE — audit angle C / successeur de continuité

Date : 14 décembre 2026 (HNE)
Dépôt : `takatakca/BMBD.CA`
Périmètre : BMBD LIVE seulement; revue de continuité, notes/CI par SHA, branches/PR/issues, routes publiques, sécurité, SEO, accessibilité, performance, dépendances/releases, risques et queue décisionnelle.
Statut : **NON FINALISÉ — NO-GO — certification 100 % LIVE non établie.**

## Claim / anti-duplication

Claim de continuité enregistré : **BMBD LIVE — angle C (notes/CI re-verification, evidence reconciliation and decision-ready queue)**, 14 décembre 2026.

Avant ce claim :
- Recherche de l'issue P0 #20 : 122 commentaires lus en deux lots; aucun marqueur explicite « angle C », « cycle C » ou « slot N/15 » trouvé.
- La branche documentaire `notes/bmbd-finalisation-2026-12-14` a été consultée (HANDOFF.md / STATUS.md). Ses dernières sections documentent surtout l'angle A/mobile et les angles antérieurs; aucun claim angle C n'a été trouvé dans les extraits relus.
- Les voies existantes restent séparées : angle A garde les PR mobiles #73/#74/#75; angle B garde `PUBLIC-AUDIT-ANGLE-B-2026-12-14.md` et ses constats publics/SEO. Aucune de ces PR/notes n'a été modifiée ou réécrite par ce rapport.
- Le report angle C est la seule nouvelle note créée pour cette passe; aucun nouveau fil/PR de correction n'est créé.

## Références de départ

Notes GitHub relues sur `main` avant l'audit :
- `STATUS.md` blob `509c5b9da5ce68bd9645762cb8d6e356843054ac`
- `TASK-QUEUE.md` blob `255e85af8305f07fc2ea6dfe397991a63958aed9`
- `WORKLOG.md` blob `35608f08a48f791c2bba57a384dbc4d00d995beb`
- `HANDOFF.md` blob `80a9483aa46f20b7a5e67cbab3e8e9bba2bf983a`
- `NOTES.md` blob `14c6d785f2ff5f3aab572a55b271fa44a243b2b2`
- `BLOCKERS.md` blob `0271c02e55569c57737548b8b7c6a8a34bf99b19`
- `PUBLIC-AUDIT-ANGLE-B-2026-12-14.md` blob `6eee2123f9b38f6e2d5bbd60bd60ec65e39aa360`

Google Drive :
- Recherche de bibliothèque Files pour « BMBD » et « BMBD LIVE » : aucun fichier BMBD retourné.
- Revalidation du catalogue des connecteurs : Google Drive exact `DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`.
- Aucun outil Google Drive n'est exposé dans cette session; aucune lecture, écriture, synchronisation ni relecture Drive n'a été faite. Le commentaire Drive antérieur indiquant qu'il était accessible dans un autre contexte n'est pas pris comme preuve d'accès courant.

## Cycles de vérification indépendants (lecture seule)

### Cycle 1 — Notes de continuité GitHub
Les six notes de référence et le rapport d'angle B ci-dessus ont été relus avant le travail. Elles consignent déjà le gate Coolify, Clover, /terms, la file des PR Draft, et les limites de preuve LIVE. Les valeurs historiques n'ont pas été recopiées comme des observations fraîches.

### Cycle 2 — Google Drive / accès documentaire
Le plugin Google Drive est désactivé par l'administrateur et non installable selon le catalogue courant; Files Library ne retourne pas de note BMBD. **Sync Drive non effectuée / non disponible.** Ne pas revendiquer de miroir ni de read-back.

### Cycle 3 — Métadonnées du dépôt
`takatakca/BMBD.CA` est le dépôt public ciblé; branche par défaut `main`. Les métadonnées indiquent permissions GitHub admin/push pour la connexion utilisée. Ces permissions ne représentent pas une décision de release de Matt.

### Cycle 4 — HEAD et ascendance
HEAD `main` au point de départ de la passe : `9e6c3c74111e1209e3943e7f72bb6fa1e02d25c9`; parent `3808bf44b6757eef4ae251a68ce157b14cc3fd45`. Le commit de départ ne change que `BLOCKERS.md` : 10 additions, 0 deletions. Il est documentaire, pas une preuve de changement LIVE.

### Cycle 5 — Branches et protection
Inventaire GitHub : 75 branches; la métadonnée `protected` est `false` pour `main` et pour les branches retournées. La lecture détaillée de la configuration de protection a échoué avec 403 : `Resource not accessible by integration`. Les règles détaillées, approbateurs et checks obligatoires restent donc **non vérifiés**; ne pas les supposer absents au-delà de la métadonnée exposée.

### Cycle 6 — Pull requests ouvertes
Snapshot GitHub : 20 PR ouvertes; les 20 sont `draft=true`. Les branches et bases ne convergent pas toutes vers le HEAD actuel. Aucune PR n'a été fusionnée, fermée ou modifiée dans cet angle.

### Cycle 7 — Issue P0 et claim parallèle
Issue #20 `P0 — Autoriser le déploiement Coolify BMBD puis certifier le LIVE` : OPEN, 122 commentaires à la lecture. Scan des commentaires disponibles en deux lots pour marqueurs d'angle C/slot : aucun claim antérieur détecté. La queue reste centralisée dans #20; ce rapport évite d'ouvrir une nouvelle issue de travail.

### Cycle 8 — CI main exacte
CI main #622, run `49300919705`, commit exact `9e6c3c74111e1209e3943e7f72bb6fa1e02d25c9` : COMPLETED / SUCCESS, 2/2 jobs.
- PostgreSQL schema / isolation tenant : SUCCESS; migration checks, rôle limité, isolation, atomic payments, fenced leases et test durable des commandes/dispatch PostgreSQL réussis dans l'environnement CI.
- Typecheck/lint/tests/build : SUCCESS; build Nitro, TypeScript, lint, tests métier/sécurité/intégration et garde-fous Coolify offline réussis.
Cette CI vérifie le commit GitHub en CI; elle ne certifie pas la production.

### Cycle 9 — Workflow de déploiement, source
Workflow `.github/workflows/deploy-bmbd-coolify.yml`, blob `fffa21d7fbda1ace2bf03b3ca90837dade908ff9`. Déclenchement `workflow_run` après CI push réussie sur `main`. Le workflow détecte les changements de portée; les changements Markdown racine et certains fichiers de tests de déploiement sont doc-only. Si un changement applicatif exige un déploiement, le contrôle de credential est prévu avant les appels Coolify.

Message exact du gate source (ligne correspondante dans le workflow) :
`Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.`

### Cycle 10 — Dernier CD observé
CD #562, run `49301224699`, sur le SHA documentaire `9e6c3c...` : conclusion SUCCESS au niveau du workflow. Étapes « Set up Bun », « Install pinned dependencies », « Derive BMBD menu proof », « Check Coolify deployment credential », « Synchronize BMBD inline Dockerfile », « Queue forced BMBD deployment », « Observe Coolify deployment » et « Prove exact LIVE SHA... » : **SKIPPED**. Étape « Record documentation-only change without deploying production » : SUCCESS. **Aucun déploiement n'a eu lieu dans ce run.**

Le CD antérieur #552 / `49297518670` (14 décembre, SHA `187046c6...`) avait échoué au contrôle de credential avec le message exact cité ci-dessus. Ce résultat est historique; le secret actuel n'a pas été lu et sa présence actuelle demeure **inconnue**.

### Cycle 11 — CI des PR existantes par SHA
État exact des runs de la tête référencée :
- #61, HEAD `bdfd836f5eb27546ac65f075a209596e39174ccf`, CI #479 / `49244036881` : SUCCESS 2/2; OPEN/DRAFT, base ancienne `5f0bd97...`.
- #62, HEAD `310cce714f3eb063726382e9bc2022c7ca4d089f`, CI #443 / `49236002625` : SUCCESS 2/2; OPEN/DRAFT, base ancienne `5f0bd97...`.
- #63, HEAD `700853d782b32bffed4a82d0f0558b13cd2c54fe`, CI #444 / `49236007031` : SUCCESS 2/2; OPEN/DRAFT, base ancienne `5f0bd97...`.
Succès CI ne signifie ni review ni approbation ni fusion.

### Cycle 12 — PR mobiles détenues par l'angle A (sans reprise)
- #73, HEAD `385f4f534715b2a78adf068943231db2c6054e9f`, CI #601 / `49292543225` : FAILURE à Lint; PostgreSQL job SUCCESS.
- #74, HEAD `933d6223ed6d91504cd8fa5139fde0073873190a`, CI #603 / `49292577612` : FAILURE à Lint; PostgreSQL job SUCCESS.
- #75 TEST ONLY, HEAD `2e4ed18bdf00379a38e78824a6fd2074c693f096`, CI #605 / `49292687608` : FAILURE à « Test Coolify deployment safeguards offline »; PostgreSQL job SUCCESS.
Ces trois PR sont OPEN/DRAFT et leur base de référence est `ed1680abb5649f3ac9a0ca603cfd5cd0df15045e`, antérieure au HEAD de main au départ de l'angle C. L'angle C les laisse intactes; l'angle A reste propriétaire de leur correction.

### Cycle 13 — Releases, tags et dépendances
API Releases : liste vide (`[]`) lors de la lecture. L'API tags a rejeté la requête comme endpoint non accessible dans ce connecteur; les tags restent **non vérifiés**, pas déclarés absents. `package.json` blob `5d1bc9db3c4f72615c80e6d1838f36e1d44eb957`; `bun.lock` blob `930d4ea76b97f343ddfd0734a872824d964e1493`. Directs notables : React 19, TanStack Start/Router, Nitro, Vite, Vitest, `pg@8.13.1`, `jose@5.9.6`; résolution `pg@8.13.1` visible dans le lockfile. Aucun `bun audit`, audit CVE/SCA transitif, SBOM ou attestation de provenance n'a été exécuté par cette passe.

### Cycle 14 — Robots.txt et sitemap XML (source)
`src/routes/robots[.]txt.ts`, blob `e8cd4ef9a44e496029f5e379d82ea9c812c3a19e` : robots public autorise `/`, exclut `/dev/`, `/account`, `/admin`, référence l'origine courante + `/sitemap.xml`; les prévisualisations interdisent l'exploration.
`src/routes/sitemap[.]xml.ts`, blob `a547eff847a7e561ae3e93a756f1fff8ab9a29ce` : la branche utilisée par BMBD (non-PPP) inclut accueil, /marques, /menu, /order, /about, /locations et fiches ouvertes, /contact, /privacy.html, /gift-cards. Elle omet actuellement /offers, /rewards, /faq et /support, bien que ces pages soient publiques. Les routes privées ne doivent pas être ajoutées. /robots.txt et /sitemap.xml n'ont pas pu être lus par le lecteur web dans cette passe; l'état HTTP runtime/XML actuel est **non vérifié**.

### Cycle 15 — En-têtes de sécurité (source)
`src/lib/security/http-response-headers.server.ts`, blob `1d2e13ddf2ffe61c1d7d6c3bcb7996028cde453f`, appelé depuis `src/server.ts` blob `43a7c1d4f3a4c1f930ff07eaafe3d772f5a4a40c`. Le helper définit nosniff, Referrer-Policy `strict-origin-when-cross-origin`, X-Frame-Options `SAMEORIGIN`, CSP `frame-ancestors 'self'`; il ajoute no-store aux chemins/API/requêtes sensibles et noindex aux chemins privés. Tests dans `http-response-headers.test.ts`, blob `42e83d41d34c1c6eddd1071beb5f376e65afa4f1`.
Recherche source sans occurrence de `Strict-Transport-Security` ou `Permissions-Policy` dans les résultats accessibles. Ceci concerne le helper applicatif seulement : les en-têtes edge/CDN peuvent être injectés en amont et restent **non vérifiés** faute de réponse HTTP brute.

### Cycle 16 — Checkout et conditions (source)
`src/routes/checkout.tsx`, blob `4079ba1a93ca338f60010791beb063568f6ff9d7`: page de repli décrit explicitement « Online checkout ... is not connected » / aucune commande passée; la page intégrée attend `onlineOrdering === true`, l'état de paiement Interac est initialement false, et le chemin fail-closed affiche que le panier n'a pas été transmis. Il existe un handler de commande côté code : aucun POST, clic Commander, panier ou transaction n'a été testé. Le dossier `src/routes` ne comporte pas de route `terms` identifiée dans l'inventaire courant. La présence du brouillon PR #65 ne constitue pas des conditions approuvées ni LIVE.

### Cycle 17 — Pages publiques principales (lecture web)
- `https://bmbd.ca/` : page lisible; 193 articles annoncés, adresse NDG 6280 Somerled; H1 « Envie de BMBD? » (preuve web du 14 décembre).
- `https://bmbd.ca/menu` : 17 catégories / 196 produits; titre HTML « Full menu | Bin Molle & Bin Dure Montréal » malgré contenu FR.
- `https://bmbd.ca/order` : H1 « Commander NDG », options cueillette/livraison, 17 catégories, 16 desserts au premier bloc; titre HTML « Order online | Bin Molle & Bin Dure — Pickup & Delivery ».
Écart de définition entre 193 (accueil) et 196 (menu) non résolu par cette passe. Aucun article, prix ou catalogue n'a été modifié.

### Cycle 18 — Pages offres, récompenses, cartes-cadeaux, FAQ
- `/offers` décrit trois promotions à emporter par téléphone (16,99 $, 40,99 $, 59,99 $) et demande d'appeler pour confirmer le point de ramassage.
- `/rewards` déclare explicitement qu'aucun point n'est accumulé/comptabilisé et que l'inscription n'est pas disponible.
- `/gift-cards` indique que l'achat/envoi en ligne ne sont pas actifs; l'aperçu indique qu'aucun paiement n'est perçu et aucune carte n'est envoyée.
- `/faq` contient les rubriques commande, livraison, paiement, allergènes, emplacements, compte, récompenses, cartes-cadeaux et confidentialité.
Aucune entrée de formulaire n'a été soumise, aucun bouton commercial utilisé.

### Cycle 19 — Support, Aide, À propos, Contact et confidentialité
- `/support` est lisible en français et distingue le support BMBD Direct/téléphone du support de la plateforme de livraison.
- `/help` a été extrait en anglais par le lecteur lors de cette lecture et présente un champ « Get our offers / Subscribe »; ne pas supposer que ce champ a été soumis.
- `/about` présente BMBD comme comptoir à desserts; la home présente poulet, pizza et poutine : positionnement rédactionnel à faire valider, sans conclure que l'un est fautif.
- `/contact` affiche NDG 6280 Somerled, QC H3X 2B6, téléphone (450) 999-4999.
- `/privacy.html` (mise à jour affichée 10 décembre 2026) nomme Quadro Holdings Ltée et 5837 rue Jean-Talon E comme adresse légale; la page Locations et la page À propos affichent Saint-Léonard 5839 Jean-Talon E. Ces adresses peuvent avoir des rôles distincts; le responsable doit les confirmer, aucune correction automatique.
- La politique indique que l'enregistrement des préférences marketing est désactivé alors que /help expose un champ de subscription : vérifier la fonction/état réel et harmoniser les disclosures après autorisation.

### Cycle 20 — Accessibilité et performance source
Les composants courants présentent des indices positifs : en-tête avec aria-label/aria-expanded, classes de focus visibles `focus-ppp`, alt transmis aux images de menu, footer avec cibles `min-h-11`, images lazy/async avec srcSet. Ces constats sont limités à la source consultée et aux tests CI. Aucun audit WCAG/axe complet, clavier end-to-end, NVDA/VoiceOver, contraste mesuré ou appareil réel effectué dans l'angle C. Aucun Lighthouse, CrUX, LCP, INP, CLS, TTFB, waterfall ni poids transféré mesuré. **Accessibilité/performance runtime non certifiées.**

## Limites réseau / Coolify / statuts externes

- Le lecteur web n'a pas pu ouvrir dans cette passe `/healthz`, `/api/public/clover-menu`, `/api/mobile/v1/catalog`, `/terms`, `/robots.txt`, `/sitemap.xml`, `/checkout` et `/privacy.html` lors de l'appel initial groupé; ne pas inférer de code HTTP à partir d'une erreur du lecteur.
- Dernier état HTTP historique cité dans les notes précédentes : Clover feed 503 sur apex/www (run #544 / notes précédentes; texte public `Live Clover menu unavailable`), `/terms` 404 et healthz 200 qui renvoyait l'ancien SHA `2d547be0f50e200a4da926d0d208ee5696ef772a` (preuve datée du 14 décembre dans l'angle mobile). Ce ne sont **pas** des mesures réseau fraîches de cette passe. Le statut HTTP Coolify actuel n'a pas été observé; aucun accès au panneau/API Coolify n'a été tenté.
- Cause de Clover 503 non isolée : configuration merchant/token absente, permission/token rejeté, HTTP upstream, réseau/timeout ou payload invalide sont des possibilités source-level; aucune cause unique n'est prouvée ici.
- Secret Coolify actuel : statut inconnu; aucun secret ni valeur n'a été lu.
- Aucune décision de Matt n'est présumée.

## Deuxième passe — re-vérification fraîche après le premier commit de note

**Effectuée après le commit initial `c4d6434ab4f6230b24484f59809563aef453a1fc`, le 14 décembre 2026 :**

1. HEAD main relu : `c4d6434ab4f6230b24484f59809563aef453a1fc`; le commit de note est la tête et porte uniquement ce rapport.
2. Read-back de `PUBLIC-AUDIT-ANGLE-C-2026-12-14.md` : blob `3921bc1d043a5d618661ae375ec2922874c575ea`, 182 lignes; claim angle C présent et section de seconde passe présente.
3. CI push #623 / run `49302370868`, SHA exact `c4d6434ab4f6230b24484f59809563aef453a1fc` : COMPLETED / SUCCESS, 2/2 jobs. PostgreSQL/isolation et qualité (build, TypeScript, lint, tests, garde-fous Coolify offline) SUCCESS.
4. CD #563 / run `49302531985`, même SHA : workflow COMPLETED / SUCCESS documentaire seulement. « Check Coolify deployment credential », « Synchronize BMBD inline Dockerfile », « Queue forced BMBD deployment », « Observe Coolify deployment » et « Prove exact LIVE SHA... » sont tous SKIPPED; « Record documentation-only change without deploying production » est SUCCESS. **Aucun déploiement effectué.**
5. File relue : 20 PR ouvertes / 20 Draft; #61–#63 et #73–#75 conservent leurs HEAD/base documentés. Issue #20 reste OPEN à 122 commentaires; aucun nouvel issue/commentaire n'a été créé pour angle C.
6. GET public relu après écriture : `/` annonce 193 articles; `/menu` affiche 17 catégories / 196 produits; `/order` affiche 17 catégories / 16 desserts; `/locations` affiche NDG 6280 Somerled et Saint-Léonard 5839 Jean-Talon E, les deux avec horaires publiés 11 h–23 h. `/healthz`, `/api/public/clover-menu` et `/terms` demeurent inaccessibles au lecteur web; aucun statut HTTP nouveau n'est déduit.
7. Google Drive reconsulté : `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; aucune sync/read-back possible.

Aucun changement de production ou de PR n'a eu lieu entre les deux passes. Cette seconde passe vérifie le commit de rapport et le comportement du CD documentaire; elle ne prouve toujours pas le SHA servi en production.

## Queue décisionnelle / prochaine reprise

### P0 — Blocages de certification
1. **Release / Coolify :** Matt/admin doit décider séparément s'il autorise le processus de release. Si autorisé, l'administrateur configure lui-même un credential app-scoped de moindre privilège; ne jamais lire/copier/consigner la valeur. Utiliser seulement la voie de release approuvée et vérifier le digest/commit servi sur apex + www. Aucun dispatch ou appel Coolify dans ce rapport.
2. **Clover :** opérateur/marchand autorisé doit diagnostiquer par lecture non secrète de readiness et requêtes GET items, modifier_groups, categories; obtenir feed 200 et réconcilier IDs/options/disponibilité. Aucun ordre ou paiement réel.
3. **/terms / Loi 25 :** propriétaire et responsable vie privée/juridique doivent fournir l'autorité corporative, la délégation, l'inventaire et l'EFVP finale, ainsi que les textes FR/EN approuvés. Garder PR #65 en Draft non publiable tant que ces pièces ne sont pas approuvées.
4. **Checkout/stockage :** maintenir le fail-closed tant que les flags online/card/interac, le stock Clover, le stockage durable, les sauvegardes/restauration et rollback ne sont pas démontrés par preuve autorisée.
5. **Exact-SHA LIVE :** après prérequis et autorisation, preuve GET fraîche healthz + endpoints sur apex et www, commit complet attendu, feed Clover 200, catalogue et termes. Une CI verte seule ne suffit pas.

### P1 — Données et contrat commercial
6. Réconcilier les définitions 193 accueil / 196 menu sans modifier les articles ni les prix à l'aveugle.
7. Confirmer la promesse de commande directe/prise en charge/livraison sur /, /order, /offers, /checkout et les fiches de plateformes; aucune commande réelle.
8. Confirmer les rôles de 5837 (adresse légale) et 5839 (succursale) et les NAP/hours par l'autorité du propriétaire.
9. Clarifier l'état de la capture d'offres sur /help avec la politique de confidentialité (préférences marketing désactivées).

### P2 — Décisions éditoriales / SEO / sécurité edge
10. Après approbation éditoriale, décider si /offers, /rewards, /faq et /support doivent être dans le sitemap BMBD; ajouter seulement les pages publiques voulues et maintenir compte/checkout hors sitemap.
11. Corriger les titres/metadata EN de /menu, /order, /locations et vérifier /help; conserver PR #73/#62/#63 comme portées séparées à réconcilier, sans doublon.
12. Vérifier par réponse HTTP brute via fournisseur/CDN les headers HSTS et Permissions-Policy et la CSP réellement servie; ne pas modifier edge/CDN sans approbation.

### P3 — Qualité non mesurée
13. Audit accessibilité WCAG/axe/technologies assistives, clavier et contraste après clôture de la voie A; ne pas duplicater #74.
14. Mesurer Lighthouse/CrUX/Core Web Vitals et budget réseau sur l'environnement autorisé; n'optimiser qu'à partir de mesures.
15. Lancer un audit SCA/CVE/SBOM à partir du lockfile avec accès outil autorisé; aucune conclusion CVE n'est formulée ici.

### Documentation
16. Google Drive : admin doit rendre le connecteur disponible/activable; ensuite seulement effectuer sync et read-back des notes canoniques. Aucune alternative de stockage ni compte différent utilisée.

## Handoff / garde-fous de clôture

- Angle C : rapport documentaire seulement; aucune modification source applicative, DB, secrets, DNS, Clover, Coolify, production, checkout ou marque/route commerciale.
- Aucun déploiement, redémarrage, suppression, reset, achat, paiement, commande, workflow_dispatch, merge, review, approbation ou courriel.
- Aucun secret consulté/modifié; aucune décision de Matt supposée.
- Les PR #61–#75 (en particulier #73/#74/#75) restent propriétaires de leurs angles antérieurs; reprendre leur queue seulement dans le canal qui les détient.
- Les résultats du présent audit ne donnent aucun pourcentage global pondéré; critères de pondération non établis.
- Attribution de continuité : Taktak (texte, non signature cryptographique, non approbation Matt).

**État de décision après la seconde passe : NON FINALISÉ / NO-GO / 100 % LIVE NON CERTIFIÉ.**

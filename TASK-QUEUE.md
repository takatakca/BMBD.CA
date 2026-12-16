## Gate de déploiement post-PR #51 — 2026-12-12

- [x] PR #51 fusionnée : `018b120dbccfb715d2624807d9859f2361b704ff`.
- [x] CI post-merge main run `49013699681` (#277) : SUCCESS 2/2, jobs qualité et PostgreSQL.
- [x] Workflow Coolify `49013767695` a confirmé le SHA CI = HEAD main et reconnu le besoin de déploiement.
- [x] Garde-fou actif : `BMBD_COOLIFY_API_TOKEN` manquant; synchronisation config, queue Coolify et observation SKIPPED. Aucun appel Coolify/deploy.
- [x] Preuve LIVE : /healthz est HTTP 200 et `status=ok, service=bmbd`, mais le SHA servi reste `2d547be0f50e200a4da926d0d208ee5696ef772a`, pas `018b120...`. Production NON LIVE au commit fusionné.
- [ ] Matt/admin saisit directement le secret repository Actions `BMBD_COOLIFY_API_TOKEN` (ou un alias reconnu par le workflow) dans GitHub. Ne jamais partager la valeur dans ChatGPT ou les notes.
- [ ] Après ajout du secret, relancer le workflow et vérifier le déploiement exact-SHA, logs Coolify et retour arrière disponible.
- [ ] Recette publique GET sur `bmbd.ca`, `popoulet.ca` et `www.popoulet.ca` : /healthz (200, status=ok, service=bmbd, SHA complet exact), /locations, interdiction de NDG pour Po Poulet, /locations/saint-leonard, /menu, /api/mobile/v1/catalog et actifs.
- [ ] Clover feed 200 et 195 items snapshot concordants; aucune action MFA, paiement ou transaction sans Matt.
- [ ] Loi 25 : délégation, EFVP et conditions FR/EN signées/validées restent des pièces propriétaire/juridique.
- Google Drive demeure DISABLED_BY_ADMIN / NOT_AVAILABLE; miroir impossible dans cette session.

---

## Po Poulet — résidu de marque sur l'alias partagé (2026-12-12)

- [x] Identifier la vraie application servante : `takatakca/BMBD.CA`, Coolify app `td7hwku7bjyfq5gb82fotapc`; `POPOULET.CA` PR #2 est un candidat distinct et ne doit pas remplacer cette application sans décision de Matt.
- [x] Re-vérifier main `e6af189d69385bc9b671c9ad243a45e4f9f13784` et sa CI push `49012534430` SUCCESS 2/2.
- [ ] Valider la PR `taktak/popoulet-remaining-brand-residue-2026-12-12` : Po Poulet Saint-Léonard seulement, pas d'NDG, pas de fiche Google BMBD, pages de lieux/SEO par marque et routes de détail filtrées.
- [ ] Après merge CI verte, surveiller CD; l'absence de `BMBD_COOLIFY_API_TOKEN` doit bloquer avant tout appel Coolify. Secret à saisir par Matt/admin uniquement.
- [ ] Après déploiement autorisé, GET sur apex et www : `/healthz` HTTP 200 avec `service=bmbd` et SHA exact; `/`, `/locations`, accès refusé/404 pour `/locations/ndg`, `/locations/saint-leonard`, `/menu`, `/api/mobile/v1/catalog`; contrôler logo, avis, maps et compteurs.
- [ ] Toujours ouvert : Clover feed 200 et inventaire live; checkout carte/MFA propriétaire; délégation Loi 25/EFVP/conditions FR-EN signées; preuve de paiement ou commande hors périmètre de cette session.
- Google Drive reste désactivé par l'administrateur; aucun miroir ne peut être écrit depuis cette session.

---

# TASK QUEUE — BMBD.CA

Dernière révision : 2026-12-10  
HEAD de référence : `31fbf9e35db0e3be0f92167be3f3adf8b5cdded8`

## P0 — requis pour certifier LIVE
- [x] CI main nº 31, exécution `48661079192` réussie.
- [ ] Obtenir l'accès autorisé Coolify pour l'app `td7hwku7bjyfq5gb82fotapc`.
- [ ] Redéployer le HEAD actuel (ou un descendant dont les tests sont verts) avec le Dockerfile prévu; ne pas toucher aux achats/paiements ni aux autres projets.
- [ ] Contrôler les deux domaines `bmbd.ca` et `www.bmbd.ca`, le routage, `/healthz` 200 et le SHA exact en production.
- [ ] Confirmer l'accueil sans références visuelles PPP résiduelles, le titre « The full BMBD menu », les bonnes adresses/horaires/téléphone, le menu/compteurs et les logos, favicon, Apple touch icon, PWA et Open Graph.
- [ ] Parcourir le panier jusqu'à l'écran final pré-commande, sans cliquer « Commander » et sans paiement.

## P1 — Clover

- [x] Confirmer dans le flux partagé les 19 identifiants, prix, catégories et disponibilités.
- [x] Actualiser l’instantané et le mappage, vérifier les 192 articles disponibles, les trois promotions téléphoniques et l’exclusion des trois bols.
- [ ] Contrôler le retour 200 du flux BMBD et le déploiement contenant ces changements, puis vérifier le parcours avant soumission.

## P1 — conformité / documents approuvés
- [ ] Obtenir la délégation écrite de protection des renseignements personnels.
- [ ] Obtenir l'inventaire des collectes, finalités, durées, tiers et sous-traitants.
- [ ] Obtenir l'EFVP et les validations nécessaires.
- [ ] Obtenir le texte des conditions d'utilisation FR/EN validé par Matt/juridique, puis seulement implémenter `/terms` et son lien si encore requis.

## P1 — continuité documentaire
- [x] Actualiser la note canonique Drive et le journal avec les quatre notes GitHub.
- [ ] Ajouter les preuves après déploiement.
- [x] Empreinte du logo confirmée entre GitHub et Drive. Copie vérifiée dans le dossier client et visuel classé dans Canva.

## Clôture
- [ ] Tous les éléments P0/P1 fermés et testés; preuves exactes publiées dans les notes.
- [ ] Envoyer le mail final à `takatak@muse.ai`, objet « TERMINÉ — BMBD » seulement après certification 100 %.


## Addendum de queue — 2026-12-10
- [x] Workflow main #31 `48661079192` vérifié : terminé avec succès, deux jobs verts (build/typecheck/lint/tests + PostgreSQL).
- [ ] Les tâches Coolify/LIVE, 19 créations Clover, documents Loi 25/conditions et notes Drive restent ouvertes faute d'accès ou de sources approuvées. Google Drive est confirmé `DISABLED_BY_ADMIN / NOT_AVAILABLE`; recherches Coolify/Clover sans intégration correspondante.


## Addendum — état après fusion des PR #12 et #13
- PR #13 documentaire: merge commit `4ba84bd084874e4f72aa75dd24c77fc57cde9bf6`, quatre runbooks nouveaux.
- PR #12 application Clover: merge commit `5088670396331d7d490f22afbbef797b4cb135bf`. Le run #45 `48665227586` sur la tête PR a fini avec succès: job qualité (build, typecheck, lint, tests) + job PostgreSQL. Le workflow post-merge main #50 `48667445724` était encore pending.
- 19 IDs existants intégrés dans le mapping. Aucun article créé. Le test fixe 195 articles visibles, 192 avec Clover disponible, trois promotions téléphoniques sans mapping et trois bols exclus.
- Nouveaux contrôles publics: accueil toujours avec titre SEO Pizza/Chicken/Poutine, image alt PPP, PPP Pizzeria et PPP Direct; menu 17 catégories/173 produits/H1 PPP. /healthz, www, API, assets du logo et pages de confidentialité non vérifiés. curl retourne DNS resolution error.
- Diagnostic 503 documenté et publié en commentaire: CLOVER_MERCHANT_ID + CLOVER_API_TOKEN/CLOVER_API_KEY doivent exister et les appels REST items, modifier_groups, categories doivent réussir sous 12s. /admin/integrations, protégé par requireAdmin, affiche seulement des booléens et la readiness, sans secrets.
- Pas de Coolify, pas de DNS, pas de commande/paiement, email TERMINÉ non envoyé. Le dossier Loi 25 reste non signé/non approuvé.


## Queue — nouveau blocage confirmé
- [x] CI main #71 / `48670409149`: completed/success, deux jobs verts.
- [x] Workflow CD #1 / `48670622404` déclenché et vérification SHA réussie.
- [ ] Ajouter le secret GitHub Actions `BMBD_COOLIFY_API_TOKEN` avec token Coolify autorisé sur app BMBD `td7hwku7bjyfq5gb82fotapc`. Run #1 échoue avant tout appel API car les deux secrets supportés (`BMBD_COOLIFY_API_TOKEN`, `COOLIFY_TOKEN`) sont vides/absents. Action à faire par un administrateur autorisé; ne jamais fournir la valeur du secret dans notes ou conversation.
- [ ] Relancer CD après ajout du secret; vérifier rebuild, health, SHA exact, deux domaines, Clover feed, pages et assets.
- [ ] Confirmer dans Coolify les variables runtime Clover `CLOVER_MERCHANT_ID`, `CLOVER_API_TOKEN` ou `CLOVER_API_KEY`, `CLOVER_ENV`; API Clover publique 503 sinon.


## Addendum queue — contrôle 10 décembre tardif
- [x] Vérifier CI main #73 `48670950255`: succès 2/2.
- [x] Rerun du job CD échoué #3 `48671193864`, attempt 2: SHA check passed, secret check still fails, credentials missing. Aucun appel Coolify.
- [x] Vérifier public /menu: 17 catégories, 195 produits BMBD, trois offres « Pickup offers by phone » 16,99/40,99/59,99 $ non ajoutables au panier.
- [ ] Secret owner/admin : ajouter `BMBD_COOLIFY_API_TOKEN` Actions repository secret, limité à la seule app BMBD `td7hwku7bjyfq5gb82fotapc`, puis relancer CD.
- [ ] Déploiement après ajout du secret : vérifier bmbd.ca + www, /healthz+SHA, feed Clover, assets, privacy/data deletion, root SEO et checkout pré-paiement.
- [ ] Résoudre le titre HTML root « Pizza, Chicken & Poutine in NDG » et les labels PPP après déploiement; établir si PPP Pizzeria est le lien de groupe voulu.
- [ ] Google Drive : attendre réactivation admin; actuellement disabled/not available, miroir non actualisable.


## Queue après PR #21/#22
- [x] PR #21 fusionnée: Dockerfile base64, SOURCE_COMMIT safe-create, contrôles stricts de contenu.
- [x] PR #22 fusionnée: test offline Coolify ajouté à CI.
- [x] Run PR #77 `48673599065` success et main #78 `48673762520` success; step `Test Coolify deployment safeguards offline` success.
- [x] CD #8 `48673968053`: a passé le SHA guard et s'est arrêté au contrôle du secret manquant; aucun appel Coolify.
- [ ] Owner/admin ajoute le secret Actions repository `BMBD_COOLIFY_API_TOKEN` (scope minimum app `td7hwku7bjyfq5gb82fotapc`) puis relance CD.
- [ ] Après déploiement, obtenir les preuves exact-SHA des deux domaines, healthz, Clover feed, home/menu, logo, privacy/deletion, checkout pré-paiement.
- [ ] Corriger la production/cache: title SEO root encore Pizza/Chicken/Poutine, image alt PPP et footer PPP Direct.
- [ ] Drive note miroir dès réactivation par admin; Google Drive connector disabled/not available.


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

### Queue active (état après cette vérification)
- [x] Vérifier la tête de main, les merges #43/#44 et la CI #226 (2/2).
- [x] Lire le log du CD #156 et confirmer le secret Actions manquant et le SHA LIVE en retard.
- [x] Relire bmbd.ca et /menu sans passer de commande; rechercher Drive et confirmer qu’il reste désactivé.
- [ ] Administrateur dépôt : ajouter le secret Actions `BMBD_COOLIFY_API_TOKEN` limité à l’app Coolify BMBD.
- [ ] Opérateur Coolify : confirmer les variables runtime Clover/DB et migrations dans l’app BMBD.
- [ ] Mainteneur : rebaser PR #42 sur le main courant, résoudre conflits, lancer CI finale et obtenir review propriétaire; ne pas fusionner la DRAFT sans revue.
- [ ] Matt/TAKATAK : fournir les identifiants maître/vendor/tenant, source_merchants, clé read-only et fenêtre de migration de PR #34; ne pas activer le scheduler avant validation.
- [ ] Matt/Pierre : fournir les pièces Loi 25 et textes FR/EN approuvés.
- [ ] Matt : confirmer données de succursales, marchands et libellés de ramassage encore en attente.
- [ ] Après autorisation/secret : déployer et prouver exact-SHA sur apex/www, assets, menu, 195 articles Clover, checkout pré-soumission et pages légales.
- [ ] Actualiser le miroir Drive seulement après réactivation par l’administrateur. Drive n’est pas synchronisé à cette date.
- [ ] Courriel de clôture : NON ENVOYÉ; aucune action email n’est autorisée dans cette reprise.
- [ ] Clôture uniquement quand tous les P0/P1 disposent de preuves LIVE exactes et les prérequis propriétaire sont levés.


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

### Queue active après reprise — mise à jour
- [x] Vérifier main `c79dcb9` et le fait que seuls les six Markdown changent depuis le SHA applicatif `0079326`.
- [x] Confirmer CI #227 2/2 et CD #157 terminé en mode documentation seulement.
- [x] Confirmer CD #156 échoué sur le secret Actions manquant et SHA LIVE `f5b7aa2` inférieur au SHA app `0079326` attendu.
- [x] Revoir l’accueil, le menu et les offres publiques : 192 articles commandables à l’accueil, 17 catégories/195 produits au menu.
- [x] Mettre à jour la branche PR #42 sur le main #c79dcb9, résoudre le recouvrement #43 sur `hero.tsx` et `order-sheet.tsx`, confirmer `mergeable=true` et CI #228 2/2.
- [ ] Administrateur : créer `BMBD_COOLIFY_API_TOKEN` limité à la seule app BMBD Coolify.
- [ ] Opérateur Coolify : vérifier les variables Clover/DB et l’état des migrations; pas de migration ni paiement test sans autorisation.
- [ ] Propriétaire/mainteneur : revoir PR #42, confirmer le comportement par marque, retirer Draft et autoriser explicitement la fusion seulement après revue.
- [ ] Matt/TAKATAK : fournir les IDs master/vendor/tenant, source_merchants, clé read-only, config et fenêtre de migration de PR #34.
- [ ] Matt/Pierre : fournir les pièces Loi 25, délégation, EFVP et conditions FR/EN approuvées.
- [ ] Après déploiement autorisé : prouver exact-SHA apex/www, assets, Clover 200/195 produits, pages légales et checkout sans soumission.
- [ ] Drive reste désactivé; aucune synchronisation avant réactivation admin.
- [ ] Aucun courriel de clôture autorisé; état NON ENVOYÉ.
- [ ] Clôture 100 % seulement quand toutes les preuves LIVE et exigences externes sont validées.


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



## File actuelle — recontrôle 11 décembre 2026, 13 h 01 HNE

| Priorité | Responsable | Action concrète | Condition de fermeture |
|---|---|---|---|
| P0 | Admin GitHub dépôt | Créer le secret Actions `BMBD_COOLIFY_API_TOKEN` avec jeton Coolify scoped à la seule app BMBD `td7hwku7bjyfq5gb82fotapc`; jamais dans le chat/notes. | CD dépasse le credential gate sans exposer le secret. |
| P0 | Propriétaire/mainteneur | Revoir PR #42 (head `98f6cdd6004dc4ae64de79a7679371ab603afc91`), valider logique cuisine/labels par marque, fournir review et décision explicite Draft/merge. | Review et décision du propriétaire; aucune fusion automatique. |
| P0 | Opérateur Coolify/release | Vérifier config Clover/DB/migrations, puis après autorisation déployer le SHA approuvé et vérifier healthz 200 exact-SHA apex/www, assets et Clover feed 200 + inventaire; checkout seulement jusqu’avant soumission. | Preuves exactes en lecture seule archivées; aucune transaction. |
| P1 | Matt / TAKATAK (#34) | Fournir master merchant UUID, local_vendor_id source_application=bmbd, tenant PostgreSQL autorisé, source_merchants préprovisionné, clé BMBD read-only et fenêtre migrations 0001–0003. | Tous les identifiants/provisioning et fenêtre approuvés. |
| P1 | Matt / Pierre Lévesque | Fournir délégation Loi 25, inventaire final, EFVP approuvée et conditions FR/EN validées. | Pièces signées/approuvées avant finalisation de /terms. |
| P1 | Admin intégrations | Réactiver Google Drive. | Statut plus DISABLED_BY_ADMIN; ensuite sync et confirmer. |

CI actuelle main #235 et PR #42 #236 : 2/2 verts. CD #165 documentation-only et #166 skipped; dernier CD applicatif #156 échoue sur secret manquant et ne certifie pas le SHA attendu. Public accueil = 192, menu = 17 catégories / 195. Healthz/Clover/terms et PlaceAfrique non lisibles actuellement. Drive non synchronisé. #36 : ne pas fusionner/ne pas déployer.


## Queue — dernière réconciliation 11 décembre 2026, 18:12 UTC

| Priorité | Responsable | Action | Fermeture attendue |
|---|---|---|---|
| P0 | Admin GitHub BMBD | Vérifier/créer BMBD_COOLIFY_API_TOKEN scoped uniquement à l’app Coolify BMBD td7hwku7bjyfq5gb82fotapc; aucun secret dans chat. Dernier échec connu #156, secret non relu depuis. | Credential gate d’un CD applicatif autorisé passe; token n’est jamais révélé. |
| P0 | Matt + mainteneur BMBD | Revoir PR #42 head 9fb0d7e..., confirmer le sélecteur de cuisines par marque et enregistrer une review/décision. | Review humaine et décision Draft/merge. |
| P0 | Matt — Place Afrique | Arbitrer le scope : PR #1 décrit 10 plats, le public affiche 17 catégories / 195 produits et des plats BMBD génériques; valider choix, IDs Clover/prix et liens commerciaux. | Décision écrite et catalogue vérifié avant tout changement. |
| P0 | Opérateur release/Clover | Après autorisations, prouver apex/www healthz exact-SHA 200, pages/assets, Clover feed 200 + inventaire; tester CTA jusqu’avant soumission. | Rapport GET-only par domaine; aucune transaction. |
| P1 | Matt / TAKATAK #34 | UUID maître, local_vendor_id bmbd, tenant PostgreSQL, source_merchants provisionné, clé BMBD read-only, config et fenêtre migrations 0001–0003. | Provisioning sécurisé et autorisé. |
| P1 | Matt / Pierre | Délégation Loi 25, inventaire, EFVP, conditions FR/EN. | Pièces validées avant /terms. |
| P1 | Admin intégrations | Réactiver Google Drive, actuellement DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false. | Accès activé puis sync vérifiée. |

Preuve positive limitée : Place Afrique alias GET 200 + TLS + health SHA 0079326 au run 48844390072 (#46). Pas de preuve apex/www BMBD ni Clover 200. BMBD main CI #239 et PR42 CI #240 verts 2/2; PR42 demeure DRAFT/no review. #36 no merge/no deploy.


## File de fermeture — dernier contrôle 11 décembre 2026, 23:05 UTC

| Priorité | Responsable | Action exacte | Preuve de clôture |
|---|---|---|---|
| P0 | Admin GitHub BMBD | Configurer BMBD_COOLIFY_API_TOKEN comme secret Actions repository, jeton Coolify scoped à la seule app td7hwku7bjyfq5gb82fotapc; aucune valeur dans notes/chat. | CD autorisé dépasse le credential gate. |
| P0 | Opérateur release | Après autorisation, publier app SHA 984c7112f540485da55dc3e36093246f57b04954; vérifier /healthz 200 exact SHA bmbd.ca + www + alias on2go et 8 alias .ca, TLS, assets, /terms, Clover feed HTTP 200 + parity inventory. | Rapport GET-only pour chaque host et inventaire égal snapshot; aucun checkout submit. |
| P0 | Matt / mainteneur | Review #42 (sélecteur de cuisine), #45 (aide phone brand), #47 (promos téléphoniques) sur leurs nouvelles têtes; décision explicite Draft/merge. CI #260/#261/#262 toutes green 2/2, reviews 0. | Reviews humaines et décision formelle; ne pas merger à la place du propriétaire. |
| P0 | Matt | Harmoniser la description PR Place Afrique #1 (elle mentionne encore 10 plats) avec l'ordre récent de clone partagé PPPMTL/même menu-prix-Clover; confirmer si cet ordre prévaut et rafraîchir PR text. | Confirmation écrite, IDs/prix/Clover/canaux approuvés. |
| P0 | Admin DNS/registrar | Vérifier les A records des alias boloncafe.ca, nutritionshake.ca, dejeunermontreal.ca, pitalibanais.ca, mythosgo.ca, pizzaalgerie.ca, pouletexpress.ca, placeafrique.ca (+www) vers 209.145.49.63, MX/SPF intacts. | Chaque alias TLS + bonne marque + health exact SHA. inntime.ca reste exclu. |
| P1 | Matt / TAKATAK #34 | Master merchant UUID, local_vendor_id bmbd, tenant approuvé, source_merchants préprovisionné, clé read-only dédiée, config prod et autorisation migrations 0001–0003. | Provisioning sécurisé et fenêtre autorisée. |
| P1 | Matt / Pierre | Délégation Loi 25, inventaire final des données/finalités/tiers, EFVP, conditions FR/EN approuvées. | Pièces validées; /terms revu avant publication. |
| P1 | Admin intégrations | Réactiver Google Drive (DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false). | Connector disponible, notes miroir uploadées et read-back confirmé. |

Statut application : main 8049 (docs au-dessus de l'app SHA 984c); dernière production lue 2d547. CD#188 a échoué credential + exact SHA; CD#189 docs-only, #190 skipped. Place Afrique alias #48 success HTTPS/GET 200 mais SHA 2d547, home 193 / menu 196. BMBD public reader home 192 / menu 195. Clover 200 pas établi. #34/#36 restent bloquées; #36 no merge/no deploy.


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


## Recontrôle POPOULET.CA / BMBD.CA — 2026-12-13 11:17 EST (2026-12-13T16:17:51Z)

- Main confirmé inchangé : `230531df132cf5aec0dad768a5dfc06f22b3b585` (compare avec `main` = identical).
- Coolify : #232 / `49087488199` et #231 / `49080866672` = completed/skipped; dernier essai réel #230 / `49073132949` = failure au credential gate. Aucun déploiement confirmé.
- Dernière evidence secret : #230 indique secrets Actions Coolify reconnus manquants (`BMBD_COOLIFY_API_TOKEN`, `COOLIFY_TOKEN`, `COOLIFY_API_TOKEN`); les deux runs suivants ont sauté le job et ne prouvent donc pas qu'un secret est maintenant présent. Ne jamais lire, demander ou consigner sa valeur; l'admin GitHub doit le configurer directement.
- GET HTTPS récent de `bmbd.ca/healthz`, `popoulet.ca/healthz`, `www.popoulet.ca/healthz` impossible dans cet environnement : `Temporary failure in name resolution` pour chacun, avant HTTP. Dernier SHA antérieurement mesuré sur bmbd.ca : `2d547be0f50e200a4da926d0d208ee5696ef772a`, pas le main courant; SHA des trois hôtes aujourd'hui inconnu.
- Prochaine fermeture P0 : provisionnement propriétaire du secret Actions, CD réel sur main approuvé, puis GET exact-SHA sur chaque domaine; seulement ensuite vérifier routes, menu, catalogue mobile et Clover en GET.


## P0 — reprise publique POPOULET.CA / BMBD.CA — 2026-12-13 17:56 EST (2026-12-13T22:56:50Z)

- Main au départ du contrôle : `3ee5fa00bc5e0a34ed1d3a585430d92d663610b9`; CI #297 success. Coolify #235 success **documentary-only** (credential gate, source sync, deployment queue, observe and exact-SHA proof SKIPPED); #236/#234/#233 skipped. Aucun déploiement réel.
- Credential : dernière vérification active #230 échouée; message exact : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` #235/#236 n'ont pas testé la présence du secret. Matt/admin doit saisir directement le secret dans GitHub Actions. Jamais demander, lire ni consigner sa valeur.
- Audit public page : popoulet.ca montre encore sélecteur `Po Poulet NDG`, commande NDG/Somerled, carte/liste NDG 6280 Av. Somerled en même temps que Saint-Léonard et footer « Appeler BMBD »; popoulet.ca/menu = 17 catégories / 196 produits et mentionne d'appeler BMBD NDG dans le bloc promotion; homepage = 193 articles. bmbd.ca reste page BMBD, 193 articles; /menu = 17 catégories /195 produits. Instantanés du lecteur Web marqués Crawled yesterday.
- GET /healthz, /locations, /order, /api/mobile/v1/catalog, /api/public/clover-menu et www hosts non accessibles au lecteur; curl renvoie `(6) Could not resolve host` pour bmbd.ca, popoulet.ca et www.popoulet.ca avant HTTP. Ne pas transformer cela en code HTTP ou preuve de panne. Dernier SHA de santé historique : `2d547be0f50e200a4da926d0d208ee5696ef772a` (bmbd.ca, run #230), non aligné avec main. Dernier feed historique #274 = 503; non actuel.
- Google Drive : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune écriture miroir possible. Coolify et Clover connectors non trouvés.
- Après approvisionnement opérateur : véritable CD, preuve /healthz SHA exacte sur les trois hôtes, puis GET only routes + mobile catalog + Clover. Pas d'ajout panier ni de checkout.


## P0 — suivi PR #55 / live Po Poulet — 2026-12-13 18:06 EST (2026-12-13T23:06:05Z)

- PR #55 https://github.com/takatakca/BMBD.CA/pull/55 : HEAD `5a204ee48345ee2d52df45097e4128a6bf91a369`, base main `e4938d1511baf116acb8ac3f33691894d7e951ea`, OPEN / DRAFT / non fusionnée, 0 review, mergeable=true. CI #302 / `49176580122` SUCCESS 2/2 (build, TS, lint, tests marque/sécurité/commande, safeguards offline, PostgreSQL / isolation / transactions simulées / commandes de test Clover). Le patch filtre les cartes de lieux d'accueil par cuisine approuvée, masque les promos BMBD-only aux franchises sans offre approuvée, ajuste SEO Offres/Checkout par marque. Ne pas confondre CI verte avec publication.
- Coolify latest #241 `49176666551` = completed/skipped. #239 `49176517114` = success documentaire seulement (credential, sync, deploy, observe, exact SHA SKIPPED). Aucun déploiement réel.
- Credential : dernier test réel #230 échoué avec `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Runs suivants ont sauté le check; état secret actuel inconnu. Valeur interdite à lire/demander/consigner; admin doit le saisir directement.
- Po Poulet public (lecteur Web, Crawled yesterday): encore `Po Poulet NDG`, « cuisine NDG sur Somerled », carte et liste lieux NDG 6280 Somerled, 2 emplacements ouverts, « Appeler BMBD »; /menu 17 catégories /196 produits et promo téléphone référence BMBD NDG. Header initial affiche Saint-Léonard. Homepage 193.
- /healthz sur bmbd.ca, popoulet.ca, www.popoulet.ca non accessible au lecteur aujourd'hui; aucun statut HTTP/SHA live. Dernière preuve historique bmbd.ca SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`; Clover 503 et mobile catalog 193/17, checkout disabled au run #274 du 12 décembre seulement.
- Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; mirror note non disponible. Prochaine fermeture : secret Actions administrateur → véritable CD → preuve SHA exacte par domaine → GET routes/menu/catalogue/Clover. Aucun test checkout.


## File P0 — POPOULET.CA / BMBD.CA — 2026-12-13 18:36 EST (2026-12-13T23:36Z)

| Priorité | Responsable | Action | Preuve requise |
|---|---|---|---|
| P0 | Admin GitHub / Matt | Provisionner directement le repository Actions secret Coolify après avoir validé sa portée; ne jamais le copier dans le chat ou les notes. | Le credential gate d'un CD autorisé passe; valeur jamais exposée. Dernier échec réel #230 : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` |
| P0 | Matt / mainteneur | Revoir PR #55, HEAD `069c9c5af2e190d3f5720f72ee66a04c4bf26cf6`, CI #348 SUCCESS 2/2, actuellement OPEN/DRAFT/mergeable=true. | Review et autorisation écrite avant merge; ne pas publier la branche de façon automatique. |
| P0 | Opérateur Coolify | Après merge/approbation et secret accessible au workflow, effectuer le vrai CD contrôlé sur le SHA approuvé. | Run Coolify avec sync, queue, observation et résultat déploiement réellement exécutés; pas un workflow documentation-only. |
| P0 | Opérateur de vérification publique | GET exact-SHA /healthz sur bmbd.ca, popoulet.ca, www.popoulet.ca; ensuite GET routes, menu, mobile catalog et Clover feed. | Codes HTTP, SHA et JSON/inventaire capturés par hôte; aucun checkout ni POST. |

- Correctif PR #55 : filtrage des lieux/home/SEO/support/track/offres par marque; promotions BMBD-only isolées; panier Clover partagé éligible seulement marque déclarant NDG + NDG sélectionné; Saint-Léonard lecture seule; aucune création de commande si le serveur rejette la cuisine sélectionnée. CI #348 `49179571918` SUCCESS 2/2; 32 fichiers, 820 additions / 205 deletions.
- Main actuel lors de ce contrôle `43ad8e90dd8c56cdb047eb032bf07901ee58930b`, 3 commits doc au-dessus de la base PR `e4938d1511baf116acb8ac3f33691894d7e951ea`; aucun changement applicatif dans ces 3 commits. PR non mergée et non déployée.
- Coolify latest #285/#286/#287 = completed/skipped; aucun vrai deploy confirmé. Le dernier contrôle actif de secret #230 a échoué avec le message ci-dessus; runs suivants skipped donc état du secret actuellement inconnu.
- Capture publique récente (Crawled yesterday): popoulet.ca root garde Po Poulet NDG / NDG Somerled / carte et liste NDG / Appeler BMBD; menu 17 catégories /196 et promo BMBD NDG; home 193. bmbd root 193 et menu 17/195. Pas de SHA live récent obtenu; web reader n'accède pas à /healthz, www, routes, mobile API ou Clover API. Dernier SHA historique bmbd.ca = 2d547be0f50e200a4da926d0d208ee5696ef772a au run #230; Clover 503/catalogue 193/17 au run #274 seulement.
- Google Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`, aucune note miroir possible. Pas de connecteur Coolify/Clover.
- Aucune commande réelle, achat, paiement, signature, email, reset, DNS ni envoi externe. CI checkout/transactions uniquement fixtures et DB temporaire.


## File P0 — BMBD — 2026-12-13 20:26 HNE

- [x] Relire les notes GitHub + Drive avant intervention et reprendre l'état existant.
- [x] Actualiser l'analyse du concurrent direct La Diperie dans COMPETITOR.md.
- [x] Corriger l'ancienne description du pinning SHA dans COOLIFY-RUNBOOK.md.
- [x] Ajouter le test offline qui protège le checkout exact-SHA et le passage de SOURCE_COMMIT.
- [x] CI #353 / 49191594444 : SUCCESS 2/2.
- [x] Deploy #292 / 49191681584 : SUCCESS documentaire seulement, deploy_required=false; toutes étapes production SKIPPED.
- [ ] Admin GitHub provisionne directement le secret BMBD_COOLIFY_API_TOKEN à portée minimale; ne jamais l'exposer au chat.
- [ ] Revue et autorisation humaines de PR #55 avant merge; ne pas contourner le brouillon.
- [ ] CD réel contrôlé et preuve GET exact-SHA sur bmbd.ca + www.
- [ ] Variables Clover/Hosted Checkout/DB et feed public HTTP 200; vérifier checkout sans commande/paiement.
- [ ] Fournir textes légaux FR/EN, délégation Loi 25 et EFVP approuvée; seulement ensuite publier /terms.
- [ ] Activer Rewards et cartes-cadeaux uniquement quand backend, règles et paiements sont réellement prêts.
- [ ] Confirmer l'adresse Clover (6284 ancienne note vs 6280 site) avant toute modification.
- [ ] Refaire un GET exact live pour /healthz, /api/public/clover-menu et /api/mobile/v1/catalog; le dernier contrôle direct 03:42 HNE est historique.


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



## BMBD — prochaine file de travail — 13 décembre 2026, 23 h 28 HNE

### P0 — administrateur / opérateur
1. Configurer `BMBD_COOLIFY_API_TOKEN` dans GitHub Actions, token strictement app-scoped `td7hwku7bjyfq5gb82fotapc`. Ne jamais copier sa valeur dans chat/notes.
2. Pré-vol par administrateur/opérateur Coolify : app existante, image/rollback, variables runtime (présence booléenne seulement), santé.
3. Marchand/admin Clover : vérifier `CLOVER_MERCHANT_ID`, `CLOVER_API_TOKEN` ou `CLOVER_API_KEY`, `CLOVER_ENV` dans l'environnement runtime; rétablir les GET `items`, `modifier_groups`, `categories` à HTTP 200.
4. Réconcilier les IDs et prix de l'inventaire 198 lignes (196 disponibles + 2 legacy retirés), catégories et groupes; confirmer les groupes de saveur des deux gâteaux entiers. Aucun ajout d'option sans preuve marchand.
5. Après les étapes 1–4, relancer le CD sur le SHA approuvé, prouver le SHA complet sur apex/www, assets/pages et feed 200 + parité; vérifier le checkout jusqu'avant soumission, sans commande/paiement.

### P1 — propriétaire / responsable vie privée
6. Fournir conditions FR/EN, délégation Loi 25, inventaire des collectes/tiers et EFVP approuvée avant de publier /terms.
7. Confirmer 6280 vs 6284 avec le marchand avant modification de l'adresse.

### P2 — après backend et validation
8. Rewards/cartes-cadeaux/traiteur/ramassage planifié seulement après backend, règles, conditions, capacité et consentements approuvés.
9. Domaine aliases .ca et fuites Place Afrique/Po Poulet restent tâches multi-marques séparées.


## BMBD — file actualisée après contrôle public — 14 décembre 2026 (06:06–06:07 UTC)

### P0 — publication / intégrations
1. Main `de49859ff134013be00147c92ac01e9a49c52c7f` CI #396 SUCCESS; Deploy #49224487957 SKIPPED. Le SHA public apex + www est encore `2d547be0f50e200a4da926d0d208ee5696ef772a`, pas le dernier code applicatif fusionné `c392a7812bf3ffc2a3f499fd7e687c26b0d94c27`. Pas de certification LIVE.
2. PR #61 reste Draft, 14 ahead / 3 behind, CI #398 SUCCESS. Faire la revue indépendante, synchroniser après décision, puis seulement envisager une release manuelle après attestations pré-vol; main conserve l'ancien workflow automatique. Aucun dispatch/merge/déploiement.
3. Administrateur : provisionner un credential Coolify strictement limité à l'application BMBD `td7hwku7bjyfq5gb82fotapc`. Sa présence actuelle est inconnue; le dernier contrôle actif historique échouait au credential gate. Ne jamais lire, copier ou consigner la valeur.
4. Opérateur : pré-vol read-only de l'application Coolify, image/digest, PostgreSQL, migrations, backup, restauration isolée et rollback. Aucun appel Coolify effectué dans la dernière passe.
5. Marchand / administrateur Clover : rétablir `/api/public/clover-menu` (HTTP 503 observé) et obtenir items/categories/modifier_groups HTTP 200; valider IDs, prix, options obligatoires et parité complète. Ne pas créer de nouveaux articles ou groupes sans preuve marchande.
6. Ne pas certifier le catalogue mobile à partir du JSON tronqué (1 000 000 / 1 162 594 caractères). Réconcilier 193 annoncés sur l'accueil, 196 sur /menu et le payload API complet; vérifier onlineOrdering/card/interac avant toute affirmation checkout.

### P1 — légal / marque / parcours
7. Obtenir conditions FR/EN approuvées, délégation Loi 25, inventaire des collectes/tiers et EFVP avant de publier `/terms` (HTTP 404).
8. Vérifier les boutons EN/ES : les routes directes `/en` et `/es` sont 404, mais les boutons n'ont pas été testés.
9. Arbitrer l'écart homepage : description SEO desserts vs hero visible poulet/pizza/poutine, alors que la fiche maître décrit BMBD comme crèmerie. Aucun changement visuel sans approbation par item.
10. Rewards et achat/envoi de cartes-cadeaux restent désactivés; ne pas les activer avant backend, règles, conditions et paiements réellement prêts.
11. Confirmer 6280 vs ancienne référence 6284 auprès du marchand avant toute modification d'adresse.

### PR de métadonnées existantes — ne pas dupliquer
- #62 menu/commande : Draft, CI #49223648740 SUCCESS.
- #63 succursales/récompenses/cartes-cadeaux : Draft, CI #49224579883 SUCCESS.
- Les deux sont des changements de métadonnées seulement, sans activation de fonctionnalités ni déploiement.


## BMBD — actualisation de synchronisation après correction PR #61 — 14 décembre 2026 (06:19 UTC)

- Main courant au contrôle : `4a907679c73756b6f61536e99386cced1af41ecf`. Ce commit modifie uniquement `NOTES.md`; dernier code applicatif fusionné toujours `c392a7812bf3ffc2a3f499fd7e687c26b0d94c27`.
- CI main #? / run [49225926000](https://github.com/takatakca/BMBD.CA/actions/runs/49225926000) : SUCCESS. Deploy [49226027007](https://github.com/takatakca/BMBD.CA/actions/runs/49226027007) : SUCCESS documentaire seulement; `deploy_required=false`, credential, synchronisation, queue, observation Coolify et preuve LIVE SKIPPED. Aucun déploiement applicatif.
- PR [#61](https://github.com/takatakca/BMBD.CA/pull/61) : OPEN / DRAFT / non fusionnée, HEAD `2132d6558faf47ae9cc70dfe6673c74ecc5efe48`, base `718baf0afe18f3f9d93be12ad70061378272fc2c`; comparaison avec main courant : 18 ahead / 7 behind. CI [49225900506](https://github.com/takatakca/BMBD.CA/actions/runs/49225900506) : SUCCESS 2/2 (qualité/build/tests + PostgreSQL/isolation). La branche candidate est manuelle seulement, n'accepte que `BMBD_COOLIFY_API_TOKEN` (pas de fallback générique), et le rollback revalide la configuration avant PATCH. Le paramètre `cancel_previous=queued` est absent de la branche candidate. Aucune review ni release.
- PR [#62](https://github.com/takatakca/BMBD.CA/pull/62) : OPEN / DRAFT / non fusionnée, HEAD `acc9a65f93ddbdb692eab688faf0881e3b6753c5`, 4 ahead / 4 behind main courant; CI [49223648740](https://github.com/takatakca/BMBD.CA/actions/runs/49223648740) SUCCESS.
- PR [#63](https://github.com/takatakca/BMBD.CA/pull/63) : OPEN / DRAFT / non fusionnée, HEAD `3ca5bb657ea7b3297c1445a90f6f5865441f97cb`, 6 ahead / 4 behind main courant; CI [49224579883](https://github.com/takatakca/BMBD.CA/actions/runs/49224579883) SUCCESS.
- Les trois PR sont sans reviewer demandé. Les branches #62/#63 et #61 doivent être examinées/synchronisées avant toute fusion; aucune CI verte ne constitue une preuve de production.
- Le contrôle public précédent (06:06 UTC) demeure la dernière preuve directe : health apex/www retourne l'ancien SHA `2d547be0...`; Clover 503; `/terms` 404; catalogue mobile tronqué. Aucun déploiement applicatif n'a eu lieu depuis ce contrôle.

### Prochaines actions inchangées
1. Revue indépendante des trois brouillons; synchroniser chaque branche avec main selon le diff réel et résoudre les conflits sans écraser le travail existant.
2. Administrateur : provisionner le secret dédié à portée minimale; sa présence actuelle reste inconnue. Opérateur : pré-vol Coolify/PostgreSQL/migrations/backup/restore/rollback.
3. Marchand/admin Clover : rétablir les GET items/categories/modifier_groups HTTP 200 et la parité complète; confirmer checkout sans commande ni paiement.
4. Propriétaire/responsable vie privée : conditions FR/EN, délégation Loi 25, inventaire et EFVP approuvés; publier /terms seulement après.
5. Recette mobile/langues, arbitrage du texte hero, puis release autorisée et preuve exacte-SHA apex/www.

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
 

## Cycle 2 — file d'attente et prochaines actions — 14 décembre 2026 — vérification du checkpoint 08:xx UTC

- [x] Relire les quatre notes de continuité et l'addendum Cycle 1 du WORKLOG; vérifier HEAD main et CI/CD.
- [x] Vérifier en lecture seule les pages publiques home/menu/order/rewards/gift-cards, sans clic ni interaction.
- [x] Confirmer le statut Google Drive : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucun sync possible.
- [ ] Suivre CI PR #61 #479 / run `49244036881` sur HEAD `bdfd836f5eb27546ac65f075a209596e39174ccf` jusqu'à une conclusion terminale; corriger uniquement les tests offline si nécessaire. PR reste Draft, sans merge/review/dispatch.
- [ ] Obtenir des responsables la preuve corporative de l'autorité de signature, l'approbation juridique des conditions FR/EN, la délégation Loi 25, l'inventaire des données/tiers et l'EFVP finale; aucun brouillon n'est publiable en l'état.
- [ ] L'opérateur autorisé devra traiter séparément le secret app-scoped `BMBD_COOLIFY_API_TOKEN`, l'accès Coolify, le pré-vol PostgreSQL/sauvegarde/restauration/rollback, l'exclusivité et la validation du checkout/Clover. Ne jamais lire ni afficher un secret dans ce flux.
- [ ] Obtenir un probe réseau GET autorisé, actuel et exact-SHA sur apex/www, /healthz, /terms, Clover (items/categories/modifierGroups) et le catalogue mobile; aucune commande ni paiement ne doit être créé.
- [ ] Ne pas fusionner PR #61/#62/#63/#65; ne pas sortir du Draft avant review/approbation distincte et preuves requises.

**Hors périmètre inchangé : aucun email, achat, paiement, commande, reset, DNS, mutation production, accès secret ou action sur d'autres projets.**


## Cycle 3 — file de travail — 14 décembre 2026

- [x] Vérifier le résultat de CI PR #61 #479 : SUCCESS, 2/2 sur HEAD bdfd836f5eb27546ac65f075a209596e39174ccf.
- [x] Examiner le diff de PR #61 : sections de continuité supprimées dans HANDOFF.md et BLOCKERS.md; base stale et mergeable=false. Aucun merge/rebase effectué.
- [x] Vérifier les PR #62/#63/#64/#65/#50, leurs états Draft, reviews et mergeability.
- [x] Vérifier CD #419 sur le HEAD main : SKIPPED. Aucun déploiement.
- [ ] Suivre CI main #482 / run 49244631756 jusqu’à conclusion terminale.
- [ ] Suivre CI test-only PR #64 #480 / run 49244169231 jusqu’à conclusion terminale.
- [ ] Réconcilier le diff de PR #61 avec les notes actuelles, conserver les sections de HANDOFF/BLOCKERS, réaligner la branche sans reset puis demander une revue propriétaire avant fusion.
- [ ] Obtenir les pièces de gouvernance et d’approbation : autorité corporative, délégation Loi 25, textes FR/EN approuvés, inventaire des données/tiers, EFVP finale.
- [ ] Obtenir une preuve GET fraîche et autorisée pour health exact-SHA, /terms, feed Clover et catalogue mobile; aucune commande ni paiement.
- [ ] Ne pas lire le secret app-scoped; l’opérateur autorisé doit traiter séparément le credential, l’accès Coolify et les attestations backup/restore/rollback/exclusivité.
- Drive bloqué : DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; aucune synchronisation possible.
- Interdits inchangés : aucun courriel, achat, paiement, commande, reset, secret, DNS, mutation Coolify/Clover/production ou action hors BMBD.


## Cycle 4 — queue actualisée — 14 décembre 2026

- [x] CI PR #61 #479 terminée SUCCESS 2/2.
- [x] CI main #483 terminée SUCCESS 2/2; #482 précédent CANCELLED.
- [x] CD #421 SKIPPED et CD #423 SUCCESS doc-only, sans étape de production.
- [x] CI test-only #64 #484 terminée SUCCESS 2/2 sur HEAD bcbb0f066b6634a1555affb75dd641560545d1f1.
- [x] Noter l’ancien CI #480 en échec Prettier uniquement sur l’ancien HEAD d2de536...; branche test-only plus récente et verte.
- [ ] Owner : réconcilier les suppressions HANDOFF/BLOCKERS dans PR #61, réaligner sans reset, demander revue et ne considérer merge qu’après approbation explicite.
- [ ] Owner : réaligner/revoir #62/#63/#65; ne pas les fusionner en l’état.
- [ ] Obtenir les approbations juridiques et Loi 25, EFVP finale, preuves d’autorité corporative et conditions FR/EN approuvées.
- [ ] Obtenir preuve réseau fresh et exact-SHA pour health, terms, Clover et catalogue mobile, sans créer de commande/paiement.
- Drive : DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; sync/read-back non disponible.
- Interdits inchangés : aucun email, achat, paiement, commande, reset, secret, DNS, Coolify/Clover ou production; aucune action hors BMBD.

**À la clôture : aucun exact-SHA LIVE prouvé; pas de certification 100 %.**


## Cycle 6 — vérification connecteur Google Drive et clôture BMBD — 14 décembre 2026

- Nouvelle recherche du catalogue des connecteurs « Google Drive » : `google-drive`, ID `plugin_connector_1p_ab21a553bfbc81919ea8fd1858e3ffa7`, statut exact `DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`. Aucun outil Drive correspondant n'est exposé dans les outils accessibles à cette session.
- Blocage exact : le connecteur Google Drive est désactivé par l'administrateur et sa politique d'installation est `NOT_AVAILABLE`; l'installation/la connexion ne sont pas proposées à ce compte. Aucune lecture, écriture, synchronisation ou relecture Drive n'a été effectuée. Ne pas prétendre que les notes GitHub sont miroirées dans Drive.
- Prochaine étape précise : administrateur de l'espace doit rendre le connecteur Google Drive disponible/activé. Après activation par l'administrateur et connexion explicite autorisée, synchroniser les quatre notes de continuité `HANDOFF.md`, `STATUS.md`, `TASK-QUEUE.md`, `WORKLOG.md`, puis effectuer un read-back Drive. Aucun contournement via Gmail ou un autre projet.
- Main HEAD au contrôle : `537d3467d85e2f8877df597f2edbbe248bc60c74`; CI #488 / `49245570351` COMPLETED / SUCCESS 2/2. CD #427 / `49245632116` COMPLETED / SKIPPED, aucune étape de déploiement.
- PR #64 test-only reste OPEN / DRAFT, HEAD `a2d56670fbeac9682d6806a6647e006b43944626`; CI exacte #489 / `49245699260` COMPLETED / SUCCESS 2/2 (build, TypeScript, lint, tests et garde-fous offline + PostgreSQL).
- Aucune connexion/permission Drive modifiée, aucune fusion, aucun déploiement, aucune lecture/écriture de secret, aucun courriel, achat, paiement, commande, reset, DNS ou mutation de production.
- Statut global inchangé : NO-GO / NON CERTIFIÉ 100 % LIVE; aucune preuve exacte du SHA en production, Clover et checkout non certifiés par une sonde actuelle, /terms et approbations légales manquantes.

## Cycle 7 — queue from fresh public GET evidence — 2026-12-14 07:41 EST / 12:41:09Z (test run #558; current follow-up checkpoint 07:45 EST)

- [x] Verify current GitHub `main` SHA and push CI: `240dcb32b4be4fa8e0647c3677d8e38b7ad3116d`; CI #490 / `49245846662` SUCCESS; commit changed only TASK-QUEUE.md.
- [x] Execute/read current test-only public snapshot: PR #70 CI #558 / `49288416942` SUCCESS; apex/www health 200 but old SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`; mobile API 193 items / 17 categories / 18 brands; checkout online/card/interac false; Clover 503; /terms 404; public pages home/menu/order/checkout 200.
- [x] Confirm deployment workflow runs #491–#506 skipped; no exact-SHA deploy occurred.
- [x] Recheck Google Drive plugin: DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; no connector available.
- [ ] Authorized admin: provision the least-privilege Coolify BMBD secret directly in Actions; never disclose or retrieve the value in chat.
- [ ] Merchant/operator: restore Clover inventory API authorization, return HTTP 200 and validate item/category/modifier parity; resolve 6280/6284 mapping without real orders/payments.
- [ ] Verify database migrations, production DB adapter, tenant controls, backup, restore and rollback; keep checkout fail-closed until provider readiness is real.
- [ ] Responsible legal/corporate/privacy owners: approve legal authority, Loi 25 delegation, final EFVP, data/vendor inventory and FR/EN/ES terms; reconcile privacy-officer name and Clover payment representation. Do not publish PR #65 draft.
- [ ] After gates are truly ready: approved production release, exact live SHA on apex + www, Clover parity, versioned /terms, no order/payment test unless separately authorized.
- [ ] Space administrator: enable Google Drive connector; after authorized connection, sync HANDOFF / STATUS / TASK-QUEUE / WORKLOG / BLOCKERS and read back.
- [ ] Review Draft PR #61–#72 under their current conditions; do not merge a Draft on offline CI alone.
- Live certification remaining: 100% of required sign-off remains; no weighted whole-project percentage is available.

## Cycle 8 — source diagnosis of Clover 503 and queue — 14 December 2026

- [x] Compare the Clover route/config/API on exact served SHA 2d547be0f50e200a4da926d0d208ee5696ef772a against current main.
- [x] Confirm public route maps fetchLiveInventory() returning null to HTTP 503.
- [x] Confirm null conditions: missing CLOVER_MERCHANT_ID or CLOVER_API_TOKEN/CLOVER_API_KEY, OR non-200/no response/timeout/invalid payload for any of items, modifier_groups, categories reads. Public 503 does not distinguish.
- [x] Confirm current main has sanitized internal failure-class logging, but older LIVE API does not; this improvement is not deployed.
- [ ] Authorized operator: read only non-secret credential-presence flags and sanitized internal events in BMBD Coolify to disambiguate configuration from Clover authorization/upstream/network failures.
- [ ] If settings are missing, authorized admin/merchant provisions least-privilege production values in Coolify without exposing secrets. Otherwise perform read-only GET against items, modifier_groups and categories.
- [ ] Approved controlled deployment of diagnostics-enabled SHA after required credential, backup/restore/rollback and release gates pass; verify exact SHA apex/www and feed 200.
- [ ] Keep checkout false until PostgreSQL durability, Hosted Checkout private key/webhook secret, NDG mapping and provider-read readiness are verified.
- Drive remains admin-disabled; no sync/read-back. No orders, payments, purchases, email, sign-out, reset, secret access, deployment or production mutation occurred.

**Verdict stays NO-GO / NON CERTIFIÉ 100% LIVE.**

## BMBD — queue successor slot 5/15, angle A — 2026-12-14

- [x] Relire HANDOFF/STATUS/TASK-QUEUE/WORKLOG; relever que main a dépassé l'ancien SHA 240dcb32b4be4fa8e0647c3677d8e38b7ad3116d; main courant pré-append : 187046c6c61ef1856f1e21f04b423d5f8f4ef0e0.
- [x] Rechercher les marqueurs slot 5/15 / angle A / parallèle : aucun claim exact trouvé dans le code search GitHub.
- [x] Détecter le claim parallèle existant : issue #20 comment #7699865936 couvre les travaux mobiles #73/#74/#75; ne pas redoubler ces correctifs.
- [x] Revalider Google Drive : DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; pas de sync ni read-back.
- [x] Main CI #612 / 49297102635 success 2/2; CD #552 / 49297518670 failed au gate secret, message exact dans HANDOFF; aucune étape Coolify/deploy effectuée.
- [x] CI par SHA : #73 #601 lint fail (1 Prettier); #74 #603 lint fail (3 Prettier); #75 #605 offline verifier fail (IndexError); #64 #544 interaction mobile fail; #61 #479 success mais PR non mergeable.
- [ ] Mainteneur : corriger Prettier #73/#74, test offline #75 et interaction #64; relancer CI sur têtes actuelles.
- [ ] Owner : revue des diffs, réalignement sans reset si nécessaire, décision écrite sur merge des Draft; maintenir #66–#72 superseded.
- [ ] Admin/Matt selon délégation : traiter le credential app-scoped; pas de valeur lue/consignée.
- [ ] Opérateur autorisé : Clover 200/parité, /terms approuvée, flags checkout réellement habilités, preuve DB/backup/rollback puis autorisation release et exact-SHA apex/www.
- [ ] Administrateur espace : rendre Google Drive activable, puis sync + read-back des journaux.
- [ ] Finalisation : seulement après toutes ces preuves; aucun poids de complétude global défini.

NON FINALISÉ / NO-GO / 100 % LIVE non certifié. Pas d'email, paiement, commande, reset, logout, secret, merge ou mutation de production.

## Angle A — vérification finale post-écriture — 2026-12-14
- Commit documentaire précédent confirmé sur main : 9e1e90b95efbb5cb56e93eb10681da634c9f3863, parent 187046c6c61ef1856f1e21f04b423d5f8f4ef0e0; seuls HANDOFF.md, STATUS.md, TASK-QUEUE.md, WORKLOG.md modifiés, additions uniquement (34/10/17/15 lignes, aucune suppression).
- Read-back des quatre fichiers effectué après le commit : contenu angle A et queue présents; blobs : HANDOFF 28f3d30424685b1e78221c1818469b4a89a70a3b; STATUS b4291d2e6517594cfbc51e7d82106eb7c3bf6903; TASK-QUEUE 582ddf83846f8262fec2bb7a09ecfce339add77f; WORKLOG 3e17bd0cb7b59e27c10fe1b93916ebf8c6fb5714.
- Le push CI déclenché par l'append documentaire est run #613 / 49300238535, status queued au moment de la vérification; aucun résultat n'est présumé.
- HEAD main relu à 9e1e90b95efbb5cb56e93eb10681da634c9f3863; 20 PR toujours ouvertes dans le dernier snapshot; issue #20 reste la piste P0 de gouvernance et source du workstream mobile parallèle. Google Drive toujours non disponible dans le catalogue de cette session.
- Cet append de vérification ne modifie pas le code, workflow, production ni Coolify. NON FINALISÉ / NO-GO maintenu.


## Précision de périmètre — supersession des PR mobiles — 2026-12-14
Le commentaire de continuité #7699865936 énumère exactement les PR #66, #68, #69, #70, #71 et #72 comme « superseded ». Il n'inclut pas la PR #67; ne pas la regrouper avec cette liste sans autre preuve. Cette précision prévaut sur toute formulation abrégée « #66–#72 » dans les entrées précédentes.

 
## Queue — angle B public site / security / SEO / accessibility / performance — 14 December 2026
1. **P0 release gate (existing, not angle-A duplication):** wait for authorized admin to restore the least-privilege Actions credential; do not bypass. After approved release only, obtain exact-SHA health proof on apex and www.
2. **P1 BMBD ordering/provider consistency:** Matt/operator confirms whether BMBD Direct has a real web checkout or currently means browse + phone/marketplace; reconcile site against Uber Eats hours (site 11–23 vs listing 16:30–03:15), postal code (H3X 2B6 vs H4B 2V5) and delivery availability. No real order or payment.
3. **P1 privacy/legal NAP:** verify whether 5837 Jean-Talon is company/legal office and 5839 is store location; re-approve Clover card-payment/privacy wording against actual production state before editing.
4. **P2 sitemap inventory:** decide indexability, then consider adding /offers, /rewards, /faq and /help to `sitemap.xml`; retain private/account/order/checkout controls.
5. **P2 metadata:** after #73 angle-A resolution, review French-first title/description/OG for /about, /contact, /rewards and /gift-cards. Do not duplicate /, /menu, /order, /checkout scope of #73.
6. **P2 brand identity:** obtain Matt decision on dessert-counter positioning vs homepage chicken/pizza/poutine presentation before changing copy/schema/categories.
7. **P2 edge security:** obtain actual apex/www response headers through authorized read-only edge access; confirm HSTS, Permissions-Policy and CSP at edge; no guessed server/header change.
8. **P3 accessibility:** after PR #74, full WCAG/axe, keyboard, reader, zoom and form/error-state audit; do not duplicate its mobile target/focus work.
9. **P3 performance:** collect Lighthouse/CrUX/Core Web Vitals and mobile transfer budgets before optimization.
10. Verify /support/ vs /support trailing-slash redirect/canonical and www vs apex via actual GET/HEAD. Audit report: `PUBLIC-AUDIT-ANGLE-B-2026-12-14.md`.


## Continuité — Cycle 10 / angle C — pointeur — 14 décembre 2026
1. Reprendre le rapport PUBLIC-AUDIT-ANGLE-C-2026-12-14.md comme source canonique; il contient déjà 20 cycles, la seconde passe, les limites et la queue P0–P3.
2. P0: Matt / admin autorisé décide séparément du credential Coolify dédié et de l'autorisation de release; aucune décision ou valeur de secret présumée.
3. P1: marchand/opérateur résout feed Clover 503, flags checkout, DB/backup/restore/rollback; garder fail-closed et aucun test de commande/paiement réel.
4. P1: responsable corporatif/légal/privacy fournit délégation signée, inventaire final, EFVP et conditions FR/EN approuvées avant /terms.
5. P2: revue humaine des PR #73/#74; #75 reste TEST ONLY; aucune fusion des drafts sans autorisation explicite.
6. P2/P3: valider routes SEO/robots/sitemap et headers edge; audit WCAG et mesures Lighthouse/Core Web Vitals à effectuer uniquement avec accès autorisé.
7. Admin: activer Drive avant sync/read-back.

## Cycle 11 — BMBD Deployment Recovery — 14 décembre 2026, 12 h 46 HNE

1. [P0] **Runner réseau / preuve fraîche :** réexécuter GET-only healthz, catalogue mobile, Clover feed et /terms sur bmbd.ca + www avec horodatage; noter le SHA exact servi. Échec DNS du lecteur local n'est pas une réponse HTTP de production.
2. [P0] **Autorisation/credential Coolify :** administrateur autorisé doit confirmer/provisionner lui-même un credential app-scoped minimum. Le statut courant est inconnu : le CD #565 doc-only a sauté son contrôle; ne jamais lire/copier le secret dans Chat ou les notes.
3. [P0] **Clover :** après accès app autorisé, consulter seulement présence non secrète merchant/token et événements sanitized; puis GET items, modifier_groups, categories. Résoudre 503 et parité avant d'activer checkout.
4. [P0] **Release :** uniquement après décision/approbation requise, exécuter la voie de déploiement approuvée; vérifier health exact-SHA apex/www, Clover 200 + parity, catalogue et /terms. Un CI vert ou un CD doc-only vert n'est pas une preuve LIVE.
5. [P0] **Légal/checkout/DB :** owner/privacy approbation des Conditions FR/EN et disclosures; maintenir flags fermés tant que Clover, Hosted Checkout/webhook, mapping, stockage PostgreSQL durable, backups/restore et rollback ne sont pas prouvés.
6. [P0] **Google Drive :** administrateur d'espace réactive/autorise le connecteur; ensuite sync et read-back des notes canoniques. Aucun substitut Box/Dropbox choisi.
7. [P1] Réconcilier contenu/comptes 193 vs 196, NAP/heures, pages et métadonnées après validation propriétaire; ne pas modifier tarifs/articles légalement sans validation.

État final de ce cycle : NON FINALISÉ / NO-GO / 100 % LIVE non certifié. Aucun email, achat, paiement, commande, reset, déconnexion, secret consulté ou mutation de production.

## Cycle 12 — BMBD Deployment Recovery — 14 décembre 2026 — reprise suivante

1. [P0] Get a fresh network runner/authorized access for GET-only healthz, mobile catalog, Clover feed and /terms on apex + www; record exact UTC timestamp and served SHA. Current Web reader errors are not HTTP statuses.
2. [P0] Obtain release decision and app-scoped Coolify credential provisioning from an authorized admin. Do not read, expose or copy secret values; no alternate hosting migration.
3. [P0] Once authorized internal access exists, inspect Clover non-secret readiness flags and sanitized per-resource events; test only GETs to items, modifier_groups and categories. Resolve 503 and parity.
4. [P0] Retain legal owner/privacy approval for /terms and disclosures, plus durable PostgreSQL, backup/restore/rollback evidence. Do not enable checkout until all acceptance conditions are proven.
5. [P0] Re-enable Google Drive connector through workspace admin; only then sync and read-back the canonical notes.
6. [P1] Reconcile open BMBD PR #73/#74/#75 with current main under their owners; keep #61/#70 Draft and all unrelated brand PRs untouched.

Cycle 12 outcome: NON FINALISÉ / NO-GO / 100 % LIVE non certifié. No email, external send, purchase, payment, order, reset, logout, secret read, merge or production mutation.

## Cycle 12 — précision des preuves — 14 décembre 2026

1. [P0] Obtain new GET-only production probe after authorized network access; #605 at `2026-12-14T13:12:06Z` remains the newest usable proof and shows stale SHA, Clover 503, terms 404 and checkout disabled.
2. [P0] Resolve Coolify access/credential with an authorized admin; current secret state unknown; CI/CD doc-only success is not a deploy.
3. [P0] Diagnose Clover using non-secret readiness/events and GET-only items/modifier_groups/categories; repair feed and prove parity.
4. [P0] Obtain legal approval for /terms; maintain fail-closed checkout until production integration and DB restore/rollback are proven.
5. [P0] Restore Google Drive availability via workspace admin, then sync/read-back.
6. [P1] PR #75 has two offline workflow-marker fixes on Draft branch; verify its next CI, reconcile base, and keep it TEST ONLY / DO NOT MERGE OR DEPLOY unless an owner separately approves.

Count note: 193 Clover-linked available items + three phone-only promos = 196 menu entries; the difference is explained, not missing products.

## Cycle 13 — fleet supervisor / deployment recovery — 14 décembre 2026, 17 h 48 HNE

1. [P0] Matt/admin: authorize the existing Coolify delivery path and have the authorized administrator provision the app-scoped credential; current workflow last recorded exact gate `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.`; do not expose/read secret values.
2. [P0] Authorized runner: after a separately approved app release, repeat exact-SHA GET health + catalogue + Clover + /terms on apex/www; current 17:50:25 HNE probe confirms old SHA `2d547be...`, Clover 503, /terms 404, checkout flags false.
3. [P0] Merchant/Clover administrator: provide access to non-secret readiness and sanitized integration events; none is available in this session. Diagnose feed with GET only; resolve 503 + inventory parity.
4. [P0] Owner/legal: approve correct FR/EN legal terms and disclosures before publishing /terms.
5. [P0] Keep checkout fail-closed until Clover, Hosted Checkout/webhook/mapping, PostgreSQL durability, backup/restore and rollback are verified.
6. [P0] Workspace administrator: restore Google Drive connection. Exact state `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; then sync and read back notes.
7. [P1] PR #75: corrected two offline test markers on Draft head `5a8827ec...`; current check-runs zero. Obtain a fresh CI on that head only after a supported trigger; do not merge or deploy. #61/#70 remain Draft.
8. [P1] Keep menu counts interpretation: 193 Clover-linked available items + three phone-only promos = 196 menu entries.

Cycle 13 outcome: NON FINALISÉ / NO-GO / 100 % LIVE non certifié.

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

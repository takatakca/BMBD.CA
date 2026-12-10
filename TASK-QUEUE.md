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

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

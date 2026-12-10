# TASK QUEUE — BMBD.CA

Dernière révision : 2026-12-10  
HEAD de référence : `31fbf9e35db0e3be0f92167be3f3adf8b5cdded8`

## P0 — requis pour certifier LIVE
- [ ] Contrôler le résultat du workflow main #31, run `48661079192`.
- [ ] Obtenir l'accès autorisé Coolify pour l'app `td7hwku7bjyfq5gb82fotapc`.
- [ ] Redéployer le HEAD actuel (ou un descendant dont les tests sont verts) avec le Dockerfile prévu; ne pas toucher aux achats/paiements ni aux autres projets.
- [ ] Contrôler les deux domaines `bmbd.ca` et `www.bmbd.ca`, le routage, `/healthz` 200 et le SHA exact en production.
- [ ] Confirmer l'accueil sans références visuelles PPP résiduelles, le titre « The full BMBD menu », les bonnes adresses/horaires/téléphone, le menu/compteurs et les logos, favicon, Apple touch icon, PWA et Open Graph.
- [ ] Parcourir le panier jusqu'à l'écran final pré-commande, sans cliquer « Commander » et sans paiement.

## P1 — Clover (connexion externe)
- [ ] Créer uniquement les 19 articles nº 4–22 selon la feuille exacte dans `BLOCKERS.md`.
- [ ] Relever les 19 IDs Clover renvoyés par le marchand On2GO.CA `YJ4W50YPJQSQ1`.
- [ ] Mettre à jour `src/config/clover-item-map.ts` et le snapshot via `bun run clover:snapshot`.
- [ ] Vérifier 192 produits commandables en ligne; 3 promotions restent téléphoniques; 3 bols Choix du Chef restent exclus du menu en ligne.
- [ ] Tests, CI et redéploiement; contrôler les prix et le fonctionnement, sans paiement.

## P1 — conformité / documents approuvés
- [ ] Obtenir la délégation écrite de protection des renseignements personnels.
- [ ] Obtenir l'inventaire des collectes, finalités, durées, tiers et sous-traitants.
- [ ] Obtenir l'EFVP et les validations nécessaires.
- [ ] Obtenir le texte des conditions d'utilisation FR/EN validé par Matt/juridique, puis seulement implémenter `/terms` et son lien si encore requis.

## P1 — continuité documentaire
- [ ] Ouvrir l'accès Google Drive autorisé; mettre à jour le document « BMBD — Notes de finalisation 2026-12-10 (Taktak) » et le dossier BMBD avec les quatre notes GitHub et les preuves post-déploiement.
- [ ] Vérifier que l'original du logo sur Drive correspond à celui commité, sans remplacer par l'ancien logo « BMBD 24/7 ».

## Clôture
- [ ] Tous les éléments P0/P1 fermés et testés; preuves exactes publiées dans les notes.
- [ ] Envoyer le mail final à `takatak@muse.ai`, objet « TERMINÉ — BMBD » seulement après certification 100 %.


## Addendum de queue — 2026-12-10
- [x] Workflow main #31 `48661079192` vérifié : terminé avec succès, deux jobs verts (build/typecheck/lint/tests + PostgreSQL).
- [ ] Les tâches Coolify/LIVE, 19 créations Clover, documents Loi 25/conditions et notes Drive restent ouvertes faute d'accès ou de sources approuvées. Google Drive est confirmé `DISABLED_BY_ADMIN / NOT_AVAILABLE`; recherches Coolify/Clover sans intégration correspondante.

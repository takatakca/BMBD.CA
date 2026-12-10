# BMBD.CA — notes de continuité et reprise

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

# NOTES — état et reprise (2026-12-05)

**Dernier état vérifié** : dépôt = README + COMPANY-INFORMATION v3 (commit 1b8a5b3, 2026-10-31). Aucun site avant cette PR.

**Ajouté** : `site/` (4 pages statiques), `tools/build_site.py` (générateur), `tools/import_flux.py` (flux Merchant → `data/menu.json`), `data/site.json` (données canoniques), `site-src/partials/alerte-fraude.html`.

**Reconstruire** : `python3 tools/build_site.py`. Réimporter le menu : `python3 tools/import_flux.py <export> data/menu.json`.

**Règles respectées** : aucun achat, aucun envoi externe, aucun déploiement, aucun WordPress, aucun MongoDB, pas de mode test. Voir `BLOCKERS.md` pour ce qui attend Matt.

Signé : Taktak, 2026-12-05

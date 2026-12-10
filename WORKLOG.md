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

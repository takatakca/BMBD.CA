# BMBD — runbook Coolify, déploiement et certification

Statut : préparation opératoire; aucun accès Coolify ni déploiement dans cette session.

Application connue : td7hwku7bjyfq5gb82fotapc  
Projet historique : plxfcfatxd3xclskbfvingdk  
Serveur historique : vps2  
Domaines : bmbd.ca et www.bmbd.ca  
Port : 3000

## 1. Révisions / preuves

- Main au début de la reprise : c3bf4af5bd8da7462acb2f588cc010aaf43bfdd9.
- PR #10 (polices locales et texte privacy EN) et PR #11 (images responsive/mobile) sont fusionnées; leurs CI sont réussies : 48662937911 et 48662948904.
- Main post-fusion #43 / 48664693011 : deux jobs terminés avec succès (build, typecheck, lint, tests et PostgreSQL).
- PR #12 rapproche les 19 IDs Clover existants. Head a25c9e8d7d0971377539c5efc93bb5c9dc15854d; run #45 / 48665227586 était encore queued au dernier contrôle. N'utilisez pas cette révision avant sa fusion et CI verte.
- Dernier SHA de production rapporté : d4425854a90098404fbb2e2410c26c8d35b3dc89. Le commentaire PR #10 rapporte /healthz=d4425854, logo 404, API menu Clover 503, job de reconstruction en file et erreur DNS coolify-redis : https://github.com/takatakca/BMBD.CA/pull/10#issuecomment-7602657891.
- Le site public sert toujours le H1 PPP et 173 produits; aucun commit récent n'a été certifié en production.

## 2. Vérification du SHA source — corrigée dans le Dockerfile actuel

L'ancien diagnostic de cette section (« clone de main sans checkout exact ») est **supersédé** par le Dockerfile présent sur main, blob `f91b98fac04dd2c31af333a67721faedc3bb9f1d`.

Le Dockerfile actuel applique déjà une sélection fail-closed de la révision :
- `ARG SOURCE_COMMIT` reçoit la révision complète attendue;
- si elle est fournie, la valeur doit être un SHA hexadécimal de 40 caractères;
- le build exécute `git fetch --depth=1 origin "$ref"`, puis `git checkout --detach FETCH_HEAD`;
- il compare le vrai `git rev-parse --verify HEAD` à `SOURCE_COMMIT` et fait échouer le build si les deux diffèrent;
- la compilation réutilise le SHA réellement checkouté.

Le workflow `Deploy BMBD to Coolify` construit le payload à partir de `VERIFIED_SHA`, transmet ce SHA comme `git_commit_sha` et comme variable build-time `SOURCE_COMMIT`, et désactive le cache de build.

Un test de régression hors ligne est ajouté dans `scripts/test_bmbd_deploy.py` pour protéger le checkout détaché, la comparaison du SHA et le passage de la valeur par le workflow. Il doit réussir dans la CI main avant toute certification.

**Limite :** cette vérification de source dans le code ne prouve pas qu'un build Coolify a été exécuté ni que la production sert ce SHA. Le dernier contrôle de credential demeure bloqué; le CD réel et la preuve HTTPS exacte restent requis.
 
## 3. Diagnostic Coolify / coolify-redis

Le commentaire PR #10 rapporte une erreur de résolution DNS de coolify-redis et un déploiement en file; ce point n'a pas été reproduit depuis un panneau Coolify par cette session.

1. Ouvrir la file de l'application BMBD et relever tous les jobs actifs/queued/failed ainsi que l'ID du job initial.
2. Vérifier santé/logs de coolify-redis et la résolution de nom depuis le worker qui traite la file.
3. Ne pas lancer de second rebuild tant que le job initial n'est pas clos ou que l'état de Redis n'est pas sain.
4. Ne supprimer aucun volume, ne purger aucune file partagée, ne changer aucun secret et ne redémarrer aucun autre projet.
5. Si Redis est en panne, faire réparer le service de file par l'administrateur hébergement, puis relancer uniquement BMBD.

## 4. Préconditions

- PR #12 fusionnée; CI main réussie sur le SHA exact.
- Application existante td7hwku7bjyfq5gb82fotapc confirmée dans Coolify.
- Build pack Dockerfile, fichier utilisé, port 3000, commande node et healthcheck confirmés.
- File de déploiement et Redis sains; pas de tâche concurrente.
- Commit SHA complet fixé et réellement checkouté.
- Les domaines restent rattachés à l'application historique; aucun changement DNS requis pour un simple rebuild.

Garde-fous historiques en cas de réaffectation inévitable :
- Champ API Coolify = domains, pas fqdn.
- Ne jamais utiliser force_domain_override.
- Vérifier l'application qui détient le domaine et l'effet sur ses autres domaines avant toute modification.
- Les notes antérieures prescrivent de redémarrer les deux apps concernées après un changement de labels de domaine; ne pas le faire à l'aveugle et obtenir autorisation.

## 5. Séquence de publication

1. Vérifier/fermer le job initial et rétablir coolify-redis si nécessaire.
2. Choisir le SHA main fusionné avec CI verte.
3. Corriger/tester le Dockerfile pour checkout exact et comparaison SHA.
4. Utiliser l'application existante, build pack Dockerfile, port 3000.
5. Faire un rebuild complet seulement après validation de la file.
6. Suivre logs: SHA de checkout, bun install --frozen-lockfile, bun run build, démarrage node, healthcheck.
7. Confirmer l'état healthy. Aucun DNS, domaine, TLS ou reverse proxy ne doit être touché pour un rebuild normal.

## 6. Critères post-déploiement

- bmbd.ca et www.bmbd.ca répondent HTTPS 200 avec la même application.
- /healthz retourne HTTP 200, status=ok, service=bmbd et le SHA du checkout vérifié.
- /api/public/clover-menu retourne HTTP 200 JSON; comparer l'inventaire réel, 195 articles menu et 192 articles commandables.
- Accueil et menu affichent BMBD; aucun reste de menu PPP, ni PPP Direct / PPP NDG / H1 PPP.
- Assets logo : /brand/bmbd-logo.png, /brand/bmbd-logo-badge-256.webp, /brand/bmbd-logo-badge-512.png, /brand/icon-192.png, /brand/icon-512.png, /brand/apple-touch-icon.png, /favicon.png, /manifest.webmanifest.
- /privacy.html et /data-deletion.html offrent FR/EN/ES et les bons responsables/contacts.
- Vérifier les deux adresses, heures, téléphone, photos et rendu mobile.
- Parcours d'ajout panier/checkout jusqu'à la page hébergée pré-paiement; ARRÊTER avant soumission/commande/paiement.

En cas d'écart : conserver le statut NON CERTIFIÉ, enregistrer les logs/IDs/HTTP/SHA dans WORKLOG, ne pas envoyer le courriel de fin.


## Diagnostic Clover protégé déjà présent dans l'application

Le code fournit une page interne read-only : /admin/integrations.
- src/lib/integration/integrations.functions.ts utilise requireAdmin() avant d'afficher les données.
- Le snapshot montre uniquement les bits de présence (boolean) de chaque variable, les capacités fournies par providerHealth, les correspondances d'emplacements et les événements d'intégration récents. Il ne fournit jamais les valeurs des secrets.
- src/lib/integration/providers/clover/config.server.ts expose la readiness Clover (marchand, token REST, clé checkout, webhook, environnement, base durable). Ce contrôle de readiness est un contrôle de configuration, pas une vérification réseau des trois endpoints Clover.
- Vérifier cette page avec une session admin autorisée. Si les bits CLOVER_MERCHANT_ID et CLOVER_API_TOKEN/CLOVER_API_KEY sont faux, corriger les variables côté Coolify sans en copier la valeur dans GitHub, notes, logs ou captures.
- Si les bits sont vrais mais /api/public/clover-menu retourne encore 503, vérifier la sortie HTTPS du conteneur vers api.clover.com (ou sandbox.dev.clover.com si CLOVER_ENV commence par sandbox/dev/test), les permissions du token REST et les réponses HTTP des trois ressources : items (expand categories,modifierGroups), modifier_groups (expand modifiers), categories. Le code utilise un délai de 12 secondes par requête et retourne null si l'une des lectures ne réussit pas.
- La fonction interne d'état est read-only et n'effectue ni synchronisation, ni création d'item, ni commande, ni paiement. Ne pas déclencher une commande de test pour diagnostiquer la configuration.


## Résultat CD #1 et prérequis secret
Workflow Deploy BMBD to Coolify run `48670622404` pour le SHA main `8e3c31929ba248f1aed53be673cdda7d7a6fc236`: le contrôle SHA a réussi mais le check de credentials a échoué avant toute API Coolify parce que `BMBD_COOLIFY_API_TOKEN` et `COOLIFY_TOKEN` étaient absents/vides. Le POST déploiement, les PATCH et la preuve publique n'ont pas été exécutés.
Pour reprendre, faire ajouter par l'administrateur un secret GitHub Actions de dépôt `BMBD_COOLIFY_API_TOKEN`, token Coolify limité à l'application `td7hwku7bjyfq5gb82fotapc`. Ne jamais copier le token dans GitHub, notes, issues ou chat. Après son ajout, relancer le workflow sur la tête main courante.
Le feed Clover nécessite en plus `CLOVER_MERCHANT_ID`, `CLOVER_API_TOKEN` ou `CLOVER_API_KEY`, et `CLOVER_ENV` dans la configuration runtime de l'app; sans eux ou si les appels REST échouent, le feed reste 503.
undefined

## Résultat CD #8 — mise à jour des conditions d'exécution
- CI main #78 `48673762520` au SHA `07b4a1ed5734292c62ed9177c6bc07f37d6f6e13`: completed/success, deux jobs. Le test Python `scripts/test_bmbd_deploy.py` est maintenant intégré à la CI et a réussi.
- CD run #8 `48673968053`: SHA check sur main passed; credentials check failed explicitement `Missing BMBD_COOLIFY_API_TOKEN or COOLIFY_TOKEN repository secret.` Aucun PATCH Coolify, aucun POST deploy, aucun rebuild, observation et preuve LIVE ignorées.
- Après ajout du secret par l'admin (token Coolify minimal pour app UUID `td7hwku7bjyfq5gb82fotapc`), rerun CD. Ne pas stocker la valeur du secret ici.



## BMBD — dernier CD / credential gate — 13 décembre 2026, 23 h 28 HNE

- CI main #384 / run 49212367404 sur `c392a7812bf3ffc2a3f499fd7e687c26b0d94c27` : SUCCESS 2/2.
- CD #323 / run 49212454408 sur le même SHA : FAILED à `Check Coolify deployment credential`; message exact `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.`
- Sync Dockerfile/SOURCE_COMMIT, queue deploy, observation Coolify : SKIPPED. Ne pas confondre avec un déploiement.
- La preuve publique de la même exécution a lu /healthz HTTP 200 mais le commit servi était `2d547be0f50e200a4da926d0d208ee5696ef772a`, pas `c392a7812bf3ffc2a3f499fd7e687c26b0d94c27`.
- Prochaine étape administrateur : configurer un secret dédié, minimal et limité à l'application `td7hwku7bjyfq5gb82fotapc`. Ne jamais demander ou consigner la valeur.
- Après provisioning, l'opérateur autorisé relance le CD; confirmer l'exact-SHA apex/www, ressources, Clover feed 200 et parité. Le feed est encore 503 dans la sonde #379; ne pas annoncer LIVE tant que ce contrôle échoue.

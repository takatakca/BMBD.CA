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

## 2. Défaut de vérification SHA dans le Dockerfile actuel

Le Dockerfile actuel reçoit ARG SOURCE_COMMIT, clone la branche main et affiche la valeur de SOURCE_COMMIT, sans faire checkout du SHA ni comparer git rev-parse HEAD. Vite privilégie ensuite SOURCE_COMMIT pour compiler l'identifiant exposé par /healthz.

Conséquence : un endpoint peut afficher le SHA fourni même si le clone/build n'est pas garanti à ce commit. Le champ de /healthz n'est pas à lui seul une preuve de code publié.

Avant tout release, pinner le clone sur le SHA exact et faire échouer le build si le HEAD réel diffère. Logique proposée (à implémenter/tester dans le Dockerfile avant déploiement) :

~~~sh
test -n "$SOURCE_COMMIT"
git init .
git remote add origin https://github.com/takatakca/BMBD.CA.git
git fetch --depth 1 origin "$SOURCE_COMMIT"
git checkout --detach FETCH_HEAD
test "$(git rev-parse HEAD)" = "$SOURCE_COMMIT"
~~~

Ensuite, transmettre le même SHA complet à la compilation, vérifier les logs de clone/build, et confirmer que /healthz renvoie le même commit. Si la plateforme n'envoie pas SOURCE_COMMIT, le fixer explicitement dans la configuration de build; ne pas certifier null ni une valeur déclarée sans preuve du checkout.

L'image actuelle installe curl pour le healthcheck et lance node .output/server/index.mjs en CMD JSON. Ne pas revenir à Nixpacks : les notes historiques documentent l'échec de la commande de démarrage multi-mots.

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

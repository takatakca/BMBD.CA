# BMBD / Place Afrique — PLAN D'INTÉGRATION ISOLÉE DES PR 31 À 35

**11 décembre 2026 — TEST UNIQUEMENT. AUCUNE AUTORISATION DE FUSION OU DÉPLOIEMENT.**

## Preuves et source exacte

- Base `main` : `0a6e474638ca4d4496ffa8e75adc63cdca684f20`. Le dépôt a **déjà fusionné** les PR #31, #32, #33 et #35 avant la création de cette branche; aucune nouvelle fusion à `main` n'est effectuée dans ce test.
- Ordre historique réel des fusions GitHub : #31 (`ff98365f...`, 15:11:48 UTC), #32 (`ab42df08...`, 15:11:58 UTC), #33 (`653b6ebd...`, 15:12:09 UTC), #35 (`0a6e4746...`, 15:13:40 UTC).
- PR #34 non fusionnée : `f239d2ab2afbb21c09393d703bc4aa96118472cf` au gel. Neuf entrées Git blob identiques ont été déposées sur un commit descendant de `main`, sans modifier les autres fichiers. Le scheduler reste désactivé par défaut et sans hook de démarrage.
- Conflits de fichiers : **aucun**, selon les comparaisons GitHub `a0d25e9c..main` et `a0d25e9c..#34`. L'absence de chevauchement n'exclut pas des défauts logiques, que seule une CI combinée et une revue de code peuvent identifier.
- Déploiement : le workflow `deploy-bmbd-coolify.yml` ne se déclenche pour agir que sur un **push CI réussi de la branche `main`**; la CI de cette PR brouillon (événement `pull_request`) ne peut pas autoriser un déploiement. Aucune action Coolify, SQL LIVE ou Clover.

## Blocage initial connu PR #34

Le run individuel #182 `48810480240` sur `f239d2ab` avait un job PostgreSQL **success**, mais le job qualité **failure** : `src/lib/orders/__tests__/clover-fulfillment-worker.test.ts`, test « does not retry a physical print with an uncertain response », attente `finish?.args[3] === false`, reçu `undefined`. Il faut **ne jamais présumer qu'une impression incertaine n'a pas eu lieu**, et ne pas supprimer le test ou forcer un renouvellement aveugle. Si la CI combinée reproduit cet échec, transmettre le log à l'auteur du correctif canonique PR #34, sans changer sa branche depuis ce lot. Toute nouvelle tête de #34 nécessitera nouveau gel de blobs et nouvelle CI combinée.

## Ordre de validation et prérequis de promotion

1. **Intégration hors production** : garder la PR d'intégration en brouillon, sans fusion. Exiger sur son SHA exact deux jobs SUCCESS (build, typecheck, lint, tests et vérifications Coolify hors ligne; PostgreSQL éphémère, rôles/tenants, paiements atomiques, worker/leases). Vérifier les nouveaux tests sécurité de #34 et leur exécution dans cette CI.
2. **Revue du code et du routage** : vérifier `resolveBrandId(placeafrique.on2go.ca)`, `currentBrand`, `X-Forwarded-Host`, canoniques; les PR #31–35 combinées ne doivent pas attribuer les fiches, récompenses, avis Google, cartes-cadeaux ou liens BMBD à Place Afrique. Ne pas activer le scheduler : pas de contrat tenant/marchand/provenance autorisé, pas de migration LIVE certifiée.
3. **Après publication autorisée UNIQUEMENT** : auditer sur **FR / EN / ES**, mobile 390 px + desktop 1440 px, `/`, `/menu`, `/order`, `/rewards`, `/gift-cards`, `/about`, `/help`, `/faq`, `/support`, `/contact`, et pages de confidentialité/conditions. Vérifier HTTP 200 avec TLS valide, `html[lang]`, H1, titre d'onglet après hydratation, `<link rel=canonical>`, description/OG/JSON-LD, logo, vrais plats/photos, absence de résidus BMBD et de liens BMBD indus, erreurs JS/accessibilité. Une route 200 ne prouve ni la bonne identité commerciale ni les paiements.
4. **Liens marchands** : contrôler uniquement par lecture des URL et du registre autorisé les boutons Clover, Uber Eats, DoorDash et Skip de NDG et Saint-Léonard, puis vérifier que l'hôte, la boutique, la marque et la succursale sont cohérents. **Ne pas choisir** à la place de Matt entre les références NDG 6280 et 6284; aucune commande, achat ni paiement de production.
5. **Parcours commandes et backend** : prouver sur un environnement de test approuvé (sans vrais clients/paiements) l'identité marchand + tenant + Clover par marque et succursale, rejets fail-closed, panier, cueillette/livraison, webhook signé, confirmation unique, reprise PostgreSQL et outbox; impressions incertaines mises en quarantaine, jamais répétées automatiquement. Le scheduler #34 ne dispose pas encore du contrat `bmbd` préprovisionné (master merchant UUID, `local_vendor_id`, tenant ID, secrets dédiés) ni d'une base de production vérifiée.
6. **Conformité** : faire approuver les textes B12/Loi 25 par Matt, responsable, bases légales, confidentialité, cookies, conservation, sous-traitants/transferts, conditions de vente et gestion des demandes. Vérifier prix (cinq écarts, sept suppléments), tarifs par canal, horaires NDG/Saint-Léonard et offres/cartes-cadeaux avant toute promesse commerciale.

## Blocages qui demandent autorisation explicite

- Fusion ou promotion de branche, déploiement de l'application BMBD multi-marques, modification DNS/proxy/certificat/Coolify : **interdits sans l'autorisation de Matt**. Une fusion antérieure par une autre session n'est pas une permission pour de nouvelles fusions.
- Activation tenant/merchant Clover, migration PostgreSQL LIVE, clés/jetons, envoi externe, commandes, paiements, impressions : **non entrepris**.
- Contrôle public actuel distinct : la dernière preuve Place Afrique avait six HTTPS 200 sur `placeafrique.on2go.ca` et `/healthz service=bmbd` sur l'ancien SHA publié `2a078be2...`; cela ne prouve **pas** la publication des PR #31–35.
- État final : **INTÉGRATION DE TEST UNIQUEMENT**. Rejouer l'audit après toute autorisation de publication; ne pas envoyer de courriel.

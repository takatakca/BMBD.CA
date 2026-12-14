# BMBD et La Diperie — 10 décembre 2026

Le [site officiel de La Diperie](https://ladiperie.com/fr/) permet d’accéder directement aux gaufres, aux gâteaux, aux boissons et à d’autres desserts. Sa foire aux questions explique comment choisir une succursale et une heure de ramassage. Ces fonctions sont décrites par l’enseigne. Aucune commande n’a été passée.

Pour BMBD, les desserts doivent être faciles à trouver dès l’entrée dans le parcours de commande. Le correctif place les desserts et les boissons en tête de la page de commande et relie chaque résultat de recherche à sa fiche ou à sa catégorie. Les raccourcis de recherche correspondent à des articles du catalogue. Les rabais exigent un prix de référence supérieur au prix de vente.

La comparaison reste à vérifier sur le domaine public après déploiement. Tester sur mobile le chemin de la recherche « gaufre » jusqu’aux options du produit, puis revenir aux boissons. Vérifier les trois langues. Les trois offres téléphoniques restent réservées au ramassage par téléphone. La disponibilité de la commande directe à Saint-Léonard et du ramassage planifié reste à confirmer avant de les annoncer.

## Historique de la comparaison avec Atlas Pizza (NDG, av. Somerled)

Les observations antérieures sur la pizzeria concernent le volet salé. Pour le rapprochement des produits avec Clover, consulter la [mise à jour du 10 décembre](BLOCKERS.md).

Signé Taktak — 2026-12-06. Sources : fiches publiques seulement (RestoMontréal, Skip, Uber Eats), consultées en direct. Le site officiel d'Atlas n'a pas été trouvé/consulté : tout ce qui suit est limité à ces fiches.

## Constaté (fiches publiques)
- Pizzeria + casse-croûte (pizza, pâtes, poutine, burgers, salades, fish & chips) sur Somerled, NDG ; cote Google 3,5 (300+ avis) selon RestoMontréal (juil. 2026).
- Présent sur Skip, avec une fiche séparée « Late Night » (service tardif) ; commande en ligne/livraison indiquée.
- Avis : points forts = pizzas généreuses, livraison rapide ; points faibles = délais et gestion de commandes variables.

## Ce que BMBD a déjà (vérifié dans le code)
Commande directe en ligne (Clover), ramassage + livraison, offres, programme /rewards, 2 succursales (NDG, Saint-Léonard), menu bilingue, SEO local, liens Uber Eats.

## Écarts à combler / utiles pour dépasser
1. Fiches plateformes : s'assurer que BMBD est sur Skip (aucune fiche vérifiée) — décision de Matt (aucun envoi externe sans « oui »).
2. Avis Google : collecter des avis (cote 3,5 chez Atlas = marge pour faire mieux) — demande à envoyer par Matt.
3. 25 articles du menu v3 sans créneau Clover : à créer dans Clover pour une commande 100 % en ligne (voir BLOCKERS.md).

## Complément 2026-12-10 — site officiel consulté en direct (atlaspizza.ca)
Constaté sur https://www.atlaspizza.ca/ (consulté le 2026-12-10) : un seul emplacement affiché (4051 rue St-André, Montréal — Plateau, pas la fiche Somerled NDG vue plus haut ; ne pas confondre), page en anglais seulement, lien « ORDER ONLINE », téléphone 514-524-0524, « rabais spéciaux » en ligne/téléphone et promotions sur Facebook/Instagram, menu végane mis en avant. Non mentionnés sur la page : fidélité/récompenses, livraison, cartes-cadeaux, traiteur. Les heures du vendredi/samedi y sont incohérentes (à ne pas citer).

### Ce que BMBD a déjà de plus (vérifié sur https://bmbd.ca/ et dans le code)
Site trilingue FR/EN/ES, pages /offers et /rewards en direct (HTTP 200), 2 succursales (NDG, Saint-Léonard), ramassage + livraison, commande directe Clover, 195 articles au menu en ligne, téléphone 450-999-4999.

### Écart utile à combler (sans rien inventer)
- Menu végétarien/végane visible : Atlas le met en avant en page d'accueil. Le menu BMBD contient des articles végétariens (ex. Sous-marin Végétarienne) mais aucun filtre/étiquette alimentaire n'a été trouvé dans le code ; à ajouter seulement avec la liste d'articles confirmée par Matt (allergènes/ingrédients — ne pas deviner).
- Visibilité des promotions : Atlas annonce ses rabais sur la page d'accueil ; vérifier que les offres BMBD (/offers) sont liées depuis l'accueil.


## Relevé concurrentiel actualisé — 2026-12-13 20 h 13 HNE

Source officielle consultée : [La Diperie — site français](https://ladiperie.com/fr/) (lecture publique du 13 décembre; le lecteur indique un crawl de trois jours). La page expose clairement les menus, succursales, commande en ligne, promotions, cartes-cadeaux, programme de loyauté, informations nutritionnelles et traiteur. Le menu présente notamment les garnitures et trempages, crèmes glacées molles et dures, laits frappés, beignes, gâteaux, gaufres, desserts, pâte à biscuit, options végétaliennes et breuvages. La FAQ confirme livraison par ses canaux et plateformes partenaires, personnalisation base/enrobage/garnitures, alternatives végétaliennes/sans lactose, service traiteur et ramassage planifié à une heure choisie.

### État public BMBD comparé

- [Accueil BMBD](https://bmbd.ca/) : instantané du lecteur web indiqué « Crawled: today »; 193 articles annoncés, NDG sélectionné, deux emplacements listés, commande directe et Uber Eats. La page précise que les récompenses sont en préparation et qu'aucun point n'est comptabilisé; l'achat web de cartes-cadeaux n'est pas disponible.
- [Menu BMBD](https://bmbd.ca/menu) : instantané indiqué « Crawled: 2 days ago »; 17 catégories et 195 produits. Desserts et breuvages apparaissent juste après les choix populaires dans le menu complet.
- Sur l'accueil, les catégories salées précèdent encore les desserts et breuvages. Le parcours public `/order` n'a pas pu être lu par le lecteur web; la page hébergée Clover ne révèle que son enveloppe JavaScript, sans valider le panier ou la commande.
- Ces observations sont des instantanés de contenu public, pas une preuve HTTP horodatée, de disponibilité Clover, de paiement, ni du SHA servi.

### Fonctionnalités utiles à considérer — sans inventer de données

1. Rendre les desserts et breuvages plus visibles depuis l'accueil, sans déplacer les catégories avant validation de Matt puisqu'il s'agit d'un changement visuel sur le site vivant.
2. Étudier un parcours de personnalisation dessert (base, options, suppléments) seulement à partir des groupes de modificateurs réellement présents dans Clover et confirmés par le marchand.
3. Ajouter des filtres ou badges végétarien/végétalien/sans lactose et les informations nutritionnelles uniquement après réception d'une matrice ingrédients/allergènes validée. Ne jamais déduire ces attributs du seul nom d'un produit.
4. Ne pas annoncer un programme de fidélité actif ou des cartes-cadeaux achetables avant que le registre de points, les règles, les conditions et le paiement soient opérationnels et vérifiés.
5. Préparer un parcours traiteur dédié seulement après validation par le propriétaire des offres, prix, capacités et conditions; le concurrent en fait un point de conversion visible.
6. Vérifier le choix d'une heure de ramassage seulement après que le parcours Clover réel soit accessible et confirme cette capacité.

**Priorité recommandée :** visibilité des desserts + personnalisation appuyée sur Clover, puis informations nutritionnelles vérifiées; fidélité, cartes-cadeaux et traiteur restent des chantiers séparés qui exigent des prérequis commerciaux/légaux.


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

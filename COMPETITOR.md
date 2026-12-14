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

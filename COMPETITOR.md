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


## Benchmark direct actualisé — 13 décembre 2026, 23 h 14 HNE

Sources officielles consultées en lecture publique :
- [La Diperie — menu français](https://ladiperie.com/fr/menu/) et [site français](https://ladiperie.com/fr/).
- [Benny & Co. — FAQ française](https://www.benny-co.com/faq/), [FAQ anglaise](https://www.benny-co.com/en/faq/) et [commande en ligne](https://www.benny-co.com/en/order/).
- [BMBD — menu](https://bmbd.ca/menu), [commande](https://bmbd.ca/order) et [emplacements](https://bmbd.ca/locations).

### Ce que les concurrents font concrètement

**La Diperie — concurrent dessert direct**
- Le menu guide le client en trois décisions : choisir le délice, choisir le « DIP », puis choisir la garniture. Il décline la personnalisation sur crème glacée, Razzle, sundae, lait frappé, biscuits, beignes, gâteaux, cheesecake, gaufres et crêpes.
- La page présente des prix d'appel et des suppléments explicites (ex. DIP/garniture), des choix de saveurs et des options végétaliennes/sans lactose annoncées par l'enseigne.
- La FAQ annonce le ramassage à une heure planifiée; un formulaire traiteur collecte le type d'événement, invités, budget, date, heure et préférences.
- Le programme de fidélité et ses conditions sont publiés séparément. Ces fonctions reposent sur leurs systèmes et conditions propres; ne pas supposer que BMBD peut les reproduire sans backend et règles approuvées.

**Benny & Co. — concurrent poulet / restauration rapide**
- La FAQ renvoie vers un localisateur de succursales et des informations de services/heures.
- Le client peut distinguer les menus et prix comptoir/livraison; l'adresse est utilisée pour déterminer si la livraison est disponible.
- Les ingrédients, valeurs nutritives et allergènes sont consultables par article; la FAQ décrit aussi les limites de contamination croisée et conseille de contacter la succursale pour les cas particuliers.
- Les cartes-cadeaux sont vendues en ligne et en succursale. Le parcours de commande présente des catégories, prix et choix de type de commande.

### BMBD — état constaté et décisions applicables

- Le menu public BMBD montre 17 catégories et 196 produits; le parcours `/order` place déjà Desserts en premier et affiche 16 articles. **Cette amélioration concurrentielle est déjà en place** : ne pas créer un doublon ni déplacer visuellement la page d'accueil sans approbation par item.
- Les produits « Gâteau entier — au choix » et « Cheesecake entier — au choix » affichent respectivement huit et quatre saveurs dans leur description. Le dernier runner public #378 a trouvé ces deux IDs une fois chacun dans le catalogue mobile, mais `modifierGroups=0` pour chacun; le feed Clover public restait HTTP 503. Cela ne prouve pas l'absence d'options dans la caisse du marchand, mais ne prouve pas non plus que le client peut choisir la saveur en ligne.
- Le total catalogue reste à rapprocher : 193 articles disponibles dans le flux mobile, 196 produits affichés sur `/menu` (dont trois offres téléphone), snapshot Clover de référence à 198 entrées avec deux IDs retirés/indisponibles. Ne pas modifier les produits/prix pour faire correspondre les nombres.
- La page `/locations` indique 11 h–23 h pour NDG et Saint-Léonard. C'est conforme au fichier maître d'entreprise : BMBD NDG est à 11 h–23 h; **seul PPP NDG** bénéficie de l'exception 16 h–3 h. La note de phase 5 qui avait proposé de corriger BMBD NDG à 16 h–3 h était une mauvaise interprétation et est annulée. Le code et le test actuels sont déjà corrects; aucune PR de correction d'heures n'est nécessaire.

### Améliorations à appliquer dans l'ordre sûr

1. **Variantes dessert reliées à Clover** : après rétablissement du feed items/categories/modifier_groups à HTTP 200, faire confirmer par le marchand les huit saveurs de gâteau et quatre de cheesecake, leurs IDs, prix, disponibilité et routage cuisine. Créer/afficher des choix seulement si le marchand les confirme et les configure réellement dans Clover. Ne pas simuler un modificateur côté site.
2. **Détails ingrédients/allergènes/nutrition** : préparer une fiche par article à partir d'une matrice validée par le propriétaire/merchant; afficher les avertissements de contamination croisée approuvés. Aucun filtre végétarien, végane, sans lactose, sans gluten ou allergène ne doit être déduit du nom d'un produit.
3. **Disponibilité livraison et prix par canal** : conserver le choix de succursale et vérifier le rayon/adresse ainsi que les prix comptoir, ramassage et livraison depuis la source marchande. Ne pas copier les règles de Benny & Co. ni afficher un tarif non confirmé.
4. **Fidélité et cartes-cadeaux** : uniquement après backend de solde/points, règles, conditions FR/EN, gestion des consentements, remboursement et paiement vérifiés.
5. **Traiteur et ramassage planifié** : préparer seulement après approbation des offres, prix, capacité de production, calendrier, traitement des renseignements personnels et conditions légales.

### Verdict concurrentiel

BMBD se différencie par son menu multi-cuisine (17 catégories), deux succursales et son parcours de commande où les desserts sont déjà mis en avant. La Diperie est la référence d'expérience dessert personnalisable; Benny & Co. est la référence de transparence produit, de succursale et de prix par canal. Les améliorations qui renforcent BMBD sans dénaturer sa proposition sont les variantes dessert réellement liées à Clover et les informations produits vérifiées. Elles restent bloquées par le feed Clover HTTP 503 et les validations marchandes. Aucun changement de menu, prix, allergène, visuel, fidélité, carte-cadeau ou traiteur n'a été effectué dans ce benchmark.



## Recontrôle officiel — 13 décembre 2026, 23 h 28 HNE

Source concurrente : [La Diperie — menu officiel](https://ladiperie.com/menu/). Le parcours public demande de choisir le produit, le trempage « DIP » et la garniture; le menu couvre glaces molles/dures, sorbets, Razzle, sundae, milkshakes, sandwichs glacés, donuts, gâteaux, cheesecakes, cookies, gaufres/crêpes, vegan pops et boissons. Le site expose aussi commande en ligne, fidélité, cartes-cadeaux et traiteur; le ramassage peut être planifié.

BMBD garde un avantage distinct : 17 catégories multi-cuisine, deux succursales et 16 articles dans la section Desserts placée en premier dans /order. Les améliorations à retenir sont les variantes de desserts réellement définies dans Clover et la transparence produit validée. La sonde #379 indique que les deux produits gâteau entier ont zéro groupe dans la projection publique, tandis que le feed Clover reste HTTP 503; aucune saveur ou modificateur ne doit être inventé. Ne pas activer fidélité, cartes-cadeaux, vegan, nutrition, allergènes ou traiteur sans backend, données marchandes et conditions approuvées.


## Recontrôle officiel — 14 décembre 2026

Source officielle relue : [La Diperie — menu français](https://ladiperie.com/fr/menu/), page publique consultée le 14 décembre 2026.

- La proposition dessert est structurée autour de trois choix explicites : le délice de base, le trempage « DIP » et les garnitures.
- Le menu officiel présente crème molle, crème glacée dure et sorbet, Softly, Razzle, sundae/coupes, laits frappés, sandwichs glacés, beignes, pâte à biscuit, gâteaux glacés, gâteaux décadents, cheesecakes, biscuits, gaufres/crêpes/fondant, pops véganes et boissons.
- La navigation officielle expose aussi commande en ligne, cartes-cadeaux, programme de loyauté, succursales, traiteur et informations nutritionnelles. La page décrit le ramassage planifiable et les options de livraison via partenaires.
- Les prix affichés sur cette page sont des prix de référence de chaîne et peuvent varier selon les succursales; ne pas les reprendre comme prix BMBD.

### BMBD — observation publique du 14 décembre

- Accueil public : 193 articles annoncés; restauration multi-cuisine.
- Menu public : 17 catégories / 196 entrées.
- Parcours /order : 16 desserts présentés en premier, avec deux formats entiers affichés.
- Rewards et achat en ligne de cartes-cadeaux BMBD restent explicitement indisponibles dans le contenu public.
- Cette lecture de contenu ne prouve pas que Clover est joignable, que le checkout fonctionne ou qu'une commande peut être soumise. Le dernier GET technique documenté dans le journal BMBD indiquait Clover HTTP 503, checkout mobile désactivé et /terms HTTP 404.

### Décision concurrentielle sans dénaturation

BMBD se différencie par un menu multi-cuisine et un parcours repas complet; La Diperie domine l'expérience de dessert personnalisable et l'écosystème dessert dédié. L'amélioration sûre est de rendre les desserts BMBD configurables uniquement à partir de groupes/modificateurs réellement présents et confirmés dans Clover, puis d'afficher les choix de façon claire sur mobile. Les gâteaux entiers du snapshot maître ont actuellement des listes de groupes modificateurs vides : leurs saveurs mentionnées dans les descriptions ne doivent pas être présentées comme choix interactifs tant que le marchand ne les a pas configurées et confirmées. Ne pas copier les prix, allégations nutritionnelles, options véganes, programme de fidélité ou conditions du concurrent.

Sources : https://ladiperie.com/fr/menu/ ; https://ladiperie.com/fr/cartes-cadeaux/ ; https://ladiperie.com/fr/traiteur-formulaire/ ; BMBD https://bmbd.ca/ , https://bmbd.ca/menu , https://bmbd.ca/order .

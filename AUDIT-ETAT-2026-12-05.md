# BMBD.CA — AUDIT D'ÉTAT / FICHE DE MARQUE
Date du contrôle : 2026-12-05, heure de Montréal
Agent : Taktak
Périmètre : vérification documentaire et publique seulement. Aucun développement, déploiement, achat, abonnement, envoi externe, modification de compte, de DNS ou de plateforme effectué.

## 1. AVANT — sources consultées
- Dépôt GitHub `takatakca/BMBD.CA`, branche `main`, README.md et COMPANY-INFORMATION.md.
- Issues : #1 et son statut final.
- PR : #2, branche `taktak/site-bmbd-ca`, description, liste de fichiers, notes et blocages.
- Commit principal de main : `1b8a5b31e1553c24ccee56ed25a4d00dce985231` (2026-10-31).
- Drive : `ETAT-DU-TERRAIN.md`, notepads BMBD (Business Profile, Business Manager, Search Console, Hébergement) et calendrier `bmbd.md`.
- Sources publiques : bmbd.ca, fiche BMBD de pppmtl.com et fiche BMBD de on2go.ca.

## 2. PENDANT — état vérifié

### Dépôt et travaux existants
- `main` contient le README, COMPANY-INFORMATION v3 et le présent audit. Dernier commit de données/code avant ce rapport : `1b8a5b31e1553c24ccee56ed25a4d00dce985231` (2026-10-31). Le commit documentaire d'audit a ensuite été ajouté sur `main` : `7122a568eef8f8421a4f6a85fc817803b4015cdd` (2026-12-05); il ne modifie aucun code applicatif.
- Issue #1 « Build the brand website — brief » : fermée le 2026-11-29, motif `not_planned`.
- PR #2 « Site statique bmbd.ca : menu v3, commander, alerte fraude (non déployé) » : ouverte, brouillon, non fusionnée; branche `taktak/site-bmbd-ca`, 1 commit `cd5f99181a00e4d9e051808c5bb855bbd2dbb7e8`.
- La PR contient quatre pages statiques, un menu annoncé de 198 produits, les outils d'import et de génération, `BLOCKERS.md` et `NOTES.md`. Ces éléments existent dans la branche, pas dans main.
- Aucune exécution GitHub Actions n'a été retournée pour le commit de tête de la PR. Le build et le fonctionnement du site ne sont donc pas attestés par une CI dans ce contrôle.
- La réponse détaillée de fetch PR a exposé un champ `merge_commit_sha` non nul alors que l'état et la recherche PR indiquent `open`, `merged=false`, sans `merged_at`. L'état ouvert/non fusionné, confirmé par la recherche PR, est retenu; l'incohérence du champ est signalée comme anomalie de métadonnées.

### Fiche de marque — données de référence
- Marque : BMBD — Crémière Bin Molle Bin Dure (aussi affichée « Bin Molle & Bin Dure »).
- Domaine : bmbd.ca.
- Courriel : bmbd.ca@gmail.com.
- Téléphone du groupe utilisé pour BMBD : +1 450-999-4999.
- Nom public du groupe : Groupe TAKATAK.
- Entité légale pour les mentions légales : Quadro Holdings Ltée, NEQ 1176760537.
- Saint-Léonard : 5839 rue Jean-Talon E, Montréal QC H1S 1M4.
- NDG : 6280 av. Somerled, Montréal QC H3X 2B6.
- Hochelaga : 3583 rue Sainte-Catherine E. Le code postal diverge selon les documents : H1W 3E4 dans README/issue; H1W 2E6 dans COMPANY-INFORMATION et sur la fiche publique pppmtl.com.
- BMBD est la franchise no 6 sur 18 dans le fichier maître de Groupe TAKATAK. Le projet est à traiter comme fiche de marque dormante; la technologie commune des restaurants reste hors périmètre BMBD et est suivie dans pppmtl, foodhubca et on2goca.

### Présence publique constatée
- `https://bmbd.ca/` répond avec une page d'attente : « Notre nouveau site arrive bientôt », et un lien vers ON2GO pour menu/commande. Le site statique de la PR #2 n'est pas celui actuellement présenté sur le domaine.
- La fiche publique `pppmtl.com/marques/bmbd` affiche les emplacements NDG, Saint-Léonard et Hochelaga, le téléphone +1 450-999-4999, des liens Clover et Uber Eats, ainsi que des heures distinctes : NDG 16 h–3 h; Saint-Léonard 11 h–23 h; Hochelaga « appeler pour les heures ».
- La fiche ON2GO affiche NDG 16 h 30–3 h 15 et Saint-Léonard 9 h–23 h. Elle propose Clover et Uber Eats et précise que les horaires et prix sont un instantané à confirmer.
- Les deux fiches publiques ne concordent donc pas sur les heures. Le site de groupe pppmtl correspond aux heures générales documentées dans le fichier maître pour Saint-Léonard et à la plage NDG du dossier de blocages, tandis qu'ON2GO affiche des plages différentes.
- Une ancienne fiche Cylex apparaît toujours avec l'adresse historique 6241 boulevard Léger et le téléphone erroné 450-999-3999. Ne pas utiliser ces données comme coordonnées actuelles.

### Comptes / plateformes — état des notes Drive (non revalidé par connexion)
- Google Business Profile : notes d'octobre indiquent une fiche BMBD NDG vérifiée (ID 04426008460417126864); aucun profil BMBD au 5839 à cette date. La présence live de la fiche et les photos n'ont pas été revalidées dans le compte.
- Google Merchant Center : note d'octobre indique un compte BMBD ID 5882817629, créé, audit en cours; statut actuel non revalidé.
- Search Console : note d'octobre indique la vérification du domaine en attente d'un TXT DNS; statut actuel non revalidé.
- GA4 : note de terrain mentionne un compte BMBD 335427331, mais ne fournit pas un identifiant de mesure; propriété et collecte actuelles non vérifiées.
- Meta : notes historiques décrivent des Pages BMBD Montréal/Hochelaga et une Page sœur NDG; vérification du domaine et état des accès non revalidés.
- Hébergement : note historique Mochahost; site nouveau toujours en page d'attente publique. Aucun contrôle de compte d'hébergement effectué.
- Uber Eats : fiches publiques sont visibles pour NDG et Saint-Léonard, mais la disponibilité de commande en temps réel n'a pas été testée.
- DoorDash : BLOCKERS.md de la PR rapporte des magasins inactifs ou activations incomplètes; aucune session DoorDash ouverte ni validation actuelle.

## 3. APRÈS — conclusions et écarts
1. La fiche de marque n'est pas entièrement à jour ni cohérente entre les sources.
2. Le site bmbd.ca est une page d'attente; le site statique de la PR #2 n'est ni fusionné ni publié.
3. Les heures publiques diffèrent entre pppmtl.com, ON2GO, le fichier maître et les notes historiques. Ne pas modifier les heures sans décision du propriétaire.
4. Hochelaga est encore affiché publiquement sur pppmtl.com, mais son statut opérationnel est incertain dans les documents internes. Le code postal est contradictoire.
5. L'ancienne fiche Cylex contient des coordonnées historiques erronées à corriger lors d'une campagne de mise à jour autorisée.
6. Les statuts de comptes Google, Meta, Merchant Center, Search Console, GA4, Mochahost, Uber Eats et DoorDash restent historiques tant qu'ils ne sont pas revalidés directement dans leurs comptes.
7. La branche PR #2 contient des éléments de site qui ne sont pas dans main. Aucun déploiement, aucune fusion et aucune CI verte ne sont attestés.

## 4. Blocages à conserver — aucune action prise
- Arbitrage propriétaire des heures NDG et Saint-Léonard, après comparaison des fiches officielles.
- Confirmer si Hochelaga doit être présenté comme emplacement actif, en pause ou fermé; confirmer le code postal exact.
- Confirmer si la fiche Cylex doit être corrigée et par qui.
- Valider les liens de commande et les statuts des magasins Uber Eats/DoorDash directement dans les comptes.
- Revalider les comptes Google/Meta/Analytics et les paramètres DNS sans toucher aux clés ni aux accès existants.
- PR #2 : revue propriétaire et décision de son sort. Aucun merge n'a été effectué.
- Hébergement : l'ancien ticket Contabo 16240531435 est cité dans la PR comme blocage; son état actuel n'a pas été vérifié.

## 5. Garde-fous respectés
Aucun achat ni abonnement. Aucun message externe ni publication. Aucun déploiement. Aucun changement DNS. Aucun secret consulté ou copié. Aucun changement de clé Stripe. Aucun MongoDB. Aucun développement. La technologie partagée des restaurants n'a pas été modifiée.

Signé : Taktak — 2026-12-05

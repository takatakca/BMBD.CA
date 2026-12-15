# BMBD LIVE — audit public, sécurité, SEO, accessibilité et performance (angle B)

**Date de contrôle :** 14 décembre 2026 (HNE)  
**Portée :** BMBD seulement — site public, routes et liens, SEO, sécurité applicative, accessibilité, performance et cohérence mobile/contenu.  
**Mode :** lecture seule pour le site et la production. Seules les notes GitHub de continuité sont mises à jour par ce rapport. Aucun changement de code applicatif, de configuration de production ou de Coolify.

## État retrouvé et séparation angle A / angle B

- Dépôt : `takatakca/BMBD.CA`; branche par défaut : `main`.
- SHA de code `main` au départ du contrôle : `187046c6c61ef1856f1e21f04b423d5f8f4ef0e0` (commit 14 décembre 2026, 08:27 HNE).
- CI main #612 / run `49297102635` : **SUCCESS, 2/2 jobs**.
- Déploiement main #552 / run `49297518670` : **FAILURE**. Le garde-fou d'identifiants a arrêté les étapes de synchronisation/queue Coolify. Ligne exacte du journal : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.`
- Le contrôle GET public dans ce run a ensuite observé `https://bmbd.ca/healthz` avec `status=ok`, service `bmbd`, mais le commit servi était `2d547be0f50e200a4da926d0d208ee5696ef772a`, au lieu de `187046c6c61ef1856f1e21f04b423d5f8f4ef0e0`. Ligne exacte : `bmbd.ca never served verified SHA 187046c6c61ef1856f1e21f04b423d5f8f4ef0e0; last health={'status': 'ok', 'service': 'bmbd', 'commit': '2d547be0f50e200a4da926d0d208ee5696ef772a'}`.
- Le journal de #552 échoue avant la vérification suivante des autres domaines; il ne prouve donc pas le SHA courant sur www. Les anciennes notes Cycle 8 décrivaient un contrôle précédent où apex et www servaient tous deux le SHA `2d547be0…`; c'est un constat historique, pas une nouvelle preuve sur www.
- La recherche littérale dans les notes pour `slot 5/15` et `angle A` n'a pas trouvé de checkpoint explicite correspondant. La portée de l'angle A a été récupérée des PR ouvertes : [#73 — métadonnées/titres mobiles](https://github.com/takatakca/BMBD.CA/pull/73), [#74 — utilisabilité/accessibilité mobile](https://github.com/takatakca/BMBD.CA/pull/74) et [#75 — sonde GET exacte du SHA](https://github.com/takatakca/BMBD.CA/pull/75). Ces trois PR sont Draft/open et non mergeables au moment du contrôle. Aucun de leurs changements n'est reproduit ni modifié ici. Les anciens #62/#66/#68/#69/#71/#72 ont été présentés dans le contexte des PR récentes comme historiques/supersédés.
- Google Drive : plugin `google-drive`, état exact `DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`. Lecture, écriture et read-back Drive non disponibles; aucune synchronisation n'est revendiquée.

## Dix cycles de vérification indépendants (lecture seule)

### Cycle 1 — reprise et baseline GitHub
Notes relues avant l'audit : `HANDOFF.md`, `STATUS.md`, `TASK-QUEUE.md`, `WORKLOG.md`, `NOTES.md`, `BLOCKERS.md`, ainsi que `LIVE-VERIFICATION-2026-12-10.md`, `README.md` et `AUDIT-ETAT-2026-12-05.md`. L'ancien checkpoint documenté s'arrêtait au Cycle 8; il n'incluait pas le nouveau SHA `187046c6…` ni l'angle B du présent rapport. `main` est non protégé au sens du champ GitHub `protected=false`; c'est une observation du dépôt, pas une demande de changement de branche.

**Résultat :** CI source verte, déploiement bloqué, production non certifiée au SHA actuel. L'état des secrets n'a pas été interrogé ni leur valeur lue.

### Cycle 2 — routes publiques et contenu rendu
Pages lues depuis le domaine canonique :
- [Accueil](https://bmbd.ca/) — H1 « Envie de BMBD? », contenu français « Poulet · pizza · poutine », 193 articles; NDG et contact visibles.
- [Menu](https://bmbd.ca/menu) — 17 catégories, 196 produits; H1 français.
- [Commande](https://bmbd.ca/order) — 17 catégories, première catégorie Desserts à 16 articles; alternatives téléphoniques et coordonnées NDG visibles.
- [Offres](https://bmbd.ca/offers) — trois offres à emporter par téléphone, prix avant taxes, appel et confirmation du lieu de ramassage.
- [Emplacements](https://bmbd.ca/locations) — NDG, 6280 Av. Somerled, et Saint-Léonard, 5839 Rue Jean-Talon E; le site affiche 11 h–23 h chaque jour pour les deux.
- [À propos](https://bmbd.ca/about), [Contact](https://bmbd.ca/contact), [FAQ](https://bmbd.ca/faq), [Récompenses](https://bmbd.ca/rewards), [Cartes-cadeaux](https://bmbd.ca/gift-cards), [Aide](https://bmbd.ca/help), [Confidentialité](https://bmbd.ca/privacy.html) lus.
  
**Limite :** le lecteur public a rendu le contenu HTML, mais n'a pas fourni de code HTTP fiable pour la plupart de ces pages. « Page lue » ne doit pas être reformulé en « HTTP 200 vérifié ». Les pages `/robots.txt`, `/sitemap.xml`, `/healthz`, `/api/public/clover-menu`, `/terms`, `/data-deletion.html`, la variante www et certains chemins de succursale n'ont pas été accessibles à ce lecteur. Une erreur du lecteur ne prouve ni 404 ni indisponibilité du site.

### Cycle 3 — navigation et destinations de commande
- Le lien « BMBD Direct » du pied de page et les CTA directs aboutissent à [`/order`](https://bmbd.ca/order), pas à une page externe.
- Le lien [Uber Eats](https://www.ubereats.com/ca-fr/store/bin-molle-%26-bin-dure-ndg/PKSawftMVi2wZgOJh18k6w) de la page d'accueil a été ouvert en lecture seule. La fiche publique Uber Eats lue indiquait « Livraison non disponible », affichait 16 h 30–03 h 15 et présentait le code postal H4B 2V5; le site BMBD indique pour NDG H3X 2B6 et 11 h–23 h. Disponibilité, heures et adresse divergentes à faire confirmer avec le fournisseur/gestionnaire; une disponibilité dynamique selon l'adresse ou le mode peut expliquer une partie de l'écart. Aucun panier, commande ou paiement n'a été créé.
- Le CTA « Support commande » de l'accueil ouvre [`/support`](https://bmbd.ca/support), dont la page BMBD française a été lue. Le chemin avec barre oblique finale [`/support/`](https://bmbd.ca/support/) a retourné au lecteur un document ancien daté d'environ 1,2 an, identifié PPPMTL et situé au 6241 boul. Léger. Comme ce résultat est manifestement ancien et que le clic actuel ouvre `/support`, il est classé **anomalie de cache/alias possible**, pas preuve que le visiteur courant reçoit encore le mauvais site. Vérifier redirection et canonicalisation de la variante avec slash par un vrai GET/HEAD avant toute modification.
- [Centre d'aide](https://bmbd.ca/help) est un chemin distinct; le résultat de lecture plus ancien (trois jours) était en anglais.

### Cycle 4 — canonical, robots et sitemap (preuve source)
Fichiers main consultés :
- `src/lib/brand/current.ts` SHA `456a772cbf2f913bffe5a06b1926985f95b422c2` : l'origine canonique découle du host de requête; le code passe par `canonicalOriginForHost`.
- `src/config/brands.ts` SHA `c4280a66245ca61b77cd21d91f7bfab82d5bb28d` : les alias `www.` et `preview.` sont normalisés pour les domaines allowlistés; un Host arbitraire n'est pas repris comme origine.
- `src/config/site.ts` SHA `44ca8898d0102c04afa70996107c325a4ff5b779` : `canonicalUrl(path)` génère une URL absolue à partir de `currentOrigin()`.
- `src/routes/robots[.]txt.ts` SHA `e8cd4ef9a44e496029f5e379d82ea9c812c3a19e` : source prévue `Allow: /`, exclusions `/dev/`, `/account`, `/admin`, et directive Sitemap calculée; les previews sont bloquées intégralement.
- `src/routes/sitemap[.]xml.ts` SHA `a547eff847a7e561ae3e93a756f1fff8ab9a29ce` : la liste franchise inclut accueil, marques, menu, order, about, locations ouvertes, contact, privacy et gift-cards. Elle n'inclut pas actuellement les pages publiques `/offers`, `/rewards`, `/faq` et `/help`. C'est une lacune candidate à arbitrer selon l'intention d'indexation; ne pas ajouter automatiquement les pages privées/transactionnelles.
  
**Non vérifié en production :** contenu réellement servi de `robots.txt`/sitemap, tags canonical générés sur le HTML, redirection effective www→apex et variante slash. Le lecteur public n'a pas ouvert les fichiers texte/XML.

### Cycle 5 — métadonnées et SEO on-page
Titres publics lus : accueil « Bin Molle & Bin Dure : desserts à NDG, ouvert jusqu’à 23 h »; `/menu` « Full menu | Bin Molle & Bin Dure Montréal »; `/order` « Order online | Bin Molle & Bin Dure — Pickup & Delivery »; `/rewards` « BMBD Rewards | Bin Molle & Bin Dure »; `/gift-cards` « BMBD Gift Cards | Notre-Dame-de-Grâce, Montréal »; `/about` « Our Story | Bin Molle & Bin Dure »; `/contact` « Contact | Bin Molle & Bin Dure ». Ces routes ont un contenu visible majoritairement français dans l'état de lecture; plusieurs titres restent donc anglais.
- `src/routes/menu.tsx` utilise `menuPageTitles`; `src/lib/brand/menu-seo.ts` SHA `924d60fb45fcc1b8a0f5c73dbce24a895f4fb566` retourne « Full menu » pour BMBD.
- `src/routes/order.tsx` SHA `bf4609fb1096bfdb7cc36756af5c9462a8389cc1` définit titres et description anglaise et canonical `/order`.
- `src/routes/rewards.tsx` SHA `adc1c6fcfc0754997dae6936c4007f8892e5e9b2` définit titre et description anglaise; `src/routes/gift-cards.tsx` SHA `c03dce2069095e1c4410ab44ff606376c416cd54` a également un titre/description anglais.
- La racine publie le SEO par marque et un JSON-LD source; `/checkout` définit `robots: noindex` et le code rend une page d'indisponibilité checkout lorsque le panier intégré n'est pas autorisé.
  
**Séparation A :** PR #73 couvre déjà les titres/métadonnées mobiles de `/`, `/menu`, `/order` et `/checkout`; ne pas la dupliquer. Le résiduel `/rewards`, `/gift-cards`, `/about`, `/contact` relève du backlog B après revue des libellés et de la langue.
  
**Point de contenu :** l'accueil présente poulet/pizza/poutine alors que `/about` et la fiche de marque source décrivent surtout un comptoir à desserts. Décision éditoriale de marque à obtenir avant de modifier le positionnement, le schema ou les titres.

### Cycle 6 — sécurité HTTP et confidentialité
- `src/server.ts` SHA `43a7c1d4f3a4c1f930ff07eaafe3d772f5a4a40c` applique `applyHttpSecurityHeaders` à la réponse SSR et aux erreurs.
- `src/lib/security/http-response-headers.server.ts` SHA `1d2e13ddf2ffe61c1d7d6c3bcb7996028cde453f` définit `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, CSP limité à `frame-ancestors 'self'` (en préservant les politiques existantes), `Cache-Control: no-store` pour routes privées/API/méthodes non GET, cookies et erreurs, ainsi que `X-Robots-Tag: noindex, nofollow` pour les routes privées.
- `src/lib/security/__tests__/http-response-headers.test.ts` SHA `42e83d41d34c1c6eddd1071beb5f376e65afa4f1` vérifie les en-têtes ci-dessus dans les tests unitaires.
- Le helper applicatif ne définit pas HSTS ni `Permissions-Policy`; aucune occurrence HSTS/Permissions-Policy n'a été trouvée dans la recherche de code correspondante. Cela **ne prouve pas** leur absence sur la réponse finale : CDN/proxy peut les ajouter.
- La source de CSP ne définit que `frame-ancestors`; pas de politique script/style complète au niveau de ce helper. Le commentaire du code indique explicitement que ceci est une défense en profondeur, pas une preuve de la configuration CDN ni un test de pénétration.
- [Politique de confidentialité](https://bmbd.ca/privacy.html) lue, dernière mise à jour déclarée le 10 décembre 2026. Elle dit que Clover traite les cartes et décrit des fournisseurs/flux de données. Elle publie l'adresse 5837 rue Jean-Talon E pour l'entité légale; la page emplacements publie 5839 rue Jean-Talon E pour la succursale Saint-Léonard. Cela peut distinguer le siège de la succursale; demander confirmation juridique plutôt que corriger par supposition.
  
**Non vérifié :** en-têtes HTTP réels sur apex/www, HSTS edge, Permissions-Policy edge, versions TLS, CSP effectivement servie, exposition de cookies et comportement complet de chaque route. Le lecteur web n'expose pas les headers bruts.

### Cycle 7 — accessibilité (preuve source et limites)
Points positifs source :
- routes avec `main` et titre H1 explicite, navigation structurée;
- `src/components/layout/ppp-header.tsx` SHA `a41c4b9f1b1c41f9699229b2ecf49c3c3a8d0f06` : nom accessible pour le logo, champ recherche libellé, bouton menu mobile avec `aria-label` et `aria-expanded`;
- `src/components/menu/product-card.tsx` SHA `7357cb4d5fffdf4f3542e602339ef13b3e871f0c` : produit dans un bouton avec nom et contrôle Favoris séparé avec `aria-label`; pas de bouton imbriqué;
- `src/components/menu/menu-item-image.tsx` SHA `66d576ef2bc4aa35f8f9d8df06264ea3c8a40067` : `alt` transmis par article et taille de conteneur contrôlée;
- liens/boutons utilisent la classe `focus-ppp` dans les composants consultés.
  
Les PR #74/A traite déjà l'utilisabilité mobile (tailles de cibles, focus et navigation mobile selon son descriptif). Ne pas réécrire cette portée. Les anciens tests viewport du dossier de continuité étaient des tests automatisés sur 360×800 et 390×844; ce n'est pas un audit de lecteur d'écran ni une validation sur appareil réel.
  
**Non vérifié :** axe-core/WCAG, contraste mesuré, navigation clavier complète, VoiceOver/NVDA, zoom 200–400 %, formulaires, annonces d'erreur, focus après chaque dialogue et interaction tactile réelle. Demander une passe dédiée après la PR #74 et sans dupliquer ses corrections.

### Cycle 8 — performance
Le composant `MenuItemImage` utilise `loading="lazy"` par défaut, `decoding="async"`, et une paire `srcSet` 400w/1200w pour certains visuels hero; les images marquées priority deviennent eager/high fetch priority. Les boîtes d'image ont tailles contrôlées par variantes. Le CSS importe Anton et plusieurs graisses de Barlow; les transitions/animations et effets visuels sont présents.
  
**Non vérifié :** Lighthouse, CrUX, LCP/INP/CLS réels, poids transféré des images/fonts, cache/CDN, TTFB, test throttled mobile et budget de performance. Aucune métrique n'est inventée. L'optimisation source ci-dessus est un indice, pas une mesure.

### Cycle 9 — mobile et cohérence des contenus/données
- L'accueil indique 193 articles; le menu complet indique 196 produits. L'écart est de trois; la page offres montre également trois promotions téléphoniques. Le lien logique éventuel entre ces nombres n'a pas été prouvé : réconcilier la définition des compteurs (catalogue commandable vs offres/éléments éditoriaux).
- L'accueil dit que la commande directe comprend cueillette ou livraison et « menu complet, toutes les options »; la page `/order` montre les articles et une option d'appel, tandis que le code de `/checkout` indique un checkout indisponible lorsque le panier intégré n'est pas autorisé. Clarifier la promesse visible : commande complète en ligne ou catalogue + commande téléphone/plateforme. Aucun test de panier/checkout ni commande n'a été soumis.
- NDG sur le site : H3X 2B6 et 11 h–23 h; la page Uber Eats lue affiche H4B 2V5 et 16 h 30–03 h 15, et indique livraison non disponible. À confirmer avec le propriétaire de la fiche et l'équipe du restaurant.
- Adresse légale de confidentialité 5837 Jean-Talon E vs succursale Saint-Léonard 5839 Jean-Talon E : confirmer les rôles respectifs des adresses.
- Les cartes-cadeaux déclarent que l'achat/l'envoi en ligne ne sont pas actifs; aucun paiement n'est perçu depuis l'aperçu. Les récompenses disent explicitement qu'aucun point n'est actuellement accumulé/comptabilisé. Ces deux disclosures sont claires.
- Le résultat public crawler de `/support/` (slash final) semble ancien et concerne PPPMTL; le lien courant de l'accueil ouvre correctement `/support`. Revalider la redirection/canonicalisation.
  
**Limite mobile :** aucun appareil ou navigateur mobile réel contrôlé dans ce cycle; la voie A #74 détient déjà les corrections mobile ciblées.

### Cycle 10 — correctifs préparés, sans changement applicatif/prod
Priorité proposée :
1. **P0 — release gate existant :** pas de certification LIVE au SHA courant tant que le secret autorisé n'est pas provisionné par l'administrateur et que le contrôle GET exact-SHA apex/www n'est pas réussi. Ne pas contourner le garde-fou. C'est un blocage release hérité, pas une demande de secret à ce fil.
2. **P1 — commande et disponibilité :** faire confirmer par Matt/opérateur les canaux réellement actifs et la promesse d'achat en ligne; réconcilier page `/order`, checkout fail-closed et listing Uber Eats (heures, adresse, disponibilité). Pas de commande réelle.
3. **P1 — légal/NAP :** obtenir la validation autorisée des adresses et du texte de confidentialité/paiement Clover avant tout changement.
4. **P2 — sitemap :** décider quelles routes publiques éditoriales doivent être indexées; ajouter les routes justifiées comme `/offers`, `/rewards`, `/faq`, `/help` au sitemap si elles sont destinées à l'indexation. Garder compte/commandes/checkout privé hors sitemap.
5. **P2 — SEO résiduel :** titres/descriptions FR cohérents pour `/about`, `/contact`, `/rewards`, `/gift-cards` après revue des textes bilingues. #73 conserve la portée menu/order/checkout.
6. **P2 — positionnement :** harmoniser l'identité « comptoir à desserts » avec la présentation poulet/pizza/poutine uniquement après décision de marque; ne pas changer schema/categories sans Matt.
7. **P2 — sécurité edge :** lire les headers bruts apex/www via le chemin d'administration autorisé; confirmer HSTS/Permissions-Policy et politique CSP. Ne pas ajouter des directives au serveur sans validation provider/CDN.
8. **P3 — accessibilité :** audit WCAG/axe/lecteur d'écran/clavier/formulaires après #74; conserver son travail sans doublon.
9. **P3 — performance :** mesure réelle Lighthouse/CrUX et budgets mobile; optimiser uniquement sur métriques et régressions observées.

## Vérification finale et limites
Dernière relecture publique effectuée après la récupération des notes : accueil, menu, order, offers, locations, about, contact, FAQ, rewards, gift cards, help, support (clic depuis l'accueil), privacy, Uber Eats. Les fichiers de code et les PR citées ont été revérifiés sur le SHA de départ avant l'écriture de ce rapport.
  
Aucun code applicatif, migration, base de données, secret, Coolify, configuration DNS/CDN, service externe, commande ou paiement n'a été modifié. Aucune action d'envoi ou d'inscription n'a été réalisée. Aucun courriel n'a été envoyé.

**État : NON FINALISÉ / NO-GO pour une certification 100 % LIVE.** Le site a du contenu public lisible, mais le SHA courant n'est pas celui servi par l'endpoint de santé observé; l'accès Coolify est bloqué au garde-fou; les validations runtime des headers/canonical/robots/sitemap et les métriques de performance/accessibilité restent à obtenir.

## File de reprise — angle B
1. Réconcilier la disponibilité réelle BMBD Direct/commande en ligne et la fiche Uber Eats avec Matt/opérateur.
2. Faire confirmer adresses (légale et succursale), heures, postal et formulation de la politique.
3. Revalider `/support/` vs `/support` et `www` vs apex en GET/HEAD avec en-têtes/redirects observables.
4. Finaliser l'inventaire des routes indexables et le sitemap correspondant.
5. Revoir les titres/descriptions non couverts par la PR #73 et le positionnement éditorial.
6. Obtenir les headers bruts edge/CDN et les métriques réelles.
7. Faire l'audit WCAG complet après la portée A #74.
8. Effectuer un nouveau contrôle public exact-SHA uniquement après le chemin de release autorisé.

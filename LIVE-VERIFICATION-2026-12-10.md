# BMBD — vérification publique LIVE

Contrôle public : 10 décembre 2026, heure de Montréal.
Révision du code au début du contrôle : main c3bf4af5bd8da7462acb2f588cc010aaf43bfdd9; PR #12 (mapping Clover) en cours, head a25c9e8d7d0971377539c5efc93bb5c9dc15854d.

## Résultats

| URL | Résultat | Observation |
|---|---|---|
| https://bmbd.ca/ | Accessible | Titre HTML encore « Bin Molle & Bin Dure | Pizza, Chicken & Poutine in NDG ». H1 BMBD et deux adresses correctes, mais alt des photos « PPP », PPP Pizzeria dans la liste du groupe, footer PPP Direct. Le bouton principal de commande est Clover. |
| https://bmbd.ca/menu | Accessible | 17 catégories, 173 produits, H1 « The full PPP menu », ancienne carte poulet/pizza/poutine. |
| https://www.bmbd.ca/ | Non accessible au lecteur | Aucun contenu récupéré. |
| https://bmbd.ca/healthz | Non accessible au lecteur | Aucun contenu récupéré. |
| https://www.bmbd.ca/healthz | Non accessible au lecteur | Aucun contenu récupéré. |
| https://bmbd.ca/api/public/clover-menu | Non accessible au lecteur | Commentaire PR #10 rapporte HTTP 503. |
| Assets logo, /privacy.html, /data-deletion.html | Non récupérés | Aucun HTTP 200 vérifié depuis cette session. |

Références des lectures :
- https://bmbd.ca/
- https://bmbd.ca/menu

Curl direct depuis cet environnement a échoué par résolution DNS (« Could not resolve host ») pour bmbd.ca et www.bmbd.ca. Cela prouve une limite de ce point de contrôle, pas que les domaines sont hors ligne.

## Preuve externe complémentaire rapportée

Le commentaire concurrent PR #10 du 10 décembre rapporte que les deux domaines servaient encore SHA d4425854, que /healthz retournait d4425854, que le PNG du nouveau logo renvoyait 404, que /api/public/clover-menu renvoyait 503 et qu'un déploiement était en file avec une erreur de résolution coolify-redis :
https://github.com/takatakca/BMBD.CA/pull/10#issuecomment-7602657891

Ces observations sont attribuées au commentaire; aucun panneau Coolify n'est accessible dans cette session pour les reproduire.

## Comparaison code / site

Main contient src/routes/healthz.ts avec service=bmbd et src/routes/menu.tsx avec le titre « The full BMBD menu ». Le site public sert encore PPP / 173 produits. Les deux états ne correspondent pas.

## Acceptation LIVE obligatoire

1. bmbd.ca et www.bmbd.ca HTTPS 200, même application.
2. /healthz HTTP 200, status=ok, service=bmbd, SHA exact du commit réellement cloné.
3. /api/public/clover-menu HTTP 200 et JSON d'inventaire Clover à jour.
4. Accueil sans éléments de menu ou libellés PPP; /menu affiche 195 articles BMBD, 192 commandables Clover, trois promotions téléphone seulement.
5. Tous les assets du logo, favicon, apple-touch-icon, manifest PWA et OG répondent 200.
6. /privacy.html et /data-deletion.html servis avec le contenu FR/EN/ES à jour.
7. Adresses, heures, téléphone, liens de commande et rendu mobile vérifiés.
8. Parcours panier/checkout parcouru jusqu'à l'écran hébergé pré-paiement, puis arrêt avant toute soumission ou paiement.

**Verdict : NON CERTIFIÉ LIVE.** Aucun achat, paiement ou envoi de commande n'a été effectué.


## Retentative CD — arrêt avant déploiement (2026-12-10)
- Main SHA `8e3c31929ba248f1aed53be673cdda7d7a6fc236`, CI run #71 `48670409149`: completed/success.
- Deploy workflow run #1 `48670622404`: contrôleur SHA validé; step de vérification des credentials échoué car `BMBD_COOLIFY_API_TOKEN` et `COOLIFY_TOKEN` étaient absents/vides. Aucun appel API Coolify, aucune modification d'application/env, aucun POST de déploiement ou rebuild. Les étapes de vérification LIVE n'ont pas couru.
- Il faut qu'un administrateur crée le repository Actions secret `BMBD_COOLIFY_API_TOKEN`, token Coolify avec accès limité à l'application BMBD `td7hwku7bjyfq5gb82fotapc`; relancer le workflow après ajout. Ne jamais exposer le secret.
- Les vérifications publiques de la page/menu restent en échec de conformité (contenu PPP/173 produits); /healthz, API feed, logo et deux domaines non vérifiés. Production NON CERTIFIÉE LIVE.


## Contrôle public actualisé — 10 décembre 2026
- https://bmbd.ca/ : accessible via lecteur web, H1 « Bin Molle & Bin Dure Icy desserts, waffles and slush » et adresses NDG/Saint-Léonard; le titre HTML retourné reste « Bin Molle & Bin Dure | Pizza, Chicken & Poutine in NDG ». Le footer affiche BMBD Direct. La section des autres restaurants liste PPP Pizzeria, ce qui semble un lien de marque du groupe et doit être distingué d'un branding principal résiduel.
- https://bmbd.ca/menu : accessible, titre « Full menu | Bin Molle & Bin Dure Montréal », H1 « The full BMBD menu », 17 catégories et 195 produits. Les offres de ramassage téléphoniques sont présentes : Large 14 inch pizza 16,99 $, Family meal 40,99 $, Super family meal 59,99 $, appel (450) 999-4999. Elles sont présentées séparément sans CTA « Add »; les articles en ligne affichent leurs boutons Add.
- www.bmbd.ca/ et www.bmbd.ca/menu non accessibles au lecteur. /healthz sur les deux domaines, /api/public/clover-menu, /brand/bmbd-logo.png, /privacy.html et /data-deletion.html non accessibles au lecteur. Le curl local échoue « Could not resolve host » pour bmbd.ca et www.bmbd.ca.
- Ces limites empêchent de certifier TLS/alias www, SHA de production, santé API et disponibilité Clover. L'accueil conserve un titre SEO legacy; la production n'est pas 100% vérifiée.
- Le feed public 195 et la carte menu ne prouvent pas à eux seuls que le feed API Clover fonctionne, puisque cette URL est inaccessible.
- CD #3 / `48671193864` attempt 2 : SHA guard réussi; secret guard échoué, les deux secrets `BMBD_COOLIFY_API_TOKEN` et `COOLIFY_TOKEN` manquants. Aucune opération Coolify.
- Google Drive n'a pas pu être actualisé : connecteur Google Drive confirmé DISABLED_BY_ADMIN / NOT_AVAILABLE par Plugin Management. Les notes GitHub sont mises à jour.


## Vérification publique actualisée après PR #21/#22 — 10 décembre 2026
- https://bmbd.ca/ retourne HTTP lisible par le lecteur; H1 Bin Molle & Bin Dure desserts glacés/gaufres/slush, addresses Somerled + Jean-Talon E et téléphone (450) 999-4999; main order link Clover et secondaire Uber Eats. Le title HTML reste `Bin Molle & Bin Dure | Pizza, Chicken & Poutine in NDG`; extraction présente image alt PPP et footer `PPP Direct`. La section « Same kitchen, more restaurants » liste PPP Pizzeria comme enseigne du groupe (ne pas la confondre avec la marque principale).
- https://bmbd.ca/menu retourne « Full menu | Bin Molle & Bin Dure Montréal », H1 `The full BMBD menu`, `17 categories · 195 products`. Les trois offres téléphoniques sont séparées et sans bouton Add: Large 14" pizza 16,99 $, Family meal 40,99 $, Super family meal 59,99 $, call (450) 999-4999. Les 14" mappés aux ID Clover apparaissent avec Add.
- www root/menu, /healthz sur les deux domaines, /api/public/clover-menu, logo original, /privacy.html, /data-deletion.html : lecteur public inaccessible dans cette retentative. Le curl local DNS ne résout ni bmbd.ca ni www.bmbd.ca.
- CD run #8 `48673968053` pour SHA main `07b4a1e`: current-main SHA guard success, credential guard échoue explicitement car `BMBD_COOLIFY_API_TOKEN` et `COOLIFY_TOKEN` sont absents/vides. Étapes de synchronisation/deploy/public proof skipped. Pas de publication.
- CI main #78 `48673762520`: success 2/2, inclut le nouveau test offline deployment safeguards.
- LIVE non certifié : pas de health/SHA live, www, Clover feed ni pages/assets complets.

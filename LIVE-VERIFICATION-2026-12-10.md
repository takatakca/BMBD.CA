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

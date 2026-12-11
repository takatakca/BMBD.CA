# BMBD — preuves de résolution canonique ON2GO — 11 décembre 2026

## Source et portée

Instruction Matt consignée dans `docs/ON2GO-SOUS-DOMAINES-2026-12-11.md` : décision du **11 décembre 2026 à 01 h 31 HNE**, les noms de domaine de restaurants non renouvelés sont servis en sous-domaines `on2go.ca`. Liste explicite des **17 alias** dans `src/config/brands.ts` (`ON2GO_SUBDOMAIN_BRANDS`). Exceptions documentées : `cubafood.ca` reste sur son domaine; `bmbd.ca` et `www.bmbd.ca` restent actifs en plus de `bmbd.on2go.ca`. Ce correctif ne change **aucun DNS, propriété commerciale, domaine enregistré, lien Clover/Uber Eats/DoorDash ou compte marchand**.

Le problème antérieur provenait de `currentOrigin()` dans `src/lib/brand/current.ts` : `brandOrigin(getBrand(resolveBrandId(host)))` renvoyait le champ historique `brand.domain` même quand l'internaute avait demandé un alias ON2GO. Un `rel=canonical`, `og:url` ou sitemap de l'alias pouvait donc référencer l'ancien nom.

## Onze divergences résolues, preuve par correspondance du registre

| Hôte ON2GO approuvé | Marque (`id`) | Ancien `brand.domain` | Origine canonique proposée pour cet hôte |
| --- | --- | --- | --- |
| ppp.on2go.ca | ppp | pppmtl.com | https://ppp.on2go.ca |
| ooeuf.on2go.ca | ooeuf | ooeuf.ca | https://ooeuf.on2go.ca |
| pipita.on2go.ca | pipita | pipita.ca | https://pipita.on2go.ca |
| nutrishake.on2go.ca | nutrishake | nutrishake.ca | https://nutrishake.on2go.ca |
| bmbd.on2go.ca | bmbd | bmbd.ca | https://bmbd.on2go.ca |
| ocrepe.on2go.ca | ocrepe | ocrepe.ca | https://ocrepe.on2go.ca |
| viennoise.on2go.ca | viennoise | viennoise.ca | https://viennoise.on2go.ca |
| tacomontreal.on2go.ca | tacomontreal | tacomontreal.ca | https://tacomontreal.on2go.ca |
| inntime.on2go.ca | inntime | inntime.ca | https://inntime.on2go.ca |
| popoulet.on2go.ca | popoulet | popoulet.ca | https://popoulet.on2go.ca |
| bolon.on2go.ca | bolon | bolon.ca | https://bolon.on2go.ca |

Ces onze domaines ne sont pas modifiés dans `brand.domain` : un visiteur qui ouvre encore directement l'ancien domaine conserve sa propre origine. **Seul l'hôte ON2GO approuvé et effectivement visité prend sa propre origine HTTPS canonique.** Pour les quatre noms déjà historiques mais susceptibles de ne plus servir, aucun redirect DNS/hébergement n'est inventé.

## Six alias déjà cohérents (aucune divergence)

`dejeunermontreal.on2go.ca` (dejeuner), `pitalibanais.on2go.ca`, `mythosgo.on2go.ca`, `pizzaalgerie.on2go.ca`, `pouletexpress.on2go.ca` (pouletpoulet) et `placeafrique.on2go.ca` : `brand.domain` coïncidait déjà avec l'alias. Ils passent par le même résolveur, sans changement effectif d'origine.

## Correctif strictement sur la branche de la PR #31

1. `src/config/brands.ts` : fonction pure `canonicalOriginForHost(host)`, qui retourne `https://<alias>.on2go.ca` **uniquement** si l'hôte (ou `www.<alias>`) correspond exactement à une entrée allowlist `ON2GO_SUBDOMAIN_BRANDS`. Elle normalise casse/port, mais refuse tout hôte inventé ou injecté; pour les domaines directs elle garde `brandOrigin(getBrand(resolveBrandId(host)))`.
2. `src/lib/brand/current.ts` : `currentOrigin()` utilise ce résolveur après avoir préservé la logique des hôtes de prévisualisation. Les routes qui appellent `canonicalUrl()`, `/robots.txt` et `/sitemap.xml` obtiennent la bonne origine **par requête**, sans modification des liens marchands.
3. `src/routes/index.tsx` et `src/lib/brand/schema.ts` : le JSON-LD de la page d'accueil réutilise l'origine de la requête (WebSite/Restaurant/Menu); `brandJsonLd(brand)` sans deuxième argument conserve sa compatibilité et les URL des plateformes sont calculées **sans changement**.
4. `src/routes/around-the-web.tsx` : corrige le `CANONICAL` calculé au chargement du module (toujours BMBD hors contexte de requête) pour le recalculer dans la fonction de métadonnées.
5. `src/lib/brand/facts.ts` et `src/routes/llms[.]txt.ts` : les propres liens de pages de `llms.txt` utilisent l'origine visitée; ni la destination Clover ni les liens d'applications de livraison sont changés.

## Preuves de test (à mettre à jour sur la tête exacte CI)

`src/lib/brand/__tests__/canonical-on2go.test.ts` vérifie le rendu du résolveur sur **17/17 alias**, **11/11 divergences historiques** et les six déjà cohérentes, `www`/casse/port, maintien des domaines directs et `cubafood.ca`, refus des hôtes non approuvés et injectés, JSON-LD, liens propres `llms.txt` et absence de modification des plateformes. La compilation et la CI exacte de la branche doivent être relues avant toute conclusion.

**Limites non contournées :** les pages transversales `/marques/$brandId` et les listes du hub `llms.txt` peuvent citer `brandOrigin(brand)` comme liens vers la *marque référencée*; elles ne sont pas le `rel=canonical` de l'hôte consulté et leur migration globale mérite une vérification de l'arborescence des marques, sans changement arbitraire. Contrôle navigateur public des 17 hôtes et inspection des meta/JSON-LD/robots/sitemap **non certifiés LIVE**. Coolify, Clover, horaires/adresses, photo et Loi 25 restent bloqués aux validations du propriétaire.

**Périmètre sécurisé :** aucun merge ni déploiement; `main` inchangé; aucun URL marchand, compte, prix, abonnement, secret, commande ou paiement créé ou modifié. Aucune notification par courriel.

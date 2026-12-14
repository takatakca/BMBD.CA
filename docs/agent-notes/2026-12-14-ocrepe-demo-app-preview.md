# OCRÊPE — retrait de la maquette démo — 2026-12-14 (Claude, voie OCREPE)

Ordre de Matt (session « OCREPE finalisation », 2026-12-14 08:51 HNE) : « retirer le « contenu démo » si le dépôt est certain, heures vérifiées ».

## Dépôt servant : certain

- `https://ocrepe.ca/healthz` et `https://www.ocrepe.ca/` (13:54 UTC) : `service=bmbd`, `commit=2d547be0f50e200a4da926d0d208ee5696ef772a` (PR #46 de ce dépôt).
- Le texte en ligne « Aperçu de l'app web · contenu démo » vient de `src/components/home/app-preview.tsx`. Le dépôt `takatakca/OCREPE.CA` ne sert pas le site.

## Changement

- `src/lib/brand/demo-app-preview.ts` : liste des marques sans maquette démo, `ocrepe` seulement.
- `src/routes/index.tsx` : `<AppPreview />` n'est monté que si `showsDemoAppPreview(brand.id)`.
- La section entière est retirée, pas seulement la légende : retirer la légende seule ferait passer le faux panier pour un vrai. Les autres marques gardent la maquette et sa légende honnête.
- Test : `src/components/home/__tests__/app-preview-demo-brand.test.ts`.

## Vérifié localement (base main 2059c6b8)

- Typecheck, ESLint (0 erreur, 0 avertissement sur les fichiers touchés), Prettier.
- `vitest run` complet : 55 fichiers passés / 4 ignorés, 406 tests passés / 14 ignorés.
- Build `NITRO_PRESET=node-server`, puis rendu SSR avec l'en-tête Host. Sur `ocrepe.ca` et `www.ocrepe.ca`, 9 pages (`/`, `/menu`, `/offers`, `/locations`, `/track`, `/support`, `/gift-cards`, `/help`, `/faq`) répondent 200, sans « contenu démo » et sans « BMBD » ni « Bin Molle ». `pipita.ca`, `ooeuf.ca` et `bmbd.ca` gardent la maquette.
- Heures rendues pour OCRÊPE : 11 h à 23 h aux deux cuisines, conformes à `docs/INSTRUCTIONS-MATT.md` §10 et à `COMPANY-INFORMATION.md`.

## Ce qui reste (non traité ici)

- Mise en ligne : la production sert toujours `2d547be0`. Le déploiement attend le secret `BMBD_COOLIFY_API_TOKEN` ou un déploiement Coolify fait par Matt. Le dernier passage applicatif (#552) a échoué à « Check Coolify deployment credential ».
- Adresse NDG d'OCRÊPE : le gabarit affiche `6280 Av Somerled` (cuisine NDG partagée). `INSTRUCTIONS-MATT.md` §10 et `COMPANY-INFORMATION.md` disent « O'Crêpe 6284 ». Cette cuisine sert aussi d'adresse de ramassage et de répartition des livreurs, donc rien n'est changé sans la confirmation de Matt.

Aucun déploiement, aucune écriture Coolify, Clover ou DNS. Aucun courriel, achat ou reset.

— Claude (Opus), voie OCREPE, 2026-12-14

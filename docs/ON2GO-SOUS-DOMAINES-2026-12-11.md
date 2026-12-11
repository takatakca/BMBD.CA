# Sous-domaines on2go.ca — décision Matt 2026-12-11 01:31 EST — Taktak

Domaines resto non renouvelés (PPPMTL, OOeuf, etc.), franchises DoorDash en sous-domaines on2go.ca, clone pppmtl.com, français, même menu/prix/Clover, seul logo/nom change. Exception : cubafood.ca conservé, transfert OpenSRS avant 01/10/2027, pas de sous-domaine.

Correctif code : `resolveBrandId` reconnaît les 17 alias <marque>.on2go.ca (ppp, ooeuf, dejeunermontreal→dejeuner, pipita, pitalibanais, mythosgo→mythos, nutrishake, bmbd, ocrepe, viennoise, tacomontreal, inntime, pizzaalgerie, popoulet, pouletexpress→pouletpoulet, bolon, placeafrique), tests des 17. Sans ce correctif, les sous-domaines affichaient BMBD par défaut.

Suite : DNS cPanel 17 A → 209.145.49.63 (MX/SPF intacts), Coolify app bmbd fqdn 17 + bmbd.ca/www gardés, SOURCE_COMMIT = main du correctif, vérification chaque sous-domaine 200/FR/bon logo/menu/Clover/0 PPP hors ppp, nouveaux logos librairie ChatGPT.


## Browser audit 2026-12-11 03:50-03:56 EST (no purchase, no form submission, no reset email)

- 17/17 subdomains live in French with correct hero logo/name and full shared menu (192 items): ppp, ooeuf, dejeunermontreal, pipita, pitalibanais, mythosgo, nutrishake, bmbd, ocrepe, viennoise (Gâteau Montréal), tacomontreal, inntime, pizzaalgerie, popoulet, pouletexpress (Poulet Poulet), bolon, placeafrique. No PPP branding seen outside ppp.on2go.ca.
- FINALIZE (clone residue): lower sections on every subdomain still say BMBD (COMMANDEZ BMBD EN LIGNE, BMBD REWARDS, BMBD NDG location selector, footer, rewards/gift-card copy); document title flips to Bin Molle & Bin Dure after load on several brands; /order title says Bin Molle & Bin Dure NDG. Replace with the resolved brand everywhere, not only hero/title.
- FINALIZE (ordering): order buttons go to internal /order; no button is labelled Clover and Autres façons de commander shows only direct + UberEats (UberEats link appears to be the BMBD store on all brands). Confirm/point the Clover order button per brand and fix per-brand UberEats links.
- on2go.ca: live; /compte redirects to broken http://on2go.ca:8080/compte/ (No uri specified) - fix account/orders/favourites routing. directory.json generated 2026-12-11, 17 NDG / 16 Saint-Léonard kitchens.
- bmbd.ca: live FR; no login/signup; /orders says online ordering not yet open despite order buttons - align copy with Clover ordering.
- takatak.ca: live; /login email-code + Google, /register present. qmaps.ca: live; /auth client/pro login+signup. mimt.ca: live; app.mimt.ca/connexion SMS-code/passkey, defaults English. flexs.ca: live; /auth/login email+password/magic link, defaults English. alkao.ca: live, no events published; /ops organizer email+password, no signup/forgot visible. r2nette.ca: live; /account -> /login?returnTo=%2Faccount sign-in/sign-up, defaults English. cubafood.ca: live; login dialog email+password/Google/Apple + sign-up toggle.
- besoinavocat.ca/portail = 404; portal is portail.besoinavocat.ca (live, defaults English, email-code/Google/password sign-in, create-dashboard/lawyer signup). /professionnels/ lead form says subscriptions not yet activated. Redirect /portail to the portal subdomain and default portal to French.
- havanaresort.ca + www: unreachable, connection reset - check DNS/hosting/SSL.
- Language defaults to fix to French-first: portail.besoinavocat.ca, app.mimt.ca, flexs.ca, r2nette.ca.

# Sous-domaines on2go.ca — décision Matt 2026-12-11 01:31 EST — Taktak

Domaines resto non renouvelés (PPPMTL, OOeuf, etc.), franchises DoorDash en sous-domaines on2go.ca, clone pppmtl.com, français, même menu/prix/Clover, seul logo/nom change. Exception : cubafood.ca conservé, transfert OpenSRS avant 01/10/2027, pas de sous-domaine.

Correctif code : `resolveBrandId` reconnaît les 17 alias <marque>.on2go.ca (ppp, ooeuf, dejeunermontreal→dejeuner, pipita, pitalibanais, mythosgo→mythos, nutrishake, bmbd, ocrepe, viennoise, tacomontreal, inntime, pizzaalgerie, popoulet, pouletexpress→pouletpoulet, bolon, placeafrique), tests des 17. Sans ce correctif, les sous-domaines affichaient BMBD par défaut.

Suite : DNS cPanel 17 A → 209.145.49.63 (MX/SPF intacts), Coolify app bmbd fqdn 17 + bmbd.ca/www gardés, SOURCE_COMMIT = main du correctif, vérification chaque sous-domaine 200/FR/bon logo/menu/Clover/0 PPP hors ppp, nouveaux logos librairie ChatGPT.

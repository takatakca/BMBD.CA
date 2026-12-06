# BLOCKERS — site bmbd.ca (état 2026-12-05)

Chaque point est un blocage ou une décision qui appartient à Matt/Pierre. Rien n'a été déployé, acheté ni envoyé.

1. **Déploiement Coolify bloqué** — serveur d'hébergement à restaurer (ticket Contabo 16240531435, selon l'issue nº 1). Le site est construit ici seulement (`site/`). Aucune persistance de commandes n'est codée : si elle est requise, PostgreSQL sur Coolify seulement (MongoDB interdit, WordPress interdit).
2. **Heures NDG en conflit** — `COMPANY-INFORMATION.md` v3 (2026-10-31) : 11:00–23:00 pour BMBD à NDG. La fiche maître Drive (addendum 2026-11-05, règle « clone » de Pierre) : NDG = 16:00–3:00 pour toutes les marques, confirmé par Google Maps. La règle du dépôt dit STOP et demander à Matt. Le site affiche 11:00–23:00 en attendant (`data/site.json`, un seul champ à changer).
3. **Hochelaga (3583 Sainte-Catherine E)** — l'issue nº 1 l'inclut, mais la fiche Drive la marque « ne pas utiliser » (pause ou fermé, non tranché). Non affiché sur le site (`active:false`). Le code postal diffère aussi : H1W 3E4 (README, issue) vs H1W 2E6 (COMPANY-INFORMATION).
4. **Liens de commande en ligne** (Uber Eats / DoorDash) — registre-liens-commande.md introuvable depuis cette session. Boutons désactivés (« bientôt »). DoorDash : magasins BMBD inactifs / activations incomplètes selon la fiche.
5. **Snippet « appel en cours » par marque** — la variante générique takatak.ca (Drive, 2026-10-30) est intégrée sur la page Commander. Le zip des 28 snippets par marque n'a pas pu être lu ici. À substituer si le snippet bmbd.ca diffère.
6. **Photos** — 29 produits sans image (« À HÉBERGER » dans le flux) ; les liens d'images du flux pointent vers bmbd.ca/images/produits/, non hébergé. Il faut les exports Canva finis (bannière jaune + titre) avant mise en ligne.
7. **Prix à confirmer au catalogue v3** — le flux contient les prix plateforme (affiche × 1,20) ; prix en succursale = prix ÷ 1,20, vérifié réversible pour 196/198. Deux sont non réversibles et affichés « à confirmer » : `2-fromage-feta` (3,99 $ plateforme) et `bol-choix-du-chef-salade-grecque` (15,39 $ plateforme).
8. **Règle Bol** — aucun prix affiché pour « Bol Choix du Chef » (règle de Matt, 2026-10-25, écrite pour les posts) ; appliquée aussi au site par prudence. À confirmer.
9. **Catalogue v3 source** — `Catalogue produits maître v3.md` (Drive, 125 Ko) n'a pas été relu en entier ; le menu vient du flux Merchant Center (198 produits, du même catalogue). Écart possible à vérifier (la fiche Merchant mentionne 198 produits ; Uber SL en montre 173).
10. **Issue nº 1 fermée sans code** — fermée le 2026-11-29 alors que le dépôt ne contenait que README et COMPANY-INFORMATION. À rouvrir ou à clore avec cette PR.

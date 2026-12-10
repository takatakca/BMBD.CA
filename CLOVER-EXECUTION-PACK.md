# BMBD — dossier Clover : 19 références vérifiées, aucun item créé

Date du snapshot source : 2026-12-10T22:37:34.628Z  
Marchand historique partagé : On2GO.CA / YJ4W50YPJQSQ1.  
Statut : inventaire lu, IDs vérifiés, mapping PR #12 en attente de CI/fusion; aucun write Clover, aucune commande, aucun paiement.

## Résumé opérationnel

Les 19 produits inscrits comme « à créer » dans les anciennes notes existent désormais dans le flux d'inventaire du marchand partagé. La PR #12 raccorde ces identifiants au catalogue du site. Aucun produit n'a été créé par la PR ou cette session. Ne pas les créer en double.

Le snapshot proposé comprend 195 articles courants + deux anciennes références conservées indisponibles (197 lignes au total), 18 catégories et 226 groupes de modificateurs. Les 19 références ci-dessous ont disponibilité true et les noms, prix et catégories attendus. Aucun de ces 19 items n'a de groupe de modificateurs dans le snapshot. Faire confirmer par le marchand que cela correspond au comportement de vente attendu avant la mise en production.

## Table des 19 références

| # | Nom Clover | Site ID | Clover ID | Prix CAD | Cents | Catégorie | Catégorie ID | Dispo |
|---:|---|---|---|---:|---:|---|---|---|
| 4 | Sous-marin Pepperoni — 14" | sous-marin-pepperoni-14 | MA94T8HJVCM40 | 16,00 $ | 1600 | Sous-Marins | CBEYC2BRMFQJG | oui |
| 5 | Sous-marin Shawarma — 14" | sous-marin-shawarma-14 | CH90NGA9NDR7W | 17,50 $ | 1750 | Sous-Marins | CBEYC2BRMFQJG | oui |
| 6 | Sous-marin Shish Taouk — 14" | sous-marin-shish-taouk-14 | 1K48X4WH0KPB0 | 17,50 $ | 1750 | Sous-Marins | CBEYC2BRMFQJG | oui |
| 7 | Sous-marin Steak — 14" | sous-marin-steak-14 | QFCRG1Q716GVR | 16,75 $ | 1675 | Sous-Marins | CBEYC2BRMFQJG | oui |
| 8 | Sous-marin Poulet — 14" | sous-marin-poulet-14 | 55JQW3ETTZRHW | 16,75 $ | 1675 | Sous-Marins | CBEYC2BRMFQJG | oui |
| 9 | Sous-marin Gyros — 14" | sous-marin-gyros-14 | XATXFN638RDTT | 16,75 $ | 1675 | Sous-Marins | CBEYC2BRMFQJG | oui |
| 10 | Sous-marin Tacos — 14" | sous-marin-tacos-14 | F2P3J8SMZ6B2A | 16,75 $ | 1675 | Sous-Marins | CBEYC2BRMFQJG | oui |
| 11 | Sous-marin Végétarienne — 14" | sous-marin-vegetarienne-14 | BXFGTD1EFK3XC | 16,00 $ | 1600 | Sous-Marins | CBEYC2BRMFQJG | oui |
| 12 | Brochette de Poulet | brochette-de-poulet | A2NDPMHHJ1HXG | 5,00 $ | 500 | Pita / Wrap / Assiette | NM0H0VPA48F0E | oui |
| 13 | Brochette de Porc | brochette-de-porc | KWV4YK19EB2SP | 5,00 $ | 500 | Pita / Wrap / Assiette | NM0H0VPA48F0E | oui |
| 14 | Gâteau entier — au choix | gateau-entier-au-choix | S0FPE1V152D96 | 58,95 $ | 5895 | Desserts | A2V1YG81E2CYY | oui |
| 15 | Cheesecake entier — au choix | cheesecake-entier-au-choix | 2AGCM8TRCJ4H2 | 60,00 $ | 6000 | Desserts | A2V1YG81E2CYY | oui |
| 16 | Sauce extra | sauce-extra | 035CF7FXSVT8M | 1,50 $ | 150 | EXTRA | 27S80B76DAEWJ | oui |
| 17 | Extra garniture — salades | extra-garniture-salades | NCE8SSAC7AZPM | 3,50 $ | 350 | EXTRA | 27S80B76DAEWJ | oui |
| 18 | Extra sauce — burgers | extra-sauce-burgers | 417DVN1P6BRQ0 | 1,00 $ | 100 | EXTRA | 27S80B76DAEWJ | oui |
| 19 | Extra pizza — Fromage | extra-pizza-fromage | QSDKK3V7G0QVM | 3,99 $ | 399 | EXTRA | 27S80B76DAEWJ | oui |
| 20 | Extra pizza — Garniture | extra-pizza-garniture | HPQVSR4FMTAYT | 2,00 $ | 200 | EXTRA | 27S80B76DAEWJ | oui |
| 21 | Extra pizza — Viande | extra-pizza-viande | RFM3JDQDXNE56 | 3,99 $ | 399 | EXTRA | 27S80B76DAEWJ | oui |
| 22 | Substitution — petite poutine | substitution-petite-poutine | 0R7QXJAEN3YBE | 4,00 $ | 400 | EXTRA | 27S80B76DAEWJ | oui |

## Mapping / tests proposés dans PR #12

PR : https://github.com/takatakca/BMBD.CA/pull/12  
Tête au dernier contrôle : a25c9e8d7d0971377539c5efc93bb5c9dc15854d.  
- src/config/clover-item-map.ts reçoit les 19 paires site/Clover;
- src/data/bmbd-v3.ts applique l'overlay Clover aux nouveaux IDs même sans ancienne base cataloguée PPP;
- src/data/clover/inventory.snapshot.json est régénéré depuis le flux;
- le test Clover contrôle unicité, noms, prix v3 = snapshot, 195 items, 192 items Clover disponibles, trois promos téléphoniques et trois bols exclus.
- mapping total: 194 IDs Clover uniques au contrôle du diff; aucune collision détectée.

Run #44 / 48664928660 : job PostgreSQL réussi; job qualité était encore in_progress au contrôle. Run #45 / 48665227586 sur la tête mise à jour était queued au dernier relevé. Attendre le run #45 complet et fusionner seulement si les deux jobs sont success.

## Après fusion / production

1. Confirmer le commit merge et CI du main.
2. Déployer la révision avec SHA vérifié.
3. L'API /api/public/clover-menu doit répondre HTTP 200; la dernière lecture publique rapportée par PR #10 est 503.
4. Vérifier 195 articles affichés, 192 articles Clover disponibles, trois promos téléphoniques uniquement, trois bols Choix du Chef absents du menu web.
5. Vérifier noms, prix, disponibilités et options dans le feed live; les nouveaux 19 ont actuellement modifierGroupIds vides dans le snapshot.
6. Ajouter au panier et tester recalcul/pricing côté serveur jusqu'à la page Hosted Checkout, puis arrêter avant la soumission ou tout paiement.

**Ne pas créer de nouveaux produits ou modificateurs dans Clover** à moins qu'une lecture fraîche du marchand prouve qu'un identifiant manque/n'est plus disponible et qu'une autorisation propriétaire explicite valide la correction. Aucun achat ni paiement.

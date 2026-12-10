# BMBD — inventaire technique préliminaire et dossier Loi 25

Statut : document de préparation interne, non signé, non approuvé et non substitut à une EFVP finale ou à un avis juridique.  
Date : 10 décembre 2026.  
Entité indiquée dans la politique : Quadro Holdings Ltée (Groupe TAKATAK).  
Responsable de la protection affiché : Pierre Lévesque; support@takatak.ca; +1 450-999-4999.

**Divergence de gouvernance à résoudre :** les notes du propriétaire du site indiquent Matthieu Wallace-Bernard comme président/exploitant; COMPANY-INFORMATION v3 indique Pierre Lévesque comme président depuis 2024-10-01 et Matthieu comme décideur opérationnel. Il faut obtenir une preuve corporative à jour de la plus haute autorité de Quadro Holdings Ltée. Ne pas supposer qui doit signer une délégation.

## 1. Référentiel officiel

La version officielle de la Loi P-39.1 consultée aujourd'hui est indiquée par l'Éditeur officiel comme à jour au 15 octobre 2026.

- Art. 3.1 : l'entreprise est responsable. La personne ayant la plus haute autorité veille à l'application de la Loi et exerce par défaut la fonction de responsable de la protection; elle peut déléguer cette fonction par écrit, en tout ou en partie. Le titre et les coordonnées du responsable doivent être publiés.
- Art. 3.2 : politiques et pratiques de gouvernance adaptées à l'entreprise; encadrement de la conservation/destruction, rôles/responsabilités sur tout le cycle de vie et traitement des plaintes; approbation par le responsable et publication d'information simple et claire.
- Art. 3.3 : EFVP pour tout projet d'acquisition, développement ou refonte d'un système d'information ou d'un service électronique impliquant renseignements personnels; consultation du responsable dès le début; capacité de communiquer les données informatisées à la personne dans un format structuré et couramment utilisé; évaluation proportionnée à sensibilité, finalité, quantité, répartition et support.
- Art. 3.5 et suivants : mesures pour diminuer le risque d'un incident et éviter sa répétition; avis à la CAI et aux personnes concernées si risque de préjudice sérieux; registre des incidents.
- Art. 14 : consentement manifeste, libre, éclairé et à des fins spécifiques, sollicité séparément pour chaque finalité et formulé simplement; demande écrite distincte des autres informations; le consentement ne vaut que pendant la durée nécessaire aux finalités.
- Art. 17 : avant une communication hors Québec ou avant de confier à une personne/organisation hors Québec le soin de recueillir, utiliser, communiquer ou conserver un renseignement pour l'entreprise, faire l'évaluation exigée sur le renseignement, ses finalités, la protection et le régime juridique; la communication requiert une protection adéquate et une entente écrite.

Références officielles :
1. Éditeur officiel du Québec, Loi P-39.1 (texte officiel à jour au 15 octobre 2026) : https://www.legisquebec.gouv.qc.ca/fr/document/lc/P-39.1
2. CAI, responsabilité des entreprises : https://www.cai.gouv.qc.ca/protection-renseignements-personnels/information-entreprises-privees/responsable-protection-renseignements-personnels-entreprise
3. CAI, utilisation/communication des renseignements : https://www.cai.gouv.qc.ca/protection-renseignements-personnels/information-entreprises-privees/utilisation-communication-renseignements-personnels
4. CAI, incidents et mesures de sécurité : https://www.cai.gouv.qc.ca/protection-renseignements-personnels/information-entreprises-privees/incidents-confidentialite-mesures-securite-entreprises

## 2. Inventaire technique préliminaire tiré du code

L'inventaire décrit les champs et flux observés dans les sources BMBD; il ne démontre pas qu'une base ou un fournisseur est configuré en production.

| Flux | Données visibles dans le code | Finalité/usage démontré | Destination / preuve / inconnues |
|---|---|---|---|
| Session locale du navigateur | langue et préférence; succursale; pickup/delivery; recherches récentes; panier, items, quantité, notes, options et prix; support/canal; favoris; adresses enregistrées sur demande (rue, unité, ville, province et code postal), anciennes instructions éventuelles | reprise locale de session, panier, préférences et adresse | src/context/ppp-store.tsx, clé localStorage ppp.session.v1. Aucun TTL n'a été établi dans le fichier consulté. |
| Checkout invité | nom, téléphone, courriel, succursale, type de commande, adresse et instructions livraison, articles, quantités, options, notes, pourboire, méthode paiement | recevoir une commande, recalculer le prix, créer checkout hébergé | src/routes/checkout.tsx, intégration Clover Hosted Checkout. Payloads et stockage réels de production non inspectés. |
| Paiement carte | identifiants provider/session/transaction et statut référencés par le code; la politique affirme que le site ne stocke pas le numéro complet de carte | autorisation/paiement, confirmation webhook et suivi | Clover. Région, sous-traitants, rétention et contrat marchand à confirmer. |
| Menu Clover public | nom, description, prix, catégorie, disponibilité, groupes et options de modificateurs | afficher le menu et tarifer côté serveur | src/routes/api/public/clover-menu.ts. La route de production est rapportée 503; ne pas la traiter comme opérationnelle avant HTTP 200 vérifié. |
| Demande de rappel | nom, téléphone, succursale, raison, heure souhaitée | composer une demande de rappel | src/components/support/callback-sheet.tsx crée un mailto vers bmbd.ca@gmail.com; l'utilisateur doit envoyer lui-même le courriel. |
| Analytics | événements de navigation, panier et checkout | debug local | src/lib/analytics.ts utilise console.debug en développement; aucun fournisseur externe actif n'est démontré dans ce fichier. Vérifier le réseau en prod. |
| Compte / identité | interface mentionne nom, email, téléphone, adresses, favoris, points | compte et fidélité prévus par le système partagé | backendEnabled=false dans src/lib/customer/repositories.ts; GOOGLE_SIGN_IN_ENABLED=false dans src/config/auth-flags.ts. Ne pas décrire comme une collecte active sans preuve prod. |
| PostgreSQL commandes | schéma prévoit tenant_id, customer_ref, identifiants provider, statuts, order_document JSON, webhooks et outbox | persistance durable/déduplication/fulfillment | db/migrations/0001–0004. Migration 0001 porte le commentaire NOT YET APPLIED; CI utilise PostgreSQL temporaire. DATABASE_URL et migrations de production non vérifiés. |
| Hébergement / logs | journaux techniques et de sécurité décrits dans la politique | service, diagnostic, sécurité | Coolify/app VPS2 mentionnés dans les notes; région réelle, sous-traitants, sauvegardes, rétention et accès support non fournis. |
| Polices | assets WOFF2 locaux | rendu du site | PR #10 a auto-hébergé les polices; confirmer les requêtes de production après déploiement. |
| Courriels / support | adresses et contenu de demandes | support, rappels et demandes de droits | contacts support@takatak.ca et bmbd.ca@gmail.com. Fournisseur email, région, retention et sous-traitants à documenter. |
| Livraison | adresse, instructions, nom/téléphone et éléments de commande utiles | exécuter livraison | la politique évoque le coursier; fournisseurs exacts, champs transmis, région et contrats à confirmer. |

### Complément technique du 10 décembre 2026 — parcours de livraison

Le tableau distingue les fonctions du code et leur activation en production. Une configuration possible ne prouve ni un transfert réel, ni son lieu de traitement, ni un accord avec le fournisseur. Les évolutions du formulaire ci-dessous sont à vérifier sur le domaine après déploiement.

| Étape | Renseignements et finalité | Déclenchement, conservation et preuve dans le dépôt |
|---|---|---|
| Saisie manuelle | Rue, unité, ville, code postal et instructions permettent de calculer la zone et de livrer. | Le formulaire n'appelle aucun service d'adresse par défaut. Contrôler ce point avec les outils réseau sans communiquer d'adresse réelle. Voir `src/components/checkout/delivery-details.tsx` et `src/config/delivery.ts`. |
| Aide à la saisie | Le navigateur envoie le texte de la rue à Photon (Komoot), avec le secteur de Montréal et les coordonnées de la succursale. | Case facultative, désactivée à l'ouverture. Recherche à partir de trois caractères, après 300 ms. Décocher arrête les recherches. Aucune durée côté prestataire établie. Voir `src/components/checkout/address-search.ts`. |
| Géolocalisation | Après un clic et l'autorisation du navigateur, Nominatim (OpenStreetMap) reçoit latitude et longitude pour trouver la rue. Le service reçoit aussi l'origine du site. | Une recherche inversée par action. Position en mémoire du formulaire. La cueillette calcule séparément la distance sur l'appareil. Voir `address-search.ts` et `pickup-details.tsx`. |
| Carte | Google Maps reçoit la requête affichée au clic, soit la succursale, soit la rue, la ville, la province et le code postal. | La carte intégrée reste fermée jusqu'au clic, puis se ferme si l'adresse change. Le navigateur communique son IP aux services consultés. Aucune durée de conservation externe établie. Voir `src/components/checkout/checkout-map.tsx`. |
| Réutilisation locale | Le bouton de sauvegarde conserve les champs d'adresse normalisés dans `ppp.session.v1`, sans les champs de position ni d'instructions. | Aucune sauvegarde automatique au départ vers Clover. Le formulaire permet à un invité de retirer chaque adresse, y compris les anciennes pouvant contenir des instructions. Aucune expiration automatique. La suppression locale ne modifie pas les commandes passées. Voir `checkout-values.ts`, `src/routes/checkout.tsx` et `src/context/ppp-store.tsx`. |
| Paiement et préparation | Clover peut recevoir nom, téléphone, courriel, articles, quantités, montants et, pour la ligne de livraison payante, une note d'adresse pouvant inclure les instructions. | La note est limitée à 255 caractères pour le paiement hébergé. Voir `src/lib/integration/providers/clover/checkout.ts`. Si activée, la demande Interac BMO inclut nom, courriel ou téléphone, montant et référence. Voir `src/lib/payments/bmo/requests.server.ts`. |
| Devis et livraison | Après paiement, la recherche de livreurs interroge en parallèle les services configurés. DoorDash Drive reçoit adresse, téléphone, nom, instructions et valeur. Uber Direct reçoit notamment adresse, téléphone et valeur dès le devis, puis nom, instructions et contenu à la réservation. | Les destinataires peuvent inclure des services non retenus pour la course. Les réponses peuvent contenir nom, téléphone, véhicule et position du livreur. Vérifier les contrats, les champs nécessaires dès le devis et la conservation de l'historique. Voir `src/lib/delivery/dispatch-service.server.ts` et `src/lib/delivery/couriers/{doordash,uber}.server.ts`. |
| Livreurs internes et messages | Sur demande du personnel, Twilio peut transmettre par SMS au livreur le nom, le téléphone, l'adresse et les instructions du client. D'autres messages conditionnels servent au suivi Interac. | Voir `src/lib/delivery/couriers/own-driver.server.ts` et `src/lib/payments/interac.server.ts`. Vérifier les destinataires, la rétention des messages et les appareils. Le nom de l'opérateur peut aussi être mémorisé sous `ppp.dispatch.staffName`, sans expiration identifiée. |
| Témoins et accès | Les témoins de dédoublonnage et de reçus invités durent 14 jours à l'émission. Un reçu signé couvre au plus dix références de commandes. La session du personnel dure huit heures. | Voir `src/lib/security/order-access.server.ts` et `admin.server.ts`. La connexion TAKATAK optionnelle, distincte de l'inscription locale désactivée, utilise OAuth avec Supabase par défaut. Le témoin de transition dure dix minutes, la session signée peut contenir identifiant, nom, courriel et téléphone pendant 30 jours. Voir `takatak-auth.server.ts`. Ces délais ne fixent pas la durée des enregistrements serveur. |

Contrôles avant clôture du dossier. Vérifier la configuration effective, les destinataires et la rétention réelle des journaux, bases, courriels et sauvegardes. Contrôler la suppression sur chaque appareil et la restauration d'une sauvegarde. Rapprocher les fournisseurs activés des contrats et des régions de traitement, puis soumettre l'inventaire au responsable confirmé. Ce complément technique ne constitue aucune approbation.

## 3. Responsable et délégation

La politique publique nomme Pierre Lévesque comme responsable. Les notes du site présentent Matthieu Wallace-Bernard comme président/exploitant; COMPANY-INFORMATION v3 nomme Pierre président depuis 2024-10-01. Cette divergence ne se résout pas par le code.

Pièces à obtenir :
1. Registre corporatif, résolution ou preuve à jour établissant qui détient la plus haute autorité de Quadro Holdings Ltée.
2. Confirmation que cette personne exerce directement la fonction de responsable, ou délégation écrite conforme à l'art. 3.1 à Pierre Lévesque.
3. Confirmation des titres et coordonnées publiés en FR/EN/ES.
4. Description des pouvoirs décisionnels, ressources et mécanismes d'escalade de la personne déléguée.

### Modèle de délégation à compléter et faire signer

QUADRO HOLDINGS LTÉE — DÉLÉGATION DE LA FONCTION DE RESPONSABLE DE LA PROTECTION DES RENSEIGNEMENTS PERSONNELS

Autorité signataire (plus haute autorité confirmée par pièce corporative) : [nom, titre]  
Personne déléguée : Pierre Lévesque  
Date d'effet : [date]  
Étendue : [fonction complète ou tâches précises]

En vertu de l'article 3.1 de P-39.1, l'autorité signataire délègue par écrit à Pierre Lévesque [la totalité/la partie définie] de la fonction de responsable de la protection des renseignements personnels pour Quadro Holdings Ltée. Les tâches incluses, pouvoirs de décision, ressources, limites et modalités d'escalade sont : [détailler].

Signature de l'autorité compétente : [à signer]  
Acceptation de la personne déléguée : [à signer]

**État : brouillon non signé, ne constitue pas une délégation effective.** Ne pas inventer le nom de l'autorité signataire.

## 4. Trame de l'EFVP à compléter et approuver

1. Description du projet : refonte BMBD, menu, session, panier/checkout, Clover, paiement, livraison, support.
2. Finalités précises et nécessité de chacun des champs (nom, téléphone, email, adresse, notes, instructions, etc.).
3. Catégories de personnes : visiteurs, clients, demandeurs de rappel, coursiers et administrateurs si accès actif.
4. Diagramme exact des flux : navigateur/localStorage → site → API → Clover / PostgreSQL si activé / email / coursier / logs / sauvegardes.
5. Sensibilité, quantité, fréquence, durée, exactitude, conséquences d'une exposition et supports.
6. Liste des fournisseurs et sous-traitants, personnes ayant accès et raisons sociales contractantes.
7. Localisations principales et de sauvegarde, accès de support, transferts ultérieurs, contrats/DPA.
8. Mesures techniques et organisationnelles : TLS, rôles, séparation des accès, secrets, webhooks, RLS, chiffrement, sauvegardes, journalisation, portabilité, suppression et incidents. Pour chaque mesure : preuve/test, propriétaire et statut.
9. Risques : appareil perdu, accès administrateur, divulgation email/adresse, accès base, webhook forgé/rejoué, accès inter-tenant, logs, suppression incomplète et transfert hors Québec.
10. Mesures d'atténuation, responsables, échéances et risques résiduels.
11. Processus d'export/portabilité en format structuré et couramment utilisé.
12. Approbation du responsable, consultation dès le début du projet et revue au changement substantiel.

## 5. Matrice fournisseurs / régions / ententes

| Fournisseur/catégorie | Fonction | Région et sauvegardes | Contrat/DPA | Examen art. 17 |
|---|---|---|---|---|
| Coolify / VPS / hébergeur | app, logs, possiblement base | inconnue | à obtenir | à évaluer après localisation |
| Clover | menu, Hosted Checkout, paiement | inconnue | contrat marchand et sous-traitants à obtenir | à évaluer |
| PostgreSQL | stockage commandes si activé | état prod et région inconnus | à obtenir | à évaluer |
| Email/support | messages et demandes client | fournisseur/région inconnus | à obtenir | à évaluer |
| DoorDash Drive, Uber Direct et livreurs internes | devis et livraison si activés | régions et prestataires effectifs à confirmer | à obtenir | à évaluer |
| Photon (Komoot), Nominatim (OpenStreetMap), Google Maps | assistance facultative sur le Web | à confirmer pour chacun | à examiner | à évaluer |
| BMO, Twilio, TAKATAK et fournisseur d’identité | Interac, textos et connexion si activés | à confirmer pour chacun | à obtenir | à évaluer |
| Autres prestataires actifs | à inventorier depuis contrats/config | inconnue | à obtenir | à évaluer |

Ne pas conclure que les renseignements restent au Québec ou en sortent avant d'avoir les contrats et confirmations des fournisseurs. L'article 17 prévoit une EFVP et une entente écrite pour les traitements externalisés hors Québec visés par cette disposition.

## 6. Conservation, suppression et incidents

La page de suppression indique un délai visé de 30 jours pour certains éléments de profil et jusqu'à six ans pour les commandes/factures lorsque la loi l'exige. Ce texte publié ne prouve pas la présence d'une purge automatisée ni la suppression des sauvegardes. Faire confirmer et documenter les délais pour :
- session/adresses dans localStorage;
- logs serveur/proxy/Coolify;
- commandes et détails de commande;
- références de paiement;
- emails de support/rappel;
- sauvegardes/exports;
- incidents et plaintes.

Préparer un registre d'incidents contenant : ID; date/période de l'incident; date de découverte; description; catégories de renseignements; personnes touchées; conséquences possibles; analyse du risque de préjudice sérieux; mesures immédiates; correctifs; avis CAI/personnes et dates; justification de l'absence d'avis; responsable; date de fermeture. Ne pas inscrire d'incident hypothétique. La CAI indique que tous les incidents impliquant des renseignements personnels doivent être consignés, même ceux qui ne présentent pas de risque de préjudice sérieux.

## 7. Pièces requises pour clore

- preuve de la personne ayant la plus haute autorité;
- délégation écrite signée si la fonction est déléguée;
- inventaire de traitement validé contre la configuration réelle et les contrats;
- contrats/DPA et localisation de chaque fournisseur/back-up;
- EFVP complète, approuvée et datée;
- ententes hors Québec, si applicables;
- politiques/pratiques de gouvernance approuvées et publiées, règles conservation/destruction, rôles et plaintes;
- processus/test d'accès, rectification, portabilité, suppression et incident;
- conditions d'utilisation FR/EN validées par Matt et le conseil juridique avant création d'une route /terms, si toujours nécessaire.

Ce dossier est un pré-inventaire et un brouillon; ne pas le présenter comme une EFVP ou une conformité approuvée.

# Atlas View Resort — Marrakech

Intégration du 19 décembre 2026 à partir de la demande client, de `Brochure-AtlasView.pdf` (36 pages, 9 427 717 octets) et de `WhatsApp Video 2026-12-18 at 23.40.16.mp4` (14 597 871 octets, 96,76 s, 848 × 480, 25 images/s). Aucun doublon Atlas View trouvé avant l’intégration. Aucun média externe ni visuel généré.

## Deux offres liées

- `#/bien/atlas-view-resort` : Maroc → Achat & vente, Marrakech, programme neuf/sur plan ; studios, appartements, duplex, villas isolées et jumelées.
- `#/bien/atlas-view-resort-professionnels` : Maroc → Locaux professionnels, Marrakech ; bureaux, magasins et showrooms.

Les fiches partagent `programmeId: atlas-view-resort` et la brochure ; les suggestions existantes permettent de passer de l’une à l’autre. Pas de doublon au sein d’un catalogue et aucune offre d’acquisition hôtelière créée. Les données sont dans `src/atlas-view-offers.js`, les médias dans `src/atlas-view-media.json`, les traductions FR/EN dans les ressources existantes.

Groupe présenté dans la brochure : Aswar Groupe (page 4). Adresse : route du Barrage, zone touristique Agdal, Marrakech (page 35). Les coordonnées du promoteur et les temps de trajet promotionnels de la brochure ne remplacent pas les coordonnées Sarouty et ne sont pas repris.

## Surfaces et informations commerciales

Studios dès 47 m² (page 11), appartements dès 67 m² (page 9), duplex dès 95 m² (page 13). Villas isolées et jumelées dès 430 m² (pages 15–16) : la brochure ne précise pas si c’est du terrain ou du construit. La valeur est stockée dans `brochureAreaMin`, jamais dans un champ de surface bâtie ou de terrain. Le tableau, la note de fiche et les demandes indiquent « nature de la surface à préciser ».

Bureaux dès 60 m² (page 19) ; magasins et showrooms dès 50 m² (page 21). Aucun nombre de chambres, salle de bains, place de parking ou numéro de lot ajouté.

Aucun prix, plan de paiement ou calendrier de livraison documenté : `price: null` et « Prix sur demande » partout. Aucune liste de paiement, aucun zéro et aucun prix provenant d’une autre annonce. Les demandes invitent à connaître les prix et disponibilités ; elles sont préparées avec le formulaire existant sans envoi automatique.

Les équipements résidentiels sont présentés comme prévus : piscine collective d’environ 60 mètres, padel, jeux pour enfants, espaces verts, parking en sous-sol, ascenseurs, conciergerie et vidéosurveillance (pages 7, 23 et 25), isolation et cuisines pour les logements décrits (pages 9, 11, 13, 15 et 16). Aucun accès privatif ou droit d’usage commercial aux équipements résidentiels n’est garanti. L’école et l’hôtel mentionnés dans le concept global ne sont ni présentés comme ouverts, ni créés comme des biens à vendre.

## Médias extraits

Dossier : `public/assets/properties/atlas-view-resort/`. Images extraites directement des objets du PDF, avec originaux sous `originals/` et variantes WebP 480/768/natif selon la largeur disponible. Aucune capture de page, retouche du contenu, suppression de logo ou augmentation de définition. Les images de marque seules, les pages avec textes et les petites vignettes ne sont pas utilisées comme couvertures.

| Média | Page / objet PDF | Dimensions natives | Usage |
| --- | --- | --- | --- |
| overview | 24 / 152 | 1138 × 814 | Couverture résidentielle, vue du programme |
| apartment | 8 / 60 | 1126 × 797 | Intérieur appartement |
| studio | 10 / 73 | 1126 × 797 | Intérieur studio |
| duplex | 12 / 86 | 1126 × 797 | Intérieur duplex |
| detached-villa | 14 / 99 | 1126 × 797 | Extérieur villa |
| semi-detached-villa | 17 / 116 | 1126 × 797 | Extérieur villas |
| pool | 7 / 55 | 1126 × 797 | Piscine collective illustrée |
| padel | 22 / 140 | 1138 × 815 | Illustration de l’équipement prévu |
| business-centre | 18 / 120 | 1126 × 797 | Couverture professionnelle |
| shops-showrooms | 20 / 129 | 1126 × 797 | Magasins et showrooms |
| business-entrance | 19 / 125 | 552 × 766 | Vue du centre d’affaires |

Les alts FR/EN décrivent des rendus ou visuels de brochure et ne prétendent pas montrer un chantier achevé. Galerie partagée : huit visuels résidentiels et trois professionnels, sans duplication artificielle ni légende générique sous les galeries.

La vidéo originale, conservée sans réencodage sous `atlas-view-resort.mp4`, est intégrée à la fiche résidentielle ; elle montre principalement les vues d’ensemble et les villas, pas une visite de locaux professionnels. Les liens entre fiches permettent de retrouver la présentation du programme sans attribuer ses images à un bureau ou magasin. Poster extrait à 16,5 s. Lecteur partagé avec commandes, lecture manuelle, `preload: none`, `playsInline`, proportions natives et pause hors écran. La vidéo reste consultable après sélection d’une typologie. Aucun chargement vidéo depuis les catalogues.

`atlas-view-resort-brochure-fr.pdf` conserve intégralement le document fourni. Consultation, ouverture dans un nouvel onglet et téléchargement par le composant existant, avec chargement à l’ouverture de sa fenêtre. Le PDF reste en français ; les contenus publics du site sont traduits en anglais.

## Contacts et réserves

Le contexte contient Atlas View Resort, Marrakech, l’usage résidentiel ou professionnel et la typologie sélectionnée avec sa superficie minimale. Les villas conservent leur réserve sur la nature des 430 m². Le formulaire reçoit « Prix sur demande », sans échéancier inventé, et un message éditable demandant prix et disponibilités. Le formatteur de sélection réutilise les descriptions de surfaces déjà traduites ; les fourchettes Tiffany et le comportement Ritaj sont préservés.

Restent à confirmer : prix par lot, disponibilités, échéancier, livraison, nature des surfaces des villas et caractéristiques propres à chaque unité. Aucun rendement ni état d’ouverture ou d’avancement n’est déduit de la brochure ou de la vidéo. Configuration et destinataires Gmail SMTP inchangés. Aucun e-mail réel, commit, push ou déploiement.

## Vérifications ciblées

Chrome, 1440 et 390 px, FR/EN : deux catalogues Marrakech, une seule occurrence de chaque offre, cartes chargées, absence de débordement et d’exception JavaScript, toutes les typologies sélectionnables, « Prix sur demande » et aucun sélecteur de paiement. Les demandes résidentielles et professionnelles conservent leur sujet, leur typologie, leur superficie et le message de demande de prix/disponibilités, sans soumission. Réserve des villas vérifiée jusque dans le formulaire et le message WhatsApp préparé. Galerie et encadrés de prix examinés aux deux formats ; les onze images ont été ouvertes dans les galeries complètes. Vidéo initialement en pause et `preload: none`, lecture manuelle 848 × 480 confirmée avec commandes, pause hors écran constatée. Aucun chargement vidéo dans les catalogues ni appel à l’API de contact. PDF et vidéo copiés à l’identique ; chemins et clés FR/EN contrôlés. Aucun build ni campagne de tests automatisés.

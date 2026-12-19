# Résidence Ritaj — Marrakech

Intégration du 19 décembre 2026, à partir de la demande client, du PDF `DESCRIPTIF TECHNIQUE RITAJ - FR (1).pdf` (20 pages, 22 046 732 octets) et de `WhatsApp Video 2026-12-18 at 23.05.44.mp4` (33 489 616 octets, 29,8 s, 1080 × 1920, 25 images/s). Aucun renseignement n’est déduit d’un avancement apparent dans la vidéo.

## Offres liées

- `#/bien/residence-ritaj-appartements` : Maroc → Achat & vente, Marrakech. Classement `saleMarket: off-plan` et filtre de type « Programme neuf / sur plan ». Le catalogue Maroc n’avait pas de sous-route sur plan : le filtre existant est réutilisé, sans créer de nouvelle page ni emprunter les routes Dubaï.
- `#/bien/residence-ritaj-commerces` : Maroc → Locaux professionnels, Marrakech, type Local commercial, à vendre.

Les deux offres partagent `programmeId: residence-ritaj`, les médias appropriés et le descriptif technique. L’autre offre du même programme est prioritaire parmi les suggestions existantes. Aucun doublon Ritaj trouvé avant ajout.

Montants et échéanciers centralisés dans `src/ritaj-offers.js`, traductions dans les ressources `projects.fr.json` / `projects.en.json`. Les caractéristiques commerciales du message client ne figurent pas toutes dans le PDF : les prix, superficies 60–100 m², trois typologies, trois piscines, cinq étages et échéanciers viennent de la demande fournie.

Appartements : dès **14 500 DH/m²**, sans calcul de prix total. Échéancier 40 % réservation, 15 % démarrage des travaux, 15 % achèvement du gros œuvre et 30 % livraison. Les typologies 1/2/3 chambres n’ont ni surface ni prix de lot attribués. « Selon le logement » figure dans leurs lignes ; l’encadré et la demande gardent le tarif de départ du programme au m², avec une note explicite.

Commerces : dès **40 000 DH/m² selon l’emplacement**, 50 % réservation et 50 % livraison. Aucune surface résidentielle, chambre, salle de bains, piscine privative ou typologie bureau n’est attribuée aux commerces.

Le champ `priceBasis: m²` distingue un tarif de surface d’un prix total dans les composants et contacts existants. Les tarifs au m² sont exclus du filtre de budget total et placés après les prix totaux lors des tris par prix ; aucun montant artificiel de 870 000 DH n’est créé. Les offres au prix total gardent leur comportement précédent.

## Médias

Dossier : `public/assets/properties/residence-ritaj/`. Extraction directe des objets image du PDF avec leurs dimensions natives, sans capture de page, retrait de logo ou retouche du contenu. Les originaux extraits sont conservés sous `originals/`, les variantes WebP 480/960/1600 px n’agrandissent jamais les sources.

| Usage | Source PDF | Dimensions natives | Fichiers |
| --- | --- | --- | --- |
| Couverture appartements, façade d’angle | page 1, image 30 | 1800 × 1350 | exterior-corner-* |
| Couverture commerces, façade sur boulevard | page 3, image 38 | 2250 × 1438 | commercial-frontage-* |
| Rooftops, appartements uniquement | page 4, image 42 | 2400 × 2952 | rooftop-* |
| Séjour | page 6, image 50 | 1728 × 1152 | living-room-* |
| Cuisine | page 17, image 107 | 1728 × 1152 | fitted-kitchen-* |
| Placards | page 9, image 62 | 2304 × 1536 | wardrobes-* |
| Extérieur du soir, galerie commerces | page 20, image 121 | 2400 × 1800 | exterior-night-* |

Les façades et rooftops sont des rendus architecturaux ; les autres images montrent les prestations présentées au descriptif, sans les attribuer à chaque lot. Les alts FR/EN le précisent. La galerie partagée ouvre les images entières et réserve les cadrages couvrants aux aperçus et cartes.

La vidéo originale est copiée sans réencodage sous `residence-ritaj-appartement.mp4`, seulement sur la fiche appartements. Son poster est extrait à 4,5 secondes. Le lecteur existant conserve ses commandes, le son activable, `playsInline`, le chargement des métadonnées et la pause hors écran. La vidéo verticale est affichée entière avec `object-fit: contain`. Aucun chargement vidéo depuis les cartes.

Le PDF original est conservé intégralement sous `residence-ritaj-descriptif-technique-fr.pdf` et consultable avec la fenêtre existante, chargée à l’ouverture. Les coordonnées présentes dans les documents n’ont pas été reprises dans la configuration Sarouty. Les logos intégrés restent présents. Les fichiers unitaires restent sous 100 Mio ; la vidéo pèse environ 31,9 Mio et le PDF 21,0 Mio. Aucune limite de déploiement n’a été éprouvée puisqu’aucun déploiement n’est demandé.

## Réserves internes

- Parking : message commercial trois sous-sols, PDF page 2 deux sous-sols. Public : seulement « Parking en sous-sol ».
- Livraison : aucune date communiquée, aucune date affichée, pas de classement comme livré.
- Manquent : grille datée par logement/local avec surfaces et prix totaux, superficies des commerces, disponibilités et conditions précises du financement. Aucun stock, rendement ou droit d’exploitation n’est garanti.
- Cuisine et prestations selon les plans. Le PDF permet des remplacements de qualité équivalente ou supérieure. Les logements ne sont pas présentés comme entièrement meublés.
- PDF en français uniquement ; le contenu du site est traduit en anglais, pas le document source.

Les demandes utilisent les coordonnées et le transport Gmail SMTP existants, sans modification de configuration. Le programme, Marrakech, l’usage et la typologie éventuelle, le tarif au m² et l’échéancier propre à l’offre sont conservés par les mécanismes de contexte existants. Aucun e-mail réel n’est envoyé pour les contrôles.

## Contrôles effectués

Chrome, 1440 et 390 px, FR/EN : fiches et cartes Marrakech, surfaces réservées aux appartements, absence de champs résidentiels côté commerces, unités DH/m², filtre « Programme neuf / sur plan », sélection d’une typologie et retour au formulaire, tarif et échéancier visibles dans le contexte. Aucun doublon ni débordement horizontal détecté ; aucune exception JavaScript relevée. Galeries et encadrés de prix examinés visuellement aux deux formats. Les six images de la galerie appartements ont été ouvertes dans la fenêtre partagée. Vidéo 1080 × 1920 décodée et lue, commandes natives présentes, proportions conservées après ajustement mobile, pause observée hors écran. Aucun chargement de vidéo dans les catalogues ; PDF absent des ressources chargées avant son ouverture. Original PDF comparé octet par octet à la pièce jointe : identique. Chemins des médias et ressources FR/EN contrôlés. Aucun build, suite de tests, e-mail, commit, push ou déploiement.

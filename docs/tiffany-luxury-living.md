# Tiffany Luxury Living — Marrakech

Offre créée le 19 décembre 2026 à partir de la demande et des trois médias fournis par le client, sans fiche préexistante ni doublon identifié. Fiche : `#/bien/tiffany-luxury-living`. Maroc → Achat & vente, ville Marrakech, classement sur plan et filtre existant « Programme neuf / sur plan ». Aucun rattachement à Résidence Ritaj.

## Données

Les données structurées sont dans `src/tiffany-offer.js`, les médias dans `src/tiffany-media.json`, les textes FR/EN dans les ressources de traductions existantes.

- Studios : 43–71 m², 23 000–27 000 DH/m².
- Appartements : 84–103 m², 25 000 DH/m².
- Duplex : 166–203 m², 18 000 DH/m².

La carte et la sélection générale affichent dès 18 000 DH/m² avec la précision que ce tarif concerne les duplex. Les sélections affichent le tarif ou la fourchette propre à la typologie. Aucune correspondance entre les bornes de surface et de tarif n’est déduite ; aucun prix total n’est calculé. Les tarifs au m² utilisent le support `priceBasis` ajouté avec Ritaj et restent exclus du filtre de budget total. `rateMax` sert uniquement à afficher la fourchette documentée des studios.

Échéancier unique : 50 % à la réservation, 50 % à la livraison, conservé automatiquement. Aucun sélecteur à option unique n’est affiché. Livraison prévisionnelle : premier trimestre 2027, selon la communication client. Adresse : angle des rues Mohammed El Beqal et Hassan Ben M’barek, près de la gare ferroviaire de Marrakech ; aucun GPS ni temps de trajet ajouté.

R+5, piscine résidentielle et salle de sport sont issus de la demande client. Ni chambres, ni salles de bains, ni places de parking, ni statut meublé, ni référence de lot ne sont ajoutés. Les images ou la vidéo ne permettent pas de garantir ces éléments pour un lot. Manquent une grille par lot, les correspondances surfaces/tarifs, les disponibilités et une actualisation de la date de livraison avant engagement.

## Médias locaux

Dossier `public/assets/properties/tiffany-luxury-living/`. Les deux JPEG d’origine sont conservés sous `originals/` ; seules les bordures noires périphériques sont retirées des variantes publiques, sans modification de l’architecture, suppression de logo ou agrandissement.

| Pièce jointe | Original | Recadrage utile | Variantes WebP |
| --- | --- | --- | --- |
| WhatsApp Image 2026-12-18 at 23.30.08.jpeg | 1014 × 579 | (14, 11) à (1003, 567), 989 × 556 | tiffany-exterior-corner-480/768/989.webp |
| WhatsApp Image 2026-12-18 at 23.29.30.jpeg | 1014 × 586 | (16, 12) à (1004, 568), 988 × 556 | tiffany-exterior-frontage-480/768/988.webp |

Les deux vues sont des rendus architecturaux fournis, pas des photographies du chantier. Les alts FR/EN le précisent, sans légende publique générique. Vue d’angle conservée en couverture. La galerie partagée reçoit exactement deux images ; son unique aperçu secondaire occupe la hauteur disponible, sans répétition artificielle.

Vidéo source : `WhatsApp Video 2026-12-18 at 23.33.32.mp4`, copiée sans réencodage sous `tiffany-luxury-living.mp4` (26 873 222 octets, environ 93,73 s, 960 × 544). Poster issu de la vidéo à 33,7 s, `tiffany-video-poster.webp`. Le fichier présente des intérieurs et une séquence du programme ; aucune date d’avancement n’en est déduite. Le fichier reste intact, y compris ses inscriptions intégrées.

Le lecteur partagé accepte une option explicite `autoPlay: false` et `preload: none`, avec commandes natives, `playsInline` et pause hors écran. La vidéo reste présente après sélection d’une typologie ; son contenu n’est pas présenté comme le plan ou l’équipement garanti du lot sélectionné. Les autres vidéos gardent leur comportement existant. Aucun média d’un autre projet n’est utilisé.

## Contacts et périmètre

Sélection et URL conservées avec `lot` et `paiement`. Le contexte du formulaire et de WhatsApp reprend la typologie, sa plage de superficies, son tarif au m² (fourchette comprise) et le plan 50/50. Le titre transmis au formulaire inclut Marrakech. Aucun envoi n’est effectué pour les vérifications. Coordonnées Sarouty, secrets, destinataires et configuration Gmail SMTP inchangés.

Les évolutions du formatage et de la galerie sont optionnelles ou limitées au cas des deux photos. Les données et médias de Ritaj, les visuels de services, le footer et les modifications locales antérieures sont conservés. Aucun commit, push ou déploiement.

## Vérifications ciblées

Chrome à 1440 et 390 px en FR/EN : offre unique dans le catalogue Marrakech avec le filtre neuf/sur plan, absence de débordement, deux photos et bouton de galerie, trois sélections mettant à jour surfaces et tarifs, absence de sélecteur de paiement à option unique. Galerie et encadrés de prix examinés visuellement. Les deux images ont été ouvertes dans la galerie complète. Le contexte du formulaire et les messages préparés ont été vérifiés, notamment les studios avec leur fourchette 23 000–27 000 DH/m² et les surfaces 43–71 m², sans mention erronée du tarif duplex. Vidéo initialement en pause, lecture manuelle et décodage 960 × 544 confirmés, commandes présentes et proportions mobiles contrôlées. Pas de vidéo chargée dans le catalogue. Aucun appel à l’API de contact, aucun e-mail réel, aucune suite de tests ni compilation. Ressources FR/EN et chemins contrôlés ; vidéo locale identique à la pièce jointe.

# Visuels réservés à « Nos services » — 4 décembre 2026

Source : huit fichiers fournis par le client dans la conversation, dont sept illustrations nommées `Gemini_Generated_Image_*.jfif`. Les affectations Maroc/Dubaï correspondent aux services demandés ; elles n’établissent ni une adresse réelle, ni une offre disponible, ni une réalisation client de Sarouty. Aucun texte public ou avertissement générique n’est ajouté sous les images.

| Fichier client | Service | Destination | Fichier WebP natif |
| --- | --- | --- | --- |
| `achat vente maroc.webp` | Achat & vente | Maroc | `services-achat-vente-maroc.webp` |
| `Gemini_Generated_Image_hawbmrhawbmrhawb.jfif` | Achat & vente | Dubaï | `services-achat-vente-dubai.webp` |
| `Gemini_Generated_Image_cdishmcdishmcdis.jfif` | Location | Maroc | `services-location-maroc.webp` |
| `Gemini_Generated_Image_hawbmrhawbmrhawb (1).jfif` | Location | Dubaï | `services-location-dubai.webp` |
| `Gemini_Generated_Image_hawbmrhawbmrhawb (2).jfif` | Locaux professionnels | Maroc | `services-locaux-professionnels-maroc.webp` |
| `Gemini_Generated_Image_cdishmcdishmcdis (1).jfif` | Locaux professionnels | Dubaï | `services-locaux-professionnels-dubai.webp` |
| `Gemini_Generated_Image_86162w86162w8616.jfif` | Décoration | Maroc | `services-decoration-maroc.webp` |
| `Gemini_Generated_Image_hawbmrhawbmrhawb (3).jfif` | Décoration | Dubaï | `services-decoration-dubai.webp` |

Tous les originaux mesurent **1264 × 848 px** et sont conservés à l’identique sous `public/assets/services/editorial/originals/`, avec des noms explicites et leur extension source. L’intégrité a été comparée par SHA-256. Les sept JPEG sont convertis une fois à taille native en WebP ; le WebP Maroc Achat & vente est copié sans réencodage. Deux variantes WebP, 480 et 768 px de large, complètent chaque source. Aucun agrandissement, collage, suppression d’élément, retouche ou accentuation.

`src/services-page-media.json` contient les huit références, `srcSet`, dimensions, positions ordinateur/mobile et clés de textes alternatifs FR/EN. Seul `ServicesPage` transmet ces références à `ServiceVisual` avec `mediaOverride`. Les appels existants sans surcharge conservent les compositions de l’accueil, les visuels des pages destinations et le visuel Hôtel.

Les cadres de ces quatre blocs gardent le ratio **1024/765** des compositions précédentes. Chaque cadre contient deux fichiers distincts, Maroc à gauche et Dubaï à droite, avec les badges et la séparation déjà gérés par le composant. Les proportions des images restent intactes avec `object-fit: cover` et un cadrage individuel. La numérotation, les textes, actions et comportements responsive ne sont pas modifiés.

Contrôle ciblé dans Chrome à **1440 px et 390 px** : les huit associations, le remplissage des cadres, les positions, la séparation, les badges et l’absence de débordement ont été examinés. Les captures des seuls cadres sont conservées dans le dossier temporaire système, hors dépôt. Le contrôle a conduit à ajuster deux cadrages et à corriger `sizes` pour tenir compte de la hauteur imposée par `cover` : `101vw` sur mobile, `48vw` sur ordinateur. À densité 1, les versions chargées sont de 480 px sur mobile et 768 px sur ordinateur ; après rechargement à densité 2, les sources natives 1264 px sont bien chargées.

Les références publiques de l’accueil restent les quatre compositions existantes et le visuel Hôtel ; la page Services conserve `hotel-piscine-visuel-client-1535.webp`. Les descriptions accessibles anglaises ont été contrôlées dans le navigateur. Les introductions précédemment corrigées restent présentes dans les ressources FR/EN. Aucun test automatisé, build, envoi d’e-mail, commit, push ou déploiement.

# Lily Tower — recherche tarifaire du 21 novembre 2026

Périmètre : `#/bien/lily-tower`, Tiger Properties, Tiger Downtown, Ajman. Les identifiants `studio`, `one-bedroom`, `two-bedroom`, `three-bedroom` et les médias restent inchangés.

## Sources et dates

- [Tiger Group — Lily Tower](https://www.tigergroup.ae/ajman/community/lily-tower-ajman) : source officielle, consultée le 21/11/2026, sans date tarifaire visible. Affiche un départ global à 360 000 AED et un plan sur cinq ans ; aucune ventilation de prix par typologie. Ce minimum marketing n’est pas recopié dans les quatre lignes.
- [Tiger Properties — programme Lily Tower](https://tigerproperties.ae/ajman/community/lily-tower-ajman/) et [catalogue](https://tigerproperties.ae/projects/) : consultation du 21/11/2026 ; tarifs détaillés sur demande. Les boutons de demande de brochure ne sont pas soumis. Aucune grille officielle Lily trouvée parmi les PDF locaux/joints examinés ou par la recherche PDF ciblée. Aucun document promotionnel d’une autre Lily Tower n’est retenu.
- [OffPlan — Lily Tower](https://offplan.ae/projects/lily-tower) : consultation du 21/11/2026 ; mention de mise à jour au **30/10/2026**. Tableau distinct par typologie et plans après livraison pour studios, puis 1/2 chambres.
- [Ajman Capitals — Lily Tower](https://www.ajmancapitals.ae/projects/lily-tower) : mêmes bornes par typologie et mêmes deux plans, consultation du 21/11/2026, mention du 30/10/2026 dans la page ouverte. Ces deux sites semblent partager une même alimentation : leur concordance n’est pas une certification indépendante du promoteur.
- [EZRE — Lily Tower](https://ezre.ae/projects/lily-tower) : consultation du 21/11/2026, sans date de grille explicite. Les quatre prix de départ concordent. Son tableau de paiements applique toutefois le schéma studio à toutes les typologies : cette extrapolation n’est pas reprise.

## Montants retenus et limites

| Typologie | Départ indicatif AED | Conditions affichées | Sources tarifaires / date disponible |
| --- | ---: | --- | --- |
| Studio | 382 611 | 10 % réservation, 50 % construction, 10 % livraison, 30 % après livraison ; échéancier à confirmer | OffPlan, Ajman Capitals : 30/10/2026 ; EZRE non daté |
| Une chambre | 558 703 | 10 % réservation, 40 % construction, 10 % livraison, 40 % après livraison ; échéancier à confirmer | Mêmes tableaux / dates |
| Deux chambres | 926 132 | Même ventilation 10/40/10/40 ; échéancier à confirmer | Mêmes tableaux / dates |
| Trois chambres | 1 074 613 | Plan de paiement : modalités et échéancier sur demande | Mêmes tableaux / dates ; pas de ventilation affectée automatiquement |

Il s’agit de minima publiés **par typologie**, pas d’un prix ferme ni d’un lot disponible garanti. Les tarifs sont présentés comme indicatifs avec plan de paiement ; aucun prix comptant vérifié ni alternative comptant ne sont créés. Les tarifs propres à la phase 2 ne sont pas établis. Aucun rabais de 5 %, durée promotionnelle, échéance mensuelle ou garantie de disponibilité n’est ajouté.

Les prix globaux de programme diffèrent selon les sources et les stocks publiés. La carte Sarouty prend donc le minimum des quatre lignes structurées retenues, et non un minimum global non affecté à une typologie. Une grille datée et validée par Tiger/Sarouty reste nécessaire pour confirmer les conditions applicables aujourd’hui, les logements disponibles et la phase concernée.

[Annonce Trust Properties sur Property Finder](https://www.propertyfinder.ae/en/plp/buy/apartment-for-sale-ajman-al-alia-tiger-downtown-ajman-orchid-towers-154648292.html) examinée pour recoupement : description Lily Tower mais classement Orchid Towers et bloc projet voisin incohérent. Mention « disponible à partir du 05/10/2026 », prix de lot, prix arrondis et promotion limitée au jour non exploitables comme grille officielle. Ses conditions 1–3 chambres ne suffisent pas à affecter le plan 1/2 chambres aux trois chambres. Aucune donnée d’un lot de cette annonce n’est ajoutée à Sarouty.

## Liaison aux composants

Les quatre montants n’existent qu’une fois dans les données métier, dans `lilyTowerTypologies` (`src/data.js`). La carte calcule le minimum. Les champs `priceFrom`, `priceCondition` et `paymentTerms` sont affectés à chaque ligne. Le mode documenté « Plan de paiement » est conservé par le sélecteur existant et le paramètre `paiement=payment-plan` ; aucune seconde option chiffrée n’est inventée.

Le tableau et l’encadré réutilisent `variantForPayment` / `variantPriceDetails`, `PriceAmount` et `PriceConditions` ; aucun nouveau style. Les liens conservent `?lot=studio` et les autres identifiants. La demande transmet le titre, la typologie, le mode, le prix avec « À partir de » et les conditions de la ligne. Le correctif de construction du payload conserve ce prix déjà structuré au lieu de l’écraser lorsqu’un mode de paiement existe. WhatsApp reprend le prix et les conditions avec le contexte existant.

Contrôle par lecture du diff, des données, références et traductions uniquement. Aucun test automatisé, build, navigateur du site, capture, e-mail, commit, push ou déploiement. Fonctionnement et rendu non testés.

# Gaz House

Prototype web responsive de commande de gaz domestique pour le District autonome d’Abidjan. L’interface permet de choisir une commune, une marque et un format de bouteille, puis d’enregistrer une commande de démonstration.

## Couverture géographique

La vue par défaut couvre l’ensemble des 13 communes du District autonome d’Abidjan : Abobo, Adjamé, Anyama, Attécoubé, Bingerville, Cocody, Koumassi, Marcory, Plateau, Port-Bouët, Songon, Treichville et Yopougon. La carte affiche un repère indicatif par commune; sélectionner un repère ou une ligne recentre la carte sur la commune.

Le répertoire local de stations et dépôts cartographiés est renseigné pour Yopougon ; pour les autres communes, l’application ouvre une recherche OpenStreetMap. Les repères ne sont pas des limites administratives et les points cartographiés ne garantissent pas la vente ou la disponibilité de bouteilles.

## Fonctionnalités

- Sélection et mémorisation de la commune de livraison
- Catalogue de marques et formats de bouteilles
- Commandes de démonstration conservées dans le navigateur
- Profil client avec nom, téléphone et adresse enregistrés
- Favoris de produits, recherche et sélection de quantité
- Suivi visuel des commandes et confirmation avant validation
- Notifications locales et compteur des commandes en cours
- Assistant réceptionniste activable à la demande : orientation client, livreur et point de vente
- Parcours guidé du premier achat relié directement au formulaire de commande
- Carte interactive (fond CARTO et données OpenStreetMap), répertoire Yopougon et lien d’itinéraire
- Recherche cartographique OpenStreetMap pour les autres communes

Les visuels de bouteilles et tarifs sont illustratifs. Avant une mise en production, il faut confirmer les prix, stocks, zones réellement desservies, points partenaires, vérifier les conditions d’utilisation et quotas du fournisseur de fond cartographique, et intégrer un backend, l’authentification et le paiement.

## Démarrage

```bash
npm install
npm run dev
```

## Publication

Chaque push sur `main` déclenche le déploiement GitHub Pages. Le site sera disponible à l’adresse `https://manu123422.github.io/Gaz_House/` après activation de Pages et réussite du premier workflow.

## Scripts

- `npm run dev` — serveur de développement
- `npm run build` — compilation de production
- `npm run lint` — analyse statique

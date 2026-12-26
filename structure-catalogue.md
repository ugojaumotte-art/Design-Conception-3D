# Structure du catalogue — Design Conception 3D

## Logique générale

Deux fichiers séparés :
- **`vehicules.json`** → catégories, marques, modèles (le véhicule à configurer)
- **`pieces.json`** → familles de pièces + catalogue de pièces disponibles

Les deux se relient par des **règles de compatibilité**, pas par une liste figée à la main pour chaque pièce — ça évite de devoir ressaisir manuellement "cette pièce va avec ce modèle" des centaines de fois.

## Deux types de compatibilité

1. **Par caractéristique technique** (la plus utile, la plus évolutive)
   Exemple : une jante avant est compatible avec *tout modèle dont `diametre_roue_avant_pouces = 21`*, peu importe la marque. C'est exactement comme ça que ça fonctionne dans la vraie vie (une jante 21" va sur plusieurs motos différentes).

2. **Par modèle explicite** (pour les pièces propres à un seul véhicule)
   Exemple : un kit déco est dessiné spécifiquement pour la forme des plastiques d'*un* modèle précis → on liste son id directement.

## Pourquoi cette structure plutôt qu'une liste figée ?

- **Évolutif** : ajouter un nouveau modèle de moto ne demande pas de retoucher 50 pièces à la main — s'il partage les mêmes caractéristiques (diamètre roue, guidon...), il hérite automatiquement des pièces compatibles.
- **Fiable** : réduit le risque de proposer une pièce incompatible (votre point 6 du cahier des charges).
- **Prêt pour l'avenir** : le champ `modele_3d` est déjà prévu dans chaque pièce et chaque véhicule (actuellement `"statut": "placeholder"`), pour qu'on puisse brancher les vrais modèles 3D Three.js dès qu'ils seront prêts, sans tout restructurer.

## Champs encore à définir ensemble

- Les **photos** des pièces (champ `photo`, vide pour l'instant)
- Les **caractéristiques techniques précises** par famille de pièce (ex : pour les pneus, faut-il aussi gérer la largeur, le profil ?)
- Faut-il des **variantes de couleur** gérées comme des sous-pièces, ou comme un paramètre à part (plus simple, recommandé) ?

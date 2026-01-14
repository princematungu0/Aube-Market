# 📸 Informations sur les Images des Produits

## Où sont les images ?

Les images des produits sont chargées **dynamiquement depuis Internet** via le fichier `product_images.js`. Elles ne sont **pas stockées localement** sur votre ordinateur, mais récupérées depuis différentes sources en ligne.

## Sources d'images par catégorie

### 🍎 Fruits (8 produits)
- **Source** : Open Food Facts API + Unsplash (fallback)
- **Comment ça marche** : Le système essaie d'abord de récupérer l'image depuis Open Food Facts, sinon utilise Unsplash
- **Exemple** : Pommes → `https://source.unsplash.com/800x800/?pommes-apples`

### 🥕 Légumes (8 produits)
- **Source** : Freepik (fallback Unsplash)
- **Exemple** : Tomates → `https://source.unsplash.com/800x800/?tomates-tomatoes-fresh`

### 🥩 Viandes (4 produits)
- **Source** : FoodiesFeed (fallback Unsplash)
- **Exemple** : Bœuf → `https://source.unsplash.com/800x800/?ground-beef-meat`

### 🐟 Poissons (2 produits)
- **Source** : Unsplash directement
- **Exemple** : Sardines → `https://source.unsplash.com/800x800/?canned-sardines-fish`

### 🥛 Produits Laitiers (4 produits)
- **NIDO** : Site officiel Nestlé (si disponible)
- **Autres** : Pexels (fallback Unsplash)
- **Exemple** : Yaourt → `https://source.unsplash.com/800x800/?natural-yogurt`

### 🍞 Boulangerie (3 produits)
- **Source** : Sites de pâtisserie (fallback Unsplash)
- **Exemple** : Pain → `https://source.unsplash.com/800x800/?sliced-bread-white-bread`

### 🥤 Boissons (4 produits)
- **Eaux/Jus** : Sites officiels (Switta, Fanta, Coca, etc.)
- **Soda** : Pexels
- **NIDO** : Site officiel Nestlé

### 🛒 Épicerie (7 produits)
- **Riz, Huile, Sucre, Sel, Haricots** : Pexels (fallback Unsplash)
- **Farine semoule** : Midema (site officiel si disponible)
- **Farine manioc** : Pexels

### ❄️ Surgelés (2 produits)
- **Source** : Pexels (fallback Unsplash)

### 🧴 Hygiène (3 produits)
- **Monsavon** : monsavon.com (si disponible)
- **Colgate** : colgate.com (si disponible)
- **Shampoing** : Sites de vente (fallback Unsplash)

### 🧹 Entretien (2 produits)
- **Source** : Sites ménages (fallback Unsplash)

## Comment voir les images ?

1. **Ouvrez le site** : `index.html` dans votre navigateur
2. **Ouvrez la console** (F12) pour voir les URLs des images
3. **Vérifiez le cache** : Les images sont mises en cache dans `window.ProductImages.cache`

## Vérifier les images dans la console

Ouvrez la console du navigateur (F12) et tapez :

```javascript
// Voir toutes les URLs d'images
console.log(window.ProductImages.cache);

// Voir l'image d'un produit spécifique
console.log(window.ProductImages.getImageUrlSync(1, 'Pommes', 'fruits'));

// Voir la configuration d'un produit
console.log(window.ProductImages.config[1]);
```

## Problèmes possibles

1. **Images ne s'affichent pas** :
   - Vérifiez votre connexion Internet
   - Les URLs Unsplash peuvent prendre quelques secondes à charger
   - Certaines URLs officielles peuvent ne pas exister

2. **Images manquantes** :
   - Le système utilise automatiquement Unsplash comme fallback
   - Toutes les images devraient se charger depuis Unsplash au minimum

3. **Images lentes** :
   - Les images sont chargées depuis Internet, donc dépendent de votre connexion
   - Le cache évite de recharger les mêmes images

## Fichiers concernés

- `product_images.js` : Configuration et logique de chargement des images
- `app.js` : Utilisation des images dans les produits
- Toutes les pages HTML : Affichage des images dans les cartes produits

## Note importante

Les images sont chargées **dynamiquement depuis Internet**. Si vous voulez des images locales, il faudrait :
1. Télécharger les images
2. Les placer dans un dossier `images/`
3. Modifier `product_images.js` pour utiliser les chemins locaux




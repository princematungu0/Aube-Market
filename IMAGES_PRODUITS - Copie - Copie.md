# 📸 Guide des Images de Produits - Aube Market

## 🖼️ Images Réelles des Aliments

L'application utilise maintenant des **images réelles** d'aliments provenant d'Unsplash, une banque d'images gratuite et de haute qualité.

## 🔧 Comment ça fonctionne

### Source des Images
- **API utilisée**: Unsplash Source API (gratuite, pas besoin de clé API)
- **Format**: `https://source.unsplash.com/400x400/?[terme-de-recherche]`
- **Qualité**: Images haute résolution (400x400px minimum)

### Produits avec Images

1. **Pommes rouges** - `red apples fresh supermarket`
2. **Bananes** - `fresh bananas yellow`
3. **Oranges** - `fresh oranges fruit`
4. **Tomates fraîches** - `fresh tomatoes red`
5. **Carottes** - `fresh carrots orange`
6. **Salade verte** - `fresh lettuce green`
7. **Poulet entier** - `whole chicken fresh`
8. **Bœuf haché** - `ground beef fresh meat`
9. **Eau minérale** - `mineral water bottle`
10. **Jus d'orange** - `orange juice bottle`
11. **Coca-Cola** - `coca cola bottle`
12. **Riz parfumé** - `rice grains white`

## 🎨 Affichage

- Les images s'affichent automatiquement dans les cartes produits
- Si une image ne charge pas, l'emoji s'affiche en remplacement
- Les images sont optimisées pour un chargement rapide
- Format adaptatif (responsive)

## 🔄 Mise à Jour

Pour ajouter de nouvelles images de produits :

1. Ajoutez le produit dans `app.js`
2. Utilisez la fonction `getProductImageUrl(nom, termeRecherche)`
3. L'image sera automatiquement chargée depuis Unsplash

### Exemple :
```javascript
{
    id: 13,
    name: 'Pommes de terre',
    imageUrl: getProductImageUrl('Pommes de terre', 'fresh potatoes'),
    searchTerm: 'fresh potatoes'
}
```

## 🌐 Alternatives d'Images

Si vous souhaitez utiliser d'autres sources :

### 1. Pexels (Recommandé pour la qualité)
- API gratuite avec clé
- Images de très haute qualité
- URL: `https://api.pexels.com/v1/search?query=[terme]`

### 2. Pixabay
- Images gratuites
- Pas besoin d'attribution
- URL: `https://pixabay.com/api/?key=[KEY]&q=[terme]`

### 3. Images Locales
- Téléchargez les images dans `assets/images/products/`
- Utilisez le chemin relatif : `assets/images/products/pommes.jpg`

## 📝 Notes

- Les images Unsplash sont aléatoires mais pertinentes
- Pour des images spécifiques, utilisez des termes de recherche précis
- Les images se chargent en temps réel depuis Internet
- Pour une meilleure performance, considérez télécharger les images localement

## 🚀 Améliorations Futures

1. **Cache local** : Télécharger et stocker les images localement
2. **Images personnalisées** : Utiliser vos propres photos de produits
3. **Optimisation** : Compresser les images pour un chargement plus rapide
4. **CDN** : Utiliser un CDN pour un chargement plus rapide

---

**Les images sont maintenant actives dans l'application !** 🎉





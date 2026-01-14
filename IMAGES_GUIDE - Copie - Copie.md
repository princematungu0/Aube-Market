# Guide d'Importation des Images de Produits

## 📁 Structure des Dossiers

Les images doivent être organisées dans les dossiers suivants :

```
assets/images/products/
├── fruits/
│   ├── pommes.jpg
│   ├── bananes.jpg
│   ├── oranges.jpg
│   ├── mangues.jpg
│   ├── ananas.jpg
│   ├── raisins.jpg
│   ├── pasteques.jpg
│   └── avocats.jpg
│
├── legumes/
│   ├── tomates.jpg
│   ├── carottes.jpg
│   ├── oignons.jpg
│   ├── pommes-de-terre.jpg
│   ├── choux.jpg
│   ├── aubergines.jpg
│   ├── poivrons.jpg
│   └── salade.jpg
│
├── viandes/
│   ├── boeuf-hache.jpg
│   ├── poulet-entier.jpg
│   ├── cotelettes-porc.jpg
│   └── saucisses.jpg
│
├── poissons/
│   ├── thon.jpg
│   ├── sardines.jpg
│   └── crevettes.jpg
│
├── produits-laitiers/
│   ├── lait-entier.jpg
│   ├── yaourt-nature.jpg
│   ├── fromage.jpg
│   └── beurre.jpg
│
├── boulangerie/
│   ├── pain-de-mie.jpg
│   ├── baguette.jpg
│   └── croissants.jpg
│
├── boissons/
│   ├── eau-minerale.jpg
│   ├── jus-orange.jpg
│   ├── soda.jpg
│   └── lait-poudre.jpg
│
├── epicerie/
│   ├── riz.jpg
│   ├── huile-vegetale.jpg
│   ├── sucre.jpg
│   ├── sel.jpg
│   ├── pates.jpg
│   ├── farine.jpg
│   └── haricots.jpg
│
├── surgeles/
│   ├── legumes-surgeles.jpg
│   └── poisson-pane.jpg
│
├── hygiene/
│   ├── savon.jpg
│   ├── dentifrice.jpg
│   └── shampoing.jpg
│
└── entretien/
    ├── lessive.jpg
    └── detergent.jpg
```

## 📋 Liste Complète des Images Requises

### Fruits (8 images)
- ✅ pommes.jpg
- ✅ bananes.jpg
- ✅ oranges.jpg
- ✅ mangues.jpg
- ✅ ananas.jpg
- ✅ raisins.jpg
- ✅ pasteques.jpg
- ✅ avocats.jpg

### Légumes (8 images)
- ✅ tomates.jpg
- ✅ carottes.jpg
- ✅ oignons.jpg
- ✅ pommes-de-terre.jpg
- ✅ choux.jpg
- ✅ aubergines.jpg
- ✅ poivrons.jpg
- ✅ salade.jpg

### Viandes (4 images)
- ✅ boeuf-hache.jpg
- ✅ poulet-entier.jpg
- ✅ cotelettes-porc.jpg
- ✅ saucisses.jpg

### Poissons (3 images)
- ✅ thon.jpg
- ✅ sardines.jpg
- ✅ crevettes.jpg

### Produits Laitiers (4 images)
- ✅ lait-entier.jpg
- ✅ yaourt-nature.jpg
- ✅ fromage.jpg
- ✅ beurre.jpg

### Boulangerie (3 images)
- ✅ pain-de-mie.jpg
- ✅ baguette.jpg
- ✅ croissants.jpg

### Boissons (4 images)
- ✅ eau-minerale.jpg
- ✅ jus-orange.jpg
- ✅ soda.jpg
- ✅ lait-poudre.jpg

### Épicerie (7 images)
- ✅ Sac du riz.jpg
- ✅ BIdon huile-vegetale 25L.jpg
- ✅ Sac du sucre.jpg
- ✅ Sac du sel.jpg
- ✅ Filet pates.jpg
- ✅ Sac de farine mais.jpg
- ✅ Sac d'haricots.jpg

### Surgelés (2 images)
- ✅ legumes-surgeles.jpg
- ✅ poisson-pane.jpg

### Hygiène (3 images)
- ✅ savon.jpg
- ✅ dentifrice.jpg
- ✅ shampoing.jpg

### Entretien (2 images)
- ✅ lessive.jpg
- ✅ detergent.jpg


**Total : 48 images de produits**

## 🔍 Sources Recommandées pour les Images

### Sites Gratuits (Libres de droits)
1. **Unsplash** (https://unsplash.com)
   - Rechercher : "food products", "supermarket", "grocery"
   - Licence : Gratuite pour usage commercial

2. **Pexels** (https://pexels.com)
   - Rechercher par catégorie de produit
   - Licence : Gratuite

3. **Pixabay** (https://pixabay.com)
   - Images haute qualité
   - Licence : Gratuite

4. **Freepik** (https://freepik.com)
   - Beaucoup d'images de produits
   - Vérifier la licence (certaines nécessitent attribution)

### Conseils pour les Images
- **Format** : JPG ou PNG
- **Taille recommandée** : 800x800px minimum
- **Qualité** : Haute résolution pour un bon affichage
- **Style** : Fond blanc ou transparent de préférence
- **Cohérence** : Utiliser un style uniforme pour toutes les images

## 📥 Comment Ajouter les Images

1. **Créer les dossiers** (déjà configuré dans `pubspec.yaml`)
2. **Télécharger les images** depuis les sources recommandées
3. **Renommer les images** selon la liste ci-dessus
4. **Placer les images** dans les dossiers correspondants
5. **Vérifier** que `pubspec.yaml` inclut bien tous les dossiers

## 🚀 Utilisation dans l'Application

Les produits sont déjà configurés dans `lib/data/product_data.dart` avec tous les chemins d'images. Une fois les images ajoutées, elles seront automatiquement chargées.

### Exemple d'utilisation :

```dart
// Obtenir tous les produits
final products = ProductService.getAllProducts();

// Obtenir les fruits
final fruits = ProductService.getProductsByCategory('Fruits');

// Rechercher des produits
final results = ProductService.searchProducts('pomme');
```

## ⚠️ Note Importante

Si vous utilisez des images depuis internet (URLs), vous pouvez modifier `product_data.dart` pour utiliser des URLs au lieu de chemins locaux :

```dart
imageUrl: 'https://example.com/images/pommes.jpg', // Au lieu de 'assets/images/products/fruits/pommes.jpg'
```

Le package `cached_network_image` est déjà inclus dans les dépendances pour gérer les images réseau.


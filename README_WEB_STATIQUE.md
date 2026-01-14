# 🌐 Aube Market - Version Web Statique

## 📋 Description

Cette version web statique de l'application Aube Market vous permet de voir et tester l'interface utilisateur sans avoir besoin de Flutter ou d'autres dépendances.

## 🚀 Lancement Rapide

### Méthode 1 : Double-clic
Double-cliquez sur le fichier **`OUVRIR_APPLICATION.bat`** - L'application s'ouvrira automatiquement dans votre navigateur.

### Méthode 2 : Ouverture manuelle
Ouvrez simplement le fichier **`index.html`** dans votre navigateur web préféré (Chrome, Firefox, Edge, etc.)

## ✨ Fonctionnalités Disponibles

### ✅ Implémentées
- **Interface utilisateur complète** avec design moderne
- **Catalogue de produits** avec catégories (Fruits, Légumes, Viandes, Boissons)
- **Gestion du panier** avec ajout/suppression/modification de quantités
- **Stockage local** du panier (persiste après fermeture)
- **Navigation fluide** entre les sections
- **Modals de connexion/inscription** (interface prête)
- **Section comptes** (interface prête)
- **Design responsive** pour mobile et desktop

### 🔄 À Implémenter (Backend)
- Authentification Firebase
- Gestion des commandes
- Service de livraison
- Paiements réels
- Gestion des comptes crédit/courant

## 📁 Structure des Fichiers

```
├── index.html          # Page principale
├── styles.css          # Styles CSS
├── app.js              # Logique JavaScript
├── OUVRIR_APPLICATION.bat  # Script de lancement
└── README_WEB_STATIQUE.md   # Ce fichier
```

## 🎨 Sections de l'Application

1. **Accueil** - Page d'accueil avec présentation
2. **Fonctionnalités** - Aperçu des fonctionnalités
3. **Produits** - Catalogue avec filtres par catégorie
4. **Panier** - Gestion du panier avec résumé
5. **Commandes** - Section pour voir les commandes
6. **Comptes** - Gestion des comptes crédit/courant

## 💡 Utilisation

### Ajouter des produits au panier
1. Naviguez vers la section "Produits"
2. Cliquez sur "Ajouter" sur n'importe quel produit
3. Le produit sera ajouté au panier

### Gérer le panier
- Utilisez les boutons +/- pour modifier les quantités
- Cliquez sur l'icône poubelle pour retirer un article
- Le total est calculé automatiquement

### Navigation
- Utilisez le menu en haut pour naviguer entre les sections
- Les liens fonctionnent avec défilement fluide

## 🔧 Personnalisation

### Ajouter des produits
Modifiez le tableau `products` dans `app.js` :

```javascript
const products = [
    { id: 1, name: 'Nom du produit', category: 'categorie', price: 1000, icon: '🍎' },
    // ...
];
```

### Modifier les couleurs
Modifiez les variables CSS dans `styles.css` :

```css
:root {
    --primary-color: #2E7D32;
    --secondary-color: #66BB6A;
    /* ... */
}
```

## 📱 Compatibilité

- ✅ Chrome
- ✅ Firefox
- ✅ Edge
- ✅ Safari
- ✅ Mobile (responsive)

## 🎯 Prochaines Étapes

Pour transformer cette version statique en application complète :

1. **Intégrer Firebase** pour l'authentification
2. **Créer une API backend** pour les commandes
3. **Implémenter les paiements** avec Stripe ou autre
4. **Ajouter le service de livraison** avec géolocalisation
5. **Connecter la gestion des comptes** à un système bancaire

## 📝 Notes

- Le panier est sauvegardé dans le localStorage du navigateur
- Les données sont perdues si vous videz le cache
- Cette version est uniquement pour la démonstration de l'interface

## 🆘 Support

Pour toute question ou problème, consultez la documentation du projet principal.

---

**Profitez de votre visite sur Aube Market ! 🛒**





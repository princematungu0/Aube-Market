# Structure du Projet Aube Market

## 📁 Organisation des Dossiers

```
lib/
├── core/                    # Configuration et utilitaires de base
│   ├── constants/           # Constantes de l'application
│   │   └── app_constants.dart
│   ├── routes/              # Configuration de navigation
│   │   ├── app_router.dart
│   │   └── route_paths.dart
│   ├── theme/               # Thème et styles
│   │   └── app_theme.dart
│   └── utils/               # Utilitaires
│       └── validators.dart
│
├── models/                  # Modèles de données
│   ├── account_model.dart   # Comptes (crédit/courant)
│   ├── cart_item_model.dart # Articles du panier
│   ├── delivery_model.dart  # Livraisons
│   ├── order_model.dart     # Commandes
│   ├── payment_model.dart   # Paiements
│   ├── product_model.dart   # Produits
│   ├── user_model.dart      # Utilisateurs
│   └── models.dart          # Barrel file
│
├── providers/               # Providers Riverpod pour la gestion d'état
│   ├── auth_provider.dart   # Authentification
│   ├── cart_provider.dart   # Panier
│   ├── delivery_provider.dart # Livraisons
│   ├── order_provider.dart  # Commandes
│   ├── payment_provider.dart # Paiements et comptes
│   └── providers.dart       # Barrel file
│
├── services/                # Services métier
│   ├── auth_service.dart    # Service d'authentification (Firebase)
│   ├── cart_service.dart    # Gestion du panier (Hive)
│   ├── delivery_service.dart # Service de livraison
│   ├── order_service.dart   # Gestion des commandes
│   ├── payment_service.dart # Gestion des paiements et comptes
│   └── services.dart        # Barrel file
│
└── main.dart                # Point d'entrée de l'application
```

## 🔧 Services Implémentés

### 1. **AuthService** (`lib/services/auth_service.dart`)
- Inscription avec email/mot de passe
- Connexion avec email/mot de passe
- Connexion avec Google
- Déconnexion
- Réinitialisation de mot de passe
- Mise à jour du profil
- Écoute des changements d'authentification

### 2. **CartService** (`lib/services/cart_service.dart`)
- Ajouter des articles au panier
- Retirer des articles
- Mettre à jour les quantités
- Calculer le total
- Vider le panier
- Stockage local avec Hive

### 3. **OrderService** (`lib/services/order_service.dart`)
- Créer une nouvelle commande
- Obtenir toutes les commandes
- Filtrer par statut
- Mettre à jour le statut
- Annuler une commande
- Obtenir les commandes récentes

### 4. **DeliveryService** (`lib/services/delivery_service.dart`)
- Créer une livraison
- Suivre une livraison
- Mettre à jour le statut
- Calculer la distance
- Obtenir la position actuelle
- Gestion des statuts de livraison

### 5. **PaymentService** (`lib/services/payment_service.dart`)
- **Gestion des comptes :**
  - Créer un compte crédit
  - Créer un compte courant
  - Obtenir les comptes d'un utilisateur
  - Mettre à jour le solde
  - Vérifier les fonds disponibles
- **Gestion des paiements :**
  - Effectuer un paiement
  - Obtenir l'historique des paiements
  - Rembourser un paiement

## 📊 Modèles de Données

### **UserModel**
- Informations utilisateur (id, email, nom, téléphone, photo, adresse)

### **ProductModel**
- Informations produit (id, nom, description, prix, image, catégorie, stock)

### **CartItemModel**
- Article du panier (id, nom, image, prix, quantité, extras)

### **OrderModel**
- Commande (id, articles, montant total, statut, adresse, méthode de paiement)

### **DeliveryModel**
- Livraison (id, commande, statut, adresse, coordonnées GPS, heure estimée)

### **PaymentModel**
- Paiement (id, compte, commande, montant, méthode, statut)

### **AccountModel**
- Compte bancaire (id, utilisateur, type, solde, limite de crédit)
- Types : `current` (courant) ou `credit` (crédit)

## 🎯 Providers Riverpod

### **AuthProvider**
- `authStateProvider` : État d'authentification
- `isAuthenticatedProvider` : Vérification de connexion
- `currentUserProvider` : Utilisateur actuel

### **CartProvider**
- `cartItemsProvider` : Articles du panier
- `cartItemCountProvider` : Nombre total d'articles
- `cartTotalProvider` : Total du panier
- `isCartEmptyProvider` : Vérification panier vide

### **OrderProvider**
- `ordersProvider` : Toutes les commandes
- `pendingOrdersProvider` : Commandes en attente
- `activeOrdersProvider` : Commandes actives
- `deliveredOrdersProvider` : Commandes livrées

### **DeliveryProvider**
- `deliveriesProvider` : Toutes les livraisons
- `activeDeliveriesProvider` : Livraisons actives

### **PaymentProvider**
- `userAccountsProvider` : Comptes de l'utilisateur
- `currentAccountsProvider` : Comptes courants
- `creditAccountsProvider` : Comptes crédit
- `paymentsProvider` : Historique des paiements

## 🛣️ Routes

Les routes sont définies dans `lib/core/routes/app_router.dart` :
- `/splash` - Écran de démarrage
- `/login` - Connexion
- `/register` - Inscription
- `/home` - Accueil
- `/cart` - Panier
- `/orders` - Commandes
- `/payment` - Paiement
- `/accounts` - Gestion des comptes

## 📦 Dépendances Principales

### Authentification
- `firebase_core` : Firebase Core
- `firebase_auth` : Authentification Firebase
- `google_sign_in` : Connexion Google

### Gestion d'État
- `flutter_riverpod` : Riverpod pour la gestion d'état
- `riverpod` : Core de Riverpod

### Navigation
- `go_router` : Navigation déclarative

### Stockage Local
- `hive` / `hive_flutter` : Base de données locale
- `shared_preferences` : Préférences utilisateur

### Réseau
- `dio` : Client HTTP
- `http` : Requêtes HTTP

### Paiements
- `flutter_stripe` : Intégration Stripe
- `pay` : Paiements multiplateformes

### Localisation
- `geolocator` : Services de localisation
- `google_maps_flutter` : Cartes Google

### UI
- `google_fonts` : Polices Google
- `cached_network_image` : Images en cache
- `flutter_svg` : Support SVG

## 🚀 Prochaines Étapes

1. **Créer les écrans UI** dans `lib/features/`
2. **Configurer Firebase** avec les fichiers de configuration
3. **Générer les fichiers Freezed** avec `flutter pub run build_runner build`
4. **Implémenter les adaptateurs Hive** pour les modèles
5. **Créer les widgets réutilisables** dans `lib/widgets/`
6. **Ajouter les tests unitaires** dans `test/`

## 📝 Notes

- Tous les modèles utilisent Freezed pour l'immutabilité
- Hive est utilisé pour le stockage local des données
- Firebase est utilisé pour l'authentification
- Riverpod est utilisé pour la gestion d'état réactive
- La structure suit les meilleures pratiques Flutter






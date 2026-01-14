# 📸 Génération des Images - Aube Market

## ✅ Images Configurées

### 🍎 Fruits (8 produits) - Open Food Facts API
1. ✅ **Pommes** - Open Food Facts + Unsplash fallback
2. ✅ **Bananes** - Open Food Facts + Unsplash fallback
3. ✅ **Oranges** - Open Food Facts + Unsplash fallback
4. ✅ **Mangues** - Open Food Facts + Unsplash fallback
5. ✅ **Ananas** - Open Food Facts + Unsplash fallback
6. ✅ **Raisins** - Open Food Facts + Unsplash fallback
7. ✅ **Pastèques** - Open Food Facts + Unsplash fallback
8. ✅ **Avocats** - Open Food Facts + Unsplash fallback

### 🥕 Légumes (8 produits) - Freepik
9. ✅ **Tomates** - Freepik + Unsplash fallback
10. ✅ **Carottes** - Freepik + Unsplash fallback
11. ✅ **Oignons** - Freepik + Unsplash fallback
12. ✅ **Pommes de terre** - Freepik + Unsplash fallback
13. ✅ **Choux** - Freepik + Unsplash fallback
14. ✅ **Aubergines** - Freepik + Unsplash fallback
15. ✅ **Poivrons** - Freepik + Unsplash fallback
16. ✅ **Salade** - Freepik + Unsplash fallback

### 🥩 Viandes (4 produits) - FoodiesFeed
17. ✅ **Bœuf haché** - FoodiesFeed + Unsplash fallback
18. ✅ **Poulet entier** - FoodiesFeed + Unsplash fallback
19. ✅ **Côtelettes de porc** - FoodiesFeed + Unsplash fallback
20. ✅ **Saucisses sachet** - FoodiesFeed + Unsplash fallback

### 🐟 Poissons (2 produits) - Unsplash
21. ✅ **Sardines ANY boîte de conserve** - Unsplash
22. ✅ **Crevettes** - Unsplash

### 🥛 Produits Laitiers (4 produits) - Pexels + NIDO
23. ✅ **Lait entier NIDO 2.5KG** - Site officiel Nestlé
24. ✅ **Yaourt naturel** - Pexels + Unsplash fallback
25. ✅ **Fromage GOMA** - Pexels + Unsplash fallback
26. ✅ **Beurre** - Pexels + Unsplash fallback

### 🍞 Boulangerie (3 produits) - Pâtisserie
27. ✅ **Pain de mie** - Sites pâtisserie + Unsplash fallback
28. ✅ **Baguette** - Sites pâtisserie + Unsplash fallback
29. ✅ **Croissants** - Sites pâtisserie + Unsplash fallback

### 🥤 Boissons (4 produits) - Sites officiels
30. ✅ **PQT Eau minérale** (Swissta, Eden, Alpina, Aqua, American Water) - Sites officiels + Unsplash fallback
31. ✅ **PQT Jus** (Fanta, Coca, Vitalo, Orangina) - Sites officiels + Unsplash fallback
32. ✅ **Soda** - Pexels + Unsplash fallback
33. ✅ **1KG Lait en poudre** - NIDO officiel

### 🛒 Épicerie (7 produits) - Pexels + Midema
34. ✅ **SAC Riz 25KG** - Pexels + Unsplash fallback
35. ✅ **Bidon Huile végétale** - Pexels + Unsplash fallback
36. ✅ **Sachet Sucre 5KG** - Pexels + Unsplash fallback
37. ✅ **Sachet Sel** - Pexels + Unsplash fallback
38. ✅ **SAC Farine de manioc 100KG** - Pexels + Unsplash fallback
39. ✅ **SAC Farine de semoule 25KG** - Midema officiel + Unsplash fallback
40. ✅ **SAC Haricots** - Pexels + Unsplash fallback

### ❄️ Surgelés (2 produits) - Pexels
41. ✅ **5G Légumes surgelés** - Pexels + Unsplash fallback
42. ✅ **1KG Poisson de mer** - Pexels + Unsplash fallback

### 🧴 Hygiène (3 produits) - Sites officiels
43. ✅ **Savon Monsavon** - monsavon.com + Unsplash fallback
44. ✅ **Dentifrice Colgate** - colgate.com + Unsplash fallback
45. ✅ **1PC Shampoing** - Sites de vente + Unsplash fallback

### 🧹 Entretien (2 produits) - Sites ménages
46. ✅ **Lessive** - Sites ménages + Unsplash fallback
47. ✅ **Détergent** - Sites ménages + Unsplash fallback

## 📊 Total : 47 produits configurés

## 🔧 Comment utiliser

1. **Ouvrir le site** : `index.html` dans votre navigateur
2. **Voir les images** : Les images se chargent automatiquement
3. **Vérifier dans la console** (F12) :
   ```javascript
   // Voir toutes les URLs générées
   window.ProductImages.generateAll()
   
   // Voir une image spécifique
   window.ProductImages.getImageUrlSync(1, 'Pommes', 'fruits')
   ```

## 📝 Notes

- Toutes les images utilisent Unsplash comme fallback si la source principale échoue
- Les images sont mises en cache pour éviter les requêtes répétées
- Open Food Facts API est utilisée pour les fruits (requête async)
- Les sites officiels sont utilisés quand disponibles




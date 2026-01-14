// Script pour obtenir des images réelles de produits alimentaires
// Utilise l'API Unsplash (gratuite) pour obtenir des images

const products = [
    { id: 1, name: 'Pommes rouges', search: 'red apples fresh', category: 'fruits' },
    { id: 2, name: 'Bananes', search: 'fresh bananas', category: 'fruits' },
    { id: 3, name: 'Oranges', search: 'fresh oranges', category: 'fruits' },
    { id: 4, name: 'Tomates fraîches', search: 'fresh tomatoes', category: 'legumes' },
    { id: 5, name: 'Carottes', search: 'fresh carrots', category: 'legumes' },
    { id: 6, name: 'Salade verte', search: 'fresh lettuce', category: 'legumes' },
    { id: 7, name: 'Poulet entier', search: 'whole chicken', category: 'viandes' },
    { id: 8, name: 'Bœuf haché', search: 'ground beef', category: 'viandes' },
    { id: 9, name: 'Eau minérale', search: 'mineral water bottle', category: 'boissons' },
    { id: 10, name: 'Jus d\'orange', search: 'orange juice', category: 'boissons' },
    { id: 11, name: 'Coca-Cola', search: 'coca cola bottle', category: 'boissons' },
    { id: 12, name: 'Riz parfumé', search: 'rice grains', category: 'epicerie' }
];

// URLs d'images depuis Unsplash (gratuit, pas besoin d'API key pour les images publiques)
// Format: https://source.unsplash.com/400x400/?[search-term]

function getImageUrl(product) {
    // Utiliser Unsplash Source API (gratuit, pas besoin de clé API)
    return `https://source.unsplash.com/400x400/?${encodeURIComponent(product.search)}`;
}

// Alternative: Utiliser Pexels (meilleure qualité)
function getPexelsImageUrl(product) {
    // Pexels API nécessite une clé, mais on peut utiliser leurs images directement
    // Pour l'instant, on utilise Unsplash qui est plus simple
    return getImageUrl(product);
}

// Générer les URLs d'images pour tous les produits
const productImages = products.map(product => ({
    ...product,
    imageUrl: getImageUrl(product)
}));

// Exporter pour utilisation dans l'application
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { productImages, getImageUrl };
}

// Pour utilisation directe dans le navigateur
if (typeof window !== 'undefined') {
    window.productImages = productImages;
    window.getImageUrl = getImageUrl;
}

console.log('Images générées pour', productImages.length, 'produits');





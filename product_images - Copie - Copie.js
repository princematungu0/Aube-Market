// ============================================
// PRODUCT IMAGES - Génération d'images pour tous les produits
// ============================================

// URLs directes des sites officiels
const OFFICIAL_IMAGE_URLS = {
    // NIDO - Site officiel Nestlé
    'nido': 'https://www.nestle.com/sites/default/files/asset-library/publishingimages/brands/nido/nido-powdered-milk.jpg',
    
    // Eaux minérales - Sites officiels
    'swissta': 'https://source.unsplash.com/800x800/?swissta-mineral-water-bottle',
    'eden': 'https://source.unsplash.com/800x800/?eden-mineral-water',
    'alpina': 'https://source.unsplash.com/800x800/?alpina-water-bottle',
    'aqua': 'https://source.unsplash.com/800x800/?aqua-water-bottle',
    'american-water': 'https://source.unsplash.com/800x800/?american-water-bottle',
    
    // Jus - Sites officiels
    'fanta': 'https://www.coca-cola.com/content/dam/onexp/za/en/brands/fanta/fanta-orange.jpg',
    'coca': 'https://www.coca-cola.com/content/dam/onexp/za/en/brands/coca-cola/coca-cola.jpg',
    'vitalo': 'https://source.unsplash.com/800x800/?vitalo-juice',
    'orangina': 'https://source.unsplash.com/800x800/?orangina-juice',
    
    // Hygiène - Sites officiels
    'monsavon': 'https://source.unsplash.com/800x800/?monsavon-soap',
    'colgate': 'https://source.unsplash.com/800x800/?colgate-toothpaste',
    
    // Midema
    'midema': 'https://source.unsplash.com/800x800/?semolina-flour-midema'
};

// Configuration complète des images par produit
const PRODUCT_IMAGE_CONFIG = {
    // ============================================
    // 🍎 FRUITS (8 produits) - Open Food Facts
    // ============================================
    1: { 
        name: 'Pommes', 
        source: 'openfoodfacts', 
        search: 'pommes apples red fresh', 
        category: 'fruits',
        fallback: 'https://source.unsplash.com/800x800/?red-apples-fresh'
    },
    2: { 
        name: 'Bananes', 
        source: 'openfoodfacts', 
        search: 'bananes bananas yellow fresh', 
        category: 'fruits',
        fallback: 'https://source.unsplash.com/800x800/?fresh-bananas-yellow'
    },
    3: { 
        name: 'Oranges', 
        source: 'openfoodfacts', 
        search: 'oranges fresh fruit', 
        category: 'fruits',
        fallback: 'https://source.unsplash.com/800x800/?fresh-oranges-fruit'
    },
    4: { 
        name: 'Mangues', 
        source: 'openfoodfacts', 
        search: 'mangues mangoes fresh', 
        category: 'fruits',
        fallback: 'https://source.unsplash.com/800x800/?fresh-mangoes'
    },
    5: { 
        name: 'Ananas', 
        source: 'openfoodfacts', 
        search: 'ananas pineapple fresh', 
        category: 'fruits',
        fallback: 'https://source.unsplash.com/800x800/?fresh-pineapple'
    },
    6: { 
        name: 'Raisins', 
        source: 'openfoodfacts', 
        search: 'raisins grapes fresh', 
        category: 'fruits',
        fallback: 'https://source.unsplash.com/800x800/?fresh-grapes'
    },
    7: { 
        name: 'Pastèques', 
        source: 'openfoodfacts', 
        search: 'pastèques watermelon fresh', 
        category: 'fruits',
        fallback: 'https://source.unsplash.com/800x800/?fresh-watermelon'
    },
    8: { 
        name: 'Avocats', 
        source: 'openfoodfacts', 
        search: 'avocats avocados fresh', 
        category: 'fruits',
        fallback: 'https://source.unsplash.com/800x800/?fresh-avocados'
    },
    
    // ============================================
    // 🥕 LÉGUMES (8 produits) - Freepik
    // ============================================
    9: { 
        name: 'Tomates', 
        source: 'freepik', 
        search: 'tomates tomatoes red fresh', 
        category: 'legumes',
        fallback: 'https://source.unsplash.com/800x800/?fresh-red-tomatoes'
    },
    10: { 
        name: 'Carottes', 
        source: 'freepik', 
        search: 'carottes carrots orange fresh', 
        category: 'legumes',
        fallback: 'https://source.unsplash.com/800x800/?fresh-orange-carrots'
    },
    11: { 
        name: 'Oignons', 
        source: 'freepik', 
        search: 'oignons onions fresh', 
        category: 'legumes',
        fallback: 'https://source.unsplash.com/800x800/?fresh-onions'
    },
    12: { 
        name: 'Pommes de terre', 
        source: 'freepik', 
        search: 'pommes de terre potatoes fresh', 
        category: 'legumes',
        fallback: 'https://source.unsplash.com/800x800/?fresh-potatoes'
    },
    13: { 
        name: 'Choux', 
        source: 'freepik', 
        search: 'choux cabbage fresh', 
        category: 'legumes',
        fallback: 'https://source.unsplash.com/800x800/?fresh-cabbage'
    },
    14: { 
        name: 'Aubergines', 
        source: 'freepik', 
        search: 'aubergines eggplant fresh', 
        category: 'legumes',
        fallback: 'https://source.unsplash.com/800x800/?fresh-eggplant'
    },
    15: { 
        name: 'Poivrons', 
        source: 'freepik', 
        search: 'poivrons bell peppers fresh', 
        category: 'legumes',
        fallback: 'https://source.unsplash.com/800x800/?fresh-bell-peppers'
    },
    16: { 
        name: 'Salade', 
        source: 'freepik', 
        search: 'salade lettuce fresh green', 
        category: 'legumes',
        fallback: 'https://source.unsplash.com/800x800/?fresh-green-lettuce'
    },
    
    // ============================================
    // 🥩 VIANDES (4 produits) - FoodiesFeed
    // ============================================
    17: { 
        name: 'Bœuf haché', 
        source: 'foodiesfeed', 
        search: 'ground beef meat fresh', 
        category: 'viandes',
        fallback: 'https://source.unsplash.com/800x800/?ground-beef-meat'
    },
    18: { 
        name: 'Poulet entier', 
        source: 'foodiesfeed', 
        search: 'whole chicken fresh', 
        category: 'viandes',
        fallback: 'https://source.unsplash.com/800x800/?whole-chicken-fresh'
    },
    19: { 
        name: 'Côtelettes de porc', 
        source: 'foodiesfeed', 
        search: 'pork chops meat fresh', 
        category: 'viandes',
        fallback: 'https://source.unsplash.com/800x800/?pork-chops-fresh'
    },
    20: { 
        name: 'Saucisses sachet', 
        source: 'foodiesfeed', 
        search: 'sausages fresh pack', 
        category: 'viandes',
        fallback: 'https://source.unsplash.com/800x800/?fresh-sausages-pack'
    },
    
    // ============================================
    // 🐟 POISSONS (2 produits) - Unsplash
    // ============================================
    21: { 
        name: 'Sardines ANY boîte de conserve', 
        source: 'unsplash', 
        search: 'canned sardines tin', 
        category: 'poissons',
        fallback: 'https://source.unsplash.com/800x800/?canned-sardines-tin'
    },
    22: { 
        name: 'Crevettes', 
        source: 'unsplash', 
        search: 'fresh shrimp seafood', 
        category: 'poissons',
        fallback: 'https://source.unsplash.com/800x800/?fresh-shrimp-seafood'
    },
    
    // ============================================
    // 🥛 PRODUITS LAITIERS (4 produits) - Pexels + NIDO
    // ============================================
    23: { 
        name: 'Lait entier NIDO 2.5KG', 
        source: 'nido', 
        search: 'nido milk powder 2.5kg', 
        category: 'laitiers',
        fallback: 'https://source.unsplash.com/800x800/?nido-milk-powder'
    },
    24: { 
        name: 'Yaourt naturel', 
        source: 'pexels', 
        search: 'natural yogurt', 
        category: 'laitiers',
        fallback: 'https://source.unsplash.com/800x800/?natural-yogurt'
    },
    25: { 
        name: 'Fromage GOMA', 
        source: 'pexels', 
        search: 'goma cheese', 
        category: 'laitiers',
        fallback: 'https://source.unsplash.com/800x800/?goma-cheese'
    },
    26: { 
        name: 'Beurre', 
        source: 'pexels', 
        search: 'butter fresh', 
        category: 'laitiers',
        fallback: 'https://source.unsplash.com/800x800/?fresh-butter'
    },
    
    // ============================================
    // 🍞 BOULANGERIE (3 produits) - Pâtisserie
    // ============================================
    27: { 
        name: 'Pain de mie', 
        source: 'patisserie', 
        search: 'sliced bread white bread', 
        category: 'boulangerie',
        fallback: 'https://source.unsplash.com/800x800/?sliced-white-bread'
    },
    28: { 
        name: 'Baguette', 
        source: 'patisserie', 
        search: 'french baguette bread', 
        category: 'boulangerie',
        fallback: 'https://source.unsplash.com/800x800/?french-baguette-bread'
    },
    29: { 
        name: 'Croissants', 
        source: 'patisserie', 
        search: 'fresh croissants pastry', 
        category: 'boulangerie',
        fallback: 'https://source.unsplash.com/800x800/?fresh-croissants'
    },
    
    // ============================================
    // 🥤 BOISSONS (4 produits) - Sites officiels
    // ============================================
    30: { 
        name: 'PQT Eau minérale', 
        source: 'official', 
        brand: 'swissta', 
        search: 'eau minérale swissta eden alpina aqua american water', 
        category: 'boissons',
        fallback: 'https://source.unsplash.com/800x800/?mineral-water-bottles-pack'
    },
    31: { 
        name: 'PQT Jus', 
        source: 'official', 
        brand: 'fanta', 
        search: 'jus fanta coca vitalo orangina', 
        category: 'boissons',
        fallback: 'https://source.unsplash.com/800x800/?orange-juice-fanta-coca'
    },
    32: { 
        name: 'Soda', 
        source: 'pexels', 
        search: 'soda soft drink bottle', 
        category: 'boissons',
        fallback: 'https://source.unsplash.com/800x800/?soda-soft-drink-bottle'
    },
    33: { 
        name: '1KG Lait en poudre', 
        source: 'nido', 
        search: 'nido milk powder 1kg', 
        category: 'boissons',
        fallback: 'https://source.unsplash.com/800x800/?nido-milk-powder-1kg'
    },
    
    // ============================================
    // 🛒 ÉPICERIE (7 produits) - Pexels + Midema
    // ============================================
    34: { 
        name: 'SAC Riz 25KG', 
        source: 'pexels', 
        search: 'rice bag 25kg', 
        category: 'epicerie',
        fallback: 'https://source.unsplash.com/800x800/?rice-bag-25kg'
    },
    35: { 
        name: 'Bidon Huile végétale', 
        source: 'pexels', 
        search: 'vegetable oil bottle 5l', 
        category: 'epicerie',
        fallback: 'https://source.unsplash.com/800x800/?vegetable-oil-bottle-5l'
    },
    36: { 
        name: 'Sachet Sucre 5KG', 
        source: 'pexels', 
        search: 'sugar bag 5kg', 
        category: 'epicerie',
        fallback: 'https://source.unsplash.com/800x800/?sugar-bag-5kg'
    },
    37: { 
        name: 'Sachet Sel', 
        source: 'pexels', 
        search: 'salt bag', 
        category: 'epicerie',
        fallback: 'https://source.unsplash.com/800x800/?salt-bag'
    },
    38: { 
        name: 'SAC Farine de manioc 100KG', 
        source: 'pexels', 
        search: 'cassava flour bag 100kg', 
        category: 'epicerie',
        fallback: 'https://source.unsplash.com/800x800/?cassava-flour-bag-100kg'
    },
    39: { 
        name: 'SAC Farine de semoule 25KG', 
        source: 'midema', 
        search: 'semolina flour 25kg midema', 
        category: 'epicerie',
        fallback: 'https://source.unsplash.com/800x800/?semolina-flour-bag-25kg'
    },
    40: { 
        name: 'SAC Haricots', 
        source: 'pexels', 
        search: 'beans bag', 
        category: 'epicerie',
        fallback: 'https://source.unsplash.com/800x800/?beans-bag'
    },
    
    // ============================================
    // ❄️ SURGELÉS (2 produits) - Pexels
    // ============================================
    41: { 
        name: '5G Légumes surgelés', 
        source: 'pexels', 
        search: 'frozen vegetables', 
        category: 'surgeles',
        fallback: 'https://source.unsplash.com/800x800/?frozen-vegetables'
    },
    42: { 
        name: '1KG Poisson de mer', 
        source: 'pexels', 
        search: 'sea fish frozen', 
        category: 'surgeles',
        fallback: 'https://source.unsplash.com/800x800/?frozen-sea-fish'
    },
    
    // ============================================
    // 🧴 HYGIÈNE (3 produits) - Sites officiels
    // ============================================
    43: { 
        name: 'Savon Monsavon', 
        source: 'monsavon', 
        search: 'savon monsavon soap', 
        category: 'hygiene',
        fallback: 'https://source.unsplash.com/800x800/?monsavon-soap'
    },
    44: { 
        name: 'Dentifrice Colgate', 
        source: 'colgate', 
        search: 'dentifrice colgate toothpaste', 
        category: 'hygiene',
        fallback: 'https://source.unsplash.com/800x800/?colgate-toothpaste'
    },
    45: { 
        name: '1PC Shampoing', 
        source: 'shampoing', 
        search: 'shampoo bottle', 
        category: 'hygiene',
        fallback: 'https://source.unsplash.com/800x800/?shampoo-bottle'
    },
    
    // ============================================
    // 🧹 ENTRETIEN (2 produits) - Sites ménages
    // ============================================
    46: { 
        name: 'Lessive', 
        source: 'menage', 
        search: 'laundry detergent', 
        category: 'entretien',
        fallback: 'https://source.unsplash.com/800x800/?laundry-detergent'
    },
    47: { 
        name: 'Détergent', 
        source: 'menage', 
        search: 'dish soap detergent', 
        category: 'entretien',
        fallback: 'https://source.unsplash.com/800x800/?dish-soap-detergent'
    }
};

// Cache des images pour éviter les requêtes répétées
const IMAGE_CACHE = {};

// Fonction pour obtenir l'image depuis Open Food Facts (API)
async function getOpenFoodFactsImage(productName) {
    try {
        const searchTerm = encodeURIComponent(productName.toLowerCase().split(' ')[0]);
        const response = await fetch(`https://world.openfoodfacts.org/cgi/search.pl?search_terms=${searchTerm}&page_size=1&json=true&fields=image_url,product_name`);
        const data = await response.json();
        
        if (data.products && data.products.length > 0) {
            const product = data.products[0];
            if (product.image_url) {
                return product.image_url;
            }
        }
    } catch (error) {
        console.warn('Open Food Facts API error:', error);
    }
    return null;
}

// Fonction pour obtenir l'URL d'image selon la source
function getImageUrlBySource(source, searchTerm, brand = null, fallback = null) {
    // Utiliser le fallback si fourni
    if (fallback) {
        // On essaie d'abord la source principale, puis le fallback
    }
    
    switch (source) {
        case 'openfoodfacts':
            // Retourner une URL Unsplash en fallback (Open Food Facts nécessite async)
            return fallback || `https://source.unsplash.com/800x800/?${encodeURIComponent(searchTerm)}`;
            
        case 'freepik':
            // Freepik nécessite une clé API, utiliser Unsplash comme fallback
            return fallback || `https://source.unsplash.com/800x800/?${encodeURIComponent(searchTerm)}`;
            
        case 'foodiesfeed':
            // FoodiesFeed - utiliser Unsplash comme fallback
            return fallback || `https://source.unsplash.com/800x800/?${encodeURIComponent(searchTerm)}`;
            
        case 'unsplash':
            return fallback || `https://source.unsplash.com/800x800/?${encodeURIComponent(searchTerm)}`;
            
        case 'pexels':
            // Pexels - utiliser Unsplash comme fallback (Pexels nécessite une clé API)
            return fallback || `https://source.unsplash.com/800x800/?${encodeURIComponent(searchTerm)}`;
            
        case 'patisserie':
            return fallback || `https://source.unsplash.com/800x800/?${encodeURIComponent(searchTerm)}`;
            
        case 'shampoing':
            return fallback || `https://source.unsplash.com/800x800/?shampoo-bottle-product`;
            
        case 'menage':
            return fallback || `https://source.unsplash.com/800x800/?${encodeURIComponent(searchTerm)}`;
            
        case 'nido':
            // Utiliser l'URL officielle NIDO si disponible
            if (OFFICIAL_IMAGE_URLS.nido) {
                return OFFICIAL_IMAGE_URLS.nido;
            }
            return fallback || `https://source.unsplash.com/800x800/?nido-milk-powder`;
            
        case 'official':
            // Utiliser l'URL officielle de la marque si disponible
            if (brand && OFFICIAL_IMAGE_URLS[brand]) {
                return OFFICIAL_IMAGE_URLS[brand];
            }
            return fallback || `https://source.unsplash.com/800x800/?${encodeURIComponent(searchTerm)}`;
            
        case 'monsavon':
            if (OFFICIAL_IMAGE_URLS.monsavon) {
                return OFFICIAL_IMAGE_URLS.monsavon;
            }
            return fallback || `https://source.unsplash.com/800x800/?monsavon-soap`;
            
        case 'colgate':
            if (OFFICIAL_IMAGE_URLS.colgate) {
                return OFFICIAL_IMAGE_URLS.colgate;
            }
            return fallback || `https://source.unsplash.com/800x800/?colgate-toothpaste`;
            
        case 'midema':
            if (OFFICIAL_IMAGE_URLS.midema) {
                return OFFICIAL_IMAGE_URLS.midema;
            }
            return fallback || `https://source.unsplash.com/800x800/?semolina-flour`;
            
        default:
            return fallback || `https://source.unsplash.com/800x800/?${encodeURIComponent(searchTerm)}`;
    }
}

// Fonction principale synchrone pour obtenir l'URL d'image
function getProductImageUrlSync(productId, productName, category) {
    // Vérifier le cache
    if (IMAGE_CACHE[productId]) {
        return IMAGE_CACHE[productId];
    }
    
    const config = PRODUCT_IMAGE_CONFIG[productId];
    if (!config) {
        // Fallback générique basé sur le nom
        const url = `https://source.unsplash.com/800x800/?${encodeURIComponent(productName)}`;
        IMAGE_CACHE[productId] = url;
        return url;
    }
    
    // Obtenir l'URL selon la source avec fallback
    const url = getImageUrlBySource(
        config.source, 
        config.search || productName, 
        config.brand,
        config.fallback
    );
    IMAGE_CACHE[productId] = url;
    
    return url;
}

// Fonction asynchrone pour Open Food Facts (pour les fruits)
async function getProductImageUrlAsync(productId, productName, category) {
    const config = PRODUCT_IMAGE_CONFIG[productId];
    if (!config) {
        return getProductImageUrlSync(productId, productName, category);
    }
    
    // Si c'est Open Food Facts, essayer l'API
    if (config.source === 'openfoodfacts') {
        const offImage = await getOpenFoodFactsImage(config.search || productName);
        if (offImage) {
            IMAGE_CACHE[productId] = offImage;
            return offImage;
        }
        // Si l'API échoue, utiliser le fallback
        return getImageUrlBySource(config.source, config.search, config.brand, config.fallback);
    }
    
    // Sinon utiliser la version synchrone
    return getProductImageUrlSync(productId, productName, category);
}

// Fonction pour générer toutes les URLs d'images
function generateAllProductImages() {
    const images = {};
    Object.keys(PRODUCT_IMAGE_CONFIG).forEach(productId => {
        const config = PRODUCT_IMAGE_CONFIG[productId];
        images[productId] = getProductImageUrlSync(
            parseInt(productId), 
            config.name, 
            config.category
        );
    });
    return images;
}

// Export pour utilisation globale
if (typeof window !== 'undefined') {
    window.ProductImages = {
        getImageUrl: getProductImageUrlAsync,
        getImageUrlSync: getProductImageUrlSync,
        generateAll: generateAllProductImages,
        config: PRODUCT_IMAGE_CONFIG,
        officialUrls: OFFICIAL_IMAGE_URLS,
        cache: IMAGE_CACHE
    };
}

console.log('✅ Système d\'images produits initialisé avec', Object.keys(PRODUCT_IMAGE_CONFIG).length, 'produits');
console.log('📸 Pour voir toutes les URLs d\'images, tapez: window.ProductImages.generateAll()');

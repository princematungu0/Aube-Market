// ============================================
// AUBE MARKET - Application Complète
// ============================================

// Configuration Orange Money
const ORANGE_MONEY_NUMBER = '+243852669316';
const DELIVERY_COST = 10000; // FCFA

// Fonction pour obtenir l'URL d'image depuis les sources spécifiques
function getProductImageUrl(productId, productName, searchTerm) {
    // Utiliser le nouveau système d'images si disponible
    if (typeof window !== 'undefined' && window.ProductImages) {
        return window.ProductImages.getImageUrlSync(productId, productName, searchTerm);
    }
    // Fallback vers Unsplash
    return `https://source.unsplash.com/800x800/?${encodeURIComponent(searchTerm)}`;
}

// Tous les produits depuis PRODUCTS_LIST.md avec prix corrects
const products = [
    // 🍎 FRUITS (8 produits)
    { id: 1, name: '1KG Pommes', category: 'fruits', price: 4500, unit: 'kg', icon: '🍎', imageUrl: getProductImageUrl(1, 'Pommes', 'red apples fresh'), badge: null },
    { id: 2, name: '1KG Bananes', category: 'fruits', price: 3200, unit: 'kg', icon: '🍌', imageUrl: getProductImageUrl(2, 'Bananes', 'fresh bananas yellow'), badge: 'Promo' },
    { id: 3, name: '1KG Oranges', category: 'fruits', price: 3899, unit: 'kg', icon: '🍊', imageUrl: getProductImageUrl(3, 'Oranges', 'fresh oranges fruit'), badge: null },
    { id: 4, name: '1KG Mangues', category: 'fruits', price: 3500, unit: 'kg', icon: '🥭', imageUrl: getProductImageUrl(4, 'Mangues', 'fresh mangoes'), badge: null },
    { id: 5, name: '1KG Ananas', category: 'fruits', price: 8000, unit: 'kg', icon: '🍍', imageUrl: getProductImageUrl(5, 'Ananas', 'fresh pineapple'), badge: null },
    { id: 6, name: '1KG Raisins', category: 'fruits', price: 4500, unit: 'kg', icon: '🍇', imageUrl: getProductImageUrl(6, 'Raisins', 'fresh grapes'), badge: null },
    { id: 7, name: '1KG Pastèques', category: 'fruits', price: 7000, unit: 'kg', icon: '🍉', imageUrl: getProductImageUrl(7, 'Pastèques', 'fresh watermelon'), badge: 'Promo' },
    { id: 8, name: '1KG Avocats', category: 'fruits', price: 3500, unit: 'kg', icon: '🥑', imageUrl: getProductImageUrl(8, 'Avocats', 'fresh avocados'), badge: null },
    
    // 🥕 LÉGUMES (8 produits)
    { id: 9, name: '1KG Tomates', category: 'legumes', price: 6600, unit: 'kg', icon: '🍅', imageUrl: getProductImageUrl(9, 'Tomates', 'fresh tomatoes red'), badge: null },
    { id: 10, name: '1KG Carottes', category: 'legumes', price: 4200, unit: 'kg', icon: '🥕', imageUrl: getProductImageUrl(10, 'Carottes', 'fresh carrots orange'), badge: null },
    { id: 11, name: '1KG Oignons', category: 'legumes', price: 3900, unit: 'kg', icon: '🧅', imageUrl: getProductImageUrl(11, 'Oignons', 'fresh onions'), badge: null },
    { id: 12, name: '1KG Pommes de terre', category: 'legumes', price: 5800, unit: 'kg', icon: '🥔', imageUrl: getProductImageUrl(12, 'Pommes de terre', 'fresh potatoes'), badge: null },
    { id: 13, name: '1KG Choux', category: 'legumes', price: 3800, unit: 'kg', icon: '🥬', imageUrl: getProductImageUrl(13, 'Choux', 'fresh cabbage'), badge: null },
    { id: 14, name: '1KG Aubergines', category: 'legumes', price: 3500, unit: 'kg', icon: '🍆', imageUrl: getProductImageUrl(14, 'Aubergines', 'fresh eggplant'), badge: null },
    { id: 15, name: '1KG Poivrons', category: 'legumes', price: 6500, unit: 'kg', icon: '🫑', imageUrl: getProductImageUrl(15, 'Poivrons', 'fresh bell peppers'), badge: null },
    { id: 16, name: '1KG Salade', category: 'legumes', price: 3500, unit: 'kg', icon: '🥬', imageUrl: getProductImageUrl(16, 'Salade', 'fresh lettuce green'), badge: null },
    
    // 🥩 VIANDES (4 produits)
    { id: 17, name: '1KG Bœuf haché', category: 'viandes', price: 25000, unit: 'kg', icon: '🥩', imageUrl: getProductImageUrl(17, 'Bœuf haché', 'ground beef fresh meat'), badge: 'Promo' },
    { id: 18, name: '1PC Poulet entier', category: 'viandes', price: 10000, unit: 'pièce', icon: '🍗', imageUrl: getProductImageUrl(18, 'Poulet entier', 'whole chicken fresh'), badge: null },
    { id: 19, name: '1KG Côtelettes de porc', category: 'viandes', price: 7500, unit: 'kg', icon: '🥩', imageUrl: getProductImageUrl(19, 'Côtelettes porc', 'pork chops fresh'), badge: null },
    { id: 20, name: '1PC Saucisses', category: 'viandes', price: 4500, unit: 'pièce', icon: '🌭', imageUrl: getProductImageUrl(20, 'Saucisses', 'fresh sausages'), badge: null },
    
    // 🐟 POISSONS (2 produits)
    { id: 21, name: '1PC Sardines ANY', category: 'poissons', price: 3000, unit: 'pièce', icon: '🐟', imageUrl: getProductImageUrl(21, 'Sardines', 'canned sardines'), badge: null },
    { id: 22, name: '1KG Crevettes', category: 'poissons', price: 9000, unit: 'kg', icon: '🦐', imageUrl: getProductImageUrl(22, 'Crevettes', 'fresh shrimp'), badge: null },
    
    // 🥛 PRODUITS LAITIERS (4 produits)
    { id: 23, name: 'Lait entier NIDO 2.5KG', category: 'laitiers', price: 77200, unit: 'paquet', icon: '🥛', imageUrl: getProductImageUrl(23, 'Lait NIDO', 'nido milk powder'), badge: null },
    { id: 24, name: 'Yaourt nature', category: 'laitiers', price: 1000, unit: 'pièce', icon: '🥛', imageUrl: getProductImageUrl(24, 'Yaourt', 'natural yogurt'), badge: null },
    { id: 25, name: '1KG Fromage GOMA', category: 'laitiers', price: 25500, unit: 'kg', icon: '🧀', imageUrl: getProductImageUrl(25, 'Fromage GOMA', 'goma cheese'), badge: null },
    { id: 26, name: 'Beurre', category: 'laitiers', price: 9500, unit: 'pièce', icon: '🧈', imageUrl: getProductImageUrl(26, 'Beurre', 'fresh butter'), badge: null },
    
    // 🍞 BOULANGERIE (3 produits)
    { id: 27, name: 'Pain de mie', category: 'boulangerie', price: 2500, unit: 'pièce', icon: '🍞', imageUrl: getProductImageUrl(27, 'Pain de mie', 'sliced bread'), badge: null },
    { id: 28, name: 'Baguette', category: 'boulangerie', price: 2500, unit: 'pièce', icon: '🥖', imageUrl: getProductImageUrl(28, 'Baguette', 'french baguette bread'), badge: null },
    { id: 29, name: 'Croissants', category: 'boulangerie', price: 3000, unit: 'pièce', icon: '🥐', imageUrl: getProductImageUrl(29, 'Croissants', 'fresh croissants'), badge: null },
    
    // 🥤 BOISSONS (4 produits)
    { id: 30, name: 'PQT Eau minérale', category: 'boissons', price: 5000, unit: 'paquet', icon: '💧', imageUrl: getProductImageUrl(30, 'Eau minérale', 'mineral water bottle pack'), badge: null },
    { id: 31, name: 'PQT Jus', category: 'boissons', price: 10000, unit: 'paquet', icon: '🧃', imageUrl: getProductImageUrl(31, 'Jus orange', 'orange juice pack'), badge: 'Promo' },
    { id: 32, name: 'Soda', category: 'boissons', price: 3500, unit: 'bouteille', icon: '🥤', imageUrl: getProductImageUrl(32, 'Soda', 'soft drink bottle'), badge: null },
    { id: 33, name: '1KG Lait en poudre NIDO', category: 'boissons', price: 5500, unit: 'kg', icon: '🥛', imageUrl: getProductImageUrl(33, 'Lait poudre', 'powdered milk nido'), badge: null },
    
    // 🛒 ÉPICERIE (7 produits)
    { id: 34, name: '25KG SAC Riz', category: 'epicerie', price: 71000, unit: 'sac', icon: '🍚', imageUrl: getProductImageUrl(34, 'Riz 25kg', 'rice bag 25kg'), badge: null },
    { id: 35, name: '5L Huile végétale', category: 'epicerie', price: 23500, unit: 'litre', icon: '🫒', imageUrl: getProductImageUrl(35, 'Huile végétale', 'vegetable oil 5l'), badge: null },
    { id: 36, name: '1KG Sucre', category: 'epicerie', price: 1500, unit: 'kg', icon: '🍬', imageUrl: getProductImageUrl(36, 'Sucre', 'white sugar'), badge: null },
    { id: 37, name: '1KG Sel', category: 'epicerie', price: 4000, unit: 'kg', icon: '🧂', imageUrl: getProductImageUrl(37, 'Sel', 'table salt'), badge: null },
    { id: 38, name: 'SAC Farine de manioc 100KG', category: 'epicerie', price: 190000, unit: 'sac', icon: '🌾', imageUrl: getProductImageUrl(38, 'Farine manioc', 'cassava flour 100kg'), badge: null },
    { id: 39, name: 'SAC Farine de semoule 25KG', category: 'epicerie', price: 47000, unit: 'sac', icon: '🌾', imageUrl: getProductImageUrl(39, 'Farine semoule', 'semolina flour 25kg'), badge: null },
    { id: 40, name: 'SAC Haricots 100KG', category: 'epicerie', price: 741000, unit: 'sac', icon: '🫘', imageUrl: getProductImageUrl(40, 'Haricots', 'beans 100kg bag'), badge: null },
    
    // ❄️ SURGELÉS (2 produits)
    { id: 41, name: '5G Légumes surgelés', category: 'surgeles', price: 3500, unit: 'paquet', icon: '🥦', imageUrl: getProductImageUrl(41, 'Légumes surgelés', 'frozen vegetables'), badge: null },
    { id: 42, name: '1KG Poisson de mer', category: 'surgeles', price: 10500, unit: 'kg', icon: '🐟', imageUrl: getProductImageUrl(42, 'Poisson mer', 'sea fish frozen'), badge: null },
    
    // 🧴 HYGIÈNE (3 produits)
    { id: 43, name: 'Savon Monsavon', category: 'hygiene', price: 3000, unit: 'pièce', icon: '🧼', imageUrl: getProductImageUrl(43, 'Savon Monsavon', 'monsavon soap'), badge: null },
    { id: 44, name: 'Dentifrice Colgate', category: 'hygiene', price: 4500, unit: 'pièce', icon: '🪥', imageUrl: getProductImageUrl(44, 'Dentifrice', 'colgate toothpaste'), badge: null },
    { id: 45, name: '1PC Shampoing', category: 'hygiene', price: 5000, unit: 'pièce', icon: '🧴', imageUrl: getProductImageUrl(45, 'Shampoing', 'shampoo bottle'), badge: null },
    
    // 🧹 ENTRETIEN (2 produits)
    { id: 46, name: 'Lessive', category: 'entretien', price: 4500, unit: 'paquet', icon: '🧺', imageUrl: getProductImageUrl(46, 'Lessive', 'laundry detergent'), badge: null },
    { id: 47, name: 'Détergent', category: 'entretien', price: 2000, unit: 'pièce', icon: '🧽', imageUrl: getProductImageUrl(47, 'Détergent', 'dish soap detergent'), badge: null }
];

// Panier - Recharger depuis localStorage
function loadCart() {
    try {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            cart = JSON.parse(savedCart);
        } else {
            cart = [];
        }
    } catch (e) {
        console.error('Erreur lors du chargement du panier:', e);
        cart = [];
    }
}

// Initialiser le panier
loadCart();

let currentCategory = 'all';
let deliveryType = 'delivery';
let userLocation = null;

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

async function initializeApp() {
    // Recharger le panier au démarrage
    loadCart();
    loadProducts();
    updateCartDisplay();
    updateCartCount();
    loadDeals();
    setupNavigation();
    requestLocation();
    
    // S'assurer que le panier est visible si nécessaire
    if (cart.length > 0) {
        console.log('Panier chargé avec', cart.length, 'articles');
    }
}

// Charger les produits
function loadProducts(category = 'all') {
    const grid = document.getElementById('products-grid');
    if (!grid) {
        console.warn('Élément products-grid non trouvé');
        return;
    }
    
    grid.innerHTML = '';
    
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);
    
    if (filteredProducts.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--gray-600);">
                <i class="fas fa-box-open" style="font-size: 64px; margin-bottom: 20px; opacity: 0.3;"></i>
                <p>Aucun produit dans cette catégorie</p>
            </div>
        `;
        return;
    }
    
    filteredProducts.forEach(product => {
        try {
            const card = createProductCard(product);
            if (card) {
                grid.appendChild(card);
            }
        } catch (error) {
            console.error('Erreur lors de la création de la carte produit:', product, error);
        }
    });
    
    console.log(`${filteredProducts.length} produits chargés pour la catégorie: ${category}`);
}

// Créer une carte produit
function createProductCard(product) {
    if (!product || !product.id) {
        console.error('Produit invalide:', product);
        return null;
    }
    
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const badgeHtml = product.badge 
        ? `<div class="product-badge">${product.badge}</div>` 
        : '';
    
    // S'assurer que l'imageUrl existe
    const imageUrl = product.imageUrl || getProductImageUrl(product.id, product.name, product.name);
    const imageContent = imageUrl 
        ? `<img src="${imageUrl}" alt="${product.name}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />`
        : '';
    const fallbackIcon = `<div style="display: ${imageUrl ? 'none' : 'flex'}; align-items: center; justify-content: center; font-size: 48px; width: 100%; height: 100%;">${product.icon || '📦'}</div>`;
    
    card.innerHTML = `
        <div class="product-image">
            ${badgeHtml}
            ${imageContent}
            ${fallbackIcon}
        </div>
        <div class="product-info">
            <div class="product-name">${product.name || 'Produit'}</div>
            <div class="product-details">Par ${product.unit || 'unité'}</div>
            <div class="product-price-row">
                <span class="product-price">${(product.price || 0).toLocaleString()} FC</span>
            </div>
            <button class="add-btn" onclick="addToCart(${product.id})">
                <i class="fas fa-plus"></i> Ajouter
            </button>
        </div>
    `;
    return card;
}

// Filtrer par catégorie
function filterCategory(category) {
    currentCategory = category;
    loadProducts(category);
    
    const header = document.querySelector('.section-header h2');
    if (header) {
        const categoryNames = {
            'all': 'Produits de saison près de chez vous',
            'fruits': 'Fruits frais',
            'legumes': 'Légumes frais',
            'viandes': 'Viandes',
            'poissons': 'Poissons',
            'laitiers': 'Produits laitiers',
            'boulangerie': 'Boulangerie',
            'boissons': 'Boissons',
            'epicerie': 'Épicerie',
            'surgeles': 'Surgelés',
            'hygiene': 'Hygiène',
            'entretien': 'Entretien'
        };
        header.textContent = categoryNames[category] || 'Produits';
    }
}

// Ajouter au panier
function addToCart(productId) {
    // Recharger le panier pour éviter les conflits
    loadCart();
    
    const product = products.find(p => p.id === productId);
    if (!product) {
        console.error('Produit non trouvé:', productId);
        return;
    }
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
        cart.push({ 
            ...product, 
            quantity: 1,
            imageUrl: product.imageUrl || getProductImageUrl(product.id, product.name, product.name)
        });
    }
    
    saveCart();
    updateCartDisplay();
    updateCartCount();
    showNotification(`${product.name} ajouté au panier!`);
}

// Mettre à jour l'affichage du panier
function updateCartDisplay() {
    // Recharger le panier pour être sûr
    loadCart();
    
    const cartItems = document.getElementById('cart-items');
    const subtotal = document.getElementById('cart-subtotal');
    const total = document.getElementById('cart-total');
    
    if (!cartItems) {
        console.warn('Élément cart-items non trouvé');
        return;
    }
    
    const subtotalAmount = cart.reduce((sum, item) => sum + ((item.price || 0) * (item.quantity || 1)), 0);
    const totalAmount = subtotalAmount + DELIVERY_COST;
    
    if (subtotal) subtotal.textContent = `${subtotalAmount.toLocaleString()} FC`;
    if (total) total.textContent = `${totalAmount.toLocaleString()} FC`;
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Votre panier est vide</p>
                <a href="index.html#produits" class="btn-luxury btn-outline" style="margin-top: 20px; display: inline-block;">Continuer les achats</a>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => {
            // S'assurer que l'imageUrl existe
            const imageUrl = item.imageUrl || getProductImageUrl(item.id, item.name, item.name);
            const imageContent = imageUrl 
                ? `<img src="${imageUrl}" alt="${item.name}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />`
                : '';
            const fallbackIcon = `<div style="display: ${imageUrl ? 'none' : 'flex'}; align-items: center; justify-content: center; font-size: 24px; width: 100%; height: 100%;">${item.icon || '📦'}</div>`;
            
            return `
                <div class="cart-item">
                    <div class="cart-item-image">
                        ${imageContent}
                        ${fallbackIcon}
                    </div>
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name || 'Produit'}</div>
                        <div class="cart-item-price">${(item.price || 0).toLocaleString()} FC</div>
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                            <span class="quantity-value">${item.quantity || 1}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                            <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Retirer">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }
}

// Mettre à jour la quantité
function updateQuantity(productId, change) {
    // Recharger le panier pour éviter les conflits
    loadCart();
    
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity = (item.quantity || 1) + change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartDisplay();
            updateCartCount();
        }
    }
}

// Retirer du panier
function removeFromCart(productId) {
    // Recharger le panier pour éviter les conflits
    loadCart();
    
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
    updateCartCount();
    showNotification('Article retiré du panier');
}

// Sauvegarder le panier
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Mettre à jour le compteur du panier
function updateCartCount() {
    // Recharger le panier pour être sûr d'avoir les dernières données
    loadCart();
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    
    // Mettre à jour tous les compteurs possibles
    const countElements = [
        document.getElementById('cart-count-header'),
        document.getElementById('nav-cart-count')
    ];
    
    countElements.forEach(element => {
        if (element) {
            element.textContent = totalItems;
        }
    });
}

// Afficher le panier
function showCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    if (sidebar) sidebar.classList.add('open');
    if (overlay) overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Fermer le panier
function closeCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('show');
    document.body.style.overflow = '';
}

// Passer la commande
async function checkout() {
    if (cart.length === 0) {
        alert('Votre panier est vide!');
        return;
    }
    
    // Rediriger vers la page de commande
    window.location.href = 'commande.html';
}

// Type de livraison
function setDeliveryType(type) {
    deliveryType = type;
    document.querySelectorAll('.delivery-option').forEach(btn => {
        btn.classList.remove('active');
    });
    if (event && event.target) {
        event.target.classList.add('active');
    }
    
    const timeElement = document.getElementById('delivery-time');
    if (timeElement) {
        timeElement.textContent = type === 'delivery' 
            ? 'Aujourd\'hui avant 14h30' 
            : 'Disponible maintenant';
    }
}

// Navigation active
function setActiveNav(element) {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    if (element) element.classList.add('active');
}

// Fermer la bannière promo
function closePromo() {
    const banner = document.querySelector('.promo-banner');
    if (banner) banner.style.display = 'none';
}

// Charger les promotions
function loadDeals() {
    const dealsGrid = document.getElementById('deals-grid');
    if (!dealsGrid) return;
    
    const deals = products.filter(p => p.badge === 'Promo');
    deals.forEach(product => {
        const card = createProductCard(product);
        dealsGrid.appendChild(card);
    });
}

// Géolocalisation
function requestLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                userLocation = {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude
                };
                console.log('Localisation obtenue:', userLocation);
            },
            (error) => {
                console.log('Erreur géolocalisation:', error);
            }
        );
    }
}

// Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--primary-green);
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideDown 0.3s ease;
        font-size: 14px;
        font-weight: 500;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Setup navigation
function setupNavigation() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            if (searchTerm) {
                const filtered = products.filter(p => 
                    p.name.toLowerCase().includes(searchTerm)
                );
                const grid = document.getElementById('products-grid');
                if (grid) {
                    grid.innerHTML = '';
                    filtered.forEach(product => {
                        grid.appendChild(createProductCard(product));
                    });
                }
            } else {
                loadProducts(currentCategory);
            }
        });
    }
}

// Ajouter les animations CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            transform: translateX(-50%) translateY(-20px);
            opacity: 0;
        }
        to {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
    }
    @keyframes slideUp {
        from {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
        to {
            transform: translateX(-50%) translateY(-20px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Export pour utilisation dans d'autres pages
if (typeof window !== 'undefined') {
    window.AubeMarket = {
        products,
        cart,
        ORANGE_MONEY_NUMBER,
        DELIVERY_COST,
        addToCart,
        updateCartDisplay,
        updateCartCount,
        saveCart,
        filterCategory,
        loadProducts,
        loadCart,
        updateQuantity,
        removeFromCart,
        showCart,
        closeCart,
        checkout,
        getProductImageUrl
    };
    
    // L'API sera chargée depuis api.js
    if (typeof API !== 'undefined') {
        window.AubeMarket.API = API;
    }
    
    console.log('✅ AubeMarket initialisé avec', products.length, 'produits');
}

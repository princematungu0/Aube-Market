// ============================================
// API BACKEND - AUBE MARKET
// ============================================

const API_BASE_URL = 'https://api.aubemarket.com/v1';

// API Backend Simulée
const API = {
    baseUrl: API_BASE_URL,
    
    // Obtenir tous les produits
    async getProducts() {
        return new Promise(resolve => {
            setTimeout(() => {
                const products = window.AubeMarket?.products || [];
                resolve({
                    success: true,
                    data: products,
                    total: products.length
                });
            }, 500);
        });
    },
    
    // Obtenir un produit par ID
    async getProductById(id) {
        return new Promise(resolve => {
            setTimeout(() => {
                const products = window.AubeMarket?.products || [];
                const product = products.find(p => p.id === id);
                resolve({
                    success: !!product,
                    data: product
                });
            }, 300);
        });
    },
    
    // Créer une commande
    async createOrder(orderData) {
        return new Promise(resolve => {
            setTimeout(() => {
                const order = {
                    id: 'ORD-' + Date.now(),
                    ...orderData,
                    status: 'pending',
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                };
                
                // Sauvegarder dans localStorage
                const orders = JSON.parse(localStorage.getItem('orders')) || [];
                orders.unshift(order);
                localStorage.setItem('orders', JSON.stringify(orders));
                
                resolve({
                    success: true,
                    data: order
                });
            }, 1000);
        });
    },
    
    // Traiter un paiement
    async processPayment(paymentData) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Validation
                if (!paymentData.amount || paymentData.amount <= 0) {
                    reject(new Error('Montant invalide'));
                    return;
                }
                
                const transaction = {
                    id: 'TXN-' + Date.now(),
                    ...paymentData,
                    status: paymentData.method === 'bank' ? 'pending' : 'completed',
                    createdAt: new Date().toISOString()
                };
                
                // Sauvegarder
                const transactions = JSON.parse(localStorage.getItem('transactions')) || [];
                transactions.unshift(transaction);
                localStorage.setItem('transactions', JSON.stringify(transactions));
                
                resolve({
                    success: true,
                    data: transaction
                });
            }, 1500);
        });
    },
    
    // Paiement Orange Money
    async processOrangeMoney(phoneNumber, amount) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Validation
                if (!phoneNumber || !phoneNumber.startsWith('+243')) {
                    reject(new Error('Numéro Orange Money invalide'));
                    return;
                }
                
                if (!amount || amount <= 0) {
                    reject(new Error('Montant invalide'));
                    return;
                }
                
                // Simuler le paiement Orange Money
                const transaction = {
                    id: 'OM-' + Date.now(),
                    phoneNumber: phoneNumber,
                    amount: amount,
                    method: 'orange_money',
                    status: 'completed',
                    createdAt: new Date().toISOString()
                };
                
                // Sauvegarder
                const transactions = JSON.parse(localStorage.getItem('transactions')) || [];
                transactions.unshift(transaction);
                localStorage.setItem('transactions', JSON.stringify(transactions));
                
                resolve({
                    success: true,
                    transactionId: transaction.id,
                    phoneNumber: phoneNumber,
                    amount: amount
                });
            }, 2000);
        });
    },
    
    // Obtenir les commandes
    async getOrders() {
        return new Promise(resolve => {
            setTimeout(() => {
                const orders = JSON.parse(localStorage.getItem('orders')) || [];
                resolve({
                    success: true,
                    data: orders
                });
            }, 500);
        });
    },
    
    // Obtenir les transactions
    async getTransactions() {
        return new Promise(resolve => {
            setTimeout(() => {
                const transactions = JSON.parse(localStorage.getItem('transactions')) || [];
                resolve({
                    success: true,
                    data: transactions
                });
            }, 500);
        });
    },
    
    // Mettre à jour le statut d'une commande
    async updateOrderStatus(orderId, status) {
        return new Promise(resolve => {
            setTimeout(() => {
                const orders = JSON.parse(localStorage.getItem('orders')) || [];
                const orderIndex = orders.findIndex(o => o.id === orderId);
                
                if (orderIndex !== -1) {
                    orders[orderIndex].status = status;
                    orders[orderIndex].updatedAt = new Date().toISOString();
                    localStorage.setItem('orders', JSON.stringify(orders));
                }
                
                resolve({
                    success: orderIndex !== -1,
                    data: orders[orderIndex]
                });
            }, 500);
        });
    },
    
    // Paiement Orange Money (alias pour compatibilité)
    async processOrangeMoneyPayment(phoneNumber, amount) {
        return this.processOrangeMoney(phoneNumber, amount);
    },
    
    // Paiement par virement bancaire
    async processBankTransfer(accountNumber, amount, bankName) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (!accountNumber || !amount || amount <= 0) {
                    reject(new Error('Informations de virement invalides'));
                    return;
                }
                
                const transaction = {
                    id: 'BANK-' + Date.now(),
                    accountNumber: accountNumber,
                    bankName: bankName || 'Banque non spécifiée',
                    amount: amount,
                    method: 'bank_transfer',
                    status: 'pending',
                    createdAt: new Date().toISOString()
                };
                
                const transactions = JSON.parse(localStorage.getItem('transactions')) || [];
                transactions.unshift(transaction);
                localStorage.setItem('transactions', JSON.stringify(transactions));
                
                resolve({
                    success: true,
                    transactionId: transaction.id,
                    data: transaction
                });
            }, 1500);
        });
    },
    
    // Paiement par carte bancaire
    async processCreditCardPayment(cardData) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Validation de la carte avec algorithme de Luhn
                const cardNumber = cardData.cardNumber.replace(/\s/g, '');
                if (!this.validateLuhn(cardNumber)) {
                    reject(new Error('Numéro de carte invalide'));
                    return;
                }
                
                if (!cardData.cardName || !cardData.expiryDate || !cardData.cvv) {
                    reject(new Error('Informations de carte incomplètes'));
                    return;
                }
                
                if (!cardData.amount || cardData.amount <= 0) {
                    reject(new Error('Montant invalide'));
                    return;
                }
                
                const transaction = {
                    id: 'CARD-' + Date.now(),
                    cardNumber: cardNumber.slice(-4), // Derniers 4 chiffres seulement
                    cardName: cardData.cardName,
                    amount: cardData.amount,
                    method: 'credit_card',
                    status: 'completed',
                    createdAt: new Date().toISOString()
                };
                
                const transactions = JSON.parse(localStorage.getItem('transactions')) || [];
                transactions.unshift(transaction);
                localStorage.setItem('transactions', JSON.stringify(transactions));
                
                resolve({
                    success: true,
                    transactionId: transaction.id,
                    data: transaction
                });
            }, 2000);
        });
    },
    
    // Algorithme de Luhn pour valider les cartes
    validateLuhn(cardNumber) {
        let sum = 0;
        let isEven = false;
        
        for (let i = cardNumber.length - 1; i >= 0; i--) {
            let digit = parseInt(cardNumber[i]);
            
            if (isEven) {
                digit *= 2;
                if (digit > 9) {
                    digit -= 9;
                }
            }
            
            sum += digit;
            isEven = !isEven;
        }
        
        return sum % 10 === 0;
    }
};

// Export pour utilisation globale
if (typeof window !== 'undefined') {
    if (!window.AubeMarket) {
        window.AubeMarket = {};
    }
    window.AubeMarket.API = API;
    
    // Attendre que app.js soit chargé pour initialiser
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            if (window.AubeMarket && window.AubeMarket.products) {
                console.log('API initialisée avec', window.AubeMarket.products.length, 'produits');
            }
        });
    } else {
        if (window.AubeMarket && window.AubeMarket.products) {
            console.log('API initialisée avec', window.AubeMarket.products.length, 'produits');
        }
    }
}

// Export pour Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = API;
}

console.log('API Backend initialisée');


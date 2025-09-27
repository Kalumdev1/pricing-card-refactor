/**
 * Composant de Carte de Prix Réutilisable
 * Permet de créer des cartes de prix dynamiques avec des paramètres personnalisables
 */

class PricingCard {
    constructor(options) {
        this.options = {
            title: 'Plan de Base',
            price: 9.99,
            period: '/mois',
            features: ['Fonctionnalité 1', 'Fonctionnalité 2'],
            buttonText: 'Commencer',
            buttonClass: 'primary',
            featured: false,
            planId: 'basic',
            onSelect: null,
            ...options
        };
    }

    /**
     * Génère le HTML de la carte
     */
    generateHTML() {
        const featuredClass = this.options.featured ? 'featured' : '';
        const buttonClass = this.options.buttonClass === 'secondary' ? 'btn secondary' : 'btn';
        
        return `
            <div class="pricing-card ${featuredClass}" data-plan="${this.options.planId}">
                <h2 class="title">${this.options.title}</h2>
                <p class="price">${this.options.price} $<span class="price-period">${this.options.period}</span></p>
                
                <ul class="features">
                    ${this.options.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
                
                <button class="${buttonClass}" onclick="pricingCardManager.selectPlan('${this.options.planId}', ${this.options.price})">
                    ${this.options.buttonText}
                </button>
            </div>
        `;
    }

    /**
     * Affiche la carte dans un conteneur
     */
    render(container) {
        if (typeof container === 'string') {
            container = document.querySelector(container);
        }
        
        if (container) {
            container.insertAdjacentHTML('beforeend', this.generateHTML());
        }
    }
}

/**
 * Gestionnaire des cartes de prix
 */
class PricingCardManager {
    constructor() {
        this.cards = [];
        this.selectedPlan = null;
    }

    /**
     * Ajoute une nouvelle carte
     */
    addCard(options) {
        const card = new PricingCard(options);
        this.cards.push(card);
        return card;
    }

    /**
     * Génère toutes les cartes dans un conteneur
     */
    renderAll(container) {
        if (typeof container === 'string') {
            container = document.querySelector(container);
        }
        
        if (container) {
            container.innerHTML = ''; // Vider le conteneur
            this.cards.forEach(card => card.render(container));
            this.animateCards();
        }
    }

    /**
     * Gère la sélection d'un plan
     */
    selectPlan(planId, price) {
        this.selectedPlan = { planId, price };
        
        // Animation de feedback
        const card = document.querySelector(`[data-plan="${planId}"]`);
        if (card) {
            card.style.transform = 'scale(0.95)';
            setTimeout(() => {
                card.style.transform = '';
            }, 150);
        }

        // Appeler le callback personnalisé si défini
        const cardConfig = this.cards.find(c => c.options.planId === planId);
        if (cardConfig && cardConfig.options.onSelect) {
            cardConfig.options.onSelect(planId, price);
        }

        // Notification par défaut
        this.showNotification(`Plan ${planId} sélectionné pour ${price}$/mois`);
        
        console.log(`Plan sélectionné: ${planId} - Prix: ${price}$`);
    }

    /**
     * Affiche une notification
     */
    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        const colors = {
            success: '#4CAF50',
            error: '#f44336',
            info: '#2196F3',
            warning: '#ff9800'
        };
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${colors[type] || colors.success};
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1000;
            font-family: 'Segoe UI', sans-serif;
            font-weight: 500;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 300px;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animation d'entrée
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Suppression automatique
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    /**
     * Animation d'entrée des cartes
     */
    animateCards() {
        const cards = document.querySelectorAll('.pricing-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(50px)';
            
            setTimeout(() => {
                card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 200);
        });
    }

    /**
     * Obtient le plan sélectionné
     */
    getSelectedPlan() {
        return this.selectedPlan;
    }

    /**
     * Réinitialise la sélection
     */
    resetSelection() {
        this.selectedPlan = null;
        const cards = document.querySelectorAll('.pricing-card');
        cards.forEach(card => {
            card.classList.remove('selected');
        });
    }
}

// Instance globale du gestionnaire
const pricingCardManager = new PricingCardManager();

// Exemple d'utilisation
document.addEventListener('DOMContentLoaded', function() {
    // Configuration des cartes
    const cardConfigs = [
        {
            title: 'Forfait de Base',
            price: 9.99,
            period: '/mois',
            features: [
                '1 Go de stockage',
                'Assistance de base',
                'Toutes les fonctionnalités principales',
                'Support par email'
            ],
            buttonText: 'Démarrer l\'essai',
            planId: 'basic',
            onSelect: (planId, price) => {
                console.log(`Redirection vers checkout pour ${planId}`);
                // window.location.href = `/checkout?plan=${planId}&price=${price}`;
            }
        },
        {
            title: 'Forfait Pro',
            price: 19.99,
            period: '/mois',
            features: [
                '10 Go de stockage',
                'Assistance prioritaire',
                'Toutes les fonctionnalités avancées',
                'Support 24/7',
                'Intégrations API'
            ],
            buttonText: 'Commencer maintenant',
            planId: 'pro',
            featured: true,
            onSelect: (planId, price) => {
                console.log(`Plan Pro sélectionné: ${price}$`);
            }
        },
        {
            title: 'Forfait Entreprise',
            price: 49.99,
            period: '/mois',
            features: [
                'Stockage illimité',
                'Assistance dédiée',
                'Fonctionnalités personnalisées',
                'Support téléphonique',
                'Formation personnalisée',
                'Gestion multi-utilisateurs'
            ],
            buttonText: 'Nous contacter',
            buttonClass: 'secondary',
            planId: 'enterprise',
            onSelect: (planId, price) => {
                console.log(`Contact pour plan entreprise: ${price}$`);
                // window.location.href = '/contact?plan=enterprise';
            }
        }
    ];

    // Créer et afficher les cartes
    cardConfigs.forEach(config => {
        pricingCardManager.addCard(config);
    });

    // Rendre toutes les cartes
    pricingCardManager.renderAll('.pricing-container');
});

// Gestion des événements de clavier pour l'accessibilité
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        const focusedElement = document.activeElement;
        if (focusedElement.classList.contains('btn')) {
            focusedElement.click();
        }
    }
});

// Export pour utilisation en module
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PricingCard, PricingCardManager };
}

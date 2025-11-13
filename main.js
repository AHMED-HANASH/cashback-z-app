// CashBack Z - Main JavaScript File
// Handles all interactions, animations, and functionality

// Global variables
let userBalance = 89.42;
let cartItems = [];
let currentTab = 'friends';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize animations
    initializeAnimations();
    
    // Initialize particles if on index page
    if (document.getElementById('particles')) {
        initializeParticles();
    }
    
    // Initialize boost timer if on index page
    if (document.getElementById('boost-timer')) {
        startBoostTimer();
    }
    
    // Initialize filter buttons if on rewards page
    if (document.querySelector('.filter-btn[data-filter]')) {
        initializeRewardFilters();
    }
    
    // Initialize social tabs if on social page
    if (document.querySelector('.filter-btn[data-tab]')) {
        initializeSocialTabs();
    }
    
    // Initialize text splitting for animations
    if (typeof Splitting !== 'undefined') {
        Splitting();
    }
    
    // Animate counters on page load
    animateCounters();
    
    console.log('CashBack Z initialized successfully');
}

// Animation Functions
function initializeAnimations() {
    // Animate cards on scroll
    const cards = document.querySelectorAll('.card-hover');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: entry.target,
                    opacity: [0, 1],
                    translateY: [50, 0],
                    duration: 800,
                    easing: 'easeOutCubic',
                    delay: Math.random() * 200
                });
            }
        });
    }, observerOptions);
    
    cards.forEach(card => {
        card.style.opacity = '0';
        observer.observe(card);
    });
    
    // Animate hero elements
    const heroElements = document.querySelectorAll('.floating');
    heroElements.forEach(element => {
        anime({
            targets: element,
            opacity: [0, 1],
            translateY: [30, 0],
            duration: 1000,
            easing: 'easeOutCubic',
            delay: 300
        });
    });
}

function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseFloat(counter.textContent.replace(/[$,]/g, ''));
        
        anime({
            targets: { value: 0 },
            value: target,
            duration: 2000,
            easing: 'easeOutCubic',
            update: function(anim) {
                const value = anim.animatables[0].target.value;
                if (counter.id === 'total-earned') {
                    counter.textContent = '$' + value.toFixed(2);
                } else if (counter.id === 'available-cashback') {
                    counter.textContent = '$' + value.toFixed(2);
                } else if (counter.id === 'next-reward') {
                    counter.textContent = '$' + value.toFixed(2);
                } else {
                    counter.textContent = Math.floor(value).toLocaleString();
                }
            }
        });
    });
}

// Particle System
function initializeParticles() {
    const app = new PIXI.Application({
        width: window.innerWidth,
        height: window.innerHeight,
        backgroundColor: 0x000000,
        backgroundAlpha: 0
    });
    
    const particleContainer = document.getElementById('particles');
    particleContainer.appendChild(app.view);
    
    // Create particle container
    const particles = new PIXI.Container();
    app.stage.addChild(particles);
    
    // Particle properties
    const particleCount = 50;
    const particleArray = [];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = new PIXI.Graphics();
        particle.beginFill(0x00F5FF, 0.3);
        particle.drawCircle(0, 0, Math.random() * 3 + 1);
        particle.endFill();
        
        particle.x = Math.random() * window.innerWidth;
        particle.y = Math.random() * window.innerHeight;
        particle.vx = (Math.random() - 0.5) * 2;
        particle.vy = (Math.random() - 0.5) * 2;
        
        particles.addChild(particle);
        particleArray.push(particle);
    }
    
    // Animate particles
    app.ticker.add(() => {
        particleArray.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            if (particle.x < 0) particle.x = window.innerWidth;
            if (particle.x > window.innerWidth) particle.x = 0;
            if (particle.y < 0) particle.y = window.innerHeight;
            if (particle.y > window.innerHeight) particle.y = 0;
            
            particle.alpha = 0.3 + Math.sin(Date.now() * 0.001 + particle.x * 0.01) * 0.2;
        });
    });
    
    // Handle resize
    window.addEventListener('resize', () => {
        app.renderer.resize(window.innerWidth, window.innerHeight);
    });
}

// Boost Timer
function startBoostTimer() {
    let hours = 2;
    let minutes = 34;
    let seconds = 56;
    
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    const participantsEl = document.getElementById('participants');
    
    setInterval(() => {
        seconds--;
        
        if (seconds < 0) {
            seconds = 59;
            minutes--;
            
            if (minutes < 0) {
                minutes = 59;
                hours--;
                
                if (hours < 0) {
                    // Timer expired - reset or handle accordingly
                    hours = 2;
                    minutes = 34;
                    seconds = 56;
                }
            }
        }
        
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
        
        // Randomly update participants count
        if (Math.random() < 0.1 && participantsEl) {
            const current = parseInt(participantsEl.textContent.replace(',', ''));
            const change = Math.floor(Math.random() * 10) - 5;
            const newCount = Math.max(1000, current + change);
            participantsEl.textContent = newCount.toLocaleString();
        }
    }, 1000);
}

// Dashboard Functions
function showCategoryDetails(category) {
    const modal = document.getElementById('category-modal');
    const title = document.getElementById('modal-title');
    const content = document.getElementById('modal-content');
    
    const categoryData = {
        gaming: {
            title: '🎮 Gaming Cashback',
            content: `
                <div class="space-y-6">
                    <div class="grid grid-cols-2 gap-4">
                        <div class="glass-card p-4 text-center">
                            <div class="text-2xl mb-2">🎮</div>
                            <div class="font-bold text-cyber-green">15%</div>
                            <div class="text-sm text-silver-chrome">Steam Winter Sale</div>
                        </div>
                        <div class="glass-card p-4 text-center">
                            <div class="text-2xl mb-2">🎯</div>
                            <div class="font-bold text-neon-pink">12%</div>
                            <div class="text-sm text-silver-chrome">Epic Games Store</div>
                        </div>
                        <div class="glass-card p-4 text-center">
                            <div class="text-2xl mb-2">🚀</div>
                            <div class="font-bold text-cyber-green">10%</div>
                            <div class="text-sm text-silver-chrome">PlayStation Store</div>
                        </div>
                        <div class="glass-card p-4 text-center">
                            <div class="text-2xl mb-2">⚡</div>
                            <div class="font-bold text-neon-pink">8%</div>
                            <div class="text-sm text-silver-chrome">Xbox Game Pass</div>
                        </div>
                    </div>
                    <div class="text-center">
                        <button onclick="linkAccount('gaming')" class="bg-gradient-to-r from-cyber-green to-electric-cyan text-deep-space px-6 py-3 rounded-full font-semibold">
                            Link Gaming Account
                        </button>
                    </div>
                </div>
            `
        },
        streaming: {
            title: '📺 Streaming Cashback',
            content: `
                <div class="space-y-6">
                    <div class="bg-gradient-to-r from-neon-pink to-purple-600 p-4 rounded-lg text-center">
                        <div class="text-2xl mb-2">🔥 BOOST ACTIVE</div>
                        <div class="text-3xl font-bold">20% CASHBACK</div>
                        <div class="text-sm">All streaming services</div>
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                        <div class="glass-card p-4 text-center">
                            <div class="text-2xl mb-2">📺</div>
                            <div class="font-bold text-neon-pink">20%</div>
                            <div class="text-sm text-silver-chrome">Netflix</div>
                        </div>
                        <div class="glass-card p-4 text-center">
                            <div class="text-2xl mb-2">🎵</div>
                            <div class="font-bold text-neon-pink">20%</div>
                            <div class="text-sm text-silver-chrome">Spotify</div>
                        </div>
                        <div class="glass-card p-4 text-center">
                            <div class="text-2xl mb-2">🏰</div>
                            <div class="font-bold text-neon-pink">20%</div>
                            <div class="text-sm text-silver-chrome">Disney+</div>
                        </div>
                        <div class="glass-card p-4 text-center">
                            <div class="text-2xl mb-2">📦</div>
                            <div class="font-bold text-neon-pink">20%</div>
                            <div class="text-sm text-silver-chrome">Amazon Prime</div>
                        </div>
                    </div>
                </div>
            `
        },
        apps: {
            title: '💎 Apps & Digital',
            content: `
                <div class="space-y-6">
                    <div class="grid grid-cols-2 gap-4">
                        <div class="glass-card p-4 text-center">
                            <div class="text-2xl mb-2">💎</div>
                            <div class="font-bold text-cyber-green">12%</div>
                            <div class="text-sm text-silver-chrome">Robux</div>
                        </div>
                        <div class="glass-card p-4 text-center">
                            <div class="text-2xl mb-2">⚡</div>
                            <div class="font-bold text-neon-pink">10%</div>
                            <div class="text-sm text-silver-chrome">V-Bucks</div>
                        </div>
                        <div class="glass-card p-4 text-center">
                            <div class="text-2xl mb-2">🏆</div>
                            <div class="font-bold text-cyber-green">8%</div>
                            <div class="text-sm text-silver-chrome">App Store</div>
                        </div>
                        <div class="glass-card p-4 text-center">
                            <div class="text-2xl mb-2">🤖</div>
                            <div class="font-bold text-neon-pink">8%</div>
                            <div class="text-sm text-silver-chrome">Google Play</div>
                        </div>
                    </div>
                    <div class="text-center">
                        <button onclick="uploadReceipt()" class="bg-gradient-to-r from-neon-pink to-purple-600 text-white px-6 py-3 rounded-full font-semibold">
                            Upload Receipt
                        </button>
                    </div>
                </div>
            `
        }
    };
    
    const data = categoryData[category];
    if (data) {
        title.textContent = data.title;
        content.innerHTML = data.content;
        modal.classList.remove('hidden');
        
        // Animate modal appearance
        anime({
            targets: modal.querySelector('.glass-card'),
            scale: [0.8, 1],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutCubic'
        });
    }
}

function closeModal() {
    const modal = document.getElementById('category-modal');
    modal.classList.add('hidden');
}

function linkAccount(platform) {
    showNotification(`Connecting to ${platform}...`, 'info');
    
    // Simulate OAuth flow
    setTimeout(() => {
        showNotification(`${platform} account linked successfully! 🎉`, 'success');
        closeModal();
    }, 2000);
}

function uploadReceipt() {
    showNotification('Receipt upload feature coming soon!', 'info');
}

// Rewards Page Functions
function initializeRewardFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
    const rewardCards = document.querySelectorAll('.reward-card[data-category]');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;
            
            // Update active button
            filterButtons.forEach(btn => {
                btn.classList.remove('active', 'bg-gradient-to-r', 'from-electric-cyan', 'to-neon-pink', 'text-deep-space');
                btn.classList.add('border', 'border-electric-cyan', 'text-electric-cyan');
            });
            
            button.classList.add('active', 'bg-gradient-to-r', 'from-electric-cyan', 'to-neon-pink', 'text-deep-space');
            button.classList.remove('border', 'border-electric-cyan', 'text-electric-cyan');
            
            // Filter cards
            rewardCards.forEach(card => {
                const category = card.dataset.category;
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    anime({
                        targets: card,
                        opacity: [0, 1],
                        scale: [0.8, 1],
                        duration: 300,
                        easing: 'easeOutCubic'
                    });
                } else {
                    anime({
                        targets: card,
                        opacity: [1, 0],
                        scale: [1, 0.8],
                        duration: 200,
                        easing: 'easeInCubic',
                        complete: () => {
                            card.style.display = 'none';
                        }
                    });
                }
            });
        });
    });
}

function showRewardDetails(rewardType) {
    const modal = document.getElementById('reward-modal');
    const title = document.getElementById('reward-modal-title');
    const content = document.getElementById('reward-modal-content');
    
    const rewardData = {
        steam: {
            title: '🎮 Steam Gift Card',
            price: '$20.00',
            description: 'Perfect for PC gamers who want to purchase games, DLC, or in-game items on the Steam platform.',
            features: [
                'Instant digital delivery',
                'No expiration date',
                'Can be used on any Steam account',
                'Redeemable for games, DLC, and more'
            ]
        },
        playstation: {
            title: '🎯 PlayStation Store Credit',
            price: '$25.00',
            description: 'Get the latest PS5 and PS4 games, add-ons, and subscriptions from the PlayStation Store.',
            features: [
                'Works on PS5 and PS4 consoles',
                'Buy games, DLC, and subscriptions',
                'Instant code delivery',
                'No region restrictions'
            ]
        },
        robux: {
            title: '💎 Robux - 1,000',
            price: '$12.50',
            description: 'Roblox premium currency for purchasing avatar items, game passes, and premium experiences.',
            features: [
                '1,000 Robux instantly added',
                'Works on any Roblox account',
                'Perfect for avatar customization',
                'Buy exclusive items and game passes'
            ]
        }
    };
    
    const data = rewardData[rewardType] || {
        title: '🎁 Reward Details',
        price: '$25.00',
        description: 'This reward is available for redemption with your cashback balance.',
        features: [
            'Instant delivery',
            'Digital format',
            'No expiration',
            'Easy redemption'
        ]
    };
    
    title.textContent = data.title;
    content.innerHTML = `
        <div class="space-y-6">
            <div class="text-center">
                <div class="orbitron text-4xl font-bold gradient-text mb-2">${data.price}</div>
                <p class="text-silver-chrome">${data.description}</p>
            </div>
            
            <div>
                <h4 class="font-semibold mb-3 neon-text">Features:</h4>
                <ul class="space-y-2">
                    ${data.features.map(feature => `
                        <li class="flex items-center space-x-2">
                            <span class="text-cyber-green">✓</span>
                            <span class="text-silver-chrome">${feature}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>
            
            <div class="flex space-x-4">
                <button onclick="addToCart('${rewardType}')" class="flex-1 bg-gradient-to-r from-cyber-green to-electric-cyan text-deep-space py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300">
                    Add to Cart
                </button>
                <button onclick="buyNow('${rewardType}')" class="flex-1 bg-gradient-to-r from-neon-pink to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300">
                    Buy Now
                </button>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
    
    anime({
        targets: modal.querySelector('.glass-card'),
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutCubic'
    });
}

function closeRewardModal() {
    const modal = document.getElementById('reward-modal');
    modal.classList.add('hidden');
}

function addToCart(rewardType) {
    if (!cartItems.includes(rewardType)) {
        cartItems.push(rewardType);
        updateCartCount();
        showNotification('Item added to cart! 🛒', 'success');
        closeRewardModal();
    } else {
        showNotification('Item already in cart', 'info');
    }
}

function buyNow(rewardType) {
    if (userBalance >= 25) { // Assuming minimum $25 for any reward
        showNotification('Processing purchase...', 'info');
        
        setTimeout(() => {
            userBalance -= 25; // Deduct from balance
            document.getElementById('user-balance').textContent = '$' + userBalance.toFixed(2);
            showNotification('Purchase successful! 🎉 Check your email for delivery.', 'success');
            closeRewardModal();
        }, 2000);
    } else {
        showNotification('Insufficient balance. Keep earning cashback!', 'error');
    }
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        if (cartItems.length > 0) {
            cartCount.textContent = cartItems.length;
            cartCount.style.display = 'flex';
        } else {
            cartCount.style.display = 'none';
        }
    }
}

function showCart() {
    const modal = document.getElementById('cart-modal');
    const content = document.getElementById('cart-content');
    
    if (cartItems.length === 0) {
        content.innerHTML = `
            <div class="text-center py-8">
                <div class="text-4xl mb-4">🛒</div>
                <p class="text-silver-chrome">Your cart is empty</p>
                <p class="text-sm text-silver-chrome mt-2">Add some rewards to get started!</p>
            </div>
        `;
    } else {
        content.innerHTML = `
            <div class="space-y-4">
                <h4 class="font-semibold text-lg neon-text">Cart Items (${cartItems.length})</h4>
                ${cartItems.map(item => `
                    <div class="flex items-center justify-between p-4 bg-dark-slate/50 rounded-lg">
                        <div class="font-semibold">${item.replace(/([A-Z])/g, ' $1').trim()}</div>
                        <button onclick="removeFromCart('${item}')" class="text-neon-pink hover:text-red-500">
                            Remove
                        </button>
                    </div>
                `).join('')}
                
                <div class="border-t border-silver-chrome/20 pt-4">
                    <div class="flex justify-between items-center mb-4">
                        <span class="font-semibold">Total:</span>
                        <span class="jetbrains font-bold text-xl gradient-text">$${(cartItems.length * 25).toFixed(2)}</span>
                    </div>
                    
                    <button onclick="checkout()" class="w-full bg-gradient-to-r from-cyber-green to-electric-cyan text-deep-space py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300">
                        Checkout - $${(cartItems.length * 25).toFixed(2)}
                    </button>
                </div>
            </div>
        `;
    }
    
    modal.classList.remove('hidden');
    
    anime({
        targets: modal.querySelector('.glass-card'),
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutCubic'
    });
}

function closeCartModal() {
    const modal = document.getElementById('cart-modal');
    modal.classList.add('hidden');
}

function removeFromCart(item) {
    const index = cartItems.indexOf(item);
    if (index > -1) {
        cartItems.splice(index, 1);
        updateCartCount();
        showCart(); // Refresh cart display
        showNotification('Item removed from cart', 'info');
    }
}

function checkout() {
    const total = cartItems.length * 25;
    
    if (userBalance >= total) {
        showNotification('Processing checkout...', 'info');
        
        setTimeout(() => {
            userBalance -= total;
            document.getElementById('user-balance').textContent = '$' + userBalance.toFixed(2);
            cartItems = [];
            updateCartCount();
            closeCartModal();
            showNotification('Order placed successfully! 🎉 Check your email for delivery details.', 'success');
        }, 3000);
    } else {
        showNotification('Insufficient balance for checkout', 'error');
    }
}

// Social Page Functions
function initializeSocialTabs() {
    const tabButtons = document.querySelectorAll('.filter-btn[data-tab]');
    const tabContents = {
        friends: document.getElementById('friends-leaderboard'),
        global: document.getElementById('global-leaderboard'),
        weekly: document.getElementById('weekly-leaderboard')
    };
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tab = button.dataset.tab;
            
            // Update active button
            tabButtons.forEach(btn => {
                btn.classList.remove('active', 'bg-gradient-to-r', 'from-electric-cyan', 'to-neon-pink', 'text-deep-space');
                btn.classList.add('border', 'border-electric-cyan', 'text-electric-cyan');
            });
            
            button.classList.add('active', 'bg-gradient-to-r', 'from-electric-cyan', 'to-neon-pink', 'text-deep-space');
            button.classList.remove('border', 'border-electric-cyan', 'text-electric-cyan');
            
            // Show/hide tab content
            Object.keys(tabContents).forEach(key => {
                const content = tabContents[key];
                if (content) {
                    if (key === tab) {
                        content.classList.remove('hidden');
                        anime({
                            targets: content,
                            opacity: [0, 1],
                            translateY: [20, 0],
                            duration: 400,
                            easing: 'easeOutCubic'
                        });
                    } else {
                        content.classList.add('hidden');
                    }
                }
            });
            
            currentTab = tab;
        });
    });
}

function copyReferralLink() {
    const link = document.getElementById('referral-link').textContent;
    navigator.clipboard.writeText(link).then(() => {
        showNotification('Referral link copied to clipboard! 📋', 'success');
    }).catch(() => {
        showNotification('Failed to copy link', 'error');
    });
}

function shareReferral() {
    if (navigator.share) {
        navigator.share({
            title: 'Join CashBack Z',
            text: 'Get cashback on your gaming and streaming purchases!',
            url: document.getElementById('referral-link').textContent
        }).then(() => {
            showNotification('Shared successfully! 🎉', 'success');
        }).catch(() => {
            showNotification('Sharing cancelled', 'info');
        });
    } else {
        copyReferralLink();
    }
}

function shareAchievement(achievement) {
    const modal = document.getElementById('share-modal');
    modal.classList.remove('hidden');
    
    anime({
        targets: modal.querySelector('.glass-card'),
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutCubic'
    });
}

function closeShareModal() {
    const modal = document.getElementById('share-modal');
    modal.classList.add('hidden');
}

function shareToDiscord() {
    showNotification('Shared to Discord! 🎮', 'success');
    closeShareModal();
}

function shareToTikTok() {
    showNotification('Shared to TikTok! 📱', 'success');
    closeShareModal();
}

function copyShareLink() {
    showNotification('Share link copied! 🔗', 'success');
    closeShareModal();
}

function createFamilyTeam() {
    showNotification('Family team feature coming soon! 👨‍👩‍👧‍👦', 'info');
}

// Utility Functions
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm transition-all duration-300 transform translate-x-full`;
    
    const colors = {
        success: 'bg-gradient-to-r from-cyber-green to-electric-cyan text-deep-space',
        error: 'bg-gradient-to-r from-red-500 to-red-600 text-white',
        info: 'bg-gradient-to-r from-neon-pink to-purple-600 text-white',
        warning: 'bg-gradient-to-r from-yellow-500 to-orange-500 text-deep-space'
    };
    
    notification.className += ` ${colors[type] || colors.info}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function showProfile() {
    showNotification('Profile settings coming soon! ⚙️', 'info');
}

// Handle page navigation
function navigateToPage(page) {
    window.location.href = page;
}

// Add smooth scrolling for anchor links
document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Handle responsive navigation
function handleResize() {
    const isMobile = window.innerWidth < 768;
    
    // Adjust particle count for mobile
    if (isMobile && window.pixiApp) {
        // Reduce particle count for better performance
    }
}

window.addEventListener('resize', handleResize);

// Export functions for global access
window.CashBackZ = {
    showCategoryDetails,
    closeModal,
    linkAccount,
    uploadReceipt,
    showRewardDetails,
    closeRewardModal,
    addToCart,
    buyNow,
    showCart,
    closeCartModal,
    removeFromCart,
    checkout,
    copyReferralLink,
    shareReferral,
    shareAchievement,
    closeShareModal,
    shareToDiscord,
    shareToTikTok,
    copyShareLink,
    createFamilyTeam,
    showProfile,
    showNotification,
    navigateToPage
};

console.log('🎮 CashBack Z - All systems initialized!');
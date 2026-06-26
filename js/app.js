// ================================
// 3D Print Studio - Enhanced JavaScript
// With Language Support & Particle Effects
// ================================

// ================================
// Language System
// ================================
let currentLanguage = localStorage.getItem('language') || 'en';

const translations = {
    en: {
        // Products
        products: [
            { id: 1, name: "Dragon Guardian", category: "figurines", categoryLabel: "Figurines", description: "An intricately detailed dragon figurine, perfect for collectors and tabletop gaming enthusiasts. Printed with premium resin for maximum detail." },
            { id: 2, name: "Geometric Vase", category: "home-decor", categoryLabel: "Home Decor", description: "Modern geometric vase with intricate patterns. Perfect for succulents or as a standalone decorative piece." },
            { id: 3, name: "Mech Robot", category: "figurines", categoryLabel: "Figurines", description: "Fully articulated mech robot with movable joints. A masterpiece of 3D printing engineering." },
            { id: 4, name: "Cable Organizer", category: "gadgets", categoryLabel: "Gadgets", description: "Keep your desk tidy with this elegant cable management solution. Fits all standard cables." },
            { id: 5, name: "Spiral Ring", category: "jewelry", categoryLabel: "Jewelry", description: "Elegant spiral ring design printed in durable nylon. Available in multiple colors." },
            { id: 6, name: "Phone Stand Pro", category: "gadgets", categoryLabel: "Gadgets", description: "Adjustable phone stand with multiple viewing angles. Compatible with all smartphones." },
            { id: 7, name: "Crystal Pendant", category: "jewelry", categoryLabel: "Jewelry", description: "Stunning crystal-inspired pendant with intricate internal geometry. A true conversation starter." },
            { id: 8, name: "Desktop Planter", category: "home-decor", categoryLabel: "Home Decor", description: "Self-watering desktop planter perfect for small succulents or air plants." },
            { id: 9, name: "Knight Chess Set", category: "figurines", categoryLabel: "Figurines", description: "Complete medieval chess set with intricately detailed pieces. A collector's dream." },
            { id: 10, name: "Headphone Hook", category: "gadgets", categoryLabel: "Gadgets", description: "Sleek under-desk headphone hook. Strong enough for the heaviest headphones." },
            { id: 11, name: "Moon Lamp", category: "home-decor", categoryLabel: "Home Decor", description: "Highly detailed moon replica with LED lighting. Perfect ambient lighting for any room." },
            { id: 12, name: "Bracelet Collection", category: "jewelry", categoryLabel: "Jewelry", description: "Set of 3 interlocking bracelets with unique patterns. Lightweight and comfortable." }
        ],
        // UI Text
        addToCart: "Add to Cart",
        quickView: "Quick View",
        addToWishlist: "Add to Wishlist",
        reviews: "reviews",
        quantity: "Quantity",
        emptyCart: "Your cart is empty",
        addedToCart: "added to cart!",
        removedFromCart: "Item removed from cart",
        addedToWishlist: "added to wishlist!",
        thankYouSubscribe: "Thank you for subscribing!",
        messageSent: "Message sent successfully! We'll get back to you soon.",
        checkoutRedirect: "Redirecting to checkout...",
        cartEmpty: "Your cart is empty!"
    },
    ro: {
        // Products in Romanian
        products: [
            { id: 1, name: "Gardianul Dragon", category: "figurines", categoryLabel: "Figurine", description: "O figurină dragon cu detalii complexe, perfectă pentru colecționari și entuziaștii jocurilor de masă. Printată cu rășină premium pentru detalii maxime." },
            { id: 2, name: "Vază Geometrică", category: "home-decor", categoryLabel: "Decorațiuni", description: "Vază geometrică modernă cu modele complexe. Perfectă pentru suculente sau ca piesă decorativă de sine stătătoare." },
            { id: 3, name: "Robot Mech", category: "figurines", categoryLabel: "Figurine", description: "Robot mech complet articulat cu articulații mobile. O capodoperă a ingineriei de printare 3D." },
            { id: 4, name: "Organizator Cabluri", category: "gadgets", categoryLabel: "Gadgeturi", description: "Menține biroul ordonat cu această soluție elegantă de gestionare a cablurilor. Se potrivește tuturor cablurilor standard." },
            { id: 5, name: "Inel Spirală", category: "jewelry", categoryLabel: "Bijuterii", description: "Design elegant de inel spirală printat în nailon durabil. Disponibil în mai multe culori." },
            { id: 6, name: "Suport Telefon Pro", category: "gadgets", categoryLabel: "Gadgeturi", description: "Suport de telefon reglabil cu mai multe unghiuri de vizualizare. Compatibil cu toate smartphone-urile." },
            { id: 7, name: "Pandantiv Cristal", category: "jewelry", categoryLabel: "Bijuterii", description: "Pandantiv uimitor inspirat de cristal cu geometrie internă complexă. Un adevărat subiect de conversație." },
            { id: 8, name: "Ghiveci Desktop", category: "home-decor", categoryLabel: "Decorațiuni", description: "Ghiveci de birou cu auto-udare, perfect pentru suculente mici sau plante aeriene." },
            { id: 9, name: "Set Șah Cavaler", category: "figurines", categoryLabel: "Figurine", description: "Set complet de șah medieval cu piese detaliate complex. Visul oricărui colecționar." },
            { id: 10, name: "Cârlig Căști", category: "gadgets", categoryLabel: "Gadgeturi", description: "Cârlig elegant pentru căști sub birou. Suficient de puternic pentru cele mai grele căști." },
            { id: 11, name: "Lampă Lună", category: "home-decor", categoryLabel: "Decorațiuni", description: "Replică foarte detaliată a lunii cu iluminare LED. Iluminare ambientală perfectă pentru orice cameră." },
            { id: 12, name: "Colecție Brățări", category: "jewelry", categoryLabel: "Bijuterii", description: "Set de 3 brățări interconectate cu modele unice. Ușoare și confortabile." }
        ],
        // UI Text
        addToCart: "Adaugă în Coș",
        quickView: "Vizualizare Rapidă",
        addToWishlist: "Adaugă la Favorite",
        reviews: "recenzii",
        quantity: "Cantitate",
        emptyCart: "Coșul tău este gol",
        addedToCart: "adăugat în coș!",
        removedFromCart: "Articol eliminat din coș",
        addedToWishlist: "adăugat la favorite!",
        thankYouSubscribe: "Mulțumim pentru abonare!",
        messageSent: "Mesaj trimis cu succes! Vă vom răspunde în curând.",
        checkoutRedirect: "Redirecționare către plată...",
        cartEmpty: "Coșul tău este gol!"
    }
};

// Product Base Data (shared between languages)
const productData = [
    { id: 1, price: 89.99, oldPrice: null, rating: 5, reviews: 124, badge: "featured", gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", icon: "fa-dragon" },
    { id: 2, price: 45.99, oldPrice: 59.99, rating: 4.5, reviews: 89, badge: "sale", gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)", icon: "fa-vase" },
    { id: 3, price: 129.99, oldPrice: null, rating: 5, reviews: 67, badge: "new", gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)", icon: "fa-robot" },
    { id: 4, price: 19.99, oldPrice: null, rating: 4, reviews: 256, badge: null, gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)", icon: "fa-plug" },
    { id: 5, price: 34.99, oldPrice: null, rating: 4.5, reviews: 43, badge: "new", gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)", icon: "fa-ring" },
    { id: 6, price: 24.99, oldPrice: 29.99, rating: 4.5, reviews: 189, badge: "sale", gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)", icon: "fa-mobile-alt" },
    { id: 7, price: 49.99, oldPrice: null, rating: 5, reviews: 78, badge: "featured", gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", icon: "fa-gem" },
    { id: 8, price: 29.99, oldPrice: null, rating: 4, reviews: 112, badge: null, gradient: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)", icon: "fa-seedling" },
    { id: 9, price: 199.99, oldPrice: 249.99, rating: 5, reviews: 34, badge: "sale", gradient: "linear-gradient(135deg, #c471f5 0%, #fa71cd 100%)", icon: "fa-chess" },
    { id: 10, price: 14.99, oldPrice: null, rating: 4.5, reviews: 342, badge: null, gradient: "linear-gradient(135deg, #f5af19 0%, #f12711 100%)", icon: "fa-headphones" },
    { id: 11, price: 79.99, oldPrice: null, rating: 5, reviews: 156, badge: "featured", gradient: "linear-gradient(135deg, #bdc3c7 0%, #2c3e50 100%)", icon: "fa-moon" },
    { id: 12, price: 59.99, oldPrice: null, rating: 4, reviews: 67, badge: "new", gradient: "linear-gradient(135deg, #ee9ca7 0%, #ffdde1 100%)", icon: "fa-circle" }
];

// Get merged products for current language
function getProducts() {
    const langProducts = translations[currentLanguage].products;
    return langProducts.map(p => ({
        ...p,
        ...productData.find(pd => pd.id === p.id)
    }));
}

// Cart State
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentFilter = 'all';
let displayedProducts = 8;

// DOM Elements
const preloader = document.getElementById('preloader');
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const cartBtn = document.getElementById('cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const closeCart = document.getElementById('close-cart');
const cartItems = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const totalAmount = document.getElementById('total-amount');
const productGrid = document.getElementById('product-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const loadMoreBtn = document.getElementById('load-more');
const themeToggle = document.getElementById('theme-toggle');
const backToTop = document.getElementById('back-to-top');
const modal = document.getElementById('quick-view-modal');
const modalClose = document.getElementById('modal-close');
const modalBody = document.getElementById('modal-body');
const toastContainer = document.getElementById('toast-container');
const testimonialSlider = document.getElementById('testimonial-slider');
const testimonialDots = document.getElementById('testimonial-dots');
const prevTestimonial = document.getElementById('prev-testimonial');
const nextTestimonial = document.getElementById('next-testimonial');
const particleCanvas = document.getElementById('particle-canvas');

// ================================
// Initialize
// ================================
document.addEventListener('DOMContentLoaded', () => {
    // Hide preloader after content loads
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 2000);
    
    initLanguage();
    initParticles();
    renderProducts();
    updateCart();
    initTestimonials();
    initScrollAnimations();
    initStatCounters();
    initLanguageSwitcher();
    
    // Initialize Authentication
    if (typeof Auth !== 'undefined') {
        Auth.init();
    }
});

// ================================
// Particle System
// ================================
function initParticles() {
    const canvas = particleCanvas;
    const ctx = canvas.getContext('2d');
    
    let particles = [];
    const particleCount = 80;
    
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resize();
    window.addEventListener('resize', resize);
    
    class Particle {
        constructor() {
            this.reset();
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random() * 0.5 + 0.1;
            this.hue = Math.random() * 60 + 220; // Blue-purple range
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${this.hue}, 70%, 60%, ${this.opacity})`;
            ctx.fill();
        }
    }
    
    // Create particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    // Draw connections
    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(99, 102, 241, ${0.1 * (1 - distance / 150)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        drawConnections();
        requestAnimationFrame(animate);
    }
    
    animate();
}

// ================================
// Language Switcher
// ================================
function initLanguageSwitcher() {
    const langBtns = document.querySelectorAll('.lang-btn');
    
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            if (lang !== currentLanguage) {
                switchLanguage(lang);
            }
        });
    });
    
    // Set initial active state
    updateLanguageButtons();
}

function switchLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    
    updateLanguageButtons();
    updatePageText();
    renderProducts();
    updateCart();
}

function updateLanguageButtons() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === currentLanguage);
    });
}

function initLanguage() {
    updateLanguageButtons();
    updatePageText();
}

function updatePageText() {
    // Update all elements with data-en and data-ro attributes
    document.querySelectorAll('[data-en]').forEach(el => {
        const text = el.getAttribute(`data-${currentLanguage}`);
        if (text) {
            el.textContent = text;
        }
    });
    
    // Update placeholders
    document.querySelectorAll('[data-placeholder-en]').forEach(el => {
        const placeholder = el.getAttribute(`data-placeholder-${currentLanguage}`);
        if (placeholder) {
            el.placeholder = placeholder;
        }
    });
    
    // Update page title
    document.title = currentLanguage === 'ro' 
        ? '3D Print Studio | Printuri 3D Premium Personalizate'
        : '3D Print Studio | Premium Custom 3D Prints';
}

// ================================
// Navigation
// ================================

// Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Back to top visibility
    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }

    // Update active nav link
    updateActiveNavLink();
});

// Mobile Menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('open');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
    });
});

// Update Active Nav Link on Scroll
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 150;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// Back to Top
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ================================
// Theme Toggle
// ================================
themeToggle.addEventListener('click', () => {
    document.body.dataset.theme = document.body.dataset.theme === 'light' ? '' : 'light';
    const icon = themeToggle.querySelector('i');
    icon.className = document.body.dataset.theme === 'light' ? 'fas fa-sun' : 'fas fa-moon';
    localStorage.setItem('theme', document.body.dataset.theme);
});

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    document.body.dataset.theme = savedTheme;
    const icon = themeToggle.querySelector('i');
    icon.className = savedTheme === 'light' ? 'fas fa-sun' : 'fas fa-moon';
}

// ================================
// Products
// ================================

function renderProducts() {
    const products = getProducts();
    const filteredProducts = currentFilter === 'all' 
        ? products 
        : products.filter(p => p.category === currentFilter);
    
    const productsToShow = filteredProducts.slice(0, displayedProducts);
    const t = translations[currentLanguage];
    
    productGrid.innerHTML = productsToShow.map(product => `
        <div class="product-card fade-in" data-category="${product.category}">
            <div class="product-image" style="background: ${product.gradient}">
                <i class="fas ${product.icon}"></i>
                ${product.badge ? `<span class="product-badge ${product.badge}">${product.badge}</span>` : ''}
                <div class="product-actions">
                    <button class="product-action-btn" onclick="openQuickView(${product.id})" title="${t.quickView}">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="product-action-btn" onclick="addToWishlist(${product.id})" title="${t.addToWishlist}">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.categoryLabel}</span>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                    <span>(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <div>
                        <span class="price">$${product.price.toFixed(2)}</span>
                        ${product.oldPrice ? `<span class="old-price">$${product.oldPrice.toFixed(2)}</span>` : ''}
                    </div>
                    <button class="add-to-cart" onclick="addToCart(${product.id})" title="${t.addToCart}">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // Hide load more if all products shown
    if (displayedProducts >= filteredProducts.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'inline-flex';
    }

    // Trigger animations
    setTimeout(() => {
        document.querySelectorAll('.product-card').forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('visible');
            }, index * 100);
        });
    }, 100);
}

function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i - 0.5 <= rating) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Filter Products
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        displayedProducts = 8;
        renderProducts();
    });
});

// Load More Products
loadMoreBtn.addEventListener('click', () => {
    displayedProducts += 4;
    renderProducts();
});

// ================================
// Cart Functions
// ================================

function addToCart(productId) {
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    const t = translations[currentLanguage];

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    showToast('success', `${product.name} ${t.addedToCart}`);
}

function removeFromCart(productId) {
    const t = translations[currentLanguage];
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    showToast('info', t.removedFromCart);
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

function updateCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    const t = translations[currentLanguage];
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>${t.emptyCart}</p>
            </div>
        `;
    } else {
        // Get translated product names
        const products = getProducts();
        cartItems.innerHTML = cart.map(item => {
            const product = products.find(p => p.id === item.id);
            const name = product ? product.name : item.name;
            return `
                <div class="cart-item">
                    <div class="cart-item-image" style="background: ${item.gradient}">
                        <i class="fas ${item.icon}"></i>
                    </div>
                    <div class="cart-item-info">
                        <h4 class="cart-item-name">${name}</h4>
                        <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                        <div class="cart-item-quantity">
                            <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
        }).join('');
    }

    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalAmount.textContent = `$${total.toFixed(2)}`;
}

// Cart Sidebar Toggle
cartBtn.addEventListener('click', () => {
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('open');
});

closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('open');
});

cartOverlay.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('open');
});

// Checkout
document.getElementById('checkout-btn').addEventListener('click', () => {
    const t = translations[currentLanguage];
    if (cart.length === 0) {
        showToast('error', t.cartEmpty);
        return;
    }
    showToast('success', t.checkoutRedirect);
});

// ================================
// Quick View Modal
// ================================

function openQuickView(productId) {
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    const t = translations[currentLanguage];
    
    modalBody.innerHTML = `
        <div class="quick-view-grid">
            <div class="quick-view-image" style="background: ${product.gradient}">
                <i class="fas ${product.icon}"></i>
            </div>
            <div class="quick-view-info">
                <span class="product-category">${product.categoryLabel}</span>
                <h2>${product.name}</h2>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                    <span>(${product.reviews} ${t.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="price">$${product.price.toFixed(2)}</span>
                    ${product.oldPrice ? `<span class="old-price">$${product.oldPrice.toFixed(2)}</span>` : ''}
                </div>
                <p>${product.description}</p>
                <div class="quantity-selector">
                    <label>${t.quantity}:</label>
                    <div class="quantity-input">
                        <button onclick="decreaseModalQty()">-</button>
                        <span id="modal-qty">1</span>
                        <button onclick="increaseModalQty()">+</button>
                    </div>
                </div>
                <button class="btn btn-primary btn-full" onclick="addToCartFromModal(${product.id})">
                    <i class="fas fa-shopping-cart"></i>
                    <span>${t.addToCart}</span>
                </button>
            </div>
        </div>
    `;

    modal.classList.add('open');
}

let modalQuantity = 1;

function increaseModalQty() {
    modalQuantity++;
    document.getElementById('modal-qty').textContent = modalQuantity;
}

function decreaseModalQty() {
    if (modalQuantity > 1) {
        modalQuantity--;
        document.getElementById('modal-qty').textContent = modalQuantity;
    }
}

function addToCartFromModal(productId) {
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    const t = translations[currentLanguage];

    if (existingItem) {
        existingItem.quantity += modalQuantity;
    } else {
        cart.push({ ...product, quantity: modalQuantity });
    }

    updateCart();
    showToast('success', `${modalQuantity} x ${product.name} ${t.addedToCart}`);
    closeModal();
    modalQuantity = 1;
}

function closeModal() {
    modal.classList.remove('open');
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

// ================================
// Wishlist
// ================================

function addToWishlist(productId) {
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    const t = translations[currentLanguage];
    showToast('success', `${product.name} ${t.addedToWishlist}`);
}

// ================================
// Toast Notifications
// ================================

function showToast(type, message) {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let icon;
    switch(type) {
        case 'success':
            icon = 'fa-check-circle';
            break;
        case 'error':
            icon = 'fa-exclamation-circle';
            break;
        default:
            icon = 'fa-info-circle';
    }

    toast.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ================================
// Testimonials Slider
// ================================

let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');

function initTestimonials() {
    // Create dots
    testimonials.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToTestimonial(index));
        testimonialDots.appendChild(dot);
    });
}

function goToTestimonial(index) {
    testimonials[currentTestimonial].classList.remove('active');
    document.querySelectorAll('.dot')[currentTestimonial].classList.remove('active');
    
    currentTestimonial = index;
    
    testimonials[currentTestimonial].classList.add('active');
    document.querySelectorAll('.dot')[currentTestimonial].classList.add('active');
}

prevTestimonial.addEventListener('click', () => {
    const newIndex = currentTestimonial === 0 ? testimonials.length - 1 : currentTestimonial - 1;
    goToTestimonial(newIndex);
});

nextTestimonial.addEventListener('click', () => {
    const newIndex = currentTestimonial === testimonials.length - 1 ? 0 : currentTestimonial + 1;
    goToTestimonial(newIndex);
});

// Auto-slide testimonials
setInterval(() => {
    const newIndex = currentTestimonial === testimonials.length - 1 ? 0 : currentTestimonial + 1;
    goToTestimonial(newIndex);
}, 5000);

// ================================
// Scroll Animations
// ================================

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => observer.observe(el));
}

// ================================
// Stat Counters
// ================================

function initStatCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.target);
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 30);
}

// ================================
// Forms
// ================================

// Newsletter Form
document.getElementById('newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const t = translations[currentLanguage];
    showToast('success', t.thankYouSubscribe);
    e.target.reset();
});

// Contact Form
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const t = translations[currentLanguage];
    showToast('success', t.messageSent);
    e.target.reset();
});

// File Upload Preview
document.getElementById('file').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const fileLabel = document.querySelector('.file-label span');
        fileLabel.textContent = file.name;
    }
});

// ================================
// Category Cards Navigation
// ================================

document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        const category = card.dataset.category;
        currentFilter = category;
        
        // Update filter buttons
        filterBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.filter === category) {
                btn.classList.add('active');
            }
        });
        
        displayedProducts = 8;
        renderProducts();
        
        // Scroll to products section
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });
});

// ================================
// Keyboard Navigation
// ================================

document.addEventListener('keydown', (e) => {
    // Close modal on Escape
    if (e.key === 'Escape') {
        closeModal();
        cartSidebar.classList.remove('open');
        cartOverlay.classList.remove('open');
    }
});

// ================================
// Smooth Scroll for Safari
// ================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ================================
// Mouse Parallax Effect on Hero
// ================================

const heroVisual = document.querySelector('.hero-visual');
if (heroVisual) {
    document.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        const moveX = (clientX - centerX) / 50;
        const moveY = (clientY - centerY) / 50;
        
        heroVisual.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
}

console.log('🎨 3D Print Studio Enhanced loaded successfully!');
console.log(`🌐 Current language: ${currentLanguage.toUpperCase()}`);

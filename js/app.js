// ================================
// 3D Print Studio - JavaScript
// ================================

// Product Data
const products = [
    {
        id: 1,
        name: "Dragon Guardian",
        category: "figurines",
        price: 89.99,
        oldPrice: null,
        rating: 5,
        reviews: 124,
        badge: "featured",
        description: "An intricately detailed dragon figurine, perfect for collectors and tabletop gaming enthusiasts. Printed with premium resin for maximum detail.",
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        icon: "fa-dragon"
    },
    {
        id: 2,
        name: "Geometric Vase",
        category: "home-decor",
        price: 45.99,
        oldPrice: 59.99,
        rating: 4.5,
        reviews: 89,
        badge: "sale",
        description: "Modern geometric vase with intricate patterns. Perfect for succulents or as a standalone decorative piece.",
        gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        icon: "fa-vase"
    },
    {
        id: 3,
        name: "Mech Robot",
        category: "figurines",
        price: 129.99,
        oldPrice: null,
        rating: 5,
        reviews: 67,
        badge: "new",
        description: "Fully articulated mech robot with movable joints. A masterpiece of 3D printing engineering.",
        gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        icon: "fa-robot"
    },
    {
        id: 4,
        name: "Cable Organizer",
        category: "gadgets",
        price: 19.99,
        oldPrice: null,
        rating: 4,
        reviews: 256,
        badge: null,
        description: "Keep your desk tidy with this elegant cable management solution. Fits all standard cables.",
        gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
        icon: "fa-plug"
    },
    {
        id: 5,
        name: "Spiral Ring",
        category: "jewelry",
        price: 34.99,
        oldPrice: null,
        rating: 4.5,
        reviews: 43,
        badge: "new",
        description: "Elegant spiral ring design printed in durable nylon. Available in multiple colors.",
        gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
        icon: "fa-ring"
    },
    {
        id: 6,
        name: "Phone Stand Pro",
        category: "gadgets",
        price: 24.99,
        oldPrice: 29.99,
        rating: 4.5,
        reviews: 189,
        badge: "sale",
        description: "Adjustable phone stand with multiple viewing angles. Compatible with all smartphones.",
        gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
        icon: "fa-mobile-alt"
    },
    {
        id: 7,
        name: "Crystal Pendant",
        category: "jewelry",
        price: 49.99,
        oldPrice: null,
        rating: 5,
        reviews: 78,
        badge: "featured",
        description: "Stunning crystal-inspired pendant with intricate internal geometry. A true conversation starter.",
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        icon: "fa-gem"
    },
    {
        id: 8,
        name: "Desktop Planter",
        category: "home-decor",
        price: 29.99,
        oldPrice: null,
        rating: 4,
        reviews: 112,
        badge: null,
        description: "Self-watering desktop planter perfect for small succulents or air plants.",
        gradient: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
        icon: "fa-seedling"
    },
    {
        id: 9,
        name: "Knight Chess Set",
        category: "figurines",
        price: 199.99,
        oldPrice: 249.99,
        rating: 5,
        reviews: 34,
        badge: "sale",
        description: "Complete medieval chess set with intricately detailed pieces. A collector's dream.",
        gradient: "linear-gradient(135deg, #c471f5 0%, #fa71cd 100%)",
        icon: "fa-chess"
    },
    {
        id: 10,
        name: "Headphone Hook",
        category: "gadgets",
        price: 14.99,
        oldPrice: null,
        rating: 4.5,
        reviews: 342,
        badge: null,
        description: "Sleek under-desk headphone hook. Strong enough for the heaviest headphones.",
        gradient: "linear-gradient(135deg, #f5af19 0%, #f12711 100%)",
        icon: "fa-headphones"
    },
    {
        id: 11,
        name: "Moon Lamp",
        category: "home-decor",
        price: 79.99,
        oldPrice: null,
        rating: 5,
        reviews: 156,
        badge: "featured",
        description: "Highly detailed moon replica with LED lighting. Perfect ambient lighting for any room.",
        gradient: "linear-gradient(135deg, #bdc3c7 0%, #2c3e50 100%)",
        icon: "fa-moon"
    },
    {
        id: 12,
        name: "Bracelet Collection",
        category: "jewelry",
        price: 59.99,
        oldPrice: null,
        rating: 4,
        reviews: 67,
        badge: "new",
        description: "Set of 3 interlocking bracelets with unique patterns. Lightweight and comfortable.",
        gradient: "linear-gradient(135deg, #ee9ca7 0%, #ffdde1 100%)",
        icon: "fa-circle"
    }
];

// Cart State
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentFilter = 'all';
let displayedProducts = 8;

// DOM Elements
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

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCart();
    initTestimonials();
    initScrollAnimations();
    initStatCounters();
});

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
    const filteredProducts = currentFilter === 'all' 
        ? products 
        : products.filter(p => p.category === currentFilter);
    
    const productsToShow = filteredProducts.slice(0, displayedProducts);
    
    productGrid.innerHTML = productsToShow.map(product => `
        <div class="product-card fade-in" data-category="${product.category}">
            <div class="product-image" style="background: ${product.gradient}">
                <i class="fas ${product.icon}"></i>
                ${product.badge ? `<span class="product-badge ${product.badge}">${product.badge}</span>` : ''}
                <div class="product-actions">
                    <button class="product-action-btn" onclick="openQuickView(${product.id})" title="Quick View">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="product-action-btn" onclick="addToWishlist(${product.id})" title="Add to Wishlist">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category.replace('-', ' ')}</span>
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
                    <button class="add-to-cart" onclick="addToCart(${product.id})" title="Add to Cart">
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
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    showToast('success', `${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    showToast('info', 'Item removed from cart');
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
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image" style="background: ${item.gradient}">
                    <i class="fas ${item.icon}"></i>
                </div>
                <div class="cart-item-info">
                    <h4 class="cart-item-name">${item.name}</h4>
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
        `).join('');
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
    if (cart.length === 0) {
        showToast('error', 'Your cart is empty!');
        return;
    }
    showToast('success', 'Redirecting to checkout...');
    // Here you would redirect to checkout page
});

// ================================
// Quick View Modal
// ================================

function openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    
    modalBody.innerHTML = `
        <div class="quick-view-grid">
            <div class="quick-view-image" style="background: ${product.gradient}">
                <i class="fas ${product.icon}"></i>
            </div>
            <div class="quick-view-info">
                <span class="product-category">${product.category.replace('-', ' ')}</span>
                <h2>${product.name}</h2>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                    <span>(${product.reviews} reviews)</span>
                </div>
                <div class="product-price">
                    <span class="price">$${product.price.toFixed(2)}</span>
                    ${product.oldPrice ? `<span class="old-price">$${product.oldPrice.toFixed(2)}</span>` : ''}
                </div>
                <p>${product.description}</p>
                <div class="quantity-selector">
                    <label>Quantity:</label>
                    <div class="quantity-input">
                        <button onclick="decreaseModalQty()">-</button>
                        <span id="modal-qty">1</span>
                        <button onclick="increaseModalQty()">+</button>
                    </div>
                </div>
                <button class="btn btn-primary btn-full" onclick="addToCartFromModal(${product.id})">
                    <i class="fas fa-shopping-cart"></i>
                    <span>Add to Cart</span>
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
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += modalQuantity;
    } else {
        cart.push({ ...product, quantity: modalQuantity });
    }

    updateCart();
    showToast('success', `${modalQuantity} x ${product.name} added to cart!`);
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
    const product = products.find(p => p.id === productId);
    showToast('success', `${product.name} added to wishlist!`);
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
    showToast('success', 'Thank you for subscribing!');
    e.target.reset();
});

// Contact Form
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('success', 'Message sent successfully! We\'ll get back to you soon.');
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

console.log('🎨 3D Print Studio loaded successfully!');

// ================================
// 3D Print Studio - Database Module
// LocalStorage-based database system
// ================================

const DB = {
    // ================================
    // Database Keys
    // ================================
    KEYS: {
        PRODUCTS: '3dps_products',
        USERS: '3dps_users',
        ORDERS: '3dps_orders',
        CART: '3dps_cart',
        WISHLIST: '3dps_wishlist',
        CURRENT_USER: '3dps_current_user',
        SETTINGS: '3dps_settings',
        CATEGORIES: '3dps_categories',
        REVIEWS: '3dps_reviews'
    },

    // ================================
    // Initialize Database
    // ================================
    init() {
        // Initialize products if not exists
        if (!localStorage.getItem(this.KEYS.PRODUCTS)) {
            localStorage.setItem(this.KEYS.PRODUCTS, JSON.stringify(this.getDefaultProducts()));
        }
        
        // Initialize categories
        if (!localStorage.getItem(this.KEYS.CATEGORIES)) {
            localStorage.setItem(this.KEYS.CATEGORIES, JSON.stringify(this.getDefaultCategories()));
        }
        
        // Initialize users with admin
        if (!localStorage.getItem(this.KEYS.USERS)) {
            localStorage.setItem(this.KEYS.USERS, JSON.stringify([
                {
                    id: 1,
                    email: 'admin@3dprintstudio.com',
                    password: 'admin123', // In real app, this would be hashed
                    firstName: 'Admin',
                    lastName: 'User',
                    role: 'admin',
                    avatar: null,
                    createdAt: new Date().toISOString(),
                    addresses: [],
                    phone: '+1 555-0100'
                }
            ]));
        }
        
        // Initialize orders
        if (!localStorage.getItem(this.KEYS.ORDERS)) {
            localStorage.setItem(this.KEYS.ORDERS, JSON.stringify([]));
        }
        
        // Initialize reviews
        if (!localStorage.getItem(this.KEYS.REVIEWS)) {
            localStorage.setItem(this.KEYS.REVIEWS, JSON.stringify(this.getDefaultReviews()));
        }
        
        // Initialize settings
        if (!localStorage.getItem(this.KEYS.SETTINGS)) {
            localStorage.setItem(this.KEYS.SETTINGS, JSON.stringify({
                currency: 'USD',
                taxRate: 0.08,
                shippingCost: 9.99,
                freeShippingThreshold: 100
            }));
        }
        
        console.log('📦 Database initialized');
    },

    // ================================
    // Product Operations
    // ================================
    getProducts() {
        return JSON.parse(localStorage.getItem(this.KEYS.PRODUCTS)) || [];
    },

    getProductById(id) {
        const products = this.getProducts();
        return products.find(p => p.id === parseInt(id));
    },

    getProductsByCategory(category) {
        const products = this.getProducts();
        if (category === 'all') return products;
        return products.filter(p => p.category === category);
    },

    searchProducts(query) {
        const products = this.getProducts();
        const lowerQuery = query.toLowerCase();
        return products.filter(p => 
            p.name.en.toLowerCase().includes(lowerQuery) ||
            p.name.ro.toLowerCase().includes(lowerQuery) ||
            p.description.en.toLowerCase().includes(lowerQuery) ||
            p.category.toLowerCase().includes(lowerQuery)
        );
    },

    addProduct(product) {
        const products = this.getProducts();
        product.id = Date.now();
        product.createdAt = new Date().toISOString();
        product.updatedAt = new Date().toISOString();
        products.push(product);
        localStorage.setItem(this.KEYS.PRODUCTS, JSON.stringify(products));
        return product;
    },

    updateProduct(id, updates) {
        const products = this.getProducts();
        const index = products.findIndex(p => p.id === parseInt(id));
        if (index !== -1) {
            products[index] = { ...products[index], ...updates, updatedAt: new Date().toISOString() };
            localStorage.setItem(this.KEYS.PRODUCTS, JSON.stringify(products));
            return products[index];
        }
        return null;
    },

    deleteProduct(id) {
        const products = this.getProducts();
        const filtered = products.filter(p => p.id !== parseInt(id));
        localStorage.setItem(this.KEYS.PRODUCTS, JSON.stringify(filtered));
        return true;
    },

    // ================================
    // User Operations
    // ================================
    getUsers() {
        return JSON.parse(localStorage.getItem(this.KEYS.USERS)) || [];
    },

    getUserById(id) {
        const users = this.getUsers();
        return users.find(u => u.id === parseInt(id));
    },

    getUserByEmail(email) {
        const users = this.getUsers();
        return users.find(u => u.email.toLowerCase() === email.toLowerCase());
    },

    createUser(userData) {
        const users = this.getUsers();
        
        // Check if email exists
        if (this.getUserByEmail(userData.email)) {
            return { success: false, error: 'Email already exists' };
        }
        
        const newUser = {
            id: Date.now(),
            email: userData.email,
            password: userData.password, // In real app, hash this
            firstName: userData.firstName,
            lastName: userData.lastName,
            role: 'customer',
            avatar: null,
            createdAt: new Date().toISOString(),
            addresses: [],
            phone: userData.phone || '',
            wishlist: [],
            orders: []
        };
        
        users.push(newUser);
        localStorage.setItem(this.KEYS.USERS, JSON.stringify(users));
        return { success: true, user: newUser };
    },

    updateUser(id, updates) {
        const users = this.getUsers();
        const index = users.findIndex(u => u.id === parseInt(id));
        if (index !== -1) {
            // Don't allow role change through this method
            delete updates.role;
            users[index] = { ...users[index], ...updates };
            localStorage.setItem(this.KEYS.USERS, JSON.stringify(users));
            
            // Update current user session if it's the same user
            const currentUser = this.getCurrentUser();
            if (currentUser && currentUser.id === parseInt(id)) {
                this.setCurrentUser(users[index]);
            }
            
            return users[index];
        }
        return null;
    },

    deleteUser(id) {
        const users = this.getUsers();
        const filtered = users.filter(u => u.id !== parseInt(id));
        localStorage.setItem(this.KEYS.USERS, JSON.stringify(filtered));
        return true;
    },

    // Authentication
    login(email, password) {
        const user = this.getUserByEmail(email);
        if (user && user.password === password) {
            this.setCurrentUser(user);
            return { success: true, user };
        }
        return { success: false, error: 'Invalid email or password' };
    },

    logout() {
        localStorage.removeItem(this.KEYS.CURRENT_USER);
        return true;
    },

    getCurrentUser() {
        const userData = localStorage.getItem(this.KEYS.CURRENT_USER);
        return userData ? JSON.parse(userData) : null;
    },

    setCurrentUser(user) {
        // Don't store password in session
        const sessionUser = { ...user };
        delete sessionUser.password;
        localStorage.setItem(this.KEYS.CURRENT_USER, JSON.stringify(sessionUser));
    },

    isLoggedIn() {
        return this.getCurrentUser() !== null;
    },

    isAdmin() {
        const user = this.getCurrentUser();
        return user && user.role === 'admin';
    },

    // ================================
    // Order Operations
    // ================================
    getOrders() {
        return JSON.parse(localStorage.getItem(this.KEYS.ORDERS)) || [];
    },

    getOrderById(id) {
        const orders = this.getOrders();
        return orders.find(o => o.id === id);
    },

    getOrdersByUser(userId) {
        const orders = this.getOrders();
        return orders.filter(o => o.userId === parseInt(userId));
    },

    createOrder(orderData) {
        const orders = this.getOrders();
        const order = {
            id: 'ORD-' + Date.now(),
            ...orderData,
            status: 'pending',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            timeline: [
                { status: 'pending', date: new Date().toISOString(), note: 'Order placed' }
            ]
        };
        orders.push(order);
        localStorage.setItem(this.KEYS.ORDERS, JSON.stringify(orders));
        return order;
    },

    updateOrderStatus(id, status, note = '') {
        const orders = this.getOrders();
        const index = orders.findIndex(o => o.id === id);
        if (index !== -1) {
            orders[index].status = status;
            orders[index].updatedAt = new Date().toISOString();
            orders[index].timeline.push({
                status,
                date: new Date().toISOString(),
                note
            });
            localStorage.setItem(this.KEYS.ORDERS, JSON.stringify(orders));
            return orders[index];
        }
        return null;
    },

    // ================================
    // Cart Operations
    // ================================
    getCart() {
        return JSON.parse(localStorage.getItem(this.KEYS.CART)) || [];
    },

    addToCart(productId, quantity = 1) {
        const cart = this.getCart();
        const existingIndex = cart.findIndex(item => item.productId === productId);
        
        if (existingIndex !== -1) {
            cart[existingIndex].quantity += quantity;
        } else {
            cart.push({ productId, quantity, addedAt: new Date().toISOString() });
        }
        
        localStorage.setItem(this.KEYS.CART, JSON.stringify(cart));
        return cart;
    },

    updateCartQuantity(productId, quantity) {
        const cart = this.getCart();
        const index = cart.findIndex(item => item.productId === productId);
        
        if (index !== -1) {
            if (quantity <= 0) {
                cart.splice(index, 1);
            } else {
                cart[index].quantity = quantity;
            }
            localStorage.setItem(this.KEYS.CART, JSON.stringify(cart));
        }
        return cart;
    },

    removeFromCart(productId) {
        const cart = this.getCart();
        const filtered = cart.filter(item => item.productId !== productId);
        localStorage.setItem(this.KEYS.CART, JSON.stringify(filtered));
        return filtered;
    },

    clearCart() {
        localStorage.setItem(this.KEYS.CART, JSON.stringify([]));
        return [];
    },

    getCartTotal() {
        const cart = this.getCart();
        let total = 0;
        cart.forEach(item => {
            const product = this.getProductById(item.productId);
            if (product) {
                total += product.price * item.quantity;
            }
        });
        return total;
    },

    // ================================
    // Wishlist Operations
    // ================================
    getWishlist() {
        return JSON.parse(localStorage.getItem(this.KEYS.WISHLIST)) || [];
    },

    addToWishlist(productId) {
        const wishlist = this.getWishlist();
        if (!wishlist.includes(productId)) {
            wishlist.push(productId);
            localStorage.setItem(this.KEYS.WISHLIST, JSON.stringify(wishlist));
        }
        return wishlist;
    },

    removeFromWishlist(productId) {
        const wishlist = this.getWishlist();
        const filtered = wishlist.filter(id => id !== productId);
        localStorage.setItem(this.KEYS.WISHLIST, JSON.stringify(filtered));
        return filtered;
    },

    isInWishlist(productId) {
        const wishlist = this.getWishlist();
        return wishlist.includes(productId);
    },

    // ================================
    // Reviews Operations
    // ================================
    getReviews(productId) {
        const reviews = JSON.parse(localStorage.getItem(this.KEYS.REVIEWS)) || [];
        return reviews.filter(r => r.productId === parseInt(productId));
    },

    addReview(reviewData) {
        const reviews = JSON.parse(localStorage.getItem(this.KEYS.REVIEWS)) || [];
        const review = {
            id: Date.now(),
            ...reviewData,
            createdAt: new Date().toISOString(),
            helpful: 0
        };
        reviews.push(review);
        localStorage.setItem(this.KEYS.REVIEWS, JSON.stringify(reviews));
        return review;
    },

    // ================================
    // Categories
    // ================================
    getCategories() {
        return JSON.parse(localStorage.getItem(this.KEYS.CATEGORIES)) || [];
    },

    // ================================
    // Settings
    // ================================
    getSettings() {
        return JSON.parse(localStorage.getItem(this.KEYS.SETTINGS)) || {};
    },

    updateSettings(settings) {
        const current = this.getSettings();
        const updated = { ...current, ...settings };
        localStorage.setItem(this.KEYS.SETTINGS, JSON.stringify(updated));
        return updated;
    },

    // ================================
    // Analytics (Simple)
    // ================================
    getAnalytics() {
        const orders = this.getOrders();
        const users = this.getUsers();
        const products = this.getProducts();
        
        const totalRevenue = orders.reduce((sum, order) => {
            if (order.status !== 'cancelled') {
                return sum + order.total;
            }
            return sum;
        }, 0);
        
        const ordersByStatus = orders.reduce((acc, order) => {
            acc[order.status] = (acc[order.status] || 0) + 1;
            return acc;
        }, {});
        
        const recentOrders = orders.slice(-10).reverse();
        
        return {
            totalProducts: products.length,
            totalUsers: users.filter(u => u.role === 'customer').length,
            totalOrders: orders.length,
            totalRevenue,
            ordersByStatus,
            recentOrders,
            lowStockProducts: products.filter(p => p.stock < 10),
            topProducts: products.sort((a, b) => b.sales - a.sales).slice(0, 5)
        };
    },

    // ================================
    // Default Data
    // ================================
    getDefaultCategories() {
        return [
            { id: 'figurines', name: { en: 'Figurines', ro: 'Figurine' }, icon: 'fa-chess-knight', count: 0 },
            { id: 'home-decor', name: { en: 'Home Decor', ro: 'Decorațiuni Casă' }, icon: 'fa-home', count: 0 },
            { id: 'gadgets', name: { en: 'Gadgets', ro: 'Gadgeturi' }, icon: 'fa-cogs', count: 0 },
            { id: 'jewelry', name: { en: 'Jewelry', ro: 'Bijuterii' }, icon: 'fa-gem', count: 0 },
            { id: 'gaming', name: { en: 'Gaming', ro: 'Gaming' }, icon: 'fa-gamepad', count: 0 },
            { id: 'art', name: { en: 'Art', ro: 'Artă' }, icon: 'fa-palette', count: 0 }
        ];
    },

    getDefaultProducts() {
        return [
            {
                id: 1,
                name: { en: "Dragon Guardian", ro: "Gardianul Dragon" },
                description: { 
                    en: "An intricately detailed dragon figurine, perfect for collectors and tabletop gaming enthusiasts. Printed with premium resin for maximum detail. This majestic creature stands 8 inches tall with hand-painted details.",
                    ro: "O figurină dragon cu detalii complexe, perfectă pentru colecționari și entuziaștii jocurilor de masă. Printată cu rășină premium pentru detalii maxime. Această creatură maiestuoasă are 20 cm înălțime cu detalii pictate manual."
                },
                category: "figurines",
                price: 89.99,
                oldPrice: null,
                rating: 5,
                reviews: 124,
                badge: "featured",
                gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                icon: "fa-dragon",
                images: [],
                stock: 25,
                sales: 156,
                material: "Premium Resin",
                dimensions: "8 x 6 x 5 inches",
                weight: "0.5 kg",
                printTime: "12 hours",
                featured: true,
                active: true,
                createdAt: "2024-01-15T10:00:00Z"
            },
            {
                id: 2,
                name: { en: "Geometric Vase", ro: "Vază Geometrică" },
                description: { 
                    en: "Modern geometric vase with intricate patterns. Perfect for succulents or as a standalone decorative piece. Features a unique low-poly design that catches light beautifully.",
                    ro: "Vază geometrică modernă cu modele complexe. Perfectă pentru suculente sau ca piesă decorativă de sine stătătoare. Dispune de un design low-poly unic care prinde lumina frumos."
                },
                category: "home-decor",
                price: 45.99,
                oldPrice: 59.99,
                rating: 4.5,
                reviews: 89,
                badge: "sale",
                gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
                icon: "fa-vase",
                images: [],
                stock: 50,
                sales: 234,
                material: "PLA Biodegradable",
                dimensions: "6 x 6 x 10 inches",
                weight: "0.3 kg",
                printTime: "8 hours",
                featured: true,
                active: true,
                createdAt: "2024-01-20T10:00:00Z"
            },
            {
                id: 3,
                name: { en: "Mech Robot", ro: "Robot Mech" },
                description: { 
                    en: "Fully articulated mech robot with movable joints. A masterpiece of 3D printing engineering. Features 20 points of articulation and comes with interchangeable weapons.",
                    ro: "Robot mech complet articulat cu articulații mobile. O capodoperă a ingineriei de printare 3D. Dispune de 20 de puncte de articulație și vine cu arme interschimbabile."
                },
                category: "figurines",
                price: 129.99,
                oldPrice: null,
                rating: 5,
                reviews: 67,
                badge: "new",
                gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                icon: "fa-robot",
                images: [],
                stock: 15,
                sales: 89,
                material: "ABS Plastic",
                dimensions: "10 x 5 x 4 inches",
                weight: "0.4 kg",
                printTime: "18 hours",
                featured: true,
                active: true,
                createdAt: "2024-02-01T10:00:00Z"
            },
            {
                id: 4,
                name: { en: "Cable Organizer", ro: "Organizator Cabluri" },
                description: { 
                    en: "Keep your desk tidy with this elegant cable management solution. Fits all standard cables and can hold up to 6 cables simultaneously.",
                    ro: "Menține biroul ordonat cu această soluție elegantă de gestionare a cablurilor. Se potrivește tuturor cablurilor standard și poate ține până la 6 cabluri simultan."
                },
                category: "gadgets",
                price: 19.99,
                oldPrice: null,
                rating: 4,
                reviews: 256,
                badge: null,
                gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
                icon: "fa-plug",
                images: [],
                stock: 100,
                sales: 567,
                material: "PETG",
                dimensions: "4 x 2 x 1 inches",
                weight: "0.05 kg",
                printTime: "2 hours",
                featured: false,
                active: true,
                createdAt: "2024-01-10T10:00:00Z"
            },
            {
                id: 5,
                name: { en: "Spiral Ring", ro: "Inel Spirală" },
                description: { 
                    en: "Elegant spiral ring design printed in durable nylon. Available in multiple colors. Lightweight and comfortable for everyday wear.",
                    ro: "Design elegant de inel spirală printat în nailon durabil. Disponibil în mai multe culori. Ușor și confortabil pentru purtare zilnică."
                },
                category: "jewelry",
                price: 34.99,
                oldPrice: null,
                rating: 4.5,
                reviews: 43,
                badge: "new",
                gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
                icon: "fa-ring",
                images: [],
                stock: 75,
                sales: 123,
                material: "Nylon PA12",
                dimensions: "Various sizes",
                weight: "0.01 kg",
                printTime: "1 hour",
                featured: false,
                active: true,
                createdAt: "2024-02-10T10:00:00Z"
            },
            {
                id: 6,
                name: { en: "Phone Stand Pro", ro: "Suport Telefon Pro" },
                description: { 
                    en: "Adjustable phone stand with multiple viewing angles. Compatible with all smartphones and small tablets up to 8 inches.",
                    ro: "Suport de telefon reglabil cu mai multe unghiuri de vizualizare. Compatibil cu toate smartphone-urile și tabletele mici de până la 8 inch."
                },
                category: "gadgets",
                price: 24.99,
                oldPrice: 29.99,
                rating: 4.5,
                reviews: 189,
                badge: "sale",
                gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
                icon: "fa-mobile-alt",
                images: [],
                stock: 80,
                sales: 345,
                material: "PLA+",
                dimensions: "5 x 4 x 3 inches",
                weight: "0.1 kg",
                printTime: "4 hours",
                featured: false,
                active: true,
                createdAt: "2024-01-25T10:00:00Z"
            },
            {
                id: 7,
                name: { en: "Crystal Pendant", ro: "Pandantiv Cristal" },
                description: { 
                    en: "Stunning crystal-inspired pendant with intricate internal geometry. A true conversation starter. Comes with a silver-plated chain.",
                    ro: "Pandantiv uimitor inspirat de cristal cu geometrie internă complexă. Un adevărat subiect de conversație. Vine cu un lanț placat cu argint."
                },
                category: "jewelry",
                price: 49.99,
                oldPrice: null,
                rating: 5,
                reviews: 78,
                badge: "featured",
                gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                icon: "fa-gem",
                images: [],
                stock: 40,
                sales: 167,
                material: "Clear Resin",
                dimensions: "1.5 x 1 x 0.5 inches",
                weight: "0.02 kg",
                printTime: "3 hours",
                featured: true,
                active: true,
                createdAt: "2024-01-18T10:00:00Z"
            },
            {
                id: 8,
                name: { en: "Desktop Planter", ro: "Ghiveci Desktop" },
                description: { 
                    en: "Self-watering desktop planter perfect for small succulents or air plants. Features a built-in water reservoir.",
                    ro: "Ghiveci de birou cu auto-udare, perfect pentru suculente mici sau plante aeriene. Dispune de un rezervor de apă încorporat."
                },
                category: "home-decor",
                price: 29.99,
                oldPrice: null,
                rating: 4,
                reviews: 112,
                badge: null,
                gradient: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
                icon: "fa-seedling",
                images: [],
                stock: 60,
                sales: 234,
                material: "PLA Biodegradable",
                dimensions: "4 x 4 x 5 inches",
                weight: "0.15 kg",
                printTime: "5 hours",
                featured: false,
                active: true,
                createdAt: "2024-01-22T10:00:00Z"
            },
            {
                id: 9,
                name: { en: "Knight Chess Set", ro: "Set Șah Cavaler" },
                description: { 
                    en: "Complete medieval chess set with intricately detailed pieces. A collector's dream. Includes all 32 pieces and a travel case.",
                    ro: "Set complet de șah medieval cu piese detaliate complex. Visul oricărui colecționar. Include toate cele 32 de piese și o husă de transport."
                },
                category: "figurines",
                price: 199.99,
                oldPrice: 249.99,
                rating: 5,
                reviews: 34,
                badge: "sale",
                gradient: "linear-gradient(135deg, #c471f5 0%, #fa71cd 100%)",
                icon: "fa-chess",
                images: [],
                stock: 10,
                sales: 45,
                material: "Premium Resin",
                dimensions: "Various sizes",
                weight: "1.2 kg",
                printTime: "48 hours",
                featured: true,
                active: true,
                createdAt: "2024-02-05T10:00:00Z"
            },
            {
                id: 10,
                name: { en: "Headphone Hook", ro: "Cârlig Căști" },
                description: { 
                    en: "Sleek under-desk headphone hook. Strong enough for the heaviest headphones. Features adhesive mounting.",
                    ro: "Cârlig elegant pentru căști sub birou. Suficient de puternic pentru cele mai grele căști. Dispune de montare adezivă."
                },
                category: "gadgets",
                price: 14.99,
                oldPrice: null,
                rating: 4.5,
                reviews: 342,
                badge: null,
                gradient: "linear-gradient(135deg, #f5af19 0%, #f12711 100%)",
                icon: "fa-headphones",
                images: [],
                stock: 150,
                sales: 678,
                material: "ABS",
                dimensions: "3 x 2 x 2 inches",
                weight: "0.03 kg",
                printTime: "1.5 hours",
                featured: false,
                active: true,
                createdAt: "2024-01-05T10:00:00Z"
            },
            {
                id: 11,
                name: { en: "Moon Lamp", ro: "Lampă Lună" },
                description: { 
                    en: "Highly detailed moon replica with LED lighting. Perfect ambient lighting for any room. Touch-sensitive brightness control.",
                    ro: "Replică foarte detaliată a lunii cu iluminare LED. Iluminare ambientală perfectă pentru orice cameră. Control tactil al luminozității."
                },
                category: "home-decor",
                price: 79.99,
                oldPrice: null,
                rating: 5,
                reviews: 156,
                badge: "featured",
                gradient: "linear-gradient(135deg, #bdc3c7 0%, #2c3e50 100%)",
                icon: "fa-moon",
                images: [],
                stock: 30,
                sales: 289,
                material: "PLA with LED",
                dimensions: "6 inch diameter",
                weight: "0.25 kg",
                printTime: "10 hours",
                featured: true,
                active: true,
                createdAt: "2024-01-28T10:00:00Z"
            },
            {
                id: 12,
                name: { en: "Bracelet Collection", ro: "Colecție Brățări" },
                description: { 
                    en: "Set of 3 interlocking bracelets with unique patterns. Lightweight and comfortable. Each bracelet features a different geometric design.",
                    ro: "Set de 3 brățări interconectate cu modele unice. Ușoare și confortabile. Fiecare brățară are un design geometric diferit."
                },
                category: "jewelry",
                price: 59.99,
                oldPrice: null,
                rating: 4,
                reviews: 67,
                badge: "new",
                gradient: "linear-gradient(135deg, #ee9ca7 0%, #ffdde1 100%)",
                icon: "fa-circle",
                images: [],
                stock: 45,
                sales: 134,
                material: "Flexible TPU",
                dimensions: "Various sizes",
                weight: "0.03 kg",
                printTime: "2 hours",
                featured: false,
                active: true,
                createdAt: "2024-02-08T10:00:00Z"
            },
            {
                id: 13,
                name: { en: "Controller Stand", ro: "Suport Controller" },
                description: { 
                    en: "Universal gaming controller stand compatible with PS5, Xbox, and Nintendo Switch Pro controllers. LED underglow included.",
                    ro: "Suport universal pentru controller de gaming compatibil cu PS5, Xbox și Nintendo Switch Pro. Include iluminare LED."
                },
                category: "gaming",
                price: 34.99,
                oldPrice: null,
                rating: 4.5,
                reviews: 89,
                badge: null,
                gradient: "linear-gradient(135deg, #5433ff 0%, #20bdff 50%, #a5fecb 100%)",
                icon: "fa-gamepad",
                images: [],
                stock: 55,
                sales: 201,
                material: "PETG with LED",
                dimensions: "6 x 4 x 4 inches",
                weight: "0.2 kg",
                printTime: "6 hours",
                featured: false,
                active: true,
                createdAt: "2024-02-12T10:00:00Z"
            },
            {
                id: 14,
                name: { en: "Abstract Sculpture", ro: "Sculptură Abstractă" },
                description: { 
                    en: "Modern abstract sculpture perfect for contemporary spaces. A unique piece of art that catches the eye from any angle.",
                    ro: "Sculptură abstractă modernă perfectă pentru spații contemporane. O piesă de artă unică care atrage privirea din orice unghi."
                },
                category: "art",
                price: 149.99,
                oldPrice: 179.99,
                rating: 5,
                reviews: 23,
                badge: "sale",
                gradient: "linear-gradient(135deg, #ff6b6b 0%, #feca57 50%, #48dbfb 100%)",
                icon: "fa-shapes",
                images: [],
                stock: 8,
                sales: 34,
                material: "Multi-color PLA",
                dimensions: "12 x 8 x 8 inches",
                weight: "0.8 kg",
                printTime: "24 hours",
                featured: true,
                active: true,
                createdAt: "2024-02-15T10:00:00Z"
            }
        ];
    },

    getDefaultReviews() {
        return [
            { id: 1, productId: 1, userId: null, userName: "John D.", rating: 5, title: "Amazing detail!", comment: "The dragon is absolutely stunning. Every scale is perfectly detailed.", createdAt: "2024-02-01T10:00:00Z", helpful: 12 },
            { id: 2, productId: 1, userId: null, userName: "Sarah M.", rating: 5, title: "Perfect gift", comment: "Bought this for my husband and he loves it!", createdAt: "2024-02-05T10:00:00Z", helpful: 8 },
            { id: 3, productId: 2, userId: null, userName: "Mike K.", rating: 4, title: "Great vase", comment: "Beautiful design, looks great with my succulents.", createdAt: "2024-02-03T10:00:00Z", helpful: 5 },
            { id: 4, productId: 3, userId: null, userName: "Emily R.", rating: 5, title: "Incredible articulation", comment: "All joints move smoothly. Best mech figure I own!", createdAt: "2024-02-10T10:00:00Z", helpful: 15 }
        ];
    },

    // ================================
    // Reset Database
    // ================================
    reset() {
        Object.values(this.KEYS).forEach(key => {
            localStorage.removeItem(key);
        });
        this.init();
        console.log('🔄 Database reset complete');
    }
};

// Initialize database on load
DB.init();

// Export for use in other modules
window.DB = DB;

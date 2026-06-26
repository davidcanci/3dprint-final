// ================================
// 3D Print Studio - Admin Dashboard
// ================================

const Admin = {
    // Current state
    currentSection: 'dashboard',
    editingProductId: null,
    
    // ================================
    // Initialization
    // ================================
    init() {
        // Check if user is admin
        if (!DB.isAdmin()) {
            window.location.href = '../index.html';
            return;
        }
        
        // Initialize navigation
        this.initNavigation();
        
        // Initialize sidebar toggle
        this.initSidebar();
        
        // Initialize modals
        this.initModals();
        
        // Initialize event listeners
        this.initEventListeners();
        
        // Load initial data
        this.loadDashboard();
        
        // Handle hash navigation
        this.handleHashChange();
        window.addEventListener('hashchange', () => this.handleHashChange());
        
        // Update user info in header
        this.updateUserInfo();
        
        console.log('Admin dashboard initialized');
    },
    
    // ================================
    // Navigation
    // ================================
    initNavigation() {
        const navItems = document.querySelectorAll('.nav-item[data-section]');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const section = item.dataset.section;
                this.navigateTo(section);
            });
        });
    },
    
    handleHashChange() {
        const hash = window.location.hash.replace('#', '') || 'dashboard';
        this.navigateTo(hash);
    },
    
    navigateTo(section) {
        // Update active nav item
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.section === section) {
                item.classList.add('active');
            }
        });
        
        // Show/hide sections
        document.querySelectorAll('.admin-section').forEach(sec => {
            sec.classList.remove('active');
        });
        
        const targetSection = document.getElementById(`section-${section}`);
        if (targetSection) {
            targetSection.classList.add('active');
        }
        
        // Load section data
        this.currentSection = section;
        this.loadSectionData(section);
        
        // Update URL hash
        if (window.location.hash !== `#${section}`) {
            history.pushState(null, '', `#${section}`);
        }
        
        // Close mobile sidebar
        document.getElementById('admin-sidebar').classList.remove('open');
    },
    
    loadSectionData(section) {
        switch (section) {
            case 'dashboard':
                this.loadDashboard();
                break;
            case 'products':
                this.loadProducts();
                break;
            case 'orders':
                this.loadOrders();
                break;
            case 'users':
                this.loadUsers();
                break;
            case 'categories':
                this.loadCategories();
                break;
            case 'settings':
                this.loadSettings();
                break;
        }
    },
    
    // ================================
    // Sidebar
    // ================================
    initSidebar() {
        const sidebarToggle = document.getElementById('sidebar-toggle');
        const mobileToggle = document.getElementById('mobile-menu-toggle');
        const sidebar = document.getElementById('admin-sidebar');
        
        if (sidebarToggle) {
            sidebarToggle.addEventListener('click', () => {
                sidebar.classList.toggle('collapsed');
            });
        }
        
        if (mobileToggle) {
            mobileToggle.addEventListener('click', () => {
                sidebar.classList.toggle('open');
            });
        }
    },
    
    // ================================
    // User Info
    // ================================
    updateUserInfo() {
        const user = DB.getCurrentUser();
        if (user) {
            const userNameEl = document.querySelector('.user-name');
            const userAvatarEl = document.querySelector('.user-avatar');
            
            if (userNameEl) {
                userNameEl.textContent = user.firstName || 'Admin';
            }
            if (userAvatarEl) {
                userAvatarEl.textContent = (user.firstName?.[0] || 'A') + (user.lastName?.[0] || 'D');
            }
        }
    },
    
    // ================================
    // Dashboard
    // ================================
    loadDashboard() {
        const analytics = DB.getAnalytics();
        
        // Update stats
        document.getElementById('stat-revenue').textContent = this.formatCurrency(analytics.totalRevenue);
        document.getElementById('stat-orders').textContent = analytics.totalOrders;
        document.getElementById('stat-users').textContent = analytics.totalUsers;
        document.getElementById('stat-products').textContent = analytics.totalProducts;
        
        // Update nav badges
        document.getElementById('products-count').textContent = analytics.totalProducts;
        document.getElementById('orders-count').textContent = analytics.totalOrders;
        
        // Load recent orders
        this.loadRecentOrders(analytics.recentOrders);
        
        // Load top products
        this.loadTopProducts(analytics.topProducts);
        
        // Load low stock alerts
        this.loadLowStock(analytics.lowStockProducts);
        
        // Initialize charts
        this.initCharts(analytics);
    },
    
    loadRecentOrders(orders) {
        const tbody = document.getElementById('recent-orders');
        if (!tbody) return;
        
        if (orders.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="7" class="empty-state">
                        <i class="fas fa-shopping-bag"></i>
                        <p>No orders yet</p>
                    </td>
                </tr>
            `;
            return;
        }
        
        tbody.innerHTML = orders.slice(0, 5).map(order => `
            <tr>
                <td><strong>${order.id}</strong></td>
                <td>
                    <div class="customer-info">
                        <span class="customer-name">${order.customer?.firstName || 'Guest'} ${order.customer?.lastName || ''}</span>
                        <span class="customer-email">${order.customer?.email || ''}</span>
                    </div>
                </td>
                <td>${order.items?.length || 0} items</td>
                <td><strong>${this.formatCurrency(order.total)}</strong></td>
                <td><span class="status-badge ${order.status}">${this.capitalizeFirst(order.status)}</span></td>
                <td>${this.formatDate(order.createdAt)}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn" onclick="Admin.viewOrder('${order.id}')" title="View">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    },
    
    loadTopProducts(products) {
        const container = document.getElementById('top-products');
        if (!container) return;
        
        if (products.length === 0) {
            container.innerHTML = '<p class="empty-text">No products yet</p>';
            return;
        }
        
        container.innerHTML = products.map((product, index) => `
            <div class="top-product-item">
                <span class="rank">#${index + 1}</span>
                <div class="product-icon" style="background: ${product.gradient}">
                    <i class="fas ${product.icon || 'fa-cube'}"></i>
                </div>
                <div class="product-info">
                    <span class="product-name">${product.name.en}</span>
                    <span class="product-sales">${product.sales || 0} sales</span>
                </div>
                <span class="product-revenue">${this.formatCurrency((product.sales || 0) * product.price)}</span>
            </div>
        `).join('');
    },
    
    loadLowStock(products) {
        const container = document.getElementById('low-stock');
        if (!container) return;
        
        if (products.length === 0) {
            container.innerHTML = '<p class="empty-text">All products well stocked!</p>';
            return;
        }
        
        container.innerHTML = products.map(product => `
            <div class="low-stock-item">
                <div class="product-icon small" style="background: ${product.gradient}">
                    <i class="fas ${product.icon || 'fa-cube'}"></i>
                </div>
                <div class="product-info">
                    <span class="product-name">${product.name.en}</span>
                    <span class="stock-count ${product.stock === 0 ? 'out' : 'low'}">${product.stock} in stock</span>
                </div>
                <button class="btn btn-small" onclick="Admin.editProduct(${product.id})">
                    <i class="fas fa-edit"></i>
                </button>
            </div>
        `).join('');
    },
    
    // ================================
    // Charts
    // ================================
    initCharts(analytics) {
        // Simple chart implementation without external libraries
        this.renderSalesChart();
        this.renderOrdersChart(analytics.ordersByStatus);
    },
    
    renderSalesChart() {
        const canvas = document.getElementById('salesChart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const width = canvas.parentElement.clientWidth;
        const height = 250;
        
        canvas.width = width;
        canvas.height = height;
        
        // Sample data for demo
        const data = [1200, 1900, 800, 1500, 2000, 1700, 2200];
        const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const maxValue = Math.max(...data) * 1.2;
        
        const padding = 40;
        const chartWidth = width - padding * 2;
        const chartHeight = height - padding * 2;
        const barWidth = chartWidth / data.length - 10;
        
        // Clear canvas
        ctx.clearRect(0, 0, width, height);
        
        // Draw gradient bars
        data.forEach((value, index) => {
            const barHeight = (value / maxValue) * chartHeight;
            const x = padding + index * (chartWidth / data.length) + 5;
            const y = height - padding - barHeight;
            
            // Create gradient
            const gradient = ctx.createLinearGradient(x, y + barHeight, x, y);
            gradient.addColorStop(0, '#667eea');
            gradient.addColorStop(1, '#764ba2');
            
            // Draw bar with rounded top
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.roundRect(x, y, barWidth, barHeight, [5, 5, 0, 0]);
            ctx.fill();
            
            // Draw label
            ctx.fillStyle = '#8b8fa3';
            ctx.font = '12px Poppins';
            ctx.textAlign = 'center';
            ctx.fillText(labels[index], x + barWidth / 2, height - 15);
            
            // Draw value on hover area
            ctx.fillStyle = '#fff';
            ctx.fillText(`$${value}`, x + barWidth / 2, y - 10);
        });
    },
    
    renderOrdersChart(ordersByStatus) {
        const canvas = document.getElementById('ordersChart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const size = Math.min(canvas.parentElement.clientWidth, 200);
        
        canvas.width = size;
        canvas.height = size;
        
        const data = [
            { label: 'Pending', value: ordersByStatus.pending || 0, color: '#ffd43b' },
            { label: 'Processing', value: ordersByStatus.processing || 0, color: '#4dabf7' },
            { label: 'Shipped', value: ordersByStatus.shipped || 0, color: '#748ffc' },
            { label: 'Delivered', value: ordersByStatus.delivered || 0, color: '#51cf66' },
            { label: 'Cancelled', value: ordersByStatus.cancelled || 0, color: '#ff6b6b' }
        ];
        
        const total = data.reduce((sum, item) => sum + item.value, 0) || 1;
        const centerX = size / 2;
        const centerY = size / 2;
        const radius = size / 2 - 20;
        
        let startAngle = -Math.PI / 2;
        
        data.forEach(item => {
            if (item.value === 0) return;
            
            const sliceAngle = (item.value / total) * 2 * Math.PI;
            
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.arc(centerX, centerY, radius, startAngle, startAngle + sliceAngle);
            ctx.closePath();
            ctx.fillStyle = item.color;
            ctx.fill();
            
            startAngle += sliceAngle;
        });
        
        // Draw center hole for donut effect
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius * 0.6, 0, 2 * Math.PI);
        ctx.fillStyle = '#1a1a2e';
        ctx.fill();
        
        // Draw total in center
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 24px Poppins';
        ctx.textAlign = 'center';
        ctx.fillText(total, centerX, centerY + 8);
        ctx.font = '12px Poppins';
        ctx.fillStyle = '#8b8fa3';
        ctx.fillText('Total', centerX, centerY + 25);
    },
    
    // ================================
    // Products
    // ================================
    loadProducts() {
        const products = DB.getProducts();
        const categories = DB.getCategories();
        
        // Populate category filter
        const categoryFilter = document.getElementById('category-filter');
        if (categoryFilter && categoryFilter.options.length <= 1) {
            categories.forEach(cat => {
                const option = document.createElement('option');
                option.value = cat.id;
                option.textContent = cat.name.en;
                categoryFilter.appendChild(option);
            });
        }
        
        // Populate product category select in modal
        const productCategory = document.getElementById('product-category');
        if (productCategory && productCategory.options.length === 0) {
            categories.forEach(cat => {
                const option = document.createElement('option');
                option.value = cat.id;
                option.textContent = cat.name.en;
                productCategory.appendChild(option);
            });
        }
        
        this.renderProductsTable(products);
    },
    
    renderProductsTable(products) {
        const tbody = document.getElementById('products-table');
        const showingCount = document.getElementById('showing-count');
        
        if (!tbody) return;
        
        if (products.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="8" class="empty-state">
                        <i class="fas fa-boxes"></i>
                        <p>No products found</p>
                    </td>
                </tr>
            `;
            if (showingCount) showingCount.textContent = '0';
            return;
        }
        
        tbody.innerHTML = products.map(product => `
            <tr data-product-id="${product.id}">
                <td><input type="checkbox" class="product-checkbox" value="${product.id}"></td>
                <td>
                    <div class="product-cell">
                        <div class="product-icon" style="background: ${product.gradient}">
                            <i class="fas ${product.icon || 'fa-cube'}"></i>
                        </div>
                        <div class="product-details">
                            <span class="product-name">${product.name.en}</span>
                            <span class="product-id">ID: ${product.id}</span>
                        </div>
                    </div>
                </td>
                <td><span class="category-badge">${this.capitalizeFirst(product.category)}</span></td>
                <td>
                    <strong>${this.formatCurrency(product.price)}</strong>
                    ${product.oldPrice ? `<span class="old-price">${this.formatCurrency(product.oldPrice)}</span>` : ''}
                </td>
                <td>
                    <span class="stock-badge ${this.getStockClass(product.stock)}">${product.stock}</span>
                </td>
                <td>${product.sales || 0}</td>
                <td>
                    <span class="status-badge ${product.active ? 'active' : 'inactive'}">
                        ${product.active ? 'Active' : 'Inactive'}
                    </span>
                </td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn" onclick="Admin.editProduct(${product.id})" title="Edit">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn danger" onclick="Admin.deleteProduct(${product.id})" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
        
        if (showingCount) showingCount.textContent = products.length;
    },
    
    getStockClass(stock) {
        if (stock === 0) return 'out-of-stock';
        if (stock < 10) return 'low-stock';
        return 'in-stock';
    },
    
    // ================================
    // Product CRUD
    // ================================
    showAddProductModal() {
        this.editingProductId = null;
        document.getElementById('product-modal-title').textContent = 'Add New Product';
        document.getElementById('product-form').reset();
        document.getElementById('product-active').checked = true;
        document.getElementById('product-modal').classList.add('active');
    },
    
    editProduct(id) {
        const product = DB.getProductById(id);
        if (!product) return;
        
        this.editingProductId = id;
        document.getElementById('product-modal-title').textContent = 'Edit Product';
        
        // Fill form
        document.getElementById('product-name-en').value = product.name.en;
        document.getElementById('product-name-ro').value = product.name.ro;
        document.getElementById('product-desc-en').value = product.description.en;
        document.getElementById('product-desc-ro').value = product.description.ro;
        document.getElementById('product-price').value = product.price;
        document.getElementById('product-old-price').value = product.oldPrice || '';
        document.getElementById('product-stock').value = product.stock;
        document.getElementById('product-category').value = product.category;
        document.getElementById('product-badge').value = product.badge || '';
        document.getElementById('product-icon').value = product.icon || '';
        document.getElementById('product-gradient').value = product.gradient || '';
        document.getElementById('product-material').value = product.material || '';
        document.getElementById('product-print-time').value = product.printTime || '';
        document.getElementById('product-featured').checked = product.featured;
        document.getElementById('product-active').checked = product.active;
        
        document.getElementById('product-modal').classList.add('active');
    },
    
    saveProduct() {
        const formData = {
            name: {
                en: document.getElementById('product-name-en').value,
                ro: document.getElementById('product-name-ro').value
            },
            description: {
                en: document.getElementById('product-desc-en').value,
                ro: document.getElementById('product-desc-ro').value
            },
            price: parseFloat(document.getElementById('product-price').value),
            oldPrice: parseFloat(document.getElementById('product-old-price').value) || null,
            stock: parseInt(document.getElementById('product-stock').value),
            category: document.getElementById('product-category').value,
            badge: document.getElementById('product-badge').value || null,
            icon: document.getElementById('product-icon').value || 'fa-cube',
            gradient: document.getElementById('product-gradient').value || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            material: document.getElementById('product-material').value || '',
            printTime: document.getElementById('product-print-time').value || '',
            featured: document.getElementById('product-featured').checked,
            active: document.getElementById('product-active').checked,
            sales: 0,
            rating: 0,
            reviews: 0
        };
        
        if (this.editingProductId) {
            // Update existing
            const existing = DB.getProductById(this.editingProductId);
            formData.sales = existing.sales || 0;
            formData.rating = existing.rating || 0;
            formData.reviews = existing.reviews || 0;
            
            DB.updateProduct(this.editingProductId, formData);
            this.showToast('Product updated successfully!', 'success');
        } else {
            // Add new
            DB.addProduct(formData);
            this.showToast('Product added successfully!', 'success');
        }
        
        this.closeProductModal();
        this.loadProducts();
        this.loadDashboard();
    },
    
    deleteProduct(id) {
        if (confirm('Are you sure you want to delete this product?')) {
            DB.deleteProduct(id);
            this.showToast('Product deleted successfully!', 'success');
            this.loadProducts();
            this.loadDashboard();
        }
    },
    
    closeProductModal() {
        document.getElementById('product-modal').classList.remove('active');
        this.editingProductId = null;
    },
    
    // ================================
    // Orders
    // ================================
    loadOrders() {
        const orders = DB.getOrders();
        
        // Update status counts
        const statusCounts = {
            pending: 0,
            processing: 0,
            shipped: 0,
            delivered: 0,
            cancelled: 0
        };
        
        orders.forEach(order => {
            if (statusCounts.hasOwnProperty(order.status)) {
                statusCounts[order.status]++;
            }
        });
        
        document.getElementById('pending-count').textContent = statusCounts.pending;
        document.getElementById('processing-count').textContent = statusCounts.processing;
        document.getElementById('shipped-count').textContent = statusCounts.shipped;
        document.getElementById('delivered-count').textContent = statusCounts.delivered;
        document.getElementById('cancelled-count').textContent = statusCounts.cancelled;
        
        this.renderOrdersTable(orders);
    },
    
    renderOrdersTable(orders) {
        const tbody = document.getElementById('orders-table');
        if (!tbody) return;
        
        if (orders.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="8" class="empty-state">
                        <i class="fas fa-shopping-bag"></i>
                        <p>No orders yet</p>
                    </td>
                </tr>
            `;
            return;
        }
        
        tbody.innerHTML = orders.map(order => `
            <tr>
                <td><strong>${order.id}</strong></td>
                <td>
                    <div class="customer-info">
                        <span class="customer-name">${order.customer?.firstName || 'Guest'} ${order.customer?.lastName || ''}</span>
                        <span class="customer-email">${order.customer?.email || ''}</span>
                    </div>
                </td>
                <td>${order.items?.length || 0} items</td>
                <td><strong>${this.formatCurrency(order.total)}</strong></td>
                <td><span class="payment-badge ${order.paymentStatus || 'pending'}">${this.capitalizeFirst(order.paymentStatus || 'pending')}</span></td>
                <td>
                    <select class="status-select ${order.status}" onchange="Admin.updateOrderStatus('${order.id}', this.value)">
                        <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                        <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>Processing</option>
                        <option value="shipped" ${order.status === 'shipped' ? 'selected' : ''}>Shipped</option>
                        <option value="delivered" ${order.status === 'delivered' ? 'selected' : ''}>Delivered</option>
                        <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                    </select>
                </td>
                <td>${this.formatDate(order.createdAt)}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn" onclick="Admin.viewOrder('${order.id}')" title="View">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    },
    
    viewOrder(id) {
        const order = DB.getOrderById(id);
        if (!order) return;
        
        const modalBody = document.getElementById('order-details');
        modalBody.innerHTML = `
            <div class="order-detail-grid">
                <div class="order-info-section">
                    <h4>Order Information</h4>
                    <p><strong>Order ID:</strong> ${order.id}</p>
                    <p><strong>Date:</strong> ${this.formatDate(order.createdAt)}</p>
                    <p><strong>Status:</strong> <span class="status-badge ${order.status}">${this.capitalizeFirst(order.status)}</span></p>
                    <p><strong>Payment:</strong> ${order.paymentMethod || 'N/A'}</p>
                </div>
                
                <div class="customer-section">
                    <h4>Customer Details</h4>
                    <p><strong>Name:</strong> ${order.customer?.firstName || ''} ${order.customer?.lastName || ''}</p>
                    <p><strong>Email:</strong> ${order.customer?.email || 'N/A'}</p>
                    <p><strong>Phone:</strong> ${order.customer?.phone || 'N/A'}</p>
                </div>
                
                <div class="shipping-section">
                    <h4>Shipping Address</h4>
                    <p>${order.shippingAddress?.street || 'N/A'}</p>
                    <p>${order.shippingAddress?.city || ''}, ${order.shippingAddress?.state || ''} ${order.shippingAddress?.zip || ''}</p>
                    <p>${order.shippingAddress?.country || ''}</p>
                </div>
                
                <div class="items-section full-width">
                    <h4>Order Items</h4>
                    <table class="order-items-table">
                        <thead>
                            <tr>
                                <th>Product</th>
                                <th>Quantity</th>
                                <th>Price</th>
                                <th>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${(order.items || []).map(item => `
                                <tr>
                                    <td>${item.name || 'Unknown Product'}</td>
                                    <td>${item.quantity}</td>
                                    <td>${this.formatCurrency(item.price)}</td>
                                    <td>${this.formatCurrency(item.price * item.quantity)}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
                
                <div class="order-summary full-width">
                    <div class="summary-row">
                        <span>Subtotal:</span>
                        <span>${this.formatCurrency(order.subtotal || order.total)}</span>
                    </div>
                    <div class="summary-row">
                        <span>Shipping:</span>
                        <span>${this.formatCurrency(order.shipping || 0)}</span>
                    </div>
                    <div class="summary-row">
                        <span>Tax:</span>
                        <span>${this.formatCurrency(order.tax || 0)}</span>
                    </div>
                    <div class="summary-row total">
                        <span>Total:</span>
                        <span>${this.formatCurrency(order.total)}</span>
                    </div>
                </div>
                
                <div class="order-timeline full-width">
                    <h4>Order Timeline</h4>
                    <div class="timeline">
                        ${(order.timeline || []).map(event => `
                            <div class="timeline-item">
                                <div class="timeline-dot ${event.status}"></div>
                                <div class="timeline-content">
                                    <span class="timeline-status">${this.capitalizeFirst(event.status)}</span>
                                    <span class="timeline-date">${this.formatDate(event.date)}</span>
                                    ${event.note ? `<span class="timeline-note">${event.note}</span>` : ''}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        
        document.getElementById('order-modal').classList.add('active');
    },
    
    updateOrderStatus(id, status) {
        DB.updateOrderStatus(id, status, `Status changed to ${status}`);
        this.showToast(`Order status updated to ${status}`, 'success');
        this.loadOrders();
        this.loadDashboard();
    },
    
    closeOrderModal() {
        document.getElementById('order-modal').classList.remove('active');
    },
    
    // ================================
    // Users
    // ================================
    loadUsers() {
        const users = DB.getUsers();
        const orders = DB.getOrders();
        
        this.renderUsersTable(users, orders);
    },
    
    renderUsersTable(users, orders) {
        const tbody = document.getElementById('users-table');
        if (!tbody) return;
        
        tbody.innerHTML = users.map(user => {
            const userOrders = orders.filter(o => o.userId === user.id);
            const totalSpent = userOrders.reduce((sum, o) => sum + (o.total || 0), 0);
            
            return `
                <tr>
                    <td>
                        <div class="user-cell">
                            <div class="user-avatar">${(user.firstName?.[0] || 'U')}${(user.lastName?.[0] || '')}</div>
                            <div class="user-details">
                                <span class="user-name">${user.firstName || ''} ${user.lastName || ''}</span>
                                <span class="user-id">ID: ${user.id}</span>
                            </div>
                        </div>
                    </td>
                    <td>${user.email}</td>
                    <td><span class="role-badge ${user.role}">${this.capitalizeFirst(user.role)}</span></td>
                    <td>${userOrders.length}</td>
                    <td><strong>${this.formatCurrency(totalSpent)}</strong></td>
                    <td>${this.formatDate(user.createdAt)}</td>
                    <td>
                        <div class="action-buttons">
                            <button class="action-btn" onclick="Admin.viewUser(${user.id})" title="View">
                                <i class="fas fa-eye"></i>
                            </button>
                            ${user.role !== 'admin' ? `
                                <button class="action-btn danger" onclick="Admin.deleteUser(${user.id})" title="Delete">
                                    <i class="fas fa-trash"></i>
                                </button>
                            ` : ''}
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    },
    
    viewUser(id) {
        const user = DB.getUserById(id);
        if (!user) return;
        
        // For now, just show an alert. Can be expanded to a modal later.
        alert(`User: ${user.firstName} ${user.lastName}\nEmail: ${user.email}\nRole: ${user.role}\nJoined: ${this.formatDate(user.createdAt)}`);
    },
    
    deleteUser(id) {
        if (confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
            DB.deleteUser(id);
            this.showToast('User deleted successfully!', 'success');
            this.loadUsers();
        }
    },
    
    // ================================
    // Categories
    // ================================
    loadCategories() {
        const categories = DB.getCategories();
        const products = DB.getProducts();
        
        const categoriesGrid = document.getElementById('categories-grid');
        if (!categoriesGrid) return;
        
        categoriesGrid.innerHTML = categories.map(category => {
            const count = products.filter(p => p.category === category.id).length;
            return `
                <div class="category-card">
                    <div class="category-icon">
                        <i class="fas ${category.icon}"></i>
                    </div>
                    <h3>${category.name.en}</h3>
                    <p>${category.name.ro}</p>
                    <span class="category-count">${count} products</span>
                </div>
            `;
        }).join('');
    },
    
    // ================================
    // Settings
    // ================================
    loadSettings() {
        const settings = DB.getSettings();
        // Settings are already rendered in HTML with default values
        // Can be expanded to load/save settings dynamically
    },
    
    // ================================
    // Modals
    // ================================
    initModals() {
        // Product modal
        document.getElementById('add-product-btn')?.addEventListener('click', () => this.showAddProductModal());
        document.getElementById('product-modal-close')?.addEventListener('click', () => this.closeProductModal());
        document.getElementById('product-cancel')?.addEventListener('click', () => this.closeProductModal());
        
        document.getElementById('product-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveProduct();
        });
        
        // Order modal
        document.getElementById('order-modal-close')?.addEventListener('click', () => this.closeOrderModal());
        
        // Close modals on backdrop click
        document.querySelectorAll('.admin-modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                }
            });
        });
    },
    
    // ================================
    // Event Listeners
    // ================================
    initEventListeners() {
        // Product filters
        document.getElementById('product-search')?.addEventListener('input', (e) => {
            this.filterProducts();
        });
        
        document.getElementById('category-filter')?.addEventListener('change', () => {
            this.filterProducts();
        });
        
        document.getElementById('status-filter')?.addEventListener('change', () => {
            this.filterProducts();
        });
        
        document.getElementById('stock-filter')?.addEventListener('change', () => {
            this.filterProducts();
        });
        
        // Select all products
        document.getElementById('select-all-products')?.addEventListener('change', (e) => {
            document.querySelectorAll('.product-checkbox').forEach(cb => {
                cb.checked = e.target.checked;
            });
        });
        
        // Settings buttons
        document.getElementById('export-data')?.addEventListener('click', () => this.exportData());
        document.getElementById('import-data')?.addEventListener('click', () => this.importData());
        document.getElementById('reset-data')?.addEventListener('click', () => this.resetData());
    },
    
    filterProducts() {
        let products = DB.getProducts();
        
        const searchQuery = document.getElementById('product-search')?.value.toLowerCase() || '';
        const categoryFilter = document.getElementById('category-filter')?.value || '';
        const statusFilter = document.getElementById('status-filter')?.value || '';
        const stockFilter = document.getElementById('stock-filter')?.value || '';
        
        if (searchQuery) {
            products = products.filter(p => 
                p.name.en.toLowerCase().includes(searchQuery) ||
                p.name.ro.toLowerCase().includes(searchQuery) ||
                p.id.toString().includes(searchQuery)
            );
        }
        
        if (categoryFilter) {
            products = products.filter(p => p.category === categoryFilter);
        }
        
        if (statusFilter) {
            products = products.filter(p => 
                statusFilter === 'active' ? p.active : !p.active
            );
        }
        
        if (stockFilter) {
            products = products.filter(p => {
                switch (stockFilter) {
                    case 'in-stock': return p.stock >= 10;
                    case 'low-stock': return p.stock > 0 && p.stock < 10;
                    case 'out-of-stock': return p.stock === 0;
                    default: return true;
                }
            });
        }
        
        this.renderProductsTable(products);
    },
    
    // ================================
    // Data Management
    // ================================
    exportData() {
        const data = {
            products: DB.getProducts(),
            users: DB.getUsers(),
            orders: DB.getOrders(),
            categories: DB.getCategories(),
            settings: DB.getSettings(),
            exportedAt: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `3dprintstudio-backup-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        this.showToast('Data exported successfully!', 'success');
    },
    
    importData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;
            
            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const data = JSON.parse(event.target.result);
                    
                    if (confirm('This will replace all current data. Are you sure?')) {
                        if (data.products) localStorage.setItem(DB.KEYS.PRODUCTS, JSON.stringify(data.products));
                        if (data.users) localStorage.setItem(DB.KEYS.USERS, JSON.stringify(data.users));
                        if (data.orders) localStorage.setItem(DB.KEYS.ORDERS, JSON.stringify(data.orders));
                        if (data.categories) localStorage.setItem(DB.KEYS.CATEGORIES, JSON.stringify(data.categories));
                        if (data.settings) localStorage.setItem(DB.KEYS.SETTINGS, JSON.stringify(data.settings));
                        
                        this.showToast('Data imported successfully!', 'success');
                        this.loadDashboard();
                    }
                } catch (err) {
                    this.showToast('Invalid file format', 'error');
                }
            };
            reader.readAsText(file);
        };
        
        input.click();
    },
    
    resetData() {
        if (confirm('This will reset all data to defaults. This cannot be undone. Are you sure?')) {
            DB.reset();
            this.showToast('Database reset to defaults', 'success');
            this.loadDashboard();
        }
    },
    
    // ================================
    // Utility Functions
    // ================================
    formatCurrency(amount) {
        return '$' + (amount || 0).toFixed(2);
    },
    
    formatDate(dateString) {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    },
    
    capitalizeFirst(str) {
        if (!str) return '';
        return str.charAt(0).toUpperCase() + str.slice(1);
    },
    
    showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        container.appendChild(toast);
        
        // Trigger animation
        setTimeout(() => toast.classList.add('show'), 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Admin.init();
});

// Expose to global scope
window.Admin = Admin;

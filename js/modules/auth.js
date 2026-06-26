// ================================
// 3D Print Studio - Authentication Module
// ================================

const Auth = {
    // ================================
    // UI Elements
    // ================================
    modal: null,
    currentForm: 'login',

    // ================================
    // Initialize
    // ================================
    init() {
        this.createAuthModal();
        this.updateAuthUI();
        this.bindEvents();
    },

    // ================================
    // Create Auth Modal
    // ================================
    createAuthModal() {
        const modalHTML = `
            <div class="auth-modal" id="auth-modal">
                <div class="auth-modal-content">
                    <button class="auth-modal-close" id="auth-modal-close">
                        <i class="fas fa-times"></i>
                    </button>
                    
                    <div class="auth-modal-header">
                        <div class="auth-logo">
                            <i class="fas fa-cube"></i>
                        </div>
                        <h2 id="auth-title">Welcome Back</h2>
                        <p id="auth-subtitle">Sign in to your account</p>
                    </div>

                    <!-- Login Form -->
                    <form class="auth-form" id="login-form">
                        <div class="form-group">
                            <label for="login-email">
                                <i class="fas fa-envelope"></i>
                                Email Address
                            </label>
                            <input type="email" id="login-email" required placeholder="your@email.com">
                        </div>
                        <div class="form-group">
                            <label for="login-password">
                                <i class="fas fa-lock"></i>
                                Password
                            </label>
                            <div class="password-input">
                                <input type="password" id="login-password" required placeholder="••••••••">
                                <button type="button" class="toggle-password">
                                    <i class="fas fa-eye"></i>
                                </button>
                            </div>
                        </div>
                        <div class="form-options">
                            <label class="checkbox-label">
                                <input type="checkbox" id="remember-me">
                                <span class="checkmark"></span>
                                Remember me
                            </label>
                            <a href="#" class="forgot-password">Forgot password?</a>
                        </div>
                        <button type="submit" class="btn btn-primary btn-full auth-submit">
                            <span>Sign In</span>
                            <i class="fas fa-arrow-right"></i>
                        </button>
                        <div class="auth-divider">
                            <span>or continue with</span>
                        </div>
                        <div class="social-auth">
                            <button type="button" class="social-auth-btn google">
                                <i class="fab fa-google"></i>
                            </button>
                            <button type="button" class="social-auth-btn facebook">
                                <i class="fab fa-facebook-f"></i>
                            </button>
                            <button type="button" class="social-auth-btn apple">
                                <i class="fab fa-apple"></i>
                            </button>
                        </div>
                        <p class="auth-switch">
                            Don't have an account? 
                            <a href="#" id="show-register">Create one</a>
                        </p>
                    </form>

                    <!-- Register Form -->
                    <form class="auth-form hidden" id="register-form">
                        <div class="form-row">
                            <div class="form-group">
                                <label for="register-firstname">
                                    <i class="fas fa-user"></i>
                                    First Name
                                </label>
                                <input type="text" id="register-firstname" required placeholder="John">
                            </div>
                            <div class="form-group">
                                <label for="register-lastname">
                                    <i class="fas fa-user"></i>
                                    Last Name
                                </label>
                                <input type="text" id="register-lastname" required placeholder="Doe">
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="register-email">
                                <i class="fas fa-envelope"></i>
                                Email Address
                            </label>
                            <input type="email" id="register-email" required placeholder="your@email.com">
                        </div>
                        <div class="form-group">
                            <label for="register-phone">
                                <i class="fas fa-phone"></i>
                                Phone (Optional)
                            </label>
                            <input type="tel" id="register-phone" placeholder="+1 555-0123">
                        </div>
                        <div class="form-group">
                            <label for="register-password">
                                <i class="fas fa-lock"></i>
                                Password
                            </label>
                            <div class="password-input">
                                <input type="password" id="register-password" required placeholder="••••••••" minlength="6">
                                <button type="button" class="toggle-password">
                                    <i class="fas fa-eye"></i>
                                </button>
                            </div>
                            <div class="password-strength" id="password-strength">
                                <div class="strength-bar"></div>
                                <span class="strength-text">Password strength</span>
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="register-confirm">
                                <i class="fas fa-lock"></i>
                                Confirm Password
                            </label>
                            <div class="password-input">
                                <input type="password" id="register-confirm" required placeholder="••••••••">
                                <button type="button" class="toggle-password">
                                    <i class="fas fa-eye"></i>
                                </button>
                            </div>
                        </div>
                        <div class="form-options">
                            <label class="checkbox-label">
                                <input type="checkbox" id="agree-terms" required>
                                <span class="checkmark"></span>
                                I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
                            </label>
                        </div>
                        <button type="submit" class="btn btn-primary btn-full auth-submit">
                            <span>Create Account</span>
                            <i class="fas fa-user-plus"></i>
                        </button>
                        <p class="auth-switch">
                            Already have an account? 
                            <a href="#" id="show-login">Sign in</a>
                        </p>
                    </form>

                    <!-- Success Message -->
                    <div class="auth-success hidden" id="auth-success">
                        <div class="success-icon">
                            <i class="fas fa-check-circle"></i>
                        </div>
                        <h3>Welcome!</h3>
                        <p>You have successfully signed in.</p>
                        <button class="btn btn-primary" id="auth-success-close">Continue Shopping</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        this.modal = document.getElementById('auth-modal');
    },

    // ================================
    // Bind Events
    // ================================
    bindEvents() {
        // Close modal
        document.getElementById('auth-modal-close').addEventListener('click', () => this.closeModal());
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) this.closeModal();
        });

        // Switch forms
        document.getElementById('show-register').addEventListener('click', (e) => {
            e.preventDefault();
            this.showForm('register');
        });

        document.getElementById('show-login').addEventListener('click', (e) => {
            e.preventDefault();
            this.showForm('login');
        });

        // Login form
        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        // Register form
        document.getElementById('register-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister();
        });

        // Toggle password visibility
        document.querySelectorAll('.toggle-password').forEach(btn => {
            btn.addEventListener('click', function() {
                const input = this.previousElementSibling;
                const icon = this.querySelector('i');
                if (input.type === 'password') {
                    input.type = 'text';
                    icon.classList.replace('fa-eye', 'fa-eye-slash');
                } else {
                    input.type = 'password';
                    icon.classList.replace('fa-eye-slash', 'fa-eye');
                }
            });
        });

        // Password strength
        document.getElementById('register-password').addEventListener('input', (e) => {
            this.updatePasswordStrength(e.target.value);
        });

        // Success close
        document.getElementById('auth-success-close').addEventListener('click', () => this.closeModal());

        // Keyboard
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('open')) {
                this.closeModal();
            }
        });
    },

    // ================================
    // Open/Close Modal
    // ================================
    openModal(form = 'login') {
        this.showForm(form);
        this.modal.classList.add('open');
        document.body.style.overflow = 'hidden';
    },

    closeModal() {
        this.modal.classList.remove('open');
        document.body.style.overflow = '';
        // Reset forms
        document.getElementById('login-form').reset();
        document.getElementById('register-form').reset();
        document.getElementById('auth-success').classList.add('hidden');
        document.getElementById('login-form').classList.remove('hidden');
    },

    // ================================
    // Show Form
    // ================================
    showForm(form) {
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');
        const title = document.getElementById('auth-title');
        const subtitle = document.getElementById('auth-subtitle');
        const success = document.getElementById('auth-success');
        
        success.classList.add('hidden');

        if (form === 'login') {
            loginForm.classList.remove('hidden');
            registerForm.classList.add('hidden');
            title.textContent = 'Welcome Back';
            subtitle.textContent = 'Sign in to your account';
        } else {
            loginForm.classList.add('hidden');
            registerForm.classList.remove('hidden');
            title.textContent = 'Create Account';
            subtitle.textContent = 'Join our 3D printing community';
        }
        
        this.currentForm = form;
    },

    // ================================
    // Handle Login
    // ================================
    handleLogin() {
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        
        const result = DB.login(email, password);
        
        if (result.success) {
            this.showSuccess();
            this.updateAuthUI();
            
            // Redirect admin to admin page
            if (result.user.role === 'admin') {
                setTimeout(() => {
                    window.location.href = 'pages/admin.html';
                }, 1500);
            }
        } else {
            this.showError('login-form', result.error);
        }
    },

    // ================================
    // Handle Register
    // ================================
    handleRegister() {
        const firstName = document.getElementById('register-firstname').value;
        const lastName = document.getElementById('register-lastname').value;
        const email = document.getElementById('register-email').value;
        const phone = document.getElementById('register-phone').value;
        const password = document.getElementById('register-password').value;
        const confirm = document.getElementById('register-confirm').value;
        
        // Validate passwords match
        if (password !== confirm) {
            this.showError('register-form', 'Passwords do not match');
            return;
        }
        
        const result = DB.createUser({
            firstName,
            lastName,
            email,
            phone,
            password
        });
        
        if (result.success) {
            // Auto login after registration
            DB.login(email, password);
            this.showSuccess();
            this.updateAuthUI();
        } else {
            this.showError('register-form', result.error);
        }
    },

    // ================================
    // Show Success
    // ================================
    showSuccess() {
        document.getElementById('login-form').classList.add('hidden');
        document.getElementById('register-form').classList.add('hidden');
        document.getElementById('auth-success').classList.remove('hidden');
        
        // Auto close after 2 seconds
        setTimeout(() => {
            this.closeModal();
        }, 2000);
    },

    // ================================
    // Show Error
    // ================================
    showError(formId, message) {
        const form = document.getElementById(formId);
        
        // Remove existing error
        const existingError = form.querySelector('.auth-error');
        if (existingError) existingError.remove();
        
        // Add error message
        const error = document.createElement('div');
        error.className = 'auth-error';
        error.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
        form.insertBefore(error, form.firstChild);
        
        // Remove after 5 seconds
        setTimeout(() => {
            error.remove();
        }, 5000);
    },

    // ================================
    // Update Auth UI
    // ================================
    updateAuthUI() {
        const user = DB.getCurrentUser();
        const navActions = document.querySelector('.nav-actions');
        
        // Remove existing auth button
        const existingAuthBtn = navActions.querySelector('.auth-btn');
        if (existingAuthBtn) existingAuthBtn.remove();
        
        const existingUserMenu = navActions.querySelector('.user-menu');
        if (existingUserMenu) existingUserMenu.remove();
        
        if (user) {
            // Show user menu
            const userMenuHTML = `
                <div class="user-menu">
                    <button class="user-menu-toggle" id="user-menu-toggle">
                        <div class="user-avatar">
                            ${user.firstName.charAt(0)}${user.lastName.charAt(0)}
                        </div>
                        <span class="user-name">${user.firstName}</span>
                        <i class="fas fa-chevron-down"></i>
                    </button>
                    <div class="user-dropdown" id="user-dropdown">
                        <div class="user-dropdown-header">
                            <div class="user-avatar large">
                                ${user.firstName.charAt(0)}${user.lastName.charAt(0)}
                            </div>
                            <div class="user-info">
                                <span class="user-fullname">${user.firstName} ${user.lastName}</span>
                                <span class="user-email">${user.email}</span>
                            </div>
                        </div>
                        <div class="user-dropdown-links">
                            <a href="pages/account.html"><i class="fas fa-user"></i> My Account</a>
                            <a href="pages/orders.html"><i class="fas fa-box"></i> My Orders</a>
                            <a href="pages/wishlist.html"><i class="fas fa-heart"></i> Wishlist</a>
                            ${user.role === 'admin' ? '<a href="pages/admin.html"><i class="fas fa-cog"></i> Admin Panel</a>' : ''}
                        </div>
                        <div class="user-dropdown-footer">
                            <button id="logout-btn"><i class="fas fa-sign-out-alt"></i> Sign Out</button>
                        </div>
                    </div>
                </div>
            `;
            navActions.insertAdjacentHTML('afterbegin', userMenuHTML);
            
            // Bind user menu events
            document.getElementById('user-menu-toggle').addEventListener('click', () => {
                document.getElementById('user-dropdown').classList.toggle('open');
            });
            
            document.getElementById('logout-btn').addEventListener('click', () => {
                DB.logout();
                this.updateAuthUI();
                window.location.href = window.location.pathname.includes('pages/') ? '../index.html' : 'index.html';
            });
            
            // Close dropdown when clicking outside
            document.addEventListener('click', (e) => {
                const dropdown = document.getElementById('user-dropdown');
                const toggle = document.getElementById('user-menu-toggle');
                if (dropdown && toggle && !toggle.contains(e.target) && !dropdown.contains(e.target)) {
                    dropdown.classList.remove('open');
                }
            });
        } else {
            // Show sign in button
            const authBtnHTML = `
                <button class="auth-btn" id="auth-btn">
                    <i class="fas fa-user"></i>
                    <span>Sign In</span>
                </button>
            `;
            navActions.insertAdjacentHTML('afterbegin', authBtnHTML);
            
            document.getElementById('auth-btn').addEventListener('click', () => {
                this.openModal('login');
            });
        }
    },

    // ================================
    // Password Strength
    // ================================
    updatePasswordStrength(password) {
        const strength = document.getElementById('password-strength');
        const bar = strength.querySelector('.strength-bar');
        const text = strength.querySelector('.strength-text');
        
        let score = 0;
        if (password.length >= 6) score++;
        if (password.length >= 10) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;
        
        const levels = ['Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
        const colors = ['#ef4444', '#f59e0b', '#eab308', '#22c55e', '#10b981'];
        
        bar.style.width = `${(score / 5) * 100}%`;
        bar.style.background = colors[score - 1] || colors[0];
        text.textContent = levels[score - 1] || levels[0];
    },

    // ================================
    // Check if user is logged in
    // ================================
    requireAuth() {
        if (!DB.isLoggedIn()) {
            this.openModal('login');
            return false;
        }
        return true;
    },

    // ================================
    // Check if user is admin
    // ================================
    requireAdmin() {
        if (!DB.isAdmin()) {
            window.location.href = window.location.pathname.includes('pages/') ? '../index.html' : 'index.html';
            return false;
        }
        return true;
    }
};

// Export
window.Auth = Auth;

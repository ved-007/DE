// Authentication System for EARSTOPEERS
class Auth {
    constructor() {
        this.currentUser = this.getStoredUser();
        this.initializeDemoData();
        this.updateUI();
    }

    // Get stored user from localStorage
    getStoredUser() {
        const userStr = localStorage.getItem('currentUser');
        return userStr ? JSON.parse(userStr) : null;
    }

    // Store user in localStorage
    storeUser(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        this.currentUser = user;
    }

    // Initialize demo accounts and data
    initializeDemoData() {
        const users = JSON.parse(localStorage.getItem('users')) || [];
        
        if (users.length === 0) {
            const demoUsers = [
                {
                    id: '1',
                    name: 'Admin User',
                    email: 'admin@earstopeers.com',
                    password: 'admin123',
                    role: 'admin',
                    avatar: 'https://ui-avatars.com/api/?name=Admin+User',
                    createdAt: new Date().toISOString()
                },
                {
                    id: '2',
                    name: 'Demo User',
                    email: 'user@earstopeers.com',
                    password: 'user123',
                    role: 'user',
                    avatar: 'https://ui-avatars.com/api/?name=Demo+User',
                    createdAt: new Date().toISOString()
                }
            ];
            
            localStorage.setItem('users', JSON.stringify(demoUsers));
        }
    }

    // Login function
    login(email, password) {
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            const userSession = {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role || 'user',
                avatar: user.avatar
            };
            this.storeUser(userSession);
            return { success: true, user: userSession };
        }
        
        return { success: false, message: 'Invalid email or password' };
    }

    // Register function
    register(name, email, password) {
        const users = JSON.parse(localStorage.getItem('users')) || [];
        
        // Check if user already exists
        if (users.find(u => u.email === email)) {
            return { success: false, message: 'Email already registered' };
        }

        const newUser = {
            id: Date.now().toString(),
            name: name,
            email: email,
            password: password,
            role: 'user',
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}`,
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        const userSession = {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            role: newUser.role,
            avatar: newUser.avatar
        };

        this.storeUser(userSession);
        return { success: true, user: userSession };
    }

    // Logout function
    logout() {
        localStorage.removeItem('currentUser');
        this.currentUser = null;
        window.location.href = 'index.html';
    }

    // Check if user is logged in
    isLoggedIn() {
        return this.currentUser !== null;
    }

    // Check if user is admin
    isAdmin() {
        return this.currentUser && this.currentUser.role === 'admin';
    }

    // Update UI based on auth state
    updateUI() {
        const loginBtn = document.getElementById('loginBtn');
        const dashboardBtn = document.getElementById('dashboardBtn');
        const logoutBtn = document.getElementById('logoutBtn');

        if (this.isLoggedIn()) {
            if (loginBtn) loginBtn.classList.add('d-none');
            if (dashboardBtn) {
                dashboardBtn.classList.remove('d-none');
                dashboardBtn.href = this.isAdmin() ? 'admin.html' : 'dashboard.html';
            }
            if (logoutBtn) {
                logoutBtn.classList.remove('d-none');
                logoutBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.logout();
                });
            }
        } else {
            if (loginBtn) loginBtn.classList.remove('d-none');
            if (dashboardBtn) dashboardBtn.classList.add('d-none');
            if (logoutBtn) logoutBtn.classList.add('d-none');
        }
    }

    // Get current user
    getCurrentUser() {
        return this.currentUser;
    }

    // Require authentication
    requireAuth() {
        if (!this.isLoggedIn()) {
            alert('Please login to access this page');
            window.location.href = 'login.html';
            return false;
        }
        return true;
    }

    // Require admin
    requireAdmin() {
        if (!this.isAdmin()) {
            alert('Admin access required');
            window.location.href = 'index.html';
            return false;
        }
        return true;
    }
}

// Initialize auth
const auth = new Auth();

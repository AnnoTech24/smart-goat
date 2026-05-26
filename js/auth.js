/**
 * ============================================
 *  SMART GOAT — Authentication & Session
 *  Demo login with sessionStorage
 * ============================================
 */

const DEMO_USERS = [
    { username: 'admin', password: 'admin123', role: 'admin', name: 'Admin Annora', customerId: null },
    { username: 'user', password: 'user123', role: 'customer', name: 'Budi Santoso', customerId: 'C001' },
];

const AUTH_KEY = 'sg_auth_session';

/* ─── Login ─── */
function login(username, password) {
    const user = DEMO_USERS.find(
        u => u.username === username && u.password === password
    );
    if (!user) return { success: false, message: 'Username atau password salah!' };

    const session = {
        username: user.username,
        name: user.name,
        role: user.role,
        customerId: user.customerId,
        loginAt: new Date().toISOString(),
    };
    sessionStorage.setItem(AUTH_KEY, JSON.stringify(session));
    return { success: true, user: session };
}

/* ─── Logout ─── */
function logout() {
    sessionStorage.removeItem(AUTH_KEY);
    // Redirect to login
    const depth = getPathDepth();
    window.location.href = depth + 'login.html';
}

/* ─── Get Current User ─── */
function getCurrentUser() {
    const session = sessionStorage.getItem(AUTH_KEY);
    if (!session) return null;
    try {
        return JSON.parse(session);
    } catch {
        return null;
    }
}

/* ─── Auth Guard ─── */
function requireAuth(allowedRole) {
    const user = getCurrentUser();
    const depth = getPathDepth();
    if (!user) {
        window.location.href = depth + 'login.html';
        return null;
    }
    if (allowedRole && user.role !== allowedRole) {
        // Wrong role, redirect to their own dashboard
        if (user.role === 'admin') {
            window.location.href = depth + 'admin/index.html';
        } else {
            window.location.href = depth + 'customer/dashboard.html';
        }
        return null;
    }
    return user;
}

/* ─── Check if logged in (non-blocking) ─── */
function isLoggedIn() {
    return getCurrentUser() !== null;
}

/* ─── Helper: path depth detection ─── */
function getPathDepth() {
    const path = window.location.pathname;
    if (path.includes('/admin/') || path.includes('/customer/')) {
        return '../';
    }
    return '';
}

/* ─── Get redirect URL after login ─── */
function getRedirectUrl(role) {
    if (role === 'admin') return 'admin/index.html';
    return 'customer/dashboard.html';
}

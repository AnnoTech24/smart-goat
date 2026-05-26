/**
 * ============================================
 *  SMART GOAT — Mock Data & CRUD Helpers
 *  Data disimpan di sessionStorage.
 *  Reset otomatis saat browser ditutup.
 * ============================================
 */

const STORAGE_KEYS = {
    GOATS: 'sg_goats',
    ORDERS: 'sg_orders',
    CUSTOMERS: 'sg_customers',
    CART: 'sg_cart',
    SETTINGS: 'sg_settings',
};

/* ─── Default Seed Data ─── */
/* ─── Updated Goat Data with Proper Goat Images ─── */
/* ─── Updated Goat Data with Reliable Direct Links ─── */
const DEFAULT_GOATS = [
    {
        id: 'G001',
        name: 'Joko',
        breed: 'Etawa',
        age: '1th 4bln',
        weight: 38,
        price: 3500000,
        healthScore: 98,
        category: ['aqiqah', 'premium'],
        status: 'available',
        image: 'https://images.unsplash.com/photo-1524024973431-2ad916746881?w=600&q=80',
        vaccine: ['PMK', 'Antraks'],
        feed: 'Rumput Odot & Konsentrat',
        description: 'Kambing premium dengan perawatan maksimal, pakan organik bernutrisi tinggi.',
        badge: 'Premium',
        badgeColor: '#D4AF37',
    },
    {
        id: 'G002',
        name: 'Slamet',
        breed: 'Boer',
        age: '2th 1bln',
        weight: 45,
        price: 4200000,
        healthScore: 95,
        category: ['qurban'],
        status: 'available',
        image: 'https://images.unsplash.com/photo-1524024973431-2ad916746881?w=600&q=80',
        vaccine: ['PMK', 'Antraks', 'SE'],
        feed: 'Rumput Gajah & Ampas Tahu',
        description: 'Kambing Boer jantan besar, postur ideal untuk qurban.',
        badge: 'Ready',
        badgeColor: '#556B2F',
    },
    {
        id: 'G003',
        name: 'Bimo',
        breed: 'Kacang',
        age: '10bln',
        weight: 25,
        price: 2800000,
        healthScore: 92,
        category: ['aqiqah'],
        status: 'available',
        image: 'https://images.unsplash.com/photo-1524024973431-2ad916746881?w=600&q=80',
        vaccine: ['PMK'],
        feed: 'Rumput Lapangan & Dedak',
        description: 'Best seller untuk aqiqah. Ukuran pas, daging berkualitas.',
        badge: 'Best Seller',
        badgeColor: '#e67e22',
    },
    {
        id: 'G004',
        name: 'Gareng',
        breed: 'Etawa',
        age: '1th 8bln',
        weight: 42,
        price: 3800000,
        healthScore: 96,
        category: ['qurban', 'premium'],
        status: 'available',
        image: 'https://images.unsplash.com/photo-1524024973431-2ad916746881?w=600&q=80',
        vaccine: ['PMK', 'Antraks'],
        feed: 'Rumput Odot & Mineral Block',
        description: 'Etawa pilihan dengan postur gagah.',
        badge: 'Premium',
        badgeColor: '#D4AF37',
    },
    {
        id: 'G005',
        name: 'Putih',
        breed: 'Saanen',
        age: '1th 2bln',
        weight: 35,
        price: 5500000,
        healthScore: 99,
        category: ['premium'],
        status: 'available',
        image: 'https://images.unsplash.com/photo-1524024973431-2ad916746881?w=600&q=80',
        vaccine: ['PMK', 'Antraks', 'SE', 'Brucella'],
        feed: 'Hay Import & Konsentrat Premium',
        description: 'Kambing Saanen impor kualitas super.',
        badge: 'Super Premium',
        badgeColor: '#9b59b6',
    },
    {
        id: 'G006',
        name: 'Bagong',
        breed: 'Boer',
        age: '2th 5bln',
        weight: 52,
        price: 4800000,
        healthScore: 94,
        category: ['qurban', 'wedding'],
        status: 'available',
        image: 'https://images.unsplash.com/photo-1524024973431-2ad916746881?w=600&q=80',
        vaccine: ['PMK', 'Antraks'],
        feed: 'Rumput Gajah & Bungkil Kedelai',
        description: 'Kambing Boer besar, sangat ideal untuk hajatan besar.',
        badge: 'Jumbo',
        badgeColor: '#e74c3c',
    },
    {
        id: 'G007',
        name: 'Cici',
        breed: 'Kacang',
        age: '8bln',
        weight: 20,
        price: 2200000,
        healthScore: 90,
        category: ['aqiqah'],
        status: 'available',
        image: 'https://images.unsplash.com/photo-1524024973431-2ad916746881?w=600&q=80',
        vaccine: ['PMK'],
        feed: 'Rumput Lapangan & Dedak',
        description: 'Kambing muda yang lincah dan sehat.',
        badge: 'Ekonomis',
        badgeColor: '#27ae60',
    },
    {
        id: 'G008',
        name: 'Raka',
        breed: 'Etawa',
        age: '1th 10bln',
        weight: 44,
        price: 4000000,
        healthScore: 97,
        category: ['qurban', 'premium', 'wedding'],
        status: 'booked',
        image: 'https://images.unsplash.com/photo-1524024973431-2ad916746881?w=600&q=80',
        vaccine: ['PMK', 'Antraks', 'SE'],
        feed: 'Rumput Odot & Konsentrat',
        description: 'Kambing serbaguna kualitas tinggi.',
        badge: 'Booked',
        badgeColor: '#95a5a6',
    },
];

const DEFAULT_ORDERS = [
    {
        id: 'ORD-001',
        customerId: 'C001',
        customerName: 'Budi Santoso',
        goatId: 'G008',
        goatName: 'Raka',
        type: 'qurban',
        date: '2026-06-15',
        location: 'Surabaya',
        status: 'confirmed',
        total: 4000000,
        dp: 2000000,
        createdAt: '2026-05-20T10:30:00',
        notes: 'Pengiriman pagi hari',
    },
    {
        id: 'ORD-002',
        customerId: 'C002',
        customerName: 'Siti Rahayu',
        goatId: 'G003',
        goatName: 'Bimo',
        type: 'aqiqah',
        date: '2026-06-01',
        location: 'Malang',
        status: 'shipped',
        total: 2800000,
        dp: 1400000,
        createdAt: '2026-05-18T14:00:00',
        notes: 'Aqiqah anak laki-laki',
    },
    {
        id: 'ORD-003',
        customerId: 'C001',
        customerName: 'Budi Santoso',
        goatId: 'G001',
        goatName: 'Joko',
        type: 'aqiqah',
        date: '2026-05-28',
        location: 'Surabaya',
        status: 'completed',
        total: 3500000,
        dp: 3500000,
        createdAt: '2026-05-10T09:00:00',
        notes: '',
    },
    {
        id: 'ORD-004',
        customerId: 'C003',
        customerName: 'Ahmad Fauzi',
        goatId: 'G005',
        goatName: 'Putih',
        type: 'premium',
        date: '2026-07-01',
        location: 'Jakarta',
        status: 'pending',
        total: 5500000,
        dp: 0,
        createdAt: '2026-05-24T16:45:00',
        notes: 'Menunggu konfirmasi pembayaran DP',
    },
    {
        id: 'ORD-005',
        customerId: 'C002',
        customerName: 'Siti Rahayu',
        goatId: 'G004',
        goatName: 'Gareng',
        type: 'wedding',
        date: '2026-06-20',
        location: 'Sidoarjo',
        status: 'confirmed',
        total: 3800000,
        dp: 1900000,
        createdAt: '2026-05-22T11:15:00',
        notes: 'Untuk hajatan pernikahan',
    },
];

const DEFAULT_CUSTOMERS = [
    {
        id: 'C001',
        name: 'Budi Santoso',
        email: 'budi@email.com',
        phone: '081234567890',
        address: 'Jl. Merdeka No. 45, Surabaya',
        avatar: '',
        joinDate: '2026-01-15',
    },
    {
        id: 'C002',
        name: 'Siti Rahayu',
        email: 'siti@email.com',
        phone: '081298765432',
        address: 'Jl. Diponegoro No. 12, Malang',
        avatar: '',
        joinDate: '2026-03-20',
    },
    {
        id: 'C003',
        name: 'Ahmad Fauzi',
        email: 'ahmad@email.com',
        phone: '081355667788',
        address: 'Jl. Sudirman No. 88, Jakarta',
        avatar: '',
        joinDate: '2026-05-01',
    },
];

const DEFAULT_TESTIMONIALS = [
    { name: 'Haji Umar', role: 'Pengusaha', text: 'Alhamdulillah, kambing qurban dari Smart Goat kualitasnya sangat bagus. Pelayanan cepat dan transparan!', rating: 5 },
    { name: 'Ibu Dewi', role: 'Ibu Rumah Tangga', text: 'Aqiqah anak saya lancar berkat Smart Goat. Kambing sehat, pengiriman tepat waktu. Recommended!', rating: 5 },
    { name: 'Pak Agus', role: 'Chef Restoran', text: 'Saya rutin pesan kambing untuk restoran. Kualitas daging konsisten dan harga bersaing.', rating: 4 },
    { name: 'Bu Rina', role: 'Wedding Organizer', text: 'Partner terpercaya untuk catering hajatan. Bisa request custom dan selalu on time.', rating: 5 },
];


/* ─── Initialization ─── */
function initMockData() {
    if (!sessionStorage.getItem(STORAGE_KEYS.GOATS)) {
        sessionStorage.setItem(STORAGE_KEYS.GOATS, JSON.stringify(DEFAULT_GOATS));
    }
    if (!sessionStorage.getItem(STORAGE_KEYS.ORDERS)) {
        sessionStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(DEFAULT_ORDERS));
    }
    if (!sessionStorage.getItem(STORAGE_KEYS.CUSTOMERS)) {
        sessionStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(DEFAULT_CUSTOMERS));
    }
    if (!sessionStorage.getItem(STORAGE_KEYS.CART)) {
        sessionStorage.setItem(STORAGE_KEYS.CART, JSON.stringify([]));
    }
}

// Auto-init on load
initMockData();


/* ─── Generic Helpers ─── */
function _get(key) {
    return JSON.parse(sessionStorage.getItem(key) || '[]');
}
function _set(key, data) {
    sessionStorage.setItem(key, JSON.stringify(data));
}
function _generateId(prefix) {
    return prefix + '-' + Date.now().toString(36).toUpperCase();
}
function formatRupiah(num) {
    return 'Rp ' + num.toLocaleString('id-ID');
}
function formatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}
function formatDateTime(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}


/* ─── GOAT CRUD ─── */
function getGoats(filter) {
    let goats = _get(STORAGE_KEYS.GOATS);
    if (!filter) return goats;

    if (filter.category && filter.category !== 'all') {
        goats = goats.filter(g => g.category.includes(filter.category));
    }
    if (filter.status) {
        goats = goats.filter(g => g.status === filter.status);
    }
    if (filter.breed) {
        goats = goats.filter(g => g.breed.toLowerCase() === filter.breed.toLowerCase());
    }
    if (filter.search) {
        const s = filter.search.toLowerCase();
        goats = goats.filter(g =>
            g.name.toLowerCase().includes(s) ||
            g.breed.toLowerCase().includes(s)
        );
    }
    if (filter.minPrice) {
        goats = goats.filter(g => g.price >= filter.minPrice);
    }
    if (filter.maxPrice) {
        goats = goats.filter(g => g.price <= filter.maxPrice);
    }
    return goats;
}

function getGoatById(id) {
    return _get(STORAGE_KEYS.GOATS).find(g => g.id === id) || null;
}

function addGoat(data) {
    const goats = _get(STORAGE_KEYS.GOATS);
    const newGoat = {
        id: _generateId('G'),
        status: 'available',
        healthScore: data.healthScore || 90,
        vaccine: data.vaccine || [],
        badge: data.badge || '',
        badgeColor: data.badgeColor || '#556B2F',
        ...data,
    };
    goats.push(newGoat);
    _set(STORAGE_KEYS.GOATS, goats);
    return newGoat;
}

function updateGoat(id, data) {
    const goats = _get(STORAGE_KEYS.GOATS);
    const idx = goats.findIndex(g => g.id === id);
    if (idx === -1) return null;
    goats[idx] = { ...goats[idx], ...data };
    _set(STORAGE_KEYS.GOATS, goats);
    return goats[idx];
}

function deleteGoat(id) {
    const goats = _get(STORAGE_KEYS.GOATS).filter(g => g.id !== id);
    _set(STORAGE_KEYS.GOATS, goats);
    return true;
}


/* ─── ORDER CRUD ─── */
function getOrders(filter) {
    let orders = _get(STORAGE_KEYS.ORDERS);
    if (!filter) return orders;
    if (filter.status) {
        orders = orders.filter(o => o.status === filter.status);
    }
    if (filter.customerId) {
        orders = orders.filter(o => o.customerId === filter.customerId);
    }
    if (filter.type) {
        orders = orders.filter(o => o.type === filter.type);
    }
    return orders;
}

function getOrderById(id) {
    return _get(STORAGE_KEYS.ORDERS).find(o => o.id === id) || null;
}

function createOrder(data) {
    const orders = _get(STORAGE_KEYS.ORDERS);
    const newOrder = {
        id: _generateId('ORD'),
        status: 'pending',
        dp: 0,
        createdAt: new Date().toISOString(),
        notes: '',
        ...data,
    };
    orders.push(newOrder);
    _set(STORAGE_KEYS.ORDERS, orders);
    // Update goat status
    if (data.goatId) {
        updateGoat(data.goatId, { status: 'booked' });
    }
    return newOrder;
}

function updateOrderStatus(id, status) {
    const orders = _get(STORAGE_KEYS.ORDERS);
    const idx = orders.findIndex(o => o.id === id);
    if (idx === -1) return null;
    orders[idx].status = status;
    // If completed, mark goat as sold
    if (status === 'completed' && orders[idx].goatId) {
        updateGoat(orders[idx].goatId, { status: 'sold' });
    }
    // If cancelled, mark goat as available
    if (status === 'cancelled' && orders[idx].goatId) {
        updateGoat(orders[idx].goatId, { status: 'available' });
    }
    _set(STORAGE_KEYS.ORDERS, orders);
    return orders[idx];
}


/* ─── CUSTOMER CRUD ─── */
function getCustomers() {
    return _get(STORAGE_KEYS.CUSTOMERS);
}

function getCustomerById(id) {
    return _get(STORAGE_KEYS.CUSTOMERS).find(c => c.id === id) || null;
}

function updateCustomer(id, data) {
    const customers = _get(STORAGE_KEYS.CUSTOMERS);
    const idx = customers.findIndex(c => c.id === id);
    if (idx === -1) return null;
    customers[idx] = { ...customers[idx], ...data };
    _set(STORAGE_KEYS.CUSTOMERS, customers);
    return customers[idx];
}


/* ─── CART ─── */
function getCart() {
    return _get(STORAGE_KEYS.CART);
}

function addToCart(goatId) {
    const cart = _get(STORAGE_KEYS.CART);
    if (cart.find(c => c.goatId === goatId)) return false; // already in cart
    const goat = getGoatById(goatId);
    if (!goat || goat.status !== 'available') return false;
    cart.push({ goatId, addedAt: new Date().toISOString() });
    _set(STORAGE_KEYS.CART, cart);
    return true;
}

function removeFromCart(goatId) {
    const cart = _get(STORAGE_KEYS.CART).filter(c => c.goatId !== goatId);
    _set(STORAGE_KEYS.CART, cart);
    return true;
}

function clearCart() {
    _set(STORAGE_KEYS.CART, []);
}

function getCartItems() {
    const cart = _get(STORAGE_KEYS.CART);
    return cart.map(c => {
        const goat = getGoatById(c.goatId);
        return { ...c, goat };
    }).filter(c => c.goat);
}

function getCartTotal() {
    return getCartItems().reduce((sum, item) => sum + item.goat.price, 0);
}


/* ─── TESTIMONIALS ─── */
function getTestimonials() {
    return DEFAULT_TESTIMONIALS;
}


/* ─── STATISTICS ─── */
function getStats() {
    const goats = getGoats();
    const orders = getOrders();
    const customers = getCustomers();

    const totalRevenue = orders
        .filter(o => o.status === 'completed')
        .reduce((sum, o) => sum + o.total, 0);

    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    const confirmedOrders = orders.filter(o => o.status === 'confirmed').length;
    const activeOrders = orders.filter(o => ['pending', 'confirmed', 'shipped'].includes(o.status)).length;

    return {
        totalGoats: goats.length,
        availableGoats: goats.filter(g => g.status === 'available').length,
        bookedGoats: goats.filter(g => g.status === 'booked').length,
        soldGoats: goats.filter(g => g.status === 'sold').length,
        totalOrders: orders.length,
        pendingOrders,
        confirmedOrders,
        activeOrders,
        completedOrders: orders.filter(o => o.status === 'completed').length,
        totalRevenue,
        totalCustomers: customers.length,
    };
}


/* ─── TOAST NOTIFICATION ─── */
function showToast(message, type = 'success') {
    // Remove existing toast
    const existing = document.querySelector('.sg-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `sg-toast sg-toast-${type}`;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-times-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle',
    };

    toast.innerHTML = `
        <i class="fa-solid ${icons[type] || icons.info}"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
        toast.classList.add('sg-toast-show');
    });

    setTimeout(() => {
        toast.classList.remove('sg-toast-show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

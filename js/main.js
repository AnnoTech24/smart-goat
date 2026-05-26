/**
 * SMART GOAT — Landing Page Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // Init
    renderMarketplace();
    initNavbar();
    initDarkMode();
    initCountdown();
    initCounters();
    updateAuthUI();

    // Hide loader
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 600);
        }
    }, 1500);
});

/* ─── Render Marketplace Cards ─── */
function renderMarketplace() {
    const grid = document.getElementById('goatGrid');
    if (!grid) return;
    const goats = getGoats({ status: 'available' });
    grid.innerHTML = goats.map(g => `
        <div class="goat-card glass" data-category="${g.category.join(' ')}" onclick="openGoatModal('${g.id}')">
            <span class="goat-badge" style="background:${g.badgeColor}">${g.badge}</span>
            <button class="btn-fav" onclick="event.stopPropagation();toggleFav(this)"><i class="fa-regular fa-heart"></i></button>
            <div class="goat-img"><img src="${g.image}" alt="${g.name}" loading="lazy"></div>
            <div class="goat-info">
                <h3>${g.name} <span class="goat-price">${formatRupiah(g.price)}</span></h3>
                <div class="goat-meta">
                    <span><i class="fa-solid fa-clock"></i> ${g.age}</span>
                    <span><i class="fa-solid fa-weight-scale"></i> ${g.weight} kg</span>
                    <span><i class="fa-solid fa-star" style="color:gold"></i> ${g.breed}</span>
                    <span class="text-primary"><i class="fa-solid fa-check-circle"></i> Sehat</span>
                </div>
                <div class="health-bar-wrap">
                    <div class="health-label"><span>Health Score</span><span>${g.healthScore}%</span></div>
                    <div class="health-track"><div class="health-fill" style="width:${g.healthScore}%"></div></div>
                </div>
            </div>
        </div>
    `).join('');
}

/* ─── Filter ─── */
document.addEventListener('click', e => {
    const chip = e.target.closest('.filter-chip');
    if (!chip) return;
    document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    const val = chip.dataset.filter;
    document.querySelectorAll('.goat-card').forEach(card => {
        const cats = card.dataset.category;
        const show = val === 'all' || cats.includes(val);
        card.style.display = show ? '' : 'none';
        if (show) card.style.animation = 'fadeInUp 0.4s ease forwards';
    });
});

/* ─── Goat Modal ─── */
function openGoatModal(id) {
    const g = getGoatById(id);
    if (!g) return;
    const m = document.getElementById('goatModal');
    document.getElementById('modalImg').src = g.image;
    document.getElementById('modalName').textContent = g.name;
    document.getElementById('modalBreed').textContent = g.breed;
    document.getElementById('modalDesc').textContent = g.description;
    document.getElementById('modalPrice').textContent = formatRupiah(g.price);
    document.getElementById('modalAge').textContent = g.age;
    document.getElementById('modalWeight').textContent = g.weight + ' kg';
    document.getElementById('modalHealth').textContent = g.healthScore + '%';
    document.getElementById('modalHealthBar').style.width = g.healthScore + '%';
    document.getElementById('modalVaccine').textContent = g.vaccine.join(', ');
    document.getElementById('modalFeed').textContent = g.feed;
    // Cart button
    const cartBtn = document.getElementById('modalCartBtn');
    cartBtn.onclick = () => {
        if (!isLoggedIn()) { window.location.href = 'login.html'; return; }
        if (addToCart(g.id)) { showToast('Ditambahkan ke keranjang!'); updateAuthUI(); }
        else showToast('Sudah ada di keranjang', 'warning');
    };
    m.classList.add('active');
}

function closeGoatModal() {
    document.getElementById('goatModal').classList.remove('active');
}

/* ─── Favorite Toggle ─── */
/* ─── Favorite Toggle ─── */
function toggleFav(btn) {
    // 1. Pengecekan status login dari localStorage
    // (Pastikan key 'currentUser' sesuai dengan yang Anda set di auth.js saat user berhasil login)
    const currentUser = localStorage.getItem('currentUser');

    // 2. Jika tidak ada data user (belum login), redirect ke login.html
    if (!currentUser) {
        window.location.href = 'login.html';
        return; // Hentikan fungsi agar animasi love & toast tidak jalan
    }

    // 3. Jika sudah login, jalankan animasi wishlist
    const i = btn.querySelector('i');
    i.classList.toggle('fa-regular');
    i.classList.toggle('fa-solid');
    
    if (i.classList.contains('fa-solid')) {
        i.style.color = '#ff4757';
        showToast('Ditambahkan ke wishlist ♥️', 'info');
    } else {
        // Mengembalikan warna ke semula jika user un-klik wishlist
        i.style.color = ''; 
    }
}

/* ─── Navbar ─── */
function initNavbar() {
    const nav = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 50);
    });
    // Hamburger
    const ham = document.getElementById('hamburger');
    const links = document.getElementById('navLinks');
    if (ham) {
        ham.addEventListener('click', () => links.classList.toggle('open'));
        document.addEventListener('click', e => {
            if (!e.target.closest('.nav-container')) links.classList.remove('open');
        });
    }
}

/* ─── Dark Mode ─── */
function initDarkMode() {
    const toggle = document.getElementById('themeToggle');
    if (!toggle) return;
    const saved = sessionStorage.getItem('sg_theme');
    if (saved === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        toggle.className = 'fa-solid fa-sun';
    }
    toggle.addEventListener('click', () => {
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        document.body.setAttribute('data-theme', isDark ? 'light' : 'dark');
        toggle.className = isDark ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
        sessionStorage.setItem('sg_theme', isDark ? 'light' : 'dark');
    });
}

/* ─── Counter Animation ─── */
function initCounters() {
    document.querySelectorAll('.counter').forEach(el => {
        const target = +el.dataset.target;
        const obs = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) {
                let count = 0;
                const inc = target / 150;
                const timer = setInterval(() => {
                    count += inc;
                    if (count >= target) { el.textContent = target + '+'; clearInterval(timer); }
                    else el.textContent = Math.ceil(count);
                }, 12);
                obs.disconnect();
            }
        });
        obs.observe(el);
    });
}

/* ─── Countdown ─── */
function initCountdown() {
    // Target Idul Adha 1447 H (Perkiraan: 27 Mei 2026, 00:00 WIB)
    const target = new Date('2026-05-27T00:00:00+07:00').getTime();
    setInterval(() => {
        const d = Math.max(0, target - Date.now());
        const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = String(v).padStart(2, '0'); };
        set('days', Math.floor(d / 864e5));
        set('hours', Math.floor((d % 864e5) / 36e5));
        set('minutes', Math.floor((d % 36e5) / 6e4));
        set('seconds', Math.floor((d % 6e4) / 1e3));
    }, 1000);
}

/* ─── Booking Estimation Prices ─── */
const BOOKING_PRICES = {
    aqiqah:  { base: 2800000, label: 'Aqiqah', desc: 'Kambing Kacang/Etawa' },
    qurban:  { base: 4200000, label: 'Qurban', desc: 'Kambing Boer/Etawa jantan' },
    wedding: { base: 3500000, label: 'Wedding/Hajatan', desc: 'Kambing pilihan untuk hajatan' },
    premium: { base: 5500000, label: 'Premium Custom', desc: 'Kambing Saanen/Etawa premium' },
};
const DELIVERY_COST = 150000;
const SERVICE_FEE_PERCENT = 5;
const DISCOUNT_THRESHOLD = 3; // diskon mulai dari 3 ekor
const DISCOUNT_PERCENT = 10;

function calcEstimation() {
    const form = document.getElementById('bookingForm');
    const type = form.eventType.value;
    const qty = parseInt(form.quantity.value) || 1;
    const resultEl = document.getElementById('estimationResult');

    if (!type) { resultEl.style.display = 'none'; return; }

    const price = BOOKING_PRICES[type];
    const subtotal = price.base * qty;
    const delivery = DELIVERY_COST * qty;
    const serviceFee = Math.round(subtotal * SERVICE_FEE_PERCENT / 100);
    const hasDiscount = qty >= DISCOUNT_THRESHOLD;
    const discount = hasDiscount ? Math.round(subtotal * DISCOUNT_PERCENT / 100) : 0;
    const total = subtotal + delivery + serviceFee - discount;

    const row = (label, value, cls = '') =>
        `<div style="display:flex;justify-content:space-between;align-items:center${cls ? ';' + cls : ''}"><span>${label}</span><span style="font-weight:600">${value}</span></div>`;

    document.getElementById('estimationBody').innerHTML =
        row(`🐐 ${price.label} (${price.desc})`, `${qty} × ${formatRupiah(price.base)}`) +
        row('🚚 Biaya Pengiriman', formatRupiah(delivery)) +
        row(`💼 Biaya Layanan (${SERVICE_FEE_PERCENT}%)`, formatRupiah(serviceFee)) +
        (hasDiscount ? row(`🎉 Diskon ${DISCOUNT_PERCENT}% (≥${DISCOUNT_THRESHOLD} ekor)`, `- ${formatRupiah(discount)}`, 'color:var(--success)') : '');

    document.getElementById('estimationTotal').textContent = formatRupiah(total);
    resultEl.style.display = 'block';
    resultEl.style.animation = 'fadeInUp 0.4s ease';
}

/* ─── Booking Form ─── */
function submitBooking(e) {
    e.preventDefault();
    const form = e.target;
    const type = form.eventType.value;
    const qty = parseInt(form.quantity.value) || 1;
    const price = BOOKING_PRICES[type];

    if (!price) { showToast('Pilih kebutuhan acara!', 'warning'); return; }

    // Calculate total
    const subtotal = price.base * qty;
    const delivery = DELIVERY_COST * qty;
    const serviceFee = Math.round(subtotal * SERVICE_FEE_PERCENT / 100);
    const discount = qty >= DISCOUNT_THRESHOLD ? Math.round(subtotal * DISCOUNT_PERCENT / 100) : 0;
    const total = subtotal + delivery + serviceFee - discount;

    // Show estimation first
    calcEstimation();

    // Create order data
    const data = {
        customerName: form.fullname.value,
        type: type,
        date: form.eventDate.value,
        location: form.location.value,
        notes: form.notes ? form.notes.value : '',
        goatId: null,
        goatName: `${qty}x ${price.label}`,
        total: total,
    };

    if (isLoggedIn()) {
        const user = getCurrentUser();
        data.customerId = user.customerId || 'C001';
        createOrder(data);
    }

    showToast(`Booking berhasil! Total estimasi: ${formatRupiah(total)} ✨`);

    // Confetti
    if (typeof confetti !== 'undefined') {
        confetti({ particleCount: 120, spread: 60, origin: { y: 0.7 }, colors: ['#3d6b35', '#D4AF37', '#fff'] });
    }
}

/* ─── Auth UI ─── */
function updateAuthUI() {
    const user = getCurrentUser();
    const authArea = document.getElementById('authArea');
    if (!authArea) return;
    if (user) {
        authArea.innerHTML = `
            <a href="${user.role === 'admin' ? 'admin' : 'customer'}/index.html" class="btn btn-sm btn-primary" style="gap:6px">
                <i class="fa-solid fa-th-large"></i> Dashboard
            </a>`;
    } else {
        authArea.innerHTML = `<a href="login.html" class="btn btn-sm btn-primary"><i class="fa-solid fa-sign-in-alt"></i> Login</a>`;
    }
}

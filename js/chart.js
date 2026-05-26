/**
 * SMART GOAT — Chart.js Configurations
 */

function initDashboardCharts() {
    initSalesChart();
    initCategoryChart();
}

function initSalesChart() {
    const ctx = document.getElementById('salesChart');
    if (!ctx) return;
    new Chart(ctx.getContext('2d'), {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
            datasets: [{
                label: 'Penjualan (Juta)',
                data: [12, 19, 15, 25, 22, 30],
                borderColor: '#3d6b35',
                backgroundColor: 'rgba(61,107,53,0.15)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#3d6b35',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 5,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: { backgroundColor: '#1a1a1a', titleFont: { family: 'Inter' }, bodyFont: { family: 'Inter' } }
            },
            scales: {
                y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.04)' }, ticks: { font: { family: 'Inter', size: 11 } } },
                x: { grid: { display: false }, ticks: { font: { family: 'Inter', size: 11 } } }
            }
        }
    });
}

function initCategoryChart() {
    const ctx = document.getElementById('categoryChart');
    if (!ctx) return;
    new Chart(ctx.getContext('2d'), {
        type: 'doughnut',
        data: {
            labels: ['Aqiqah', 'Qurban', 'Premium', 'Wedding'],
            datasets: [{
                data: [35, 30, 20, 15],
                backgroundColor: ['#27ae60', '#3d6b35', '#D4AF37', '#e74c3c'],
                borderWidth: 0,
                hoverOffset: 8,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '65%',
            plugins: {
                legend: { position: 'bottom', labels: { padding: 15, font: { family: 'Inter', size: 12 }, usePointStyle: true } }
            }
        }
    });
}

function initGrowthChart() {
    const ctx = document.getElementById('growthChart');
    if (!ctx) return;
    new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: ['Bulan 1', 'Bulan 2', 'Bulan 3', 'Bulan 4', 'Bulan 5', 'Bulan 6'],
            datasets: [{
                label: 'Berat Rata-rata (kg)',
                data: [15, 18, 22, 27, 32, 38],
                backgroundColor: 'rgba(61,107,53,0.7)',
                borderRadius: 8,
                borderSkipped: false,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.04)' } },
                x: { grid: { display: false } }
            }
        }
    });
}

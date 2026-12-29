// ============ CONFIG ============
const CONFIG = {
    // URL Apps Script backend (isi setelah deploy)
    APPS_SCRIPT_URL: '', // contoh: 'https://script.google.com/macros/s/AKfycbx.../exec'
    WA_NUMBER: '6285624415111',
    WA_SHOP_NAME: 'Asesoris Yundami Cianjur',
    DEMO_MODE: true // Akan auto-set false jika server reachable
};

// ============ DEMO DATA ============
const DEMO_PRODUCTS = [
    {
        id: 1,
        name: 'Bros Rajut Kupu-Kupu',
        category: 'bros',
        price: 10000,
        image: '',
        description: 'Bros rajut handmade motif kupu-kupu cantik. Cocok untuk hijab, baju, atau tas.',
        badge: 'Best Seller'
    },
    {
        id: 2,
        name: 'Bros Rajut Bunga Mini',
        category: 'bros',
        price: 10000,
        image: '',
        description: 'Bros rajut bentuk bunga mini dengan warna cerah. Ringan dan nyaman dipakai.',
        badge: ''
    },
    {
        id: 3,
        name: 'Gelang Manik Warna',
        category: 'gelang',
        price: 15000,
        image: '',
        description: 'Gelang manik-manik warna-warni handmade. Bisa custom warna sesuai selera.',
        badge: 'Baru'
    },
    {
        id: 4,
        name: 'Bantal Jarum Toples',
        category: 'pincushion',
        price: 25000,
        image: '',
        description: 'Bantal jarum pentul berbentuk toples cantik. Cocok untuk penjahit atau koleksi.',
        badge: ''
    },
    {
        id: 5,
        name: 'Jepit Rambut Rajut',
        category: 'jepit',
        price: 8000,
        image: '',
        description: 'Jepit rambut dengan hiasan rajut. Lucu dan aman untuk anak-anak.',
        badge: ''
    },
    {
        id: 6,
        name: 'Gantungan Kunci Pincushion',
        category: 'gantungan',
        price: 12000,
        image: '',
        description: 'Gantungan kunci mini berbentuk bantal jarum. Unik dan fungsional.',
        badge: ''
    },
    {
        id: 7,
        name: 'Kalung Rajut Etnik',
        category: 'kalung',
        price: 35000,
        image: '',
        description: 'Kalung rajut dengan motif etnik modern. Statement piece untuk penampilan menarik.',
        badge: 'Limited'
    },
    {
        id: 8,
        name: 'Bros Rajut Daun',
        category: 'bros',
        price: 12000,
        image: '',
        description: 'Bros rajut motif daun dengan warna natural. Cocok untuk acara formal maupun casual.',
        badge: ''
    },
    {
        id: 9,
        name: 'Gelang Tali Jalin',
        category: 'gelang',
        price: 18000,
        image: '',
        description: 'Gelang tali jalin dengan aksen manik dan charm perak. Gaya bohemian.',
        badge: ''
    },
    {
        id: 10,
        name: 'Ikat Rambut Rajut Set',
        category: 'jepit',
        price: 20000,
        image: '',
        description: 'Set ikat rambut rajut isi 3 pcs dengan warna berbeda. Lembut dan tidak sakit.',
        badge: 'Baru'
    },
    {
        id: 11,
        name: 'Bantal Jarum Gantungan Kunci',
        category: 'pincushion',
        price: 15000,
        image: '',
        description: 'Mini pincushion yang juga bisa jadi gantungan kunci. Praktis dan lucu.',
        badge: ''
    },
    {
        id: 12,
        name: 'Bros Hijab Mewah',
        category: 'bros',
        price: 25000,
        image: '',
        description: 'Bros hijab premium dengan aksen kristal. Tampilan elegan untuk acara spesial.',
        badge: 'Premium'
    }
];

const DEMO_BANNERS = [
    {
        id: 1,
        title: 'Koleksi Terbaru 2024',
        subtitle: 'Bros rajut dengan motif dan warna fresh',
        bg: 'linear-gradient(135deg, #FF6B35, #FF8C5A)'
    },
    {
        id: 2,
        title: 'Bantal Jarum Unik',
        subtitle: 'Solusi penyimpanan jarum pentul yang cantik',
        bg: 'linear-gradient(135deg, #2EC4B6, #1A9E93)'
    },
    {
        id: 3,
        title: 'Handmade with Love',
        subtitle: 'Setiap produk dibuat dengan cinta dari Cianjur',
        bg: 'linear-gradient(135deg, #F7C948, #E5A832)'
    }
];

// ============ STATE ============
let products = [];
let banners = [];
let currentBanner = 0;
let isDemoMode = true;

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

async function initApp() {
    // Cek koneksi ke server
    if (CONFIG.APPS_SCRIPT_URL) {
        try {
            const res = await fetch(CONFIG.APPS_SCRIPT_URL + '?action=ping');
            const data = await res.json();
            if (data.status === 'ok') {
                isDemoMode = false;
                await loadFromServer();
            } else {
                loadDemoData();
            }
        } catch (e) {
            loadDemoData();
        }
    } else {
        loadDemoData();
    }

    initNavbar();
    initBanner();
    initFilters();
    renderProducts();
    initModal();
    initScrollAnimations();
    initDemoNotice();
}

function loadDemoData() {
    products = [...DEMO_PRODUCTS];
    banners = [...DEMO_BANNERS];
    isDemoMode = true;
}

async function loadFromServer() {
    try {
        const res = await fetch(CONFIG.APPS_SCRIPT_URL + '?action=getProducts');
        const data = await res.json();
        products = data.products || [];
        banners = data.banners || [];
    } catch (e) {
        loadDemoData();
    }
}

// ============ NAVBAR ============
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close nav on link click (mobile)
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY + 100;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav-links a[href="#${id}"]`);
            if (link) {
                if (scrollY >= top && scrollY < top + height) {
                    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    });

    // Footer category links
    document.querySelectorAll('[data-cat]').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const cat = el.getAttribute('data-cat');
            document.getElementById('filterCategory').value = cat;
            renderProducts();
            document.getElementById('katalog').scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// ============ BANNER ============
function initBanner() {
    const slider = document.getElementById('bannerSlider');
    const dots = document.getElementById('bannerDots');

    if (banners.length === 0) {
        document.querySelector('.banner-section').style.display = 'none';
        return;
    }

    // Render slides
    slider.innerHTML = banners.map(b => `
        <div class="banner-slide" style="background: ${b.bg}">
            <div class="banner-slide-content">
                <h3>${b.title}</h3>
                <p>${b.subtitle}</p>
            </div>
        </div>
    `).join('');

    // Render dots
    dots.innerHTML = banners.map((_, i) => `
        <div class="banner-dot ${i === 0 ? 'active' : ''}" data-index="${i}"></div>
    `).join('');

    // Dot click
    dots.querySelectorAll('.banner-dot').forEach(dot => {
        dot.addEventListener('click', () => {
            currentBanner = parseInt(dot.getAttribute('data-index'));
            updateBanner();
        });
    });

    // Nav buttons
    document.getElementById('bannerPrev').addEventListener('click', () => {
        currentBanner = (currentBanner - 1 + banners.length) % banners.length;
        updateBanner();
    });

    document.getElementById('bannerNext').addEventListener('click', () => {
        currentBanner = (currentBanner + 1) % banners.length;
        updateBanner();
    });

    // Auto slide
    setInterval(() => {
        currentBanner = (currentBanner + 1) % banners.length;
        updateBanner();
    }, 5000);
}

function updateBanner() {
    const slides = document.querySelectorAll('.banner-slide');
    slides.forEach((slide, i) => {
        slide.style.transform = `translateX(-${currentBanner * 100}%)`;
    });
    document.querySelectorAll('.banner-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentBanner);
    });
}

// ============ FILTERS ============
function initFilters() {
    document.getElementById('filterCategory').addEventListener('change', renderProducts);
    document.getElementById('filterPrice').addEventListener('change', renderProducts);
    document.getElementById('filterSort').addEventListener('change', renderProducts);
    document.getElementById('searchInput').addEventListener('input', renderProducts);
}

function getFilteredProducts() {
    const category = document.getElementById('filterCategory').value;
    const price = document.getElementById('filterPrice').value;
    const sort = document.getElementById('filterSort').value;
    const search = document.getElementById('searchInput').value.toLowerCase().trim();

    let filtered = [...products];

    // Category filter
    if (category !== 'all') {
        filtered = filtered.filter(p => p.category === category);
    }

    // Price filter
    if (price !== 'all') {
        const [min, max] = price.split('-').map(Number);
        filtered = filtered.filter(p => p.price >= min && p.price <= max);
    }

    // Search filter
    if (search) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(search) || 
            p.description.toLowerCase().includes(search) ||
            p.category.toLowerCase().includes(search)
        );
    }

    // Sort
    switch(sort) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'newest':
        default:
            filtered.sort((a, b) => b.id - a.id);
            break;
    }

    return filtered;
}

// ============ RENDER PRODUCTS ============
function renderProducts() {
    const grid = document.getElementById('productGrid');
    const empty = document.getElementById('emptyState');
    const filtered = getFilteredProducts();

    if (filtered.length === 0) {
        grid.style.display = 'none';
        empty.style.display = 'block';
        return;
    }

    grid.style.display = 'grid';
    empty.style.display = 'none';

    const categoryLabels = {
        bros: 'Bros',
        gelang: 'Gelang',
        jepit: 'Jepit Rambut',
        pincushion: 'Bantal Jarum',
        gantungan: 'Gantungan Kunci',
        kalung: 'Kalung',
        lainnya: 'Lainnya'
    };

    grid.innerHTML = filtered.map(p => `
        <div class="product-card fade-in" data-id="${p.id}">
            <div class="product-image">
                ${p.image ? `<img src="${p.image}" alt="${p.name}" loading="lazy">` : generatePlaceholder(p.category)}
                ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
            </div>
            <div class="product-info">
                <span class="product-category">${categoryLabels[p.category] || p.category}</span>
                <h3 class="product-name">${p.name}</h3>
                <div class="product-price">Rp ${p.price.toLocaleString('id-ID')}</div>
                <div class="product-actions">
                    <button class="btn-order" onclick="orderViaWA(${p.id})">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.365.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                        </svg>
                        Pesan
                    </button>
                    <button class="btn-detail" onclick="showDetail(${p.id})">Detail</button>
                </div>
            </div>
        </div>
    `).join('');

    // Trigger fade-in animation
    setTimeout(() => {
        document.querySelectorAll('.product-card.fade-in').forEach((card, i) => {
            setTimeout(() => card.classList.add('visible'), i * 80);
        });
    }, 50);
}

function generatePlaceholder(category) {
    const colors = {
        bros: ['#FFE0CC', '#FFB088'],
        gelang: ['#D4F1EF', '#8EDDD4'],
        jepit: ['#FFF3D0', '#F7C948'],
        pincushion: ['#E8D5F5', '#C49AE8'],
        gantungan: ['#D0F0E8', '#7ED4B5'],
        kalung: ['#FCE4EC', '#F8BBD9'],
        lainnya: ['#E3F2FD', '#90CAF9']
    };
    const [c1, c2] = colors[category] || ['#f8f4f0', '#ede7e0'];
    
    return `
        <svg width="100%" height="100%" viewBox="0 0 260 220" preserveAspectRatio="xMidYMid slice">
            <defs>
                <linearGradient id="grad-${category}" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style="stop-color:${c1}"/>
                    <stop offset="100%" style="stop-color:${c2}"/>
                </linearGradient>
            </defs>
            <rect width="260" height="220" fill="url(#grad-${category})"/>
            <circle cx="130" cy="100" r="40" fill="rgba(255,255,255,0.4)"/>
            <circle cx="130" cy="100" r="25" fill="rgba(255,255,255,0.5)"/>
            <rect x="110" y="150" width="40" height="4" rx="2" fill="rgba(255,255,255,0.6)"/>
            <rect x="100" y="160" width="60" height="4" rx="2" fill="rgba(255,255,255,0.4)"/>
        </svg>
    `;
}

// ============ MODAL ============
function initModal() {
    const modal = document.getElementById('productModal');
    const overlay = document.getElementById('modalOverlay');
    const close = document.getElementById('modalClose');

    overlay.addEventListener('click', () => modal.classList.remove('active'));
    close.addEventListener('click', () => modal.classList.remove('active'));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') modal.classList.remove('active');
    });
}

function showDetail(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const categoryLabels = {
        bros: 'Bros', gelang: 'Gelang', jepit: 'Jepit Rambut',
        pincushion: 'Bantal Jarum', gantungan: 'Gantungan Kunci',
        kalung: 'Kalung', lainnya: 'Lainnya'
    };

    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <div class="modal-image">
            ${product.image ? `<img src="${product.image}" alt="${product.name}" style="width:100%;height:100%;object-fit:cover;border-radius:10px;">` : generatePlaceholder(product.category)}
        </div>
        <span class="modal-category">${categoryLabels[product.category] || product.category}</span>
        <h2 class="modal-title">${product.name}</h2>
        <div class="modal-price">Rp ${product.price.toLocaleString('id-ID')}</div>
        <p class="modal-desc">${product.description}</p>
        <button class="modal-order-btn" onclick="orderViaWA(${product.id})">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.365.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            </svg>
            Pesan via WhatsApp
        </button>
    `;

    document.getElementById('productModal').classList.add('active');
}

// ============ WHATSAPP ORDER ============
function orderViaWA(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const message = encodeURIComponent(
        `Halo ${CONFIG.WA_SHOP_NAME}, saya tertarik dengan produk:\n\n` +
        `*${product.name}*\n` +
        `Kategori: ${product.category}\n` +
        `Harga: Rp ${product.price.toLocaleString('id-ID')}\n\n` +
        `Mohon info ketersediaan dan cara pemesanannya. Terima kasih.`
    );

    window.open(`https://wa.me/${CONFIG.WA_NUMBER}?text=${message}`, '_blank');
}

// ============ SCROLL ANIMATIONS ============
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ============ DEMO NOTICE ============
function initDemoNotice() {
    const notice = document.getElementById('demoNotice');
    const dismiss = document.getElementById('dismissDemo');

    if (!isDemoMode) {
        notice.classList.add('hidden');
        return;
    }

    dismiss.addEventListener('click', () => {
        notice.classList.add('hidden');
    });

    // Auto hide after 8 seconds
    setTimeout(() => notice.classList.add('hidden'), 8000);
}

// ============ UTILITY ============
function formatRupiah(num) {
    return 'Rp ' + num.toLocaleString('id-ID');
}

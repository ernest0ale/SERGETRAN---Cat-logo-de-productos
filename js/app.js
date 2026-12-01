/**
 * Lógica principal del catálogo SERGETRAN.
 * Autor: Ernesto Alejandro García Seuret (ernest0ale)
 * Inspirado en SERGETRAN (catálogo oficial de lubricantes, baterías y filtros).
 */

// =========================================================================
// ESTADO GLOBAL
// =========================================================================
let cart = JSON.parse(localStorage.getItem('sergetran_cart')) || {};
let currentCategory = 'all';
let mapInitialized = false;
let leafletMapInstance = null;

// =========================================================================
// NAVEGACIÓN ENTRE PÁGINAS
// =========================================================================
function toggleMobileMenu(forceState) {
    const drawer = document.getElementById('mobileMenuDrawer');
    const icon = document.getElementById('mobileMenuIcon');
    if (!drawer || !icon) return;
    const isHidden = drawer.classList.contains('hidden');
    const shouldOpen = typeof forceState === 'boolean' ? forceState : isHidden;

    if (shouldOpen) {
        drawer.classList.remove('hidden');
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        drawer.classList.add('hidden');
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
}

// Resaltar nav-link activo según la página actual
function highlightActiveNav() {
    const path = window.location.pathname;
    let current = 'inicio';
    if (path.includes('catalogo')) current = 'catalogo';
    else if (path.includes('contactos')) current = 'contactanos';
    else if (path.includes('detalles')) current = 'catalogo';

    document.querySelectorAll('.nav-link').forEach(btn => {
        const isActive = btn.dataset.nav === current;
        btn.classList.toggle('bg-sgtBlue', isActive);
        btn.classList.toggle('text-white', isActive);
        btn.classList.toggle('shadow-xs', isActive);
        btn.classList.toggle('text-slate-600', !isActive);
        btn.classList.toggle('hover:text-slate-900', !isActive);
    });

    document.querySelectorAll('.mobile-nav-link').forEach(btn => {
        const isActive = btn.dataset.navMobile === current;
        btn.classList.toggle('bg-sgtBlue', isActive);
        btn.classList.toggle('text-white', isActive);
        btn.classList.toggle('text-slate-700', !isActive);
        btn.classList.toggle('hover:bg-slate-100', !isActive);
    });
}

// =========================================================================
// ILUSTRACIONES SVG DE ALTA CALIDAD POR PRODUCTO
// =========================================================================
function getProductIllustration(type, heightClass = 'h-44') {
    switch (type) {
        case 'oil-5l-5w30':
        case 'oil-5l-0w20': {
            const visc = type === 'oil-5l-5w30' ? '5W30' : '0W20';
            const sub = type === 'oil-5l-5w30' ? 'DPF C2/C3 - SN/CF' : 'HYBRID DPF C5/C6 - SP';
            return `
            <svg viewBox="0 0 240 190" class="w-full ${heightClass} drop-shadow-md">
                <defs>
                    <linearGradient id="redJug_${type}" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stop-color="#dc2626"/>
                        <stop offset="60%" stop-color="#b91c1c"/>
                        <stop offset="100%" stop-color="#7f1d1d"/>
                    </linearGradient>
                </defs>
                <rect x="64" y="20" width="26" height="14" rx="3" fill="#1e293b"/>
                <path d="M56 34 L152 34 C170 34 182 46 182 64 L182 158 C182 167 175 174 166 174 L62 174 C53 174 46 167 46 158 L46 48 C46 40 50 34 56 34 Z" fill="url(#redJug_${type})"/>
                <path d="M122 48 L156 48 C164 48 168 53 168 62 L168 74 L122 74 Z" fill="#f8fafc"/>
                <rect x="66" y="84" width="102" height="76" rx="6" fill="#0f172a"/>
                <path d="M66 84 L168 84 L168 118 L66 130 Z" fill="#e2e8f0"/>
                <text x="117" y="102" font-family="Inter, sans-serif" font-weight="900" font-size="16" text-anchor="middle" fill="#0f172a">${visc}</text>
                <text x="117" y="112" font-family="Inter, sans-serif" font-weight="700" font-size="6.5" text-anchor="middle" fill="#334155">${sub}</text>
                <rect x="82" y="116" width="70" height="11" rx="2" fill="#18181b"/>
                <text x="117" y="124" font-family="Inter, sans-serif" font-weight="800" font-size="6.5" text-anchor="middle" fill="#ffffff">FULL SYNTHETIC</text>
                <text x="117" y="143" font-family="Inter, sans-serif" font-weight="900" font-size="12" text-anchor="middle" fill="#ffffff">MAX Oil</text>
                <text x="74" y="155" font-family="Inter, sans-serif" font-weight="800" font-size="8" fill="#facc15">5L</text>
            </svg>`;
        }

        case 'danalubes-15w40':
        case 'danalubes-20w50': {
            const dVisc = type === 'danalubes-15w40' ? '15W40' : '20W50';
            return `
            <svg viewBox="0 0 240 190" class="w-full ${heightClass} drop-shadow-md">
                <defs>
                    <linearGradient id="blueJug_${type}" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stop-color="#2563eb"/>
                        <stop offset="60%" stop-color="#1d4ed8"/>
                        <stop offset="100%" stop-color="#1e3a8a"/>
                    </linearGradient>
                </defs>
                <rect x="66" y="20" width="26" height="14" rx="3" fill="#1e3a8a"/>
                <path d="M58 34 L152 34 C170 34 182 46 182 64 L182 158 C182 167 175 174 166 174 L64 174 C55 174 48 167 48 158 L48 48 C48 40 52 34 58 34 Z" fill="url(#blueJug_${type})"/>
                <path d="M124 48 L156 48 C164 48 168 53 168 62 L168 74 L124 74 Z" fill="#f8fafc"/>
                <rect x="68" y="82" width="98" height="78" rx="6" fill="#f8fafc"/>
                <rect x="92" y="88" width="50" height="14" rx="3" fill="#1e3a8a"/>
                <text x="117" y="98" font-family="Inter, sans-serif" font-weight="800" font-size="7.5" text-anchor="middle" fill="#ffffff">DANALUBES</text>
                <text x="117" y="116" font-family="Inter, sans-serif" font-weight="900" font-size="16" text-anchor="middle" fill="#0f172a">${dVisc}</text>
                <rect x="92" y="121" width="50" height="11" rx="2" fill="#dc2626"/>
                <text x="117" y="129" font-family="Inter, sans-serif" font-weight="800" font-size="7" text-anchor="middle" fill="#ffffff">API CH-4</text>
                <text x="117" y="148" font-family="Inter, sans-serif" font-weight="800" font-size="8" text-anchor="middle" fill="#1e3a8a">DIESEL PREMIUM 5L</text>
            </svg>`;
        }

        case 'danalubes-cvt':
            return `
            <svg viewBox="0 0 240 190" class="w-full ${heightClass} drop-shadow-md">
                <rect x="86" y="22" width="24" height="14" rx="3" fill="#991b1b"/>
                <path d="M84 36 L142 36 C154 36 162 44 162 56 L162 158 C162 164 157 169 150 169 L84 169 C77 169 72 164 72 158 L72 54 C72 44 77 36 84 36 Z" fill="#dc2626"/>
                <rect x="82" y="64" width="70" height="90" rx="5" fill="#991b1b" stroke="#fca5a5" stroke-width="1"/>
                <rect x="94" y="72" width="46" height="13" rx="2" fill="#1e3a8a"/>
                <text x="117" y="81" font-family="Inter, sans-serif" font-weight="800" font-size="7" text-anchor="middle" fill="#ffffff">DANALUBES</text>
                <text x="117" y="106" font-family="Inter, sans-serif" font-weight="900" font-size="18" text-anchor="middle" fill="#ffffff">CVT</text>
                <text x="117" y="119" font-family="Inter, sans-serif" font-weight="800" font-size="7" text-anchor="middle" fill="#fde047">FULLY SYNTHETIC</text>
                <text x="117" y="144" font-family="Inter, sans-serif" font-weight="700" font-size="7.5" text-anchor="middle" fill="#ffffff">1 LITRO</text>
            </svg>`;

        case 'danalubes-80w90':
            return `
            <svg viewBox="0 0 240 190" class="w-full ${heightClass} drop-shadow-md">
                <rect x="86" y="22" width="24" height="14" rx="3" fill="#1e3a8a"/>
                <path d="M84 36 L142 36 C154 36 162 44 162 56 L162 158 C162 164 157 169 150 169 L84 169 C77 169 72 164 72 158 L72 54 C72 44 77 36 84 36 Z" fill="#1d4ed8"/>
                <rect x="82" y="64" width="70" height="90" rx="5" fill="#f8fafc"/>
                <rect x="94" y="70" width="46" height="13" rx="2" fill="#1e3a8a"/>
                <text x="117" y="79" font-family="Inter, sans-serif" font-weight="800" font-size="7" text-anchor="middle" fill="#ffffff">DANALUBES</text>
                <text x="117" y="93" font-family="Inter, sans-serif" font-weight="800" font-size="7" text-anchor="middle" fill="#334155">SAE 80W90 GL-5</text>
                <rect x="86" y="98" width="62" height="24" rx="3" fill="#eab308"/>
                <text x="117" y="109" font-family="Inter, sans-serif" font-weight="900" font-size="9.5" text-anchor="middle" fill="#0f172a">GOLD</text>
                <text x="117" y="119" font-family="Inter, sans-serif" font-weight="900" font-size="8.5" text-anchor="middle" fill="#0f172a">GEAR OIL</text>
                <text x="117" y="144" font-family="Inter, sans-serif" font-weight="800" font-size="7.5" text-anchor="middle" fill="#15803d">1 LITRO</text>
            </svg>`;

        case 'danalubes-dot3':
            return `
            <svg viewBox="0 0 240 190" class="w-full ${heightClass} drop-shadow-md">
                <rect x="104" y="22" width="32" height="14" rx="3" fill="#18181b"/>
                <path d="M96 36 L144 36 L158 58 L158 158 C158 164 153 169 146 169 L94 169 C87 169 82 164 82 158 L82 58 Z" fill="#eab308"/>
                <rect x="90" y="68" width="60" height="86" rx="4" fill="#fef08a" stroke="#ca8a04" stroke-width="1"/>
                <rect x="98" y="74" width="44" height="12" rx="2" fill="#1e3a8a"/>
                <text x="120" y="82.5" font-family="Inter, sans-serif" font-weight="800" font-size="7" text-anchor="middle" fill="#ffffff">DANALUBES</text>
                <rect x="96" y="92" width="48" height="15" rx="2" fill="#facc15"/>
                <text x="120" y="103" font-family="Inter, sans-serif" font-weight="900" font-size="11" text-anchor="middle" fill="#0f172a">DOT 3</text>
                <text x="120" y="120" font-family="Inter, sans-serif" font-weight="900" font-size="7.5" text-anchor="middle" fill="#991b1b">BRAKE FLUID</text>
                <text x="120" y="144" font-family="Inter, sans-serif" font-weight="800" font-size="7.5" text-anchor="middle" fill="#1e293b">HIGH TEMP</text>
            </svg>`;

        case 'oil-1l-2t':
        case 'oil-1l-4t': {
            const bikeLabel = type === 'oil-1l-2t' ? '2T' : '4T 20W50';
            const bikeSpec = type === 'oil-1l-2t' ? 'API TC / JASO FC' : 'API SN / JASO MA2';
            return `
            <svg viewBox="0 0 240 190" class="w-full ${heightClass} drop-shadow-md">
                <defs>
                    <linearGradient id="silverBottle_${type}" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stop-color="#94a3b8"/>
                        <stop offset="50%" stop-color="#cbd5e1"/>
                        <stop offset="100%" stop-color="#64748b"/>
                    </linearGradient>
                </defs>
                <rect x="86" y="22" width="24" height="14" rx="3" fill="#18181b"/>
                <path d="M84 36 L138 36 C152 36 160 44 160 58 L160 158 C160 165 155 169 148 169 L84 169 C77 169 72 165 72 158 L72 54 C72 43 77 36 84 36 Z" fill="url(#silverBottle_${type})"/>
                <rect x="80" y="60" width="72" height="96" rx="5" fill="#1e293b"/>
                <rect x="80" y="76" width="72" height="16" fill="#f97316"/>
                <text x="116" y="87" font-family="Inter, sans-serif" font-weight="900" font-size="9.5" text-anchor="middle" fill="#0f172a">DIMASOIL</text>
                <text x="116" y="106" font-family="Inter, sans-serif" font-weight="900" font-size="10.5" font-style="italic" text-anchor="middle" fill="#ffffff">DIMABIKE</text>
                <text x="116" y="124" font-family="Inter, sans-serif" font-weight="900" font-size="12" text-anchor="middle" fill="#fbbf24">${bikeLabel}</text>
                <text x="116" y="144" font-family="Inter, sans-serif" font-weight="700" font-size="6" text-anchor="middle" fill="#cbd5e1">${bikeSpec}</text>
            </svg>`;
        }

        case 'grease-1kg':
            return `
            <svg viewBox="0 0 240 190" class="w-full ${heightClass} drop-shadow-md">
                <rect x="68" y="30" width="104" height="18" rx="5" fill="#be123c"/>
                <rect x="72" y="48" width="96" height="118" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
                <rect x="80" y="62" width="80" height="26" rx="3" fill="#be123c"/>
                <text x="120" y="73" font-family="Inter, sans-serif" font-weight="900" font-size="7.5" text-anchor="middle" fill="#ffffff">MULTI PURPOSE</text>
                <text x="120" y="83" font-family="Inter, sans-serif" font-weight="900" font-size="8.5" text-anchor="middle" fill="#ffffff">GREASE MP3</text>
                <text x="120" y="99" font-family="Inter, sans-serif" font-weight="800" font-size="6.5" text-anchor="middle" fill="#15803d">BASE CALCIO</text>
                <circle cx="136" cy="126" r="14" fill="#eab308" opacity="0.85"/>
                <rect x="80" y="138" width="46" height="16" rx="2" fill="#15803d"/>
                <text x="103" y="149" font-family="Inter, sans-serif" font-weight="900" font-size="8.5" text-anchor="middle" fill="#ffffff">1 KG</text>
            </svg>`;

        case 'battery-9ah':
        case 'battery-7ah': {
            const model = type === 'battery-9ah' ? 'SL12-9  12V9Ah' : 'SL12-7  12V7Ah';
            const termColor = type === 'battery-9ah' ? '#94a3b8' : '#ef4444';
            return `
            <svg viewBox="0 0 240 190" class="w-full ${heightClass} drop-shadow-md">
                <rect x="162" y="34" width="14" height="10" rx="2" fill="${termColor}"/>
                <rect x="64" y="37" width="12" height="7" rx="1" fill="#334155"/>
                <rect x="44" y="44" width="152" height="116" rx="6" fill="#18181b"/>
                <rect x="44" y="44" width="152" height="14" rx="4" fill="#27272a"/>
                <circle cx="66" cy="78" r="9" fill="#ef4444"/>
                <text x="80" y="81" font-family="Inter, sans-serif" font-weight="900" font-size="14" fill="#ef4444">SUN</text>
                <text x="80" y="90" font-family="Inter, sans-serif" font-weight="600" font-size="6.5" fill="#f87171">technologies</text>
                <line x1="112" y1="68" x2="184" y2="68" stroke="#ef4444" stroke-width="1.5"/>
                <text x="148" y="77" font-family="Inter, sans-serif" font-weight="700" font-size="6" text-anchor="middle" fill="#f87171">LEAD-ACID BATTERY</text>
                <text x="148" y="90" font-family="Inter, sans-serif" font-weight="900" font-size="10" text-anchor="middle" fill="#ef4444">${model}</text>
                <line x1="112" y1="95" x2="184" y2="95" stroke="#ef4444" stroke-width="1.5"/>
                <text x="148" y="116" font-family="Inter, sans-serif" font-weight="700" font-size="7.5" text-anchor="middle" fill="#ef4444">GARANTÍA 1 MES</text>
                <text x="148" y="128" font-family="Inter, sans-serif" font-weight="500" font-size="5.5" text-anchor="middle" fill="#fca5a5">RECHARGEABLE • SEALED</text>
                <rect x="60" y="122" width="22" height="18" rx="3" stroke="#ef4444" stroke-width="1.2" fill="none"/>
                <text x="71" y="134" font-family="Inter, sans-serif" font-weight="800" font-size="7" text-anchor="middle" fill="#ef4444">Pb</text>
            </svg>`;
        }

        case 'filter-spinon':
        case 'filter-box': {
            const fCode = type === 'filter-box' ? 'HC46' : 'HC47564';
            return `
            <svg viewBox="0 0 240 190" class="w-full ${heightClass} drop-shadow-md">
                ${type === 'filter-box' ? `
                <rect x="44" y="42" width="76" height="122" rx="4" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1.5"/>
                <text x="82" y="78" font-family="Inter, sans-serif" font-weight="900" font-size="14" text-anchor="middle" fill="#0f172a">STEP</text>
                <text x="82" y="89" font-family="Inter, sans-serif" font-weight="700" font-size="7" text-anchor="middle" fill="#dc2626">FILTERS</text>
                <rect x="44" y="122" width="76" height="14" fill="#dc2626"/>
                <text x="82" y="131.5" font-family="Inter, sans-serif" font-weight="700" font-size="6.5" text-anchor="middle" fill="#ffffff">OIL FILTER</text>
                <text x="82" y="154" font-family="Inter, sans-serif" font-weight="900" font-size="14" text-anchor="middle" fill="#1e293b">${fCode}</text>
                ` : ''}
                <g transform="translate(${type === 'filter-box' ? '52' : '0'}, 0)">
                    <ellipse cx="120" cy="52" rx="42" ry="12" fill="#94a3b8"/>
                    <ellipse cx="120" cy="52" rx="34" ry="8" fill="#334155"/>
                    <ellipse cx="120" cy="52" rx="12" ry="4" fill="#0f172a"/>
                    <path d="M78 52 L78 148 C78 158 97 164 120 164 C143 164 162 158 162 148 L162 52 C162 60 143 65 120 65 C97 65 78 60 78 52 Z" fill="#18181b"/>
                    <text x="120" y="96" font-family="Inter, sans-serif" font-weight="700" font-size="6.5" text-anchor="middle" fill="#cbd5e1">FILTRO DE ACEITE</text>
                    <text x="120" y="114" font-family="Inter, sans-serif" font-weight="900" font-size="15" text-anchor="middle" fill="#ffffff">STEP</text>
                    <text x="120" y="123" font-family="Inter, sans-serif" font-weight="700" font-size="6.5" text-anchor="middle" fill="#94a3b8">FILTERS</text>
                    <text x="120" y="140" font-family="Inter, sans-serif" font-weight="800" font-size="10" text-anchor="middle" fill="#f8fafc">${fCode}</text>
                </g>
            </svg>`;
        }

        case 'filter-cartridge':
        case 'filter-cartridge-62772': {
            const cartCode = type === 'filter-cartridge-62772' ? 'HC62772' : 'HC46418';
            const ringColor = type === 'filter-cartridge-62772' ? '#15803d' : '#1e293b';
            return `
            <svg viewBox="0 0 240 190" class="w-full ${heightClass} drop-shadow-md">
                <rect x="78" y="42" width="84" height="96" rx="4" fill="#d97706"/>
                <g stroke="#92400e" stroke-width="2">
                    <line x1="88" y1="46" x2="88" y2="134"/>
                    <line x1="98" y1="46" x2="98" y2="134"/>
                    <line x1="108" y1="46" x2="108" y2="134"/>
                    <line x1="118" y1="46" x2="118" y2="134"/>
                    <line x1="128" y1="46" x2="128" y2="134"/>
                    <line x1="138" y1="46" x2="138" y2="134"/>
                    <line x1="148" y1="46" x2="148" y2="134"/>
                </g>
                <rect x="74" y="36" width="92" height="10" rx="3" fill="#1e293b"/>
                <rect x="74" y="134" width="92" height="10" rx="3" fill="#1e293b"/>
                <ellipse cx="120" cy="160" rx="44" ry="8" fill="none" stroke="${ringColor}" stroke-width="4"/>
                <text x="120" y="26" font-family="Inter, sans-serif" font-weight="800" font-size="9" text-anchor="middle" fill="#475569">${cartCode} • STEP FILTERS</text>
            </svg>`;
        }

        default:
            return '';
    }
}

// =========================================================================
// FORMATEO DE PRECIOS Y CÁLCULO DE DESCUENTOS
// =========================================================================
function formatPrice(amount, currency) {
    if (currency === 'CUP') {
        return `${amount.toLocaleString('es-ES', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
    }
    return `$${amount.toFixed(2)}`;
}

function getSellingUnitPrice(product) {
    return product.basePrice;
}

function getItemPricingDetails(product, qty) {
    const standardUnitPrice = getSellingUnitPrice(product);
    let discountRate = 0;
    let discountReason = '';

    if (product.wholesaleRule === 'liters') {
        const totalLiters = qty * product.litersPerUnit;
        if (totalLiters >= 60) { discountRate = 0.20; discountReason = `Mayorista (${totalLiters}L: -20%)`; }
        else if (totalLiters >= 50) { discountRate = 0.15; discountReason = `Mayorista (${totalLiters}L: -15%)`; }
    } else if (product.wholesaleRule === 'units') {
        if (qty >= 60) { discountRate = 0.20; discountReason = `Mayorista (${qty} uds: -20%)`; }
        else if (qty >= 50) { discountRate = 0.15; discountReason = `Mayorista (${qty} uds: -15%)`; }
    } else if (product.wholesaleRule === 'hc46_special') {
        let qualifyingItemsCount = 0;
        Object.entries(cart).forEach(([pid, count]) => {
            const p = PRODUCTS.find(item => item.id === pid);
            if (p && p.currency === 'USD' && getSellingUnitPrice(p) >= 8 && count > 0) {
                qualifyingItemsCount += count;
            }
        });
        if (qualifyingItemsCount > 10) {
            discountRate = 0.05;
            discountReason = `Promo >10 productos (-5%)`;
        }
    }

    const effectiveUnitPrice = Number((standardUnitPrice * (1 - discountRate)).toFixed(2));
    const subtotal = Number((effectiveUnitPrice * qty).toFixed(2));
    const saved = Number(((standardUnitPrice - effectiveUnitPrice) * qty).toFixed(2));

    return { standardUnitPrice, effectiveUnitPrice, discountRate, discountReason, subtotal, saved };
}

// =========================================================================
// RENDERIZADO DEL CATÁLOGO Y VISTA DETALLADA
// =========================================================================
function setCategory(cat) {
    currentCategory = cat;
    document.querySelectorAll('.cat-btn').forEach(btn => {
        const isActive = btn.dataset.cat === cat;
        btn.classList.toggle('bg-sgtBlue', isActive);
        btn.classList.toggle('text-white', isActive);
        btn.classList.toggle('shadow-sm', isActive);
        btn.classList.toggle('bg-white', !isActive);
        btn.classList.toggle('text-slate-600', !isActive);
        btn.classList.toggle('border', !isActive);
        btn.classList.toggle('border-slate-200', !isActive);
    });
    renderProducts();
}

function getActionControlsHTML(productId, large = false) {
    const qty = cart[productId] || 0;
    if (qty === 0) {
        return `<button onclick="updateQuantity('${productId}', 1)" class="w-full ${large ? 'py-3.5 text-base' : 'py-3 text-sm'} px-4 rounded-xl bg-sgtBlue hover:bg-sgtDarkBlue text-white font-bold shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 active:scale-[0.98]">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>Agregar al carrito</span>
                </button>`;
    }
    return `<div class="flex items-center justify-between w-full bg-slate-100 border-2 border-sgtBlue rounded-xl p-1">
                <button onclick="updateQuantity('${productId}', -1)" aria-label="Disminuir" class="${large ? 'w-12 h-11' : 'w-11 h-10'} rounded-lg bg-white hover:bg-red-50 text-slate-800 hover:text-red-600 font-extrabold text-lg shadow-xs flex items-center justify-center transition-colors active:scale-95">-</button>
                <div class="flex flex-col items-center">
                    <span class="text-base font-extrabold text-sgtBlue leading-none">${qty}</span>
                    <span class="text-[10px] font-semibold text-slate-500 uppercase mt-0.5">unidades</span>
                </div>
                <button onclick="updateQuantity('${productId}', 1)" aria-label="Aumentar" class="${large ? 'w-12 h-11' : 'w-11 h-10'} rounded-lg bg-sgtBlue hover:bg-sgtDarkBlue text-white font-extrabold text-lg shadow-xs flex items-center justify-center transition-colors active:scale-95">+</button>
            </div>`;
}

function renderProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    const emptyState = document.getElementById('emptySearchState');
    const query = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();

    const filtered = PRODUCTS.filter(p => {
        const matchesCat = currentCategory === 'all' || p.category === currentCategory;
        const matchesQuery = p.name.toLowerCase().includes(query) || p.shortDesc.toLowerCase().includes(query) || p.badge.toLowerCase().includes(query);
        return matchesCat && matchesQuery;
    });

    if (filtered.length === 0) {
        grid.innerHTML = '';
        if (emptyState) emptyState.classList.remove('hidden');
        return;
    }

    if (emptyState) emptyState.classList.add('hidden');
    grid.innerHTML = filtered.map(product => {
        const unitPrice = getSellingUnitPrice(product);
        return `
        <article class="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition-all flex flex-col overflow-hidden group">
            <div onclick="openProductDetail('${product.id}')" class="cursor-pointer relative bg-gradient-to-b from-slate-100 to-slate-50 pt-5 pb-3 px-4 flex items-center justify-center border-b border-slate-100">
                <span class="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-xs border border-slate-200 text-[11px] font-bold text-slate-700 shadow-2xs">
                    ${product.badge}
                </span>
                <span class="absolute top-3 right-3 w-8 h-8 rounded-lg bg-white/90 border border-slate-200 text-slate-500 group-hover:text-sgtBlue flex items-center justify-center text-xs shadow-2xs" title="Ver detalles">
                    <i class="fa-solid fa-eye"></i>
                </span>
                <div class="transform group-hover:scale-105 transition-transform duration-300 w-full">
                    ${getProductIllustration(product.visualType)}
                </div>
            </div>
            <div class="p-5 flex-grow flex flex-col justify-between">
                <div>
                    <h3 onclick="openProductDetail('${product.id}')" class="cursor-pointer hover:text-sgtBlue text-base sm:text-lg font-extrabold text-slate-900 leading-snug mb-1.5 transition-colors">
                        ${product.name}
                    </h3>
                    <p class="text-xs sm:text-sm text-slate-500 leading-relaxed mb-3">${product.shortDesc}</p>
                    <div class="bg-blue-50/70 border border-blue-100 rounded-xl p-2.5 mb-4 flex items-start gap-2">
                        <i class="fa-solid fa-box-open text-sgtBlue text-xs mt-0.5"></i>
                        <span class="text-[11px] sm:text-xs font-medium text-slate-700 leading-tight">${product.wholesaleText}</span>
                    </div>
                </div>
                <div class="pt-3 border-t border-slate-100">
                    <div class="flex items-baseline justify-between mb-3">
                        <div>
                            <span class="text-[11px] font-bold uppercase text-slate-400 block">Precio minorista</span>
                            <div class="flex items-baseline gap-1.5">
                                <span class="text-2xl font-extrabold text-slate-900">${formatPrice(unitPrice, product.currency)}</span>
                                <span class="text-xs font-bold text-slate-500">${product.currency}</span>
                            </div>
                        </div>
                        <button onclick="openProductDetail('${product.id}')" class="text-xs font-bold text-sgtBlue hover:underline flex items-center gap-1">
                            <span>Ficha técnica</span><i class="fa-solid fa-chevron-right text-[10px]"></i>
                        </button>
                    </div>
                    <div id="controls-${product.id}">${getActionControlsHTML(product.id, false)}</div>
                </div>
            </div>
        </article>`;
    }).join('');
}

// Vista detalle: navega a detalles.html?id=...
function openProductDetail(productId) {
    window.location.href = `detalles.html?id=${productId}`;
}

function renderProductDetailContent(product) {
    const unitPrice = getSellingUnitPrice(product);
    const detailContainer = document.getElementById('productDetailContent');
    if (!detailContainer) return;

    detailContainer.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-12">
            <div class="lg:col-span-5 bg-gradient-to-b from-slate-100 to-slate-50 p-8 sm:p-12 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-200 relative">
                <span class="self-start px-3 py-1 rounded-xl bg-white border border-slate-200 text-xs font-extrabold text-sgtBlue shadow-2xs mb-4">${product.badge}</span>
                <div class="w-full max-w-xs my-auto">${getProductIllustration(product.visualType, 'h-64')}</div>
            </div>
            <div class="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                <div>
                    <div class="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                        <span>SERGETRAN</span><span>&bull;</span><span>Código: ${product.id.toUpperCase()}</span>
                    </div>
                    <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight mb-4">${product.name}</h1>
                    <p class="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">${product.fullDescription}</p>
                    <div class="bg-slate-50 rounded-2xl p-5 border border-slate-200/80 space-y-3 mb-6">
                        <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                            <i class="fa-solid fa-clipboard-list text-sgtBlue"></i> Especificaciones y Condiciones
                        </h3>
                        <ul class="space-y-2 text-xs sm:text-sm text-slate-700">
                            ${product.specs.map(spec => `
                                <li class="flex items-start gap-2.5">
                                    <i class="fa-solid fa-check text-sgtBlue mt-1 text-xs"></i>
                                    <span>${spec}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                    <div class="flex flex-wrap gap-4 text-xs text-slate-500">
                        <span class="flex items-center gap-1.5"><i class="fa-solid fa-location-dot text-sgtBlue"></i> Calle 96 No. 6702 e/ 67 y 69, Marianao</span>
                        <span class="flex items-center gap-1.5"><i class="fa-brands fa-whatsapp text-emerald-600"></i> +53 55838064</span>
                    </div>
                </div>
                <div class="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <span class="text-xs font-bold uppercase text-slate-400 block">Precio Unitario Minorista</span>
                        <div class="flex items-baseline gap-2">
                            <span class="text-3xl sm:text-4xl font-extrabold text-slate-900">${formatPrice(unitPrice, product.currency)}</span>
                            <span class="text-sm font-bold text-slate-500">${product.currency}</span>
                        </div>
                    </div>
                    <div class="w-full sm:w-64">${getActionControlsHTML(product.id, true)}</div>
                </div>
            </div>
        </div>`;
}

// =========================================================================
// GESTIÓN DEL CARRITO
// =========================================================================
function updateQuantity(productId, delta) {
    const currentQty = cart[productId] || 0;
    const newQty = currentQty + delta;

    if (newQty <= 0) {
        delete cart[productId];
        showToast('Producto eliminado de la lista');
    } else {
        cart[productId] = newQty;
        if (currentQty === 0) {
            const prod = PRODUCTS.find(p => p.id === productId);
            if (prod) showToast(`Agregado a la lista: ${prod.name}`);
        }
    }

    localStorage.setItem('sergetran_cart', JSON.stringify(cart));
    renderProducts();
    // Si estamos en detalles.html, re-renderizamos la ficha
    if (document.getElementById('productDetailContent')) {
        const params = new URLSearchParams(window.location.search);
        const pid = params.get('id');
        const prod = PRODUCTS.find(p => p.id === pid);
        if (prod) renderProductDetailContent(prod);
    }
    renderCart();
}

function renderCart() {
    const container = document.getElementById('cartItemsContainer');
    const badgeCount = document.getElementById('cartBadgeCount');
    const totalContainer = document.getElementById('cartTotalContainer');
    const checkoutBtn = document.getElementById('checkoutWhatsappBtn');
    const savingsBanner = document.getElementById('wholesaleSavingsBanner');
    const savingsText = document.getElementById('wholesaleSavingsText');

    const entries = Object.entries(cart).filter(([_, qty]) => qty > 0);

    // Actualizar SIEMPRE el badge (aunque no haya drawer en esta página)
    if (badgeCount) badgeCount.textContent = entries.length;

    if (!container) return;

    if (entries.length === 0) {
        container.innerHTML = `
            <div class="h-full flex flex-col items-center justify-center text-center py-12 px-4">
                <div class="w-16 h-16 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center text-2xl mb-4">
                    <i class="fa-solid fa-basket-shopping"></i>
                </div>
                <h3 class="text-base font-bold text-slate-800">Tu carrito está vacío</h3>
                <p class="text-xs sm:text-sm text-slate-500 mt-1 max-w-xs">Selecciona los lubricantes, baterías, fluidos o filtros del catálogo para armar tu pedido.</p>
            </div>`;
        if (totalContainer) totalContainer.innerHTML = `<span class="text-2xl sm:text-3xl font-extrabold text-slate-900">$0.00</span><span class="text-xs font-bold text-slate-500 ml-1">USD</span>`;
        if (checkoutBtn) checkoutBtn.disabled = true;
        if (savingsBanner) savingsBanner.classList.add('hidden');
        return;
    }

    let grandTotalUSD = 0, grandTotalCUP = 0, totalSavedUSD = 0, totalSavedCUP = 0;

    container.innerHTML = entries.map(([pid, qty]) => {
        const product = PRODUCTS.find(p => p.id === pid);
        if (!product) return '';
        const pricing = getItemPricingDetails(product, qty);
        if (product.currency === 'CUP') { grandTotalCUP += pricing.subtotal; totalSavedCUP += pricing.saved; }
        else { grandTotalUSD += pricing.subtotal; totalSavedUSD += pricing.saved; }

        return `
        <div class="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-2xs flex flex-col gap-3">
            <div class="flex justify-between items-start gap-3">
                <div class="flex-grow">
                    <h4 class="text-sm font-bold text-slate-900 leading-snug">${product.name}</h4>
                    <div class="flex flex-wrap items-center gap-2 mt-1">
                        <span class="text-xs font-semibold text-slate-500">${formatPrice(pricing.effectiveUnitPrice, product.currency)} ${product.currency} c/u</span>
                        ${pricing.discountRate > 0 ? `<span class="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md">${pricing.discountReason}</span>` : ''}
                    </div>
                </div>
                <button onclick="updateQuantity('${product.id}', -${qty})" title="Quitar producto" class="text-slate-400 hover:text-red-500 p-1 transition-colors"><i class="fa-solid fa-trash-can text-sm"></i></button>
            </div>
            <div class="flex items-center justify-between pt-2 border-t border-slate-100">
                <div class="flex items-center bg-slate-100 rounded-xl p-1 border border-slate-200">
                    <button onclick="updateQuantity('${product.id}', -1)" class="w-8 h-8 rounded-lg bg-white hover:bg-red-50 text-slate-800 hover:text-red-600 font-extrabold text-base flex items-center justify-center shadow-2xs transition-colors">-</button>
                    <span class="w-9 text-center text-sm font-extrabold text-slate-900">${qty}</span>
                    <button onclick="updateQuantity('${product.id}', 1)" class="w-8 h-8 rounded-lg bg-sgtBlue hover:bg-sgtDarkBlue text-white font-extrabold text-base flex items-center justify-center shadow-2xs transition-colors">+</button>
                </div>
                <div class="text-right">
                    ${pricing.saved > 0 ? `<span class="text-[11px] line-through text-slate-400 block">${formatPrice(pricing.standardUnitPrice * qty, product.currency)} ${product.currency}</span>` : ''}
                    <span class="text-base font-extrabold text-slate-900">${formatPrice(pricing.subtotal, product.currency)} ${product.currency}</span>
                </div>
            </div>
        </div>`;
    }).join('');

    let totalHTMLParts = [];
    if (grandTotalUSD > 0 || grandTotalCUP === 0) totalHTMLParts.push(`<div><span class="text-2xl sm:text-3xl font-extrabold text-slate-900">$${grandTotalUSD.toFixed(2)}</span><span class="text-xs font-bold text-slate-500 ml-1">USD</span></div>`);
    if (grandTotalCUP > 0) totalHTMLParts.push(`<div><span class="text-xl sm:text-2xl font-extrabold text-sgtBlue">${grandTotalCUP.toLocaleString('es-ES')}</span><span class="text-xs font-bold text-slate-500 ml-1">CUP</span></div>`);
    if (totalContainer) totalContainer.innerHTML = totalHTMLParts.join('');
    if (checkoutBtn) checkoutBtn.disabled = false;

    if (totalSavedUSD > 0 || totalSavedCUP > 0) {
        if (savingsBanner) savingsBanner.classList.remove('hidden');
        let savedMsgs = [];
        if (totalSavedUSD > 0) savedMsgs.push(`$${totalSavedUSD.toFixed(2)} USD`);
        if (totalSavedCUP > 0) savedMsgs.push(`${totalSavedCUP.toLocaleString('es-ES')} CUP`);
        if (savingsText) savingsText.textContent = `Ahorro mayorista aplicado: ${savedMsgs.join(' + ')}`;
    } else {
        if (savingsBanner) savingsBanner.classList.add('hidden');
    }
}

function toggleCartDrawer(open) {
    const overlay = document.getElementById('cartOverlay');
    const drawer = document.getElementById('cartDrawer');
    if (!overlay || !drawer) return;
    if (open) {
        overlay.classList.remove('hidden');
        setTimeout(() => {
            overlay.classList.remove('opacity-0');
            drawer.classList.remove('translate-x-full');
        }, 10);
        document.body.style.overflow = 'hidden';
    } else {
        overlay.classList.add('opacity-0');
        drawer.classList.add('translate-x-full');
        setTimeout(() => overlay.classList.add('hidden'), 300);
        document.body.style.overflow = '';
    }
}

// =========================================================================
// WHATSAPP
// =========================================================================
function checkoutViaWhatsApp() {
    const entries = Object.entries(cart).filter(([_, qty]) => qty > 0);
    if (entries.length === 0) return;

    let messageLines = ['Hola *SERGETRAN*, me gustaría realizar el siguiente pedido desde su catálogo web:', ''];
    let grandTotalUSD = 0, grandTotalCUP = 0;

    entries.forEach(([pid, qty], index) => {
        const product = PRODUCTS.find(p => p.id === pid);
        if (!product) return;
        const pricing = getItemPricingDetails(product, qty);
        if (product.currency === 'CUP') grandTotalCUP += pricing.subtotal;
        else grandTotalUSD += pricing.subtotal;

        let line = `${index + 1}. *${product.name}*`;
        line += `\n   - Cantidad: *${qty}* x ${formatPrice(pricing.effectiveUnitPrice, product.currency)} ${product.currency} = *${formatPrice(pricing.subtotal, product.currency)} ${product.currency}*`;
        if (pricing.discountRate > 0) line += ` _(${pricing.discountReason})_`;
        messageLines.push(line);
    });

    messageLines.push('');
    if (grandTotalUSD > 0) messageLines.push(`*Total USD: $${grandTotalUSD.toFixed(2)} USD*`);
    if (grandTotalCUP > 0) messageLines.push(`*Total CUP: ${grandTotalCUP.toLocaleString('es-ES')} CUP*`);
    messageLines.push('Sede de recogida: Calle 96 No. 6702 entre 67 y 69, Marianao.');

    const encodedText = encodeURIComponent(messageLines.join('\n'));
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`, '_blank');
}

// =========================================================================
// TOAST Y MAPA
// =========================================================================
let toastTimeout;
function showToast(msg) {
    const toast = document.getElementById('toastNotification');
    const toastMsg = document.getElementById('toastMessage');
    if (!toast || !toastMsg) return;
    toastMsg.textContent = msg;
    toast.classList.remove('opacity-0');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.add('opacity-0'), 2400);
}

function initMap() {
    if (mapInitialized || typeof L === 'undefined') return;
    const sergetranCoords = [23.0778, -82.4335];
    leafletMapInstance = L.map('leafletMap', { scrollWheelZoom: false }).setView(sergetranCoords, 16);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19, attribution: '&copy; OpenStreetMap contributors'
    }).addTo(leafletMapInstance);

    const customIcon = L.divIcon({
        className: 'custom-div-icon',
        html: `<div style="background-color:#004282; color:white; width:38px; height:38px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:3px solid #eab308; box-shadow:0 4px 10px rgba(0,0,0,0.3); font-weight:900; font-size:11px;">SGT</div>`,
        iconSize: [38, 38], iconAnchor: [19, 38], popupAnchor: [0, -36]
    });

    L.marker(sergetranCoords, { icon: customIcon }).addTo(leafletMapInstance)
        .bindPopup(`<div style="font-family: Inter, sans-serif; padding: 2px;">
            <strong style="color: #004282; font-size: 14px;">SERGETRAN</strong><br>
            <span style="font-size: 12px; color: #334155;">Calle 96 No. 6702 entre 67 y 69, Marianao</span><br>
            <a href="https://wa.me/5355838064" target="_blank" style="display:inline-block; margin-top:6px; color:#059669; font-weight:700; font-size:12px; text-decoration:none;">+53 55838064</a>
        </div>`).openPopup();

    mapInitialized = true;
}

// =========================================================================
// INIT GLOBAL
// =========================================================================
window.addEventListener('DOMContentLoaded', () => {
    highlightActiveNav();

    // Si estamos en la página de detalle, cargamos el producto del query string
    if (document.getElementById('productDetailContent')) {
        const params = new URLSearchParams(window.location.search);
        const pid = params.get('id');
        const prod = PRODUCTS.find(p => p.id === pid);
        if (prod) renderProductDetailContent(prod);
        else window.location.href = 'catalogo.html';
    }

    // Catálogo
    if (document.getElementById('productsGrid')) {
        renderProducts();
    }

    // Carrito (badge siempre + drawer si existe)
    renderCart();

    // Mapa (solo en contactos)
    if (document.getElementById('leafletMap')) {
        setTimeout(() => initMap(), 120);
    }
});
/* =========================================================================
   SERGETRAN - app.js
   Lógica compartida por index.html, catalogo.html, detalle.html, contacto.html
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONFIGURACIÓN GLOBAL
   ------------------------------------------------------------------------- */
const WHATSAPP_NUMBER = "5355838064";
const CART_STORAGE_KEY = "sergetran_cart";

/* -------------------------------------------------------------------------
   BASE DE DATOS DE PRODUCTOS
   ------------------------------------------------------------------------- */
const PRODUCTS = [
	{
		id: "max-oil-5w30",
		name: "Aceite Max Oil 5W-30 Full Synthetic 5L",
		category: "aceites",
		currency: "USD",
		basePrice: 53.0,
		litersPerUnit: 5,
		wholesaleRule: "liters",
		badge: "Full Synthetic 5L",
		shortDesc:
			"Aceite sintético DPF C2/C3 - SN/CF de 5 litros para máxima protección del motor.",
		fullDescription:
			"Lubricante 100% sintético de última generación formulado para motores de gasolina y diésel ligeros equipados con sistemas de postratamiento (DPF). Proporciona excelente estabilidad térmica, ahorro de combustible y limpieza interna superior.",
		specs: [
			"Viscosidad: SAE 5W-30 Full Synthetic",
			"Normativas: ACEA C2/C3 • API SN/CF",
			"Presentación: Galón de 5 Litros (5.28 qt)",
			"Oferta Mayorista: Desde 50L (10 envases) = -15% | Desde 60L (12 envases) = -20%",
		],
		wholesaleText:
			"Desde 50L (10 env): 15% menos | Desde 60L (12 env): 20% menos.",
		visualType: "oil-5l-5w30",
	},
	{
		id: "max-oil-0w20",
		name: "Aceite Max Oil 0W-20 Full Synthetic 5L",
		category: "aceites",
		currency: "USD",
		basePrice: 53.0,
		litersPerUnit: 5,
		wholesaleRule: "liters",
		badge: "Hybrid / DPF 5L",
		shortDesc:
			"Fórmula avanzada 0W-20 Hybrid DPF C5/C6 - SP para motores modernos e híbridos.",
		fullDescription:
			"Aceite totalmente sintético de ultra baja viscosidad diseñado especialmente para vehículos híbridos y motores modernos de alta eficiencia que exigen especificaciones API SP y ACEA C5/C6. Facilita el arranque en frío inmediato.",
		specs: [
			"Viscosidad: SAE 0W-20 Full Synthetic",
			"Normativas: HYBRID DPF C5/C6 - API SP",
			"Presentación: Galón de 5 Litros (5.28 qt)",
			"Oferta Mayorista: Desde 50 litros (15% menos) | Desde 60 litros (20% menos)",
		],
		wholesaleText:
			"Desde 50L (10 env): 15% menos | Desde 60L (12 env): 20% menos.",
		visualType: "oil-5l-0w20",
	},
	{
		id: "diesel-15w40-5l",
		name: "Diesel Premium 15W40 API CH4 5L",
		category: "aceites",
		currency: "USD",
		basePrice: 33.0,
		litersPerUnit: 5,
		wholesaleRule: "liters",
		badge: "Diésel Pesado 5L",
		shortDesc:
			"Aceite multigrado Danalubes 15W40 API CH4 para motores diésel de trabajo severo.",
		fullDescription:
			"Lubricante mineral premium de alto rendimiento para motores diésel turboalimentados y de aspiración natural. Controla eficazmente el hollín, previene el desgaste de camisas y anillos, y mantiene la presión óptima en condiciones severas.",
		specs: [
			"Viscosidad: SAE 15W-40 • Clasificación API CH-4",
			"Presentación: Envase de 5 Litros",
			"Oferta Mayorista: Desde 50 litros (15% menos) | Desde 60 litros (20% menos)",
		],
		wholesaleText: "Desde 50L (15% menos) | Desde 60L (20% menos).",
		visualType: "danalubes-15w40",
	},
	{
		id: "diesel-20w50-5l",
		name: "Diesel Premium 20W50 API CH4 5L",
		category: "aceites",
		currency: "USD",
		basePrice: 33.0,
		litersPerUnit: 5,
		wholesaleRule: "liters",
		badge: "Diésel 20W50 5L",
		shortDesc:
			"Aceite diésel Danalubes 20W50 API CH4 en envase de 5 litros para climas cálidos.",
		fullDescription:
			"Aceite multigrado de alta viscosidad formulado para motores diésel de servicio pesado y alto kilometraje. Ofrece una película lubricante gruesa y resistente a altas temperaturas de operación.",
		specs: [
			"Viscosidad: SAE 20W-50 • Clasificación API CH-4",
			"Presentación: Envase de 5 Litros",
			"Oferta Mayorista: Desde 50 litros (15% menos) | Desde 60 litros (20% menos)",
		],
		wholesaleText: "Desde 50L (15% menos) | Desde 60L (20% menos).",
		visualType: "danalubes-20w50",
	},
	{
		id: "dimabike-2t",
		name: "Lubricante 2T Dimabike Sintético 1L",
		category: "aceites",
		currency: "USD",
		basePrice: 11.0,
		litersPerUnit: 1,
		wholesaleRule: "liters",
		badge: "Motos 2T • API TC",
		shortDesc:
			"Lubricante sintético Dimasoil Dimabike 2T de combustión limpia y bajo humo.",
		fullDescription:
			"Aceite sintético de altas prestaciones para motocicletas y motores de 2 tiempos refrigerados por aire o agua. Evita el engomado de segmentos y bujías manteniendo el escape limpio.",
		specs: [
			"Aplicación: Motores de 2 Tiempos (Premezcla o inyección)",
			"Normativas: API TC / JASO FC",
			"Presentación: Envase de 1 Litro",
			"Oferta Mayorista: Desde 50 litros (15% menos) | Desde 60 litros (20% menos)",
		],
		wholesaleText: "Desde 50 litros: 15% menos | Desde 60 litros: 20% menos.",
		visualType: "oil-1l-2t",
	},
	{
		id: "dimabike-4t-20w50",
		name: "Lubricante 4T 20W50 Dimabike Sintético 1L",
		category: "aceites",
		currency: "USD",
		basePrice: 13.0,
		litersPerUnit: 1,
		wholesaleRule: "liters",
		badge: "Motos 4T • JASO MA2",
		shortDesc:
			"Lubricante sintético Dimabike 4T 20W50 para motos con embrague bañado en aceite.",
		fullDescription:
			"Lubricante sintético diseñado para motocicletas de 4 tiempos de uso urbano y carretera. Garantiza una fricción controlada en embragues húmedos evitando el patinamiento.",
		specs: [
			"Viscosidad: SAE 20W-50 Sintético 4T",
			"Normativas: API SN / JASO MA2",
			"Presentación: Envase de 1 Litro",
			"Oferta Mayorista: Desde 50 litros (15% menos) | Desde 60 litros (20% menos)",
		],
		wholesaleText: "Desde 50 litros: 15% menos | Desde 60 litros: 20% menos.",
		visualType: "oil-1l-4t",
	},
	{
		id: "cvt-fully-synthetic",
		name: "CVT Fully Synthetic 1L",
		category: "fluidos",
		currency: "USD",
		basePrice: 12.0,
		litersPerUnit: 1,
		wholesaleRule: "liters",
		badge: "Transmisión CVT",
		shortDesc:
			"Fluido 100% sintético Danalubes para transmisiones automáticas continuamente variables.",
		fullDescription:
			"Fluido sintético especializado de alto índice de viscosidad para cajas automáticas CVT (de correa o cadena metálica). Asegura cambios suaves sin vibraciones y protege contra el desgaste metal-metal.",
		specs: [
			"Tipo: Fluido de Transmisión Variable Continua (CVT)",
			"Base: 100% Fully Synthetic",
			"Presentación: Envase de 1 Litro",
			"Oferta Mayorista: Desde 50 litros (15% menos) | Desde 60 litros (20% menos)",
		],
		wholesaleText: "Desde 50 litros: 15% menos | Desde 60 litros: 20% menos.",
		visualType: "danalubes-cvt",
	},
	{
		id: "gear-oil-80w90",
		name: "80W90 Gold Gear Oil 1L",
		category: "fluidos",
		currency: "USD",
		basePrice: 11.0,
		litersPerUnit: 1,
		wholesaleRule: "liters",
		badge: "Valvulina API GL-5",
		shortDesc:
			"Aceite de engranajes Danalubes SAE 80W90 API GL-5 extrema presión.",
		fullDescription:
			"Lubricante de extrema presión (EP) formulado para cajas de cambios manuales, diferenciales hipoides y ejes traseros sometidos a cargas elevadas y temperaturas extremas.",
		specs: [
			"Viscosidad: SAE 80W-90 • Norma API GL-5",
			"Propiedades: Extrema presión y antidesgaste",
			"Presentación: Envase de 1 Litro",
			"Oferta Mayorista: Desde 50 litros (15% menos) | Desde 60 litros (20% menos)",
		],
		wholesaleText: "Desde 50 litros: 15% menos | Desde 60 litros: 20% menos.",
		visualType: "danalubes-80w90",
	},
	{
		id: "dot-3-brake-fluid",
		name: "DOT-3 Líquido de Frenos",
		category: "fluidos",
		currency: "CUP",
		basePrice: 4000,
		litersPerUnit: 0.5,
		wholesaleRule: "liters",
		badge: "Frenos High Temp",
		shortDesc: "Líquido de frenos Danalubes DOT-3 de alto punto de ebullición.",
		fullDescription:
			"Fluido hidráulico de alto rendimiento para sistemas de frenos de disco, tambor y embragues hidráulicos que requieran especificación FMVSS No. 116 DOT-3. Protege contra la corrosión interna.",
		specs: [
			"Especificación: DOT-3 High Temp Brake Fluid",
			"Precio Minorista: 4,000 CUP",
			"Oferta Mayorista: Desde 50 litros (15% menos) | Desde 60 litros (20% menos)",
		],
		wholesaleText: "Desde 50 litros: 15% menos | Desde 60 litros: 20% menos.",
		visualType: "danalubes-dot3",
	},
	{
		id: "grasa-mp3-1kg",
		name: "Grasa MP3 Base Calcio 1 kg",
		category: "fluidos",
		currency: "USD",
		basePrice: 12.0,
		litersPerUnit: 0,
		wholesaleRule: "units",
		badge: "Multipropósito 1 kg",
		shortDesc:
			"Grasa multipropósito automotriz e industrial NLGI 3 resistente al agua.",
		fullDescription:
			"Grasa lubricante de textura suave formulada con jabón de calcio de alta resistencia al lavado por agua. Ideal para rodamientos, chasis, juntas universales y maquinaria agrícola o industrial.",
		specs: [
			"Consistencia: MP3 (Base Calcio) • Peso Neto: 1 kg",
			"Aplicación: Automotriz e Industrial",
			"Oferta Mayorista: Desde 50 uds (-15%) | Desde 60 uds (-20%)",
		],
		wholesaleText: "Desde 50 uds: -15% | Desde 60 uds: -20%.",
		visualType: "grease-1kg",
	},
	{
		id: "sun-bat-12v9ah",
		name: "Batería SUN TECHNOLOGIES 12V9AH",
		category: "baterias",
		currency: "USD",
		basePrice: 23.0,
		litersPerUnit: 0,
		wholesaleRule: "none",
		badge: "Garantía 1 Mes",
		shortDesc:
			"Batería sellada libre de mantenimiento SL12-9 (12V 9Ah) con garantía.",
		fullDescription:
			"Batería regulada por válvula (VRLA) de plomo-ácido sellada, libre de derrames y mantenimiento. Alta capacidad de descarga para motocicletas, sistemas de alarma, respaldo energético y equipos electrónicos.",
		specs: [
			"Voltaje y Capacidad: 12V 9Ah (Modelo SL12-9)",
			"Tecnología: Valve Regulated Lead-Acid (VRLA)",
			"Garantía: 1 mes oficial por defecto de fábrica",
		],
		wholesaleText: "Incluye garantía oficial de un mes por defecto de fábrica.",
		visualType: "battery-9ah",
	},
	{
		id: "sun-bat-12v7ah",
		name: "Batería SUN TECHNOLOGIES 12V7AH",
		category: "baterias",
		currency: "USD",
		basePrice: 20.0,
		litersPerUnit: 0,
		wholesaleRule: "none",
		badge: "Garantía 1 Mes",
		shortDesc:
			"Batería recargable sellada SL12-7 (12V 7Ah) para motos, UPS y respaldo.",
		fullDescription:
			"Batería compacta de ciclo confiable y baja autodescarga. Construcción hermética que permite su instalación en diversas posiciones sin riesgo de fugas.",
		specs: [
			"Voltaje y Capacidad: 12V 7Ah (Modelo SL12-7)",
			"Tecnología: Valve Regulated Lead-Acid (VRLA)",
			"Garantía: 1 mes oficial por defecto de fábrica",
		],
		wholesaleText: "Incluye garantía oficial de un mes por defecto de fábrica.",
		visualType: "battery-7ah",
	},
	{
		id: "filtro-hc47564",
		name: "Filtro HC47564 Step Filters",
		category: "filtros",
		currency: "USD",
		basePrice: 13.5,
		litersPerUnit: 0,
		wholesaleRule: "units",
		badge: "Filtro de Aceite",
		shortDesc:
			"Filtro de aceite blindado Step Filters de alta eficiencia de filtración.",
		fullDescription:
			"Filtro de aceite automotriz roscado con medio filtrante de celulosa y fibras sintéticas de alta retención de impurezas, válvula antidrenaje de silicona y carcasa anticorrosión.",
		specs: [
			"Referencia: HC47564 • Marca: Step Filters",
			"Tipo: Filtro de aceite blindado (Spin-On)",
			"Oferta Mayorista: Desde 50 unidades (15% menos) | Desde 60 unidades (20% menos)",
		],
		wholesaleText:
			"Desde 50 unidades: 15% menos | Desde 60 unidades: 20% menos.",
		visualType: "filter-spinon",
	},
	{
		id: "filtro-hc46418",
		name: "Filtro HC46418 Step Filters",
		category: "filtros",
		currency: "USD",
		basePrice: 20.0,
		litersPerUnit: 0,
		wholesaleRule: "units",
		badge: "Elemento Ecológico",
		shortDesc:
			"Filtro de aceite tipo cartucho. Confirmar año, motor y código OE.",
		fullDescription:
			"Elemento filtrante ecológico de alto flujo con juntas tóricas (O-rings) incluidas para un sellado hermético. Importante: confirmar año del vehículo, motorización y número OE antes de ordenar.",
		specs: [
			"Referencia: HC46418 • Marca: Step Filters",
			"Nota Técnica: Confirmar año, motor y código OE",
			"Oferta Mayorista: Desde 50 unidades (15% menos) | Desde 60 unidades (20% menos)",
		],
		wholesaleText:
			"Desde 50 unidades: 15% menos | Desde 60 unidades: 20% menos.",
		visualType: "filter-cartridge",
	},
	{
		id: "filtro-hc62772",
		name: "Filtro HC62772 Step Filters",
		category: "filtros",
		currency: "USD",
		basePrice: 15.0,
		litersPerUnit: 0,
		wholesaleRule: "units",
		badge: "Elemento Cartucho",
		shortDesc:
			"Filtro de aceite tipo cartucho HC62772. Confirmar año, motor y OE.",
		fullDescription:
			"Cartucho filtrante de precisión diseñado para mantener el aceite libre de partículas metálicas y carbonilla. Incluye sello de goma de alta resistencia térmica. Confirmar año, motor y número OE.",
		specs: [
			"Referencia: HC62772 • Marca: Step Filters",
			"Nota Técnica: Confirmar año, motor y código OE",
			"Oferta Mayorista: Desde 50 unidades (15% menos) | Desde 60 unidades (20% menos)",
		],
		wholesaleText:
			"Desde 50 unidades: 15% menos | Desde 60 unidades: 20% menos.",
		visualType: "filter-cartridge-62772",
	},
	{
		id: "filtro-hc46",
		name: "Filtro HC46 Step Filters",
		category: "filtros",
		currency: "USD",
		basePrice: 18.0,
		litersPerUnit: 0,
		wholesaleRule: "hc46_special",
		badge: "Filtro de Aceite",
		shortDesc:
			"Filtro de aceite automotriz Step Filters HC46 de construcción reforzada.",
		fullDescription:
			"Filtro de aceite de alta durabilidad con válvula de derivación calibrada para garantizar lubricación constante incluso en arranques exigentes.",
		specs: [
			"Referencia: HC46 • Marca: Step Filters",
			"Oferta Mayorista: Llevando más de 10 productos de al menos 8 USD, obtienes hasta 5% de descuento",
		],
		wholesaleText:
			"Más de 10 productos (de mín. 8 USD): hasta 5% de descuento.",
		visualType: "filter-box",
	},
];

/* -------------------------------------------------------------------------
   ESTADO GLOBAL
   ------------------------------------------------------------------------- */
let cart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || {};
let currentCategory = "all";
let mapInitialized = false;
let leafletMapInstance = null;

/* -------------------------------------------------------------------------
   UTILIDADES DE PRECIO Y DESCUENTOS
   ------------------------------------------------------------------------- */
function formatPrice(amount, currency) {
	if (currency === "CUP") {
		return `${amount.toLocaleString("es-ES", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
	}
	return `$${amount.toFixed(2)}`;
}

function getSellingUnitPrice(product) {
	return product.basePrice;
}

function getItemPricingDetails(product, qty) {
	const standardUnitPrice = getSellingUnitPrice(product);
	let discountRate = 0;
	let discountReason = "";

	if (product.wholesaleRule === "liters") {
		const totalLiters = qty * product.litersPerUnit;
		if (totalLiters >= 60) {
			discountRate = 0.2;
			discountReason = `Mayorista (${totalLiters}L: -20%)`;
		} else if (totalLiters >= 50) {
			discountRate = 0.15;
			discountReason = `Mayorista (${totalLiters}L: -15%)`;
		}
	} else if (product.wholesaleRule === "units") {
		if (qty >= 60) {
			discountRate = 0.2;
			discountReason = `Mayorista (${qty} uds: -20%)`;
		} else if (qty >= 50) {
			discountRate = 0.15;
			discountReason = `Mayorista (${qty} uds: -15%)`;
		}
	} else if (product.wholesaleRule === "hc46_special") {
		let qualifyingItemsCount = 0;
		Object.entries(cart).forEach(([pid, count]) => {
			const p = PRODUCTS.find((item) => item.id === pid);
			if (
				p &&
				p.currency === "USD" &&
				getSellingUnitPrice(p) >= 8 &&
				count > 0
			) {
				qualifyingItemsCount += count;
			}
		});
		if (qualifyingItemsCount > 10) {
			discountRate = 0.05;
			discountReason = `Promo >10 productos (-5%)`;
		}
	}

	const effectiveUnitPrice = Number(
		(standardUnitPrice * (1 - discountRate)).toFixed(2),
	);
	const subtotal = Number((effectiveUnitPrice * qty).toFixed(2));
	const saved = Number(
		((standardUnitPrice - effectiveUnitPrice) * qty).toFixed(2),
	);

	return {
		standardUnitPrice,
		effectiveUnitPrice,
		discountRate,
		discountReason,
		subtotal,
		saved,
	};
}

/* -------------------------------------------------------------------------
   ILUSTRACIONES SVG POR PRODUCTO
   ------------------------------------------------------------------------- */
function getProductIllustration(type) {
	switch (type) {
		case "oil-5l-5w30":
		case "oil-5l-0w20": {
			const visc = type === "oil-5l-5w30" ? "5W30" : "0W20";
			const sub =
				type === "oil-5l-5w30" ? "DPF C2/C3 - SN/CF" : "HYBRID DPF C5/C6 - SP";
			return `
            <svg viewBox="0 0 240 190">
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

		case "danalubes-15w40":
		case "danalubes-20w50": {
			const dVisc = type === "danalubes-15w40" ? "15W40" : "20W50";
			return `
            <svg viewBox="0 0 240 190">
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

		case "danalubes-cvt":
			return `
            <svg viewBox="0 0 240 190">
                <rect x="86" y="22" width="24" height="14" rx="3" fill="#991b1b"/>
                <path d="M84 36 L142 36 C154 36 162 44 162 56 L162 158 C162 164 157 169 150 169 L84 169 C77 169 72 164 72 158 L72 54 C72 44 77 36 84 36 Z" fill="#dc2626"/>
                <rect x="82" y="64" width="70" height="90" rx="5" fill="#991b1b" stroke="#fca5a5" stroke-width="1"/>
                <rect x="94" y="72" width="46" height="13" rx="2" fill="#1e3a8a"/>
                <text x="117" y="81" font-family="Inter, sans-serif" font-weight="800" font-size="7" text-anchor="middle" fill="#ffffff">DANALUBES</text>
                <text x="117" y="106" font-family="Inter, sans-serif" font-weight="900" font-size="18" text-anchor="middle" fill="#ffffff">CVT</text>
                <text x="117" y="119" font-family="Inter, sans-serif" font-weight="800" font-size="7" text-anchor="middle" fill="#fde047">FULLY SYNTHETIC</text>
                <text x="117" y="144" font-family="Inter, sans-serif" font-weight="700" font-size="7.5" text-anchor="middle" fill="#ffffff">1 LITRO</text>
            </svg>`;

		case "danalubes-80w90":
			return `
            <svg viewBox="0 0 240 190">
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

		case "danalubes-dot3":
			return `
            <svg viewBox="0 0 240 190">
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

		case "oil-1l-2t":
		case "oil-1l-4t": {
			const bikeLabel = type === "oil-1l-2t" ? "2T" : "4T 20W50";
			const bikeSpec =
				type === "oil-1l-2t" ? "API TC / JASO FC" : "API SN / JASO MA2";
			return `
            <svg viewBox="0 0 240 190">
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

		case "grease-1kg":
			return `
            <svg viewBox="0 0 240 190">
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

		case "battery-9ah":
		case "battery-7ah": {
			const model =
				type === "battery-9ah" ? "SL12-9  12V9Ah" : "SL12-7  12V7Ah";
			const termColor = type === "battery-9ah" ? "#94a3b8" : "#ef4444";
			return `
            <svg viewBox="0 0 240 190">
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

		case "filter-spinon":
		case "filter-box": {
			const fCode = type === "filter-box" ? "HC46" : "HC47564";
			return `
            <svg viewBox="0 0 240 190">
                ${
									type === "filter-box"
										? `
                <rect x="44" y="42" width="76" height="122" rx="4" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1.5"/>
                <text x="82" y="78" font-family="Inter, sans-serif" font-weight="900" font-size="14" text-anchor="middle" fill="#0f172a">STEP</text>
                <text x="82" y="89" font-family="Inter, sans-serif" font-weight="700" font-size="7" text-anchor="middle" fill="#dc2626">FILTERS</text>
                <rect x="44" y="122" width="76" height="14" fill="#dc2626"/>
                <text x="82" y="131.5" font-family="Inter, sans-serif" font-weight="700" font-size="6.5" text-anchor="middle" fill="#ffffff">OIL FILTER</text>
                <text x="82" y="154" font-family="Inter, sans-serif" font-weight="900" font-size="14" text-anchor="middle" fill="#1e293b">${fCode}</text>
                `
										: ""
								}
                <g transform="translate(${type === "filter-box" ? "52" : "0"}, 0)">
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

		case "filter-cartridge":
		case "filter-cartridge-62772": {
			const cartCode =
				type === "filter-cartridge-62772" ? "HC62772" : "HC46418";
			const ringColor =
				type === "filter-cartridge-62772" ? "#15803d" : "#1e293b";
			return `
            <svg viewBox="0 0 240 190">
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
			return "";
	}
}

/* -------------------------------------------------------------------------
   INYECCIÓN DE HEADER, FOOTER Y CARRITO
   ------------------------------------------------------------------------- */
function injectHeader() {
	const container = document.getElementById("site-header");
	if (!container) return;

	const page = document.body.dataset.page || "inicio";

	container.innerHTML = `
    <header class="site-header">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="header-inner">
                <div class="header-left">
                    <button onclick="toggleMobileMenu()" aria-label="Abrir menú de navegación" class="mobile-menu-btn">
                        <i id="mobileMenuIcon" class="fa-solid fa-bars"></i>
                    </button>
                    <a href="index.html" class="logo-btn">
                        <div class="logo-box">
                            <svg viewBox="0 0 120 100">
                                <path d="M 28 28 A 42 42 0 0 1 92 28 L 84 32 A 34 34 0 0 0 36 32 Z" fill="#eab308"/>
                                <path d="M 28 72 A 42 42 0 0 0 92 72 L 84 68 A 34 34 0 0 1 36 68 Z" fill="#ca8a04"/>
                                <path d="M 46 54 Q 48 68 64 68 Q 78 68 82 54 L 70 54 Q 67 60 61 60 Q 54 60 53 50 Z" fill="#eab308"/>
                                <text x="60" y="62" font-family="Inter, sans-serif" font-weight="900" font-style="italic" font-size="40" text-anchor="middle" fill="#004282" letter-spacing="-2">SGT</text>
                            </svg>
                        </div>
                        <div>
                            <span class="logo-text">SERGETRAN</span>
                        </div>
                    </a>
                </div>

                <nav class="desktop-nav">
                    <a href="index.html" data-nav="inicio" class="nav-link ${page === "inicio" ? "active" : ""}">
                        <i class="fa-solid fa-house"></i> Inicio
                    </a>
                    <a href="catalogo.html" data-nav="catalogo" class="nav-link ${page === "catalogo" ? "active" : ""}">
                        <i class="fa-solid fa-boxes-stacked"></i> Catálogo
                    </a>
                    <a href="contacto.html" data-nav="contacto" class="nav-link ${page === "contacto" ? "active" : ""}">
                        <i class="fa-solid fa-map-location-dot"></i> Contáctanos
                    </a>
                </nav>

                <div class="header-right">
                    <button onclick="toggleCartDrawer(true)" class="cart-btn">
                        <i class="fa-solid fa-cart-shopping"></i>
                        <span class="cart-btn-label">Carrito</span>
                        <span id="cartBadgeCount" class="cart-badge">0</span>
                    </button>
                </div>
            </div>
        </div>

        <div id="mobileMenuDrawer" class="mobile-menu-drawer hidden">
            <a href="index.html" data-nav-mobile="inicio" class="mobile-nav-link ${page === "inicio" ? "active" : ""}">
                <i class="fa-solid fa-house"></i> Inicio
            </a>
            <a href="catalogo.html" data-nav-mobile="catalogo" class="mobile-nav-link ${page === "catalogo" ? "active" : ""}">
                <i class="fa-solid fa-boxes-stacked"></i> Catálogo de Productos
            </a>
            <a href="contacto.html" data-nav-mobile="contacto" class="mobile-nav-link ${page === "contacto" ? "active" : ""}">
                <i class="fa-solid fa-map-location-dot"></i> Contáctanos y Ubicación
            </a>
        </div>
    </header>`;
}

function injectFooter() {
	const container = document.getElementById("site-footer");
	if (!container) return;

	container.innerHTML = `
    <footer class="site-footer">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 footer-inner">
            <div class="footer-brand">
                <strong>SERGETRAN</strong>
                <span>&copy; 2026 Todos los derechos reservados.</span>
            </div>
            <div class="footer-location">
                <i class="fa-solid fa-location-dot"></i>
                <span>Calle 96 No. 6702 e/ 67 y 69, Marianao &bull; Tel: +53 55838064</span>
            </div>
        </div>
    </footer>`;
}

function injectCartUI() {
	const container = document.getElementById("cart-ui");
	if (!container) return;

	container.innerHTML = `
    <div id="cartOverlay" onclick="toggleCartDrawer(false)" class="cart-overlay hidden"></div>

    <aside id="cartDrawer" class="cart-drawer">
        <div class="cart-header">
            <div class="cart-header-left">
                <div class="cart-icon-box">
                    <i class="fa-solid fa-cart-shopping"></i>
                </div>
                <div>
                    <h2>Tu Carrito</h2>
                    <p>Lista de productos seleccionados</p>
                </div>
            </div>
            <button onclick="toggleCartDrawer(false)" class="cart-close-btn">
                <i class="fa-solid fa-xmark"></i>
            </button>
        </div>

        <div id="cartItemsContainer" class="cart-items"></div>

        <div class="cart-footer">
            <div id="wholesaleSavingsBanner" class="savings-banner hidden">
                <i class="fa-solid fa-piggy-bank"></i>
                <span id="wholesaleSavingsText">Descuento mayorista aplicado</span>
            </div>

            <hr class="cart-divider">

            <div class="cart-total-row">
                <span class="cart-total-label">Total a pagar:</span>
                <div class="cart-total-container" id="cartTotalContainer">
                    <span class="cart-total-amount">$0.00</span>
                    <span class="cart-total-currency">USD</span>
                </div>
            </div>

            <button id="checkoutWhatsappBtn" onclick="checkoutViaWhatsApp()" disabled class="checkout-btn">
                <i class="fa-brands fa-whatsapp"></i>
                <span>Comprar</span>
            </button>
        </div>
    </aside>

    <div id="toastNotification" class="toast">
        <i class="fa-solid fa-circle-check"></i>
        <span id="toastMessage">Producto agregado</span>
    </div>`;
}

/* -------------------------------------------------------------------------
   MENÚ MÓVIL
   ------------------------------------------------------------------------- */
function toggleMobileMenu(forceState) {
	const drawer = document.getElementById("mobileMenuDrawer");
	const icon = document.getElementById("mobileMenuIcon");
	if (!drawer || !icon) return;

	const isHidden = drawer.classList.contains("hidden");
	const shouldOpen = typeof forceState === "boolean" ? forceState : isHidden;

	if (shouldOpen) {
		drawer.classList.remove("hidden");
		icon.classList.remove("fa-bars");
		icon.classList.add("fa-xmark");
	} else {
		drawer.classList.add("hidden");
		icon.classList.remove("fa-xmark");
		icon.classList.add("fa-bars");
	}
}

/* -------------------------------------------------------------------------
   CONTROLES DE CANTIDAD (reutilizables en catálogo y detalle)
   ------------------------------------------------------------------------- */
function getActionControlsHTML(productId, large = false) {
	const qty = cart[productId] || 0;
	if (qty === 0) {
		return `<button onclick="updateQuantity('${productId}', 1)" class="add-btn ${large ? "large" : ""}">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>Agregar al carrito</span>
                </button>`;
	}
	return `<div class="qty-control ${large ? "large" : ""}">
                <button onclick="updateQuantity('${productId}', -1)" aria-label="Disminuir cantidad" class="qty-btn minus">-</button>
                <div class="qty-display">
                    <span class="qty-number">${qty}</span>
                    <span class="qty-label">unidades</span>
                </div>
                <button onclick="updateQuantity('${productId}', 1)" aria-label="Aumentar cantidad" class="qty-btn plus">+</button>
            </div>`;
}

/* -------------------------------------------------------------------------
   RENDERIZADO DEL CATÁLOGO
   ------------------------------------------------------------------------- */
function setCategory(cat) {
	currentCategory = cat;
	document.querySelectorAll(".cat-btn").forEach((btn) => {
		btn.classList.toggle("active", btn.dataset.cat === cat);
	});
	renderProducts();
}

function renderProducts() {
	const grid = document.getElementById("productsGrid");
	const emptyState = document.getElementById("emptySearchState");
	const searchInput = document.getElementById("searchInput");
	if (!grid) return;

	const query = (searchInput?.value || "").toLowerCase().trim();

	const filtered = PRODUCTS.filter((p) => {
		const matchesCat =
			currentCategory === "all" || p.category === currentCategory;
		const matchesQuery =
			p.name.toLowerCase().includes(query) ||
			p.shortDesc.toLowerCase().includes(query) ||
			p.badge.toLowerCase().includes(query);
		return matchesCat && matchesQuery;
	});

	if (filtered.length === 0) {
		grid.innerHTML = "";
		if (emptyState) emptyState.classList.remove("hidden");
		return;
	}

	if (emptyState) emptyState.classList.add("hidden");

	grid.innerHTML = filtered
		.map((product) => {
			const unitPrice = getSellingUnitPrice(product);
			return `
        <article class="product-card">
            <a href="detalle.html?id=${product.id}" class="product-visual">
                <span class="product-badge">${product.badge}</span>
                <span class="product-eye" title="Ver detalles">
                    <i class="fa-solid fa-eye"></i>
                </span>
                <div class="product-illustration-wrap">
                    ${getProductIllustration(product.visualType)}
                </div>
            </a>

            <div class="product-info">
                <div>
                    <h3 class="product-title">
                        <a href="detalle.html?id=${product.id}">${product.name}</a>
                    </h3>
                    <p class="product-desc">${product.shortDesc}</p>

                    <div class="product-wholesale">
                        <i class="fa-solid fa-box-open"></i>
                        <span>${product.wholesaleText}</span>
                    </div>
                </div>

                <div class="product-footer">
                    <div class="product-price-row">
                        <div>
                            <span class="price-label">Precio minorista</span>
                            <div class="price-value-row">
                                <span class="price-value">${formatPrice(unitPrice, product.currency)}</span>
                                <span class="price-currency">${product.currency}</span>
                            </div>
                        </div>
                        <a href="detalle.html?id=${product.id}" class="ficha-link">
                            <span>Ficha técnica</span>
                            <i class="fa-solid fa-chevron-right"></i>
                        </a>
                    </div>

                    <div id="controls-${product.id}">
                        ${getActionControlsHTML(product.id, false)}
                    </div>
                </div>
            </div>
        </article>`;
		})
		.join("");
}

/* -------------------------------------------------------------------------
   GESTIÓN DEL CARRITO
   ------------------------------------------------------------------------- */
function updateQuantity(productId, delta) {
	const currentQty = cart[productId] || 0;
	const newQty = currentQty + delta;

	if (newQty <= 0) {
		delete cart[productId];
		showToast("Producto eliminado de la lista");
	} else {
		cart[productId] = newQty;
		if (currentQty === 0) {
			const prod = PRODUCTS.find((p) => p.id === productId);
			if (prod) showToast(`Agregado a la lista: ${prod.name}`);
		}
	}

	localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));

	// Re-renderizar controles en catálogo (si existe)
	if (document.getElementById("productsGrid")) {
		renderProducts();
	}

	// Re-renderizar controles en detalle (si existe)
	const detailContainer = document.getElementById("productDetailContent");
	if (detailContainer && document.body.dataset.page === "detalle") {
		const id = new URLSearchParams(window.location.search).get("id");
		if (id) renderDetailProduct(id);
	}

	renderCart();
}

function renderCart() {
	const container = document.getElementById("cartItemsContainer");
	if (!container) return;

	const badgeCount = document.getElementById("cartBadgeCount");
	const totalContainer = document.getElementById("cartTotalContainer");
	const checkoutBtn = document.getElementById("checkoutWhatsappBtn");
	const savingsBanner = document.getElementById("wholesaleSavingsBanner");
	const savingsText = document.getElementById("wholesaleSavingsText");

	const entries = Object.entries(cart).filter(([_, qty]) => qty > 0);

	if (badgeCount) badgeCount.textContent = entries.length;

	if (entries.length === 0) {
		container.innerHTML = `
            <div class="cart-empty">
                <div class="cart-empty-icon">
                    <i class="fa-solid fa-basket-shopping"></i>
                </div>
                <h3>Tu carrito está vacío</h3>
                <p>Selecciona los lubricantes, baterías, fluidos o filtros del catálogo para armar tu pedido.</p>
            </div>`;
		if (totalContainer) {
			totalContainer.innerHTML = `<span class="cart-total-amount">$0.00</span><span class="cart-total-currency">USD</span>`;
		}
		if (checkoutBtn) checkoutBtn.disabled = true;
		if (savingsBanner) savingsBanner.classList.add("hidden");
		return;
	}

	let grandTotalUSD = 0;
	let grandTotalCUP = 0;
	let totalSavedUSD = 0;
	let totalSavedCUP = 0;

	container.innerHTML = entries
		.map(([pid, qty]) => {
			const product = PRODUCTS.find((p) => p.id === pid);
			if (!product) return "";

			const pricing = getItemPricingDetails(product, qty);
			if (product.currency === "CUP") {
				grandTotalCUP += pricing.subtotal;
				totalSavedCUP += pricing.saved;
			} else {
				grandTotalUSD += pricing.subtotal;
				totalSavedUSD += pricing.saved;
			}

			return `
        <div class="cart-item">
            <div class="cart-item-top">
                <div style="flex-grow:1;">
                    <h4 class="cart-item-name">${product.name}</h4>
                    <div class="cart-item-meta">
                        <span class="cart-item-unit">
                            ${formatPrice(pricing.effectiveUnitPrice, product.currency)} ${product.currency} c/u
                        </span>
                        ${
													pricing.discountRate > 0
														? `
                            <span class="cart-item-discount">${pricing.discountReason}</span>
                        `
														: ""
												}
                    </div>
                </div>
                <button onclick="updateQuantity('${product.id}', -${qty})" title="Quitar producto" class="cart-item-remove">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>

            <div class="cart-item-bottom">
                <div class="cart-qty-ctrl">
                    <button onclick="updateQuantity('${product.id}', -1)" class="cart-qty-btn minus">-</button>
                    <span class="cart-qty-number">${qty}</span>
                    <button onclick="updateQuantity('${product.id}', 1)" class="cart-qty-btn plus">+</button>
                </div>

                <div class="cart-item-total-wrap">
                    ${
											pricing.saved > 0
												? `<span class="cart-item-old-total">${formatPrice(pricing.standardUnitPrice * qty, product.currency)} ${product.currency}</span>`
												: ""
										}
                    <span class="cart-item-total">${formatPrice(pricing.subtotal, product.currency)} ${product.currency}</span>
                </div>
            </div>
        </div>`;
		})
		.join("");

	if (totalContainer) {
		let totalHTMLParts = [];
		if (grandTotalUSD > 0 || grandTotalCUP === 0) {
			totalHTMLParts.push(
				`<div><span class="cart-total-amount">$${grandTotalUSD.toFixed(2)}</span><span class="cart-total-currency">USD</span></div>`,
			);
		}
		if (grandTotalCUP > 0) {
			totalHTMLParts.push(
				`<div><span class="cart-total-cup">${grandTotalCUP.toLocaleString("es-ES")}</span><span class="cart-total-currency">CUP</span></div>`,
			);
		}
		totalContainer.innerHTML = totalHTMLParts.join("");
	}

	if (checkoutBtn) checkoutBtn.disabled = false;

	if (savingsBanner && savingsText) {
		if (totalSavedUSD > 0 || totalSavedCUP > 0) {
			savingsBanner.classList.remove("hidden");
			let savedMsgs = [];
			if (totalSavedUSD > 0) savedMsgs.push(`$${totalSavedUSD.toFixed(2)} USD`);
			if (totalSavedCUP > 0)
				savedMsgs.push(`${totalSavedCUP.toLocaleString("es-ES")} CUP`);
			savingsText.textContent = `Ahorro mayorista aplicado: ${savedMsgs.join(" + ")}`;
		} else {
			savingsBanner.classList.add("hidden");
		}
	}
}

function toggleCartDrawer(open) {
	const overlay = document.getElementById("cartOverlay");
	const drawer = document.getElementById("cartDrawer");
	if (!overlay || !drawer) return;

	if (open) {
		overlay.classList.remove("hidden");
		setTimeout(() => {
			overlay.classList.remove("opacity-0");
			drawer.classList.add("open");
		}, 10);
		document.body.style.overflow = "hidden";
	} else {
		overlay.classList.add("opacity-0");
		drawer.classList.remove("open");
		setTimeout(() => {
			overlay.classList.add("hidden");
		}, 300);
		document.body.style.overflow = "";
	}
}

/* -------------------------------------------------------------------------
   CHECKOUT POR WHATSAPP
   ------------------------------------------------------------------------- */
function checkoutViaWhatsApp() {
	const entries = Object.entries(cart).filter(([_, qty]) => qty > 0);
	if (entries.length === 0) return;

	let messageLines = [
		"Hola *SERGETRAN*, me gustaría realizar el siguiente pedido desde su catálogo web:",
		"",
	];

	let grandTotalUSD = 0;
	let grandTotalCUP = 0;

	entries.forEach(([pid, qty], index) => {
		const product = PRODUCTS.find((p) => p.id === pid);
		if (!product) return;
		const pricing = getItemPricingDetails(product, qty);
		if (product.currency === "CUP") {
			grandTotalCUP += pricing.subtotal;
		} else {
			grandTotalUSD += pricing.subtotal;
		}

		let line = `${index + 1}. *${product.name}*`;
		line += `\n   - Cantidad: *${qty}* x ${formatPrice(pricing.effectiveUnitPrice, product.currency)} ${product.currency} = *${formatPrice(pricing.subtotal, product.currency)} ${product.currency}*`;
		if (pricing.discountRate > 0) {
			line += ` _(${pricing.discountReason})_`;
		}
		messageLines.push(line);
	});

	messageLines.push("");
	if (grandTotalUSD > 0) {
		messageLines.push(`*Total USD: $${grandTotalUSD.toFixed(2)} USD*`);
	}
	if (grandTotalCUP > 0) {
		messageLines.push(
			`*Total CUP: ${grandTotalCUP.toLocaleString("es-ES")} CUP*`,
		);
	}
	messageLines.push(
		"Sede de recogida: Calle 96 No. 6702 entre 67 y 69, Marianao.",
	);

	const encodedText = encodeURIComponent(messageLines.join("\n"));
	const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
	window.open(whatsappUrl, "_blank");
}

/* -------------------------------------------------------------------------
   TOAST
   ------------------------------------------------------------------------- */
let toastTimeout;
function showToast(msg) {
	const toast = document.getElementById("toastNotification");
	const toastMsg = document.getElementById("toastMessage");
	if (!toast || !toastMsg) return;

	toastMsg.textContent = msg;
	toast.classList.add("show");
	clearTimeout(toastTimeout);
	toastTimeout = setTimeout(() => {
		toast.classList.remove("show");
	}, 2400);
}

/* -------------------------------------------------------------------------
   MAPA LEAFLET (contacto.html)
   ------------------------------------------------------------------------- */
function initMap() {
	const mapEl = document.getElementById("leafletMap");
	if (!mapEl || typeof L === "undefined") return;

	const sergetranCoords = [23.0778, -82.4335];

	leafletMapInstance = L.map("leafletMap", { scrollWheelZoom: false }).setView(
		sergetranCoords,
		16,
	);

	L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
		maxZoom: 19,
		attribution: "&copy; OpenStreetMap contributors",
	}).addTo(leafletMapInstance);

	const customIcon = L.divIcon({
		className: "custom-div-icon",
		html: `<div style="background-color:#004282; color:white; width:38px; height:38px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:3px solid #eab308; box-shadow:0 4px 10px rgba(0,0,0,0.3); font-weight:900; font-size:11px;">SGT</div>`,
		iconSize: [38, 38],
		iconAnchor: [19, 38],
		popupAnchor: [0, -36],
	});

	const marker = L.marker(sergetranCoords, { icon: customIcon }).addTo(
		leafletMapInstance,
	);
	marker
		.bindPopup(
			`
        <div style="font-family: Inter, sans-serif; padding: 2px;">
            <strong style="color: #004282; font-size: 14px;">SERGETRAN</strong><br>
            <span style="font-size: 12px; color: #334155;">Calle 96 No. 6702 entre 67 y 69, Marianao</span><br>
            <a href="https://wa.me/5355838064" target="_blank" style="display:inline-block; margin-top:6px; color:#059669; font-weight:700; font-size:12px; text-decoration:none;">
                <i class="fa-brands fa-whatsapp"></i> +53 55838064
            </a>
        </div>
    `,
		)
		.openPopup();
}

/* -------------------------------------------------------------------------
   FICHA DETALLADA (detalle.html) - lee ?id= de la URL
   ------------------------------------------------------------------------- */
function renderDetailProduct(productId) {
	const container = document.getElementById("productDetailContent");
	const notFound = document.getElementById("productNotFound");
	if (!container) return;

	const product = PRODUCTS.find((p) => p.id === productId);

	if (!product) {
		container.classList.add("hidden");
		if (notFound) notFound.classList.remove("hidden");
		return;
	}

	if (notFound) notFound.classList.add("hidden");
	container.classList.remove("hidden");

	const unitPrice = getSellingUnitPrice(product);

	container.innerHTML = `
        <div class="detail-grid">
            <div class="detail-image-col">
                <span class="detail-badge">${product.badge}</span>
                <div class="detail-illustration-wrap">
                    ${getProductIllustration(product.visualType)}
                </div>
            </div>

            <div class="detail-info-col">
                <div>
                    <div class="detail-meta">
                        <span>SERGETRAN</span>
                        <span>&bull;</span>
                        <span>Código: ${product.id.toUpperCase()}</span>
                    </div>
                    <h1 class="detail-title">${product.name}</h1>
                    <p class="detail-desc">${product.fullDescription}</p>

                    <div class="detail-specs-box">
                        <h3 class="detail-specs-title">
                            <i class="fa-solid fa-clipboard-list"></i> Especificaciones y Condiciones
                        </h3>
                        <ul class="detail-specs-list">
                            ${product.specs
															.map(
																(spec) => `
                                <li>
                                    <i class="fa-solid fa-check"></i>
                                    <span>${spec}</span>
                                </li>
                            `,
															)
															.join("")}
                        </ul>
                    </div>

                    <div class="detail-contact-row">
                        <span><i class="fa-solid fa-location-dot"></i> Calle 96 No. 6702 e/ 67 y 69, Marianao</span>
                        <span><i class="fa-brands fa-whatsapp"></i> +53 55838064</span>
                    </div>
                </div>

                <div class="detail-buy-row">
                    <div>
                        <span class="detail-price-label">Precio Unitario Minorista</span>
                        <div class="detail-price-row">
                            <span class="detail-price">${formatPrice(unitPrice, product.currency)}</span>
                            <span class="detail-currency">${product.currency}</span>
                        </div>
                    </div>

                    <div class="detail-qty-wrap">
                        ${getActionControlsHTML(product.id, true)}
                    </div>
                </div>
            </div>
        </div>`;

	document.title = `${product.name} - SERGETRAN`;
}

function initDetailPage() {
	const params = new URLSearchParams(window.location.search);
	const id = params.get("id");

	if (!id) {
		const container = document.getElementById("productDetailContent");
		const notFound = document.getElementById("productNotFound");
		if (container) container.classList.add("hidden");
		if (notFound) notFound.classList.remove("hidden");
		return;
	}

	renderDetailProduct(id);
}

/* -------------------------------------------------------------------------
   INICIALIZACIÓN SEGÚN LA PÁGINA
   ------------------------------------------------------------------------- */
window.addEventListener("DOMContentLoaded", () => {
	// 1. Inyectar UI común
	injectHeader();
	injectFooter();
	injectCartUI();

	// 2. Renderizar carrito (badge + drawer) en todas las páginas
	renderCart();

	// 3. Lógica específica según data-page
	const page = document.body.dataset.page;

	if (page === "catalogo") {
		renderProducts();
	}

	if (page === "detalle") {
		initDetailPage();
	}

	if (page === "contacto") {
		// El mapa se inicializa cuando Leaflet esté listo
		if (typeof L !== "undefined") {
			initMap();
			mapInitialized = true;
		} else {
			// Por si Leaflet carga con retraso
			window.addEventListener("load", () => {
				if (typeof L !== "undefined" && !mapInitialized) {
					initMap();
					mapInitialized = true;
				}
			});
		}
	}
});

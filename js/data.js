/**
 * Base de datos de productos SERGETRAN.
 * Autor: Ernesto Alejandro García Seuret (ernest0ale)
 */

const PRODUCTS = [
    {
        id: 'max-oil-5w30',
        name: 'Aceite Max Oil 5W-30 Full Synthetic 5L',
        category: 'aceites',
        currency: 'USD',
        basePrice: 53.00,
        litersPerUnit: 5,
        wholesaleRule: 'liters',
        badge: 'Full Synthetic 5L',
        shortDesc: 'Aceite sintético DPF C2/C3 - SN/CF de 5 litros para máxima protección del motor.',
        fullDescription: 'Lubricante 100% sintético de última generación formulado para motores de gasolina y diésel ligeros equipados con sistemas de postratamiento (DPF). Proporciona excelente estabilidad térmica, ahorro de combustible y limpieza interna superior.',
        specs: [
            'Viscosidad: SAE 5W-30 Full Synthetic',
            'Normativas: ACEA C2/C3 • API SN/CF',
            'Presentación: Galón de 5 Litros (5.28 qt)',
            'Oferta Mayorista: Desde 50L (10 envases) = -15% | Desde 60L (12 envases) = -20%'
        ],
        wholesaleText: 'Desde 50L (10 env): 15% menos | Desde 60L (12 env): 20% menos.',
        visualType: 'oil-5l-5w30'
    },
    {
        id: 'max-oil-0w20',
        name: 'Aceite Max Oil 0W-20 Full Synthetic 5L',
        category: 'aceites',
        currency: 'USD',
        basePrice: 53.00,
        litersPerUnit: 5,
        wholesaleRule: 'liters',
        badge: 'Hybrid / DPF 5L',
        shortDesc: 'Fórmula avanzada 0W-20 Hybrid DPF C5/C6 - SP para motores modernos e híbridos.',
        fullDescription: 'Aceite totalmente sintético de ultra baja viscosidad diseñado especialmente para vehículos híbridos y motores modernos de alta eficiencia que exigen especificaciones API SP y ACEA C5/C6. Facilita el arranque en frío inmediato.',
        specs: [
            'Viscosidad: SAE 0W-20 Full Synthetic',
            'Normativas: HYBRID DPF C5/C6 - API SP',
            'Presentación: Galón de 5 Litros (5.28 qt)',
            'Oferta Mayorista: Desde 50 litros (15% menos) | Desde 60 litros (20% menos)'
        ],
        wholesaleText: 'Desde 50L (10 env): 15% menos | Desde 60L (12 env): 20% menos.',
        visualType: 'oil-5l-0w20'
    },
    {
        id: 'diesel-15w40-5l',
        name: 'Diesel Premium 15W40 API CH4 5L',
        category: 'aceites',
        currency: 'USD',
        basePrice: 33.00,
        litersPerUnit: 5,
        wholesaleRule: 'liters',
        badge: 'Diésel Pesado 5L',
        shortDesc: 'Aceite multigrado Danalubes 15W40 API CH4 para motores diésel de trabajo severo.',
        fullDescription: 'Lubricante mineral premium de alto rendimiento para motores diésel turboalimentados y de aspiración natural. Controla eficazmente el hollín, previene el desgaste de camisas y anillos, y mantiene la presión óptima en condiciones severas.',
        specs: [
            'Viscosidad: SAE 15W-40 • Clasificación API CH-4',
            'Presentación: Envase de 5 Litros',
            'Oferta Mayorista: Desde 50 litros (15% menos) | Desde 60 litros (20% menos)'
        ],
        wholesaleText: 'Desde 50L (15% menos) | Desde 60L (20% menos).',
        visualType: 'danalubes-15w40'
    },
    {
        id: 'diesel-20w50-5l',
        name: 'Diesel Premium 20W50 API CH4 5L',
        category: 'aceites',
        currency: 'USD',
        basePrice: 33.00,
        litersPerUnit: 5,
        wholesaleRule: 'liters',
        badge: 'Diésel 20W50 5L',
        shortDesc: 'Aceite diésel Danalubes 20W50 API CH4 en envase de 5 litros para climas cálidos.',
        fullDescription: 'Aceite multigrado de alta viscosidad formulado para motores diésel de servicio pesado y alto kilometraje. Ofrece una película lubricante gruesa y resistente a altas temperaturas de operación.',
        specs: [
            'Viscosidad: SAE 20W-50 • Clasificación API CH-4',
            'Presentación: Envase de 5 Litros',
            'Oferta Mayorista: Desde 50 litros (15% menos) | Desde 60 litros (20% menos)'
        ],
        wholesaleText: 'Desde 50L (15% menos) | Desde 60L (20% menos).',
        visualType: 'danalubes-20w50'
    },
    {
        id: 'dimabike-2t',
        name: 'Lubricante 2T Dimabike Sintético 1L',
        category: 'aceites',
        currency: 'USD',
        basePrice: 11.00,
        litersPerUnit: 1,
        wholesaleRule: 'liters',
        badge: 'Motos 2T • API TC',
        shortDesc: 'Lubricante sintético Dimasoil Dimabike 2T de combustión limpia y bajo humo.',
        fullDescription: 'Aceite sintético de altas prestaciones para motocicletas y motores de 2 tiempos refrigerados por aire o agua. Evita el engomado de segmentos y bujías manteniendo el escape limpio.',
        specs: [
            'Aplicación: Motores de 2 Tiempos (Premezcla o inyección)',
            'Normativas: API TC / JASO FC',
            'Presentación: Envase de 1 Litro',
            'Oferta Mayorista: Desde 50 litros (15% menos) | Desde 60 litros (20% menos)'
        ],
        wholesaleText: 'Desde 50 litros: 15% menos | Desde 60 litros: 20% menos.',
        visualType: 'oil-1l-2t'
    },
    {
        id: 'dimabike-4t-20w50',
        name: 'Lubricante 4T 20W50 Dimabike Sintético 1L',
        category: 'aceites',
        currency: 'USD',
        basePrice: 13.00,
        litersPerUnit: 1,
        wholesaleRule: 'liters',
        badge: 'Motos 4T • JASO MA2',
        shortDesc: 'Lubricante sintético Dimabike 4T 20W50 para motos con embrague bañado en aceite.',
        fullDescription: 'Lubricante sintético diseñado para motocicletas de 4 tiempos de uso urbano y carretera. Garantiza una fricción controlada en embragues húmedos evitando el patinamiento.',
        specs: [
            'Viscosidad: SAE 20W-50 Sintético 4T',
            'Normativas: API SN / JASO MA2',
            'Presentación: Envase de 1 Litro',
            'Oferta Mayorista: Desde 50 litros (15% menos) | Desde 60 litros (20% menos)'
        ],
        wholesaleText: 'Desde 50 litros: 15% menos | Desde 60 litros: 20% menos.',
        visualType: 'oil-1l-4t'
    },
    {
        id: 'cvt-fully-synthetic',
        name: 'CVT Fully Synthetic 1L',
        category: 'fluidos',
        currency: 'USD',
        basePrice: 12.00,
        litersPerUnit: 1,
        wholesaleRule: 'liters',
        badge: 'Transmisión CVT',
        shortDesc: 'Fluido 100% sintético Danalubes para transmisiones automáticas continuamente variables.',
        fullDescription: 'Fluido sintético especializado de alto índice de viscosidad para cajas automáticas CVT (de correa o cadena metálica). Asegura cambios suaves sin vibraciones y protege contra el desgaste metal-metal.',
        specs: [
            'Tipo: Fluido de Transmisión Variable Continua (CVT)',
            'Base: 100% Fully Synthetic',
            'Presentación: Envase de 1 Litro',
            'Oferta Mayorista: Desde 50 litros (15% menos) | Desde 60 litros (20% menos)'
        ],
        wholesaleText: 'Desde 50 litros: 15% menos | Desde 60 litros: 20% menos.',
        visualType: 'danalubes-cvt'
    },
    {
        id: 'gear-oil-80w90',
        name: '80W90 Gold Gear Oil 1L',
        category: 'fluidos',
        currency: 'USD',
        basePrice: 11.00,
        litersPerUnit: 1,
        wholesaleRule: 'liters',
        badge: 'Valvulina API GL-5',
        shortDesc: 'Aceite de engranajes Danalubes SAE 80W90 API GL-5 extrema presión.',
        fullDescription: 'Lubricante de extrema presión (EP) formulado para cajas de cambios manuales, diferenciales hipoides y ejes traseros sometidos a cargas elevadas y temperaturas extremas.',
        specs: [
            'Viscosidad: SAE 80W-90 • Norma API GL-5',
            'Propiedades: Extrema presión y antidesgaste',
            'Presentación: Envase de 1 Litro',
            'Oferta Mayorista: Desde 50 litros (15% menos) | Desde 60 litros (20% menos)'
        ],
        wholesaleText: 'Desde 50 litros: 15% menos | Desde 60 litros: 20% menos.',
        visualType: 'danalubes-80w90'
    },
    {
        id: 'dot-3-brake-fluid',
        name: 'DOT-3 Líquido de Frenos',
        category: 'fluidos',
        currency: 'CUP',
        basePrice: 4000,
        litersPerUnit: 0.5,
        wholesaleRule: 'liters',
        badge: 'Frenos High Temp',
        shortDesc: 'Líquido de frenos Danalubes DOT-3 de alto punto de ebullición.',
        fullDescription: 'Fluido hidráulico de alto rendimiento para sistemas de frenos de disco, tambor y embragues hidráulicos que requieran especificación FMVSS No. 116 DOT-3. Protege contra la corrosión interna.',
        specs: [
            'Especificación: DOT-3 High Temp Brake Fluid',
            'Precio Minorista: 4,000 CUP',
            'Oferta Mayorista: Desde 50 litros (15% menos) | Desde 60 litros (20% menos)'
        ],
        wholesaleText: 'Desde 50 litros: 15% menos | Desde 60 litros: 20% menos.',
        visualType: 'danalubes-dot3'
    },
    {
        id: 'grasa-mp3-1kg',
        name: 'Grasa MP3 Base Calcio 1 kg',
        category: 'fluidos',
        currency: 'USD',
        basePrice: 12.00,
        litersPerUnit: 0,
        wholesaleRule: 'units',
        badge: 'Multipropósito 1 kg',
        shortDesc: 'Grasa multipropósito automotriz e industrial NLGI 3 resistente al agua.',
        fullDescription: 'Grasa lubricante de textura suave formulada con jabón de calcio de alta resistencia al lavado por agua. Ideal para rodamientos, chasis, juntas universales y maquinaria agrícola o industrial.',
        specs: [
            'Consistencia: MP3 (Base Calcio) • Peso Neto: 1 kg',
            'Aplicación: Automotriz e Industrial',
            'Oferta Mayorista: Desde 50 uds (-15%) | Desde 60 uds (-20%)'
        ],
        wholesaleText: 'Desde 50 uds: -15% | Desde 60 uds: -20%.',
        visualType: 'grease-1kg'
    },
    {
        id: 'sun-bat-12v9ah',
        name: 'Batería SUN TECHNOLOGIES 12V9AH',
        category: 'baterias',
        currency: 'USD',
        basePrice: 23.00,
        litersPerUnit: 0,
        wholesaleRule: 'none',
        badge: 'Garantía 1 Mes',
        shortDesc: 'Batería sellada libre de mantenimiento SL12-9 (12V 9Ah) con garantía.',
        fullDescription: 'Batería regulada por válvula (VRLA) de plomo-ácido sellada, libre de derrames y mantenimiento. Alta capacidad de descarga para motocicletas, sistemas de alarma, respaldo energético y equipos electrónicos.',
        specs: [
            'Voltaje y Capacidad: 12V 9Ah (Modelo SL12-9)',
            'Tecnología: Valve Regulated Lead-Acid (VRLA)',
            'Garantía: 1 mes oficial por defecto de fábrica'
        ],
        wholesaleText: 'Incluye garantía oficial de un mes por defecto de fábrica.',
        visualType: 'battery-9ah'
    },
    {
        id: 'sun-bat-12v7ah',
        name: 'Batería SUN TECHNOLOGIES 12V7AH',
        category: 'baterias',
        currency: 'USD',
        basePrice: 20.00,
        litersPerUnit: 0,
        wholesaleRule: 'none',
        badge: 'Garantía 1 Mes',
        shortDesc: 'Batería recargable sellada SL12-7 (12V 7Ah) para motos, UPS y respaldo.',
        fullDescription: 'Batería compacta de ciclo confiable y baja autodescarga. Construcción hermética que permite su instalación en diversas posiciones sin riesgo de fugas.',
        specs: [
            'Voltaje y Capacidad: 12V 7Ah (Modelo SL12-7)',
            'Tecnología: Valve Regulated Lead-Acid (VRLA)',
            'Garantía: 1 mes oficial por defecto de fábrica'
        ],
        wholesaleText: 'Incluye garantía oficial de un mes por defecto de fábrica.',
        visualType: 'battery-7ah'
    },
    {
        id: 'filtro-hc47564',
        name: 'Filtro HC47564 Step Filters',
        category: 'filtros',
        currency: 'USD',
        basePrice: 13.50,
        litersPerUnit: 0,
        wholesaleRule: 'units',
        badge: 'Filtro de Aceite',
        shortDesc: 'Filtro de aceite blindado Step Filters de alta eficiencia de filtración.',
        fullDescription: 'Filtro de aceite automotriz roscado con medio filtrante de celulosa y fibras sintéticas de alta retención de impurezas, válvula antidrenaje de silicona y carcasa anticorrosión.',
        specs: [
            'Referencia: HC47564 • Marca: Step Filters',
            'Tipo: Filtro de aceite blindado (Spin-On)',
            'Oferta Mayorista: Desde 50 unidades (15% menos) | Desde 60 unidades (20% menos)'
        ],
        wholesaleText: 'Desde 50 unidades: 15% menos | Desde 60 unidades: 20% menos.',
        visualType: 'filter-spinon'
    },
    {
        id: 'filtro-hc46418',
        name: 'Filtro HC46418 Step Filters',
        category: 'filtros',
        currency: 'USD',
        basePrice: 20.00,
        litersPerUnit: 0,
        wholesaleRule: 'units',
        badge: 'Elemento Ecológico',
        shortDesc: 'Filtro de aceite tipo cartucho. Confirmar año, motor y código OE.',
        fullDescription: 'Elemento filtrante ecológico de alto flujo con juntas tóricas (O-rings) incluidas para un sellado hermético. Importante: confirmar año del vehículo, motorización y número OE antes de ordenar.',
        specs: [
            'Referencia: HC46418 • Marca: Step Filters',
            'Nota Técnica: Confirmar año, motor y código OE',
            'Oferta Mayorista: Desde 50 unidades (15% menos) | Desde 60 unidades (20% menos)'
        ],
        wholesaleText: 'Desde 50 unidades: 15% menos | Desde 60 unidades: 20% menos.',
        visualType: 'filter-cartridge'
    },
    {
        id: 'filtro-hc62772',
        name: 'Filtro HC62772 Step Filters',
        category: 'filtros',
        currency: 'USD',
        basePrice: 15.00,
        litersPerUnit: 0,
        wholesaleRule: 'units',
        badge: 'Elemento Cartucho',
        shortDesc: 'Filtro de aceite tipo cartucho HC62772. Confirmar año, motor y OE.',
        fullDescription: 'Cartucho filtrante de precisión diseñado para mantener el aceite libre de partículas metálicas y carbonilla. Incluye sello de goma de alta resistencia térmica. Confirmar año, motor y número OE.',
        specs: [
            'Referencia: HC62772 • Marca: Step Filters',
            'Nota Técnica: Confirmar año, motor y código OE',
            'Oferta Mayorista: Desde 50 unidades (15% menos) | Desde 60 unidades (20% menos)'
        ],
        wholesaleText: 'Desde 50 unidades: 15% menos | Desde 60 unidades: 20% menos.',
        visualType: 'filter-cartridge-62772'
    },
    {
        id: 'filtro-hc46',
        name: 'Filtro HC46 Step Filters',
        category: 'filtros',
        currency: 'USD',
        basePrice: 18.00,
        litersPerUnit: 0,
        wholesaleRule: 'hc46_special',
        badge: 'Filtro de Aceite',
        shortDesc: 'Filtro de aceite automotriz Step Filters HC46 de construcción reforzada.',
        fullDescription: 'Filtro de aceite de alta durabilidad con válvula de derivación calibrada para garantizar lubricación constante incluso en arranques exigentes.',
        specs: [
            'Referencia: HC46 • Marca: Step Filters',
            'Oferta Mayorista: Llevando más de 10 productos de al menos 8 USD, obtienes hasta 5% de descuento'
        ],
        wholesaleText: 'Más de 10 productos (de mín. 8 USD): hasta 5% de descuento.',
        visualType: 'filter-box'
    }
];

const WHATSAPP_NUMBER = '5355838064';
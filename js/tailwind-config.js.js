/**
 * Configuración global de Tailwind + metadatos del sitio SERGETRAN.
 * Autor: Ernesto Alejandro García Seuret (ernest0ale)
 * Inspirado en SERGETRAN (catálogo oficial de lubricantes, baterías y filtros).
 */

tailwind.config = {
    theme: {
        extend: {
            fontFamily: { sans: ['Inter', 'sans-serif'] },
            colors: {
                sgtBlue: '#004282',
                sgtDarkBlue: '#002b56',
                sgtGold: '#eab308',
                sgtGoldDark: '#ca8a04',
            }
        }
    }
};

// Metadatos accesibles desde JS (JSON-LD dinámico, etc.)
window.SERGETRAN_METADATA = {
    metadataBase: 'https://sergetran.example',
    title: {
        default: 'SERGETRAN',
        template: '%s | SERGETRAN',
    },
    description:
        'Ferretería y autopartes en Marianao, La Habana. Lubricantes, líquido de frenos, baterías, filtros y piezas automotrices. Distribuidor oficial SERGETRAN.',
    keywords: [
        'ferretería La Habana',
        'autopartes Marianao',
        'lubricantes Cuba',
        'líquido de frenos',
        'baterías',
        'filtros',
        'SERGETRAN',
        'piezas automotrices',
        'aceites',
        'grasas industriales',
    ],
    authors: [
        { name: 'SERGETRAN' },
        { name: 'Ernesto Alejandro García Seuret', url: 'https://github.com/ernest0ale' },
    ],
    creator: 'SERGETRAN',
    publisher: 'Ernesto Alejandro García Seuret (ernest0ale)',
    category: 'ferretería y autopartes',
    other: {
        author: 'Ernesto Alejandro García Seuret',
        designer: 'Ernesto Alejandro García Seuret',
        developer: 'Ernesto Alejandro García Seuret',
        publisher: 'Ernesto Alejandro García Seuret (ernest0ale)',
        contact: 'ernest0ale',
    },
};
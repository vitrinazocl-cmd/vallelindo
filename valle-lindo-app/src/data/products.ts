export interface TierPrice {
  minQty: number;
  price: number;
  label: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  sku: string;
  category: "carnes" | "quesos" | "pizzeria";
  categoryName: string;
  categories?: string[];
  subCategory: string;
  price: number;
  originalPrice: number;
  discountPercent?: number;
  stock: number;
  stockStatus: "in_stock" | "low_stock" | "out_of_stock";
  unit: string;
  weight: string;
  origin: string;
  rating: number;
  reviewCount: number;
  image: string;
  shortDescription: string;
  description: string;
  ingredients?: string;
  storage: string;
  nutrition?: {
    calories: string;
    protein: string;
    fat: string;
    sodium: string;
  };
  wholesaleTiers: TierPrice[];
  pieceWeightKg?: number;
  pieceWeight?: string;
  piecePrice?: number;
  pieceLabel?: string;
  pricePerUnitLabel?: string;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isOffer?: boolean;
  tags: string[];
}

export const CATEGORIES = [
  {
    "id": "carnes",
    "name": "Carnes",
    "icon": "🥩",
    "description": "Vacuno, Cerdo, Pollo y Combos Parrilleros"
  },
  {
    "id": "quesos",
    "name": "Quesos",
    "icon": "🧀",
    "description": "Llanero, Madurado, Mano, Guayanés, Mozzarella, Gauda y Mantecoso"
  },
  {
    "id": "pizzeria",
    "name": "Productos para Pizzería",
    "icon": "🍕",
    "description": "Mozzarella Barra y Granulado, Fondi, Salsas Pomarola y Orégano"
  }
];

export const PRODUCTS_DATA: Product[] = [
  {
    "id": "prod-queso-llanero-santa-barbara-barra",
    "slug": "queso-llanero-santa-barbara-barra-5kg",
    "name": "Queso Llanero Santa Bárbara",
    "brand": "Santa Bárbara R&E",
    "sku": "QUE-LLAN-SB-5K",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Llanero",
    "price": 0,
    "originalPrice": 0,
    "discountPercent": 0,
    "stock": 100,
    "stockStatus": "in_stock",
    "unit": "Barra envasada al vacío (5 kg aprox.)",
    "weight": "5 kilos aproximadamente",
    "origin": "Chile / Estilo Venezolano",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-llanero-santa-barbara-barra-5kg.jpg",
    "shortDescription": "Queso llanero de estilo venezolano, elaborado con leche de vaca pasteurizada. Barra envasada al vacío de 5 kilos aproximadamente. Alérgenos: contiene leche.",
    "description": "Queso llanero de estilo venezolano, elaborado con leche de vaca pasteurizada. Su textura firme lo hace ideal para rallar sobre arepas, cachapas o empanadas, o para servir en trozos con el desayuno.",
    "ingredients": "Leche de vaca natural, pasteurizada parcialmente descremada, sal, cloruro de titanio, cloruro de calcio, nitrato de sodio, cuajo y cultivos lácteos seleccionados. Alérgenos: contiene leche.",
    "storage": "Mantener refrigerado entre 2 °C y 8 °C, según el envase.",
    "nutrition": {
      "calories": "300 kcal",
      "protein": "21.7g",
      "fat": "22.8g",
      "sodium": "1363mg"
    },
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 0,
        "label": "Consultar precio"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "quesos",
      "queso llanero",
      "santa barbara",
      "barra",
      "5 kilos",
      "arepas",
      "cachapas",
      "empanadas"
    ],
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-queso-llanero-santa-barbara-redondo-1k",
    "slug": "queso-llanero-santa-barbara-formato-redondo-1kg",
    "name": "Queso Llanero Santa Bárbara | Formato redondo (1 kg)",
    "brand": "Santa Bárbara R&E",
    "sku": "QUE-LLAN-SB-RED-1K",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Llanero",
    "price": 0,
    "originalPrice": 0,
    "discountPercent": 0,
    "stock": 100,
    "stockStatus": "in_stock",
    "unit": "Pieza redonda envasada al vacío (1 kg aprox.)",
    "weight": "1 kilo aproximadamente",
    "origin": "Chile / Estilo Venezolano",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-llanero-santa-barbara-redondo-1kg.jpg",
    "shortDescription": "Queso blanco de estilo venezolano, de textura firme. Pieza redonda envasada al vacío de 1 kilo aproximadamente. Alérgenos: contiene leche.",
    "description": "Queso blanco de estilo venezolano, de textura firme. Rállalo sobre cachapas o arepas, córtalo en láminas para rellenarlas o sírvelo en trozos con tus desayunos.",
    "ingredients": "Leche de vaca pasteurizada. Alérgenos: contiene leche.",
    "storage": "Mantener refrigerado.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 0,
        "label": "Consultar precio"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "quesos",
      "queso llanero",
      "formato redondo",
      "1 kilo",
      "santa barbara",
      "arepas",
      "cachapas"
    ],
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-queso-madurado-santa-barbara",
    "slug": "queso-madurado-santa-barbara",
    "name": "Queso Madurado Santa Bárbara R&E",
    "brand": "Santa Bárbara R&E",
    "sku": "QUE-MAD-SB",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Madurados",
    "price": 0,
    "originalPrice": 0,
    "discountPercent": 0,
    "stock": 100,
    "stockStatus": "in_stock",
    "unit": "Pieza envasada al vacío (Consultar formato)",
    "weight": "Consultar formato",
    "origin": "Artesanal / 100% Leche Natural",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-madurado-santa-barbara-2026.jpg",
    "shortDescription": "Queso madurado artesanal Santa Bárbara R&E con más de 30 días de maduración, elaborado con 100% leche natural de vaca. Libre de gluten.",
    "description": "Queso maduro artesanal Santa Bárbara R&E con más de 30 días de maduración, elaborado con leche de vaca natural pasteurizada, cuajo, cloruro de calcio y cultivos lácteos. Producto libre de gluten y alto en sodio.",
    "ingredients": "Leche de vaca natural pasteurizada, cuajo, cloruro de calcio, cultivos lácteos. Producto artesanal libre de gluten. Alto en sodio. Alérgenos: contiene leche.",
    "storage": "Mantener refrigerado entre 1 °C y 6 °C. Una vez abierto, conservar en refrigeración y consumir en un máximo de 7 días.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 0,
        "label": "Consultar precio"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "quesos",
      "queso madurado",
      "santa barbara",
      "artesanal",
      "libre de gluten"
    ],
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-queso-mano-santa-barbara-descremado",
    "slug": "queso-de-mano-santa-barbara-leche-parcialmente-descremada",
    "name": "Queso de Mano Santa Bárbara R&E | Leche Parcialmente Descremada",
    "brand": "Santa Bárbara R&E",
    "sku": "QUE-MANO-SB-PD",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Queso de Mano",
    "price": 0,
    "originalPrice": 0,
    "discountPercent": 0,
    "stock": 100,
    "stockStatus": "in_stock",
    "unit": "Pieza envasada al vacío (Consultar formato)",
    "weight": "Consultar formato",
    "origin": "Venezuela",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-mano-santa-barbara-descremado-2026.jpg",
    "shortDescription": "Queso de Mano venezolano Santa Bárbara R&E elaborado con leche de vaca natural pasteurizada parcialmente descremada. Producto libre de gluten.",
    "description": "Queso de Mano de origen venezolano marca Santa Bárbara R&E, elaborado con leche de vaca natural pasteurizada parcialmente descremada. Producto libre de gluten y alto en sodio, tradicional para rellenar arepas y cachapas.",
    "ingredients": "Leche de vaca natural pasteurizada parcialmente descremada, sal, cloruro de calcio, cuajo líquido, fermentos lácticos. Producto libre de gluten. Alérgenos: contiene leche.",
    "storage": "Conservar refrigerado entre 2 °C y 6 °C.",
    "nutrition": {
      "calories": "331 kcal (100g)",
      "protein": "17,6 g",
      "fat": "24,9 g (sat. 15,3 g)",
      "sodium": "529 mg"
    },
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 0,
        "label": "Consultar precio"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "quesos",
      "queso de mano",
      "arepero",
      "arepas",
      "cachapas",
      "santa barbara",
      "venezuela",
      "libre de gluten"
    ],
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-queso-mano-santa-barbara-entero",
    "slug": "queso-de-mano-santa-barbara-leche-natural-pasteurizada",
    "name": "Queso de Mano Santa Bárbara R&E | Leche Natural Pasteurizada",
    "brand": "Santa Bárbara R&E",
    "sku": "QUE-MANO-SB-ENT",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Queso de Mano",
    "price": 0,
    "originalPrice": 0,
    "discountPercent": 0,
    "stock": 100,
    "stockStatus": "in_stock",
    "unit": "Pieza envasada al vacío (Consultar formato)",
    "weight": "Consultar formato",
    "origin": "Venezuela",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-mano-santa-barbara-entero-2026.jpg",
    "shortDescription": "Queso de Mano venezolano Santa Bárbara R&E elaborado con leche de vaca natural pasteurizada. Producto libre de gluten.",
    "description": "Queso de Mano de origen venezolano marca Santa Bárbara R&E, elaborado con leche de vaca natural pasteurizada, sal, cuajo, cloruro de calcio y fermentos lácticos. Producto libre de gluten y alto en sodio, ideal para cachapas y arepas.",
    "ingredients": "Leche de vaca natural pasteurizada, sal, cuajo, cloruro de calcio, fermentos lácticos. Producto libre de gluten. Alérgenos: contiene leche.",
    "storage": "Conservar refrigerado entre 2 °C y 6 °C.",
    "nutrition": {
      "calories": "373 kcal (100g)",
      "protein": "17,6 g",
      "fat": "24,0 g (sat. 14,8 g)",
      "sodium": "640 mg"
    },
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 0,
        "label": "Consultar precio"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "quesos",
      "queso de mano",
      "cachapero",
      "cachapas",
      "arepas",
      "santa barbara",
      "venezuela",
      "libre de gluten"
    ],
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-queso-guayanes-santa-barbara",
    "slug": "queso-guayanes-artesanal-santa-barbara",
    "name": "Queso Guayanés Artesanal | Santa Bárbara R&E",
    "brand": "Santa Bárbara R&E",
    "sku": "QUE-GUAY-SB",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Guayanés",
    "price": 0,
    "originalPrice": 0,
    "discountPercent": 0,
    "stock": 100,
    "stockStatus": "in_stock",
    "unit": "Pieza envasada (Consultar formato)",
    "weight": "Consultar formato",
    "origin": "Chile",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-guayanes-santa-barbara-2026.jpg",
    "shortDescription": "Queso Guayanés artesanal Santa Bárbara R&E. Producto chileno libre de lactosa y alto en sodio.",
    "description": "Queso Guayanés artesanal de quesos lácteos naturales Santa Bárbara R&E. Producto chileno libre de lactosa, ideal para acompañar cachapas y arepas.",
    "ingredients": "Queso lácteo natural artesanal. Libre de lactosa. Alto en sodio.",
    "storage": "Mantener refrigerado entre 2 °C y 6 °C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 0,
        "label": "Consultar precio"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "quesos",
      "queso guayanes",
      "santa barbara",
      "artesanal",
      "libre de lactosa",
      "cachapas",
      "arepas"
    ],
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-queso-mozzarella-pampa-cheese",
    "slug": "queso-mozzarella-pampa-cheese",
    "name": "Queso Mozzarella en Barra | Pampa Cheese",
    "brand": "Pampa Cheese",
    "sku": "QUE-MOZZ-PAMPA",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Mozzarella",
    "price": 0,
    "originalPrice": 0,
    "discountPercent": 0,
    "stock": 150,
    "stockStatus": "in_stock",
    "unit": "Barra venta al peso (Consultar formato)",
    "weight": "Venta al peso",
    "origin": "Argentina",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-mozzarella-pampa-cheese-2026.jpg",
    "shortDescription": "Queso Mozzarella Pampa Cheese de industria argentina para venta al peso. Alto en sodio.",
    "description": "Queso Mozzarella Pampa Cheese de industria argentina, presentación venta al peso. Apto tanto para quesería como para fundido en pizzerías.",
    "storage": "Mantener refrigerado.",
    "nutrition": {
      "calories": "106 kcal (porción 30g)",
      "protein": "7,2 g",
      "fat": "8,1 g (sat. 5,4 g)",
      "sodium": "272 mg"
    },
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 0,
        "label": "Consultar precio"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "quesos",
      "pizzeria",
      "mozzarella",
      "pampa cheese",
      "argentina",
      "barra",
      "pizza"
    ],
    "categories": [
      "quesos",
      "pizzeria"
    ]
  },
  {
    "id": "prod-queso-sucedaneo-gauda-lago-gaive",
    "slug": "queso-sucedaneo-gauda-lago-gaive-elvicia",
    "name": "Queso Sucedáneo Sabor Gauda | Lago Gaive (Elvicia)",
    "brand": "Lago Gaive / Elvicia",
    "sku": "QUE-GAUDA-LG",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Sucedáneos",
    "price": 0,
    "originalPrice": 0,
    "discountPercent": 0,
    "stock": 120,
    "stockStatus": "in_stock",
    "unit": "Barra ~3,2 kg aprox. (107 porciones de 30g)",
    "weight": "3,2 kg aprox.",
    "origin": "Lituania",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-sucedaneo-gauda-lago-gaive-2026.jpg",
    "shortDescription": "Producto lácteo europeo sabor Gauda Lago Gaive (Elvicia), origen Lituania. Aprox. 107 porciones de 30g (~3,2 kg).",
    "description": "Queso sucedáneo producto lácteo sabor Gauda Lago Gaive / Elvicia de origen europeo (Lituania). Aprox. 107 porciones de 30g por pieza (~3,2 kg aprox.), versátil para cocina y pizzerías.",
    "ingredients": "Leche descremada pasteurizada, suero de quesería (lácteo) concentrado, sal, cloruro de calcio, sabores autorizados, colorante (anato de achiote), almidón modificado (E1422). Alérgenos: contiene leche.",
    "storage": "Mantener refrigerado entre 2 °C y 6 °C.",
    "nutrition": {
      "calories": "83 kcal (porción 30g)",
      "protein": "5,1 g",
      "fat": "6,4 g",
      "sodium": "220 mg"
    },
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 0,
        "label": "Consultar precio"
      }
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "quesos",
      "pizzeria",
      "queso sucedaneo",
      "gauda",
      "gouda",
      "lago gaive",
      "elvicia",
      "lituania",
      "barra"
    ],
    "categories": [
      "quesos",
      "pizzeria"
    ]
  },
  {
    "id": "prod-queso-mantecoso-valdivia",
    "slug": "queso-mantecoso-el-orgullo-de-valdivia",
    "name": "Queso Mantecoso | El Orgullo de Valdivia",
    "brand": "El Orgullo de Valdivia",
    "sku": "QUE-MANT-VALD",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Mantecoso",
    "price": 0,
    "originalPrice": 0,
    "discountPercent": 0,
    "stock": 120,
    "stockStatus": "in_stock",
    "unit": "Pieza envasada al vacío (Consultar formato)",
    "weight": "Consultar formato",
    "origin": "Chile - Valdivia",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-mantecoso-el-orgullo-de-valdivia-2026.jpg",
    "shortDescription": "Queso Mantecoso El Orgullo de Valdivia elaborado con leche bovina. Sabor suave y libre de gluten.",
    "description": "Queso Mantecoso El Orgullo de Valdivia, elaborado con leche bovina, de sabor suave y certificado libre de gluten. Ideal para empanadas, sándwiches y cocina diaria.",
    "ingredients": "Leche bovina. Producto libre de gluten. Alérgenos: contiene leche.",
    "storage": "Mantener refrigerado entre 2 °C y 6 °C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 0,
        "label": "Consultar precio"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "quesos",
      "queso mantecoso",
      "valdivia",
      "el orgullo de valdivia",
      "leche bovina",
      "libre de gluten"
    ],
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-queso-granulado-2k",
    "slug": "queso-granulado-bolsa-2kg",
    "name": "Queso Granulado | Bolsa 2 kg",
    "brand": "Selección Pizzería",
    "sku": "PIZ-GRAN-2K",
    "category": "pizzeria",
    "categoryName": "Productos para Pizzería",
    "subCategory": "Queso Granulado",
    "price": 0,
    "originalPrice": 0,
    "discountPercent": 0,
    "stock": 140,
    "stockStatus": "in_stock",
    "unit": "Bolsa 2 kg",
    "weight": "2 kg",
    "origin": "Consultar envase",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-granulado-2kg-2026.jpg",
    "shortDescription": "Queso granulado suelto en bolsa sellada de 2 kilos, práctico para distribuir sobre pizzas y preparaciones horneadas.",
    "description": "Queso granulado en presentación bolsa de 2 kilos. Formato cómodo para dosificar directamente sobre masas de pizza, lasañas y gratinados.",
    "storage": "Mantener refrigerado.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 0,
        "label": "Consultar precio"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "pizzeria",
      "quesos",
      "queso granulado",
      "2 kilos",
      "pizza"
    ],
    "categories": [
      "pizzeria",
      "quesos"
    ]
  },
  {
    "id": "prod-mozzarella-granulado-fondi-1k",
    "slug": "queso-mozzarella-granulado-fondi-industrial-1kg",
    "name": "Queso Mozzarella Granulado Fondi Industrial | 1 kg",
    "brand": "Fondi Industrial (Quesos Don Jaime)",
    "sku": "PIZ-FONDI-1K",
    "category": "pizzeria",
    "categoryName": "Productos para Pizzería",
    "subCategory": "Mozzarella Granulado",
    "price": 0,
    "originalPrice": 0,
    "discountPercent": 0,
    "stock": 150,
    "stockStatus": "in_stock",
    "unit": "Bolsa Cont. Neto 1 kg",
    "weight": "1 kg",
    "origin": "Elaborado con leche natural procedente de Argentina",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-mozzarella-granulado-fondi-1kg-2026.jpg",
    "shortDescription": "Queso Mozzarella Granulado Fondi Industrial (marca Quesos Don Jaime), contenido neto 1 kg. Elaborado con leche natural de Argentina.",
    "description": "Queso Mozzarella Granulado Fondi Industrial, una marca Quesos Don Jaime, elaborado con leche natural procedente de Argentina. Bolsa de contenido neto 1 kg, ideal para pizzerías y cocinas.",
    "storage": "Mantener refrigerado entre 0 °C y 6 °C.",
    "nutrition": {
      "calories": "327 kcal (100g)",
      "protein": "24,6 g",
      "fat": "22,6 g",
      "sodium": "357 mg"
    },
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 0,
        "label": "Consultar precio"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "pizzeria",
      "quesos",
      "fondi",
      "mozzarella",
      "granulado",
      "don jaime",
      "1 kg",
      "pizza"
    ],
    "categories": [
      "pizzeria",
      "quesos"
    ]
  },
  {
    "id": "prod-mozzarella-granulado-fondi-4k",
    "slug": "queso-mozzarella-granulado-fondi-4kg",
    "name": "Queso Mozzarella Granulado Fondi | 4 kg",
    "brand": "Fondi",
    "sku": "PIZ-FONDI-4K",
    "category": "pizzeria",
    "categoryName": "Productos para Pizzería",
    "subCategory": "Mozzarella Granulado",
    "price": 0,
    "originalPrice": 0,
    "discountPercent": 0,
    "stock": 140,
    "stockStatus": "in_stock",
    "unit": "Bolsa Peso Neto 4 kg",
    "weight": "4 kg",
    "origin": "Fondi",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-mozzarella-granulado-fondi-4kg-2026.jpg",
    "shortDescription": "Queso Mozzarella Granulado Fondi en bolsa gastronómica peso neto 4 kg. Alto en sodio.",
    "description": "Queso Mozzarella Granulado Fondi en formato bolsa peso neto 4 kg, elaborado con leche pasteurizada, sal, cultivo lácteo y cuajo. Pensado para pizzerías y cocinas de alta demanda.",
    "ingredients": "Leche pasteurizada, sal, cultivo lácteo y cuajo. Alto en sodio. Alérgenos: contiene leche.",
    "storage": "Conservar refrigerado entre 0 °C y 5 °C.",
    "nutrition": {
      "calories": "332 kcal (100g)",
      "protein": "23,7 g",
      "fat": "25,6 g",
      "sodium": "505 mg"
    },
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 0,
        "label": "Consultar precio"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "pizzeria",
      "quesos",
      "fondi",
      "mozzarella",
      "granulado",
      "4 kg",
      "pizza"
    ],
    "categories": [
      "pizzeria",
      "quesos"
    ]
  },
  {
    "id": "prod-oregano-500g",
    "slug": "oregano-seleccionado-500g",
    "name": "Orégano Seleccionado | 500 g",
    "brand": "Valle Lindo Especias",
    "sku": "PIZ-OREG-500G",
    "category": "pizzeria",
    "categoryName": "Productos para Pizzería",
    "subCategory": "Especias Pizza",
    "price": 0,
    "originalPrice": 0,
    "discountPercent": 0,
    "stock": 120,
    "stockStatus": "in_stock",
    "unit": "Bolsa 500 g",
    "weight": "500 g",
    "origin": "Seleccionado",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/oregano-500g-2026.jpg",
    "shortDescription": "Orégano seleccionado en bolsa sellada de 500 g para sazonar pizzas, salsas y preparaciones.",
    "description": "Orégano en bolsa de 500 g, formato práctico para pizzerías y cocinas en la preparación de pizzas, salsas de tomate y masas.",
    "storage": "Almacenar en lugar fresco, seco y oscuro, bien cerrado.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 0,
        "label": "Consultar precio"
      }
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "pizzeria",
      "oregano",
      "especias",
      "500g",
      "pizza"
    ],
    "categories": [
      "pizzeria"
    ]
  },
  {
    "id": "prod-oregano-1k",
    "slug": "oregano-seleccionado-1kg",
    "name": "Orégano Seleccionado | 1 kg",
    "brand": "Valle Lindo Especias",
    "sku": "PIZ-OREG-1K",
    "category": "pizzeria",
    "categoryName": "Productos para Pizzería",
    "subCategory": "Especias Pizza",
    "price": 0,
    "originalPrice": 0,
    "discountPercent": 0,
    "stock": 150,
    "stockStatus": "in_stock",
    "unit": "Bolsa 1 kg",
    "weight": "1 kg",
    "origin": "Seleccionado",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/oregano-1kg-2026.jpg",
    "shortDescription": "Orégano seleccionado en formato mayorista de 1 kg para pizzerías y cocinas de alto consumo.",
    "description": "Orégano en bolsa mayorista de 1 kg pensado para pizzerías, panaderías y locales gastronómicos.",
    "storage": "Almacenar en lugar fresco, seco y oscuro, bien cerrado.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 0,
        "label": "Consultar precio"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "pizzeria",
      "oregano",
      "especias",
      "1kg",
      "mayorista",
      "pizza"
    ],
    "categories": [
      "pizzeria"
    ]
  },
  {
    "id": "prod-salsa-tomate-pomarola-1k",
    "slug": "salsa-tomate-pomarola-pizza-1kg",
    "name": "Salsa de tomate para pizza Pomarola | 1 kg",
    "brand": "Pomarola / Carozzi",
    "sku": "PIZ-SALSA-1K",
    "category": "pizzeria",
    "categoryName": "Productos para Pizzería",
    "subCategory": "Salsas Pizza",
    "price": 0,
    "originalPrice": 0,
    "discountPercent": 0,
    "stock": 150,
    "stockStatus": "in_stock",
    "unit": "Bolsa 1 kg",
    "weight": "1 kg",
    "origin": "Chile / Carozzi",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/pomarola-salsa-pizza-1kg-2026.jpg",
    "shortDescription": "Salsa lista para usar como base de pizza. Bolsa de 1 kg, práctica para preparar tandas pequeñas.",
    "description": "Salsa lista para usar como base de pizza. Extiéndela sobre la masa antes de añadir el queso y los demás ingredientes. Bolsa de 1 kg, práctica para preparar tandas pequeñas.",
    "storage": "Conservar en lugar fresco y seco; una vez abierto, mantener refrigerado.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 0,
        "label": "Consultar precio"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "pizzeria",
      "pizza",
      "salsa de tomate",
      "pomarola",
      "carozzi",
      "1 kg"
    ],
    "categories": [
      "pizzeria"
    ]
  },
  {
    "id": "prod-salsa-tomate-pomarola-3k",
    "slug": "salsa-tomate-pomarola-pizza-3kg",
    "name": "Salsa de tomate para pizza Pomarola | 3 kg",
    "brand": "Pomarola / Carozzi",
    "sku": "PIZ-SALSA-3K",
    "category": "pizzeria",
    "categoryName": "Productos para Pizzería",
    "subCategory": "Salsas Pizza",
    "price": 0,
    "originalPrice": 0,
    "discountPercent": 0,
    "stock": 150,
    "stockStatus": "in_stock",
    "unit": "Bolsa 3 kg",
    "weight": "3 kg",
    "origin": "Chile / Carozzi",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/pomarola-salsa-pizza-3kg-2026.jpg",
    "shortDescription": "Salsa lista para usar, en formato de 3 kg para pizzerías y cocinas que preparan varias tandas.",
    "description": "Salsa lista para usar, en formato de 3 kg para pizzerías y cocinas que preparan varias tandas. Aplícala directamente sobre la masa y agrega tus ingredientes antes de hornear.",
    "storage": "Conservar en lugar fresco y seco; una vez abierto, mantener refrigerado.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 0,
        "label": "Consultar precio"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "pizzeria",
      "pizza",
      "salsa de tomate",
      "pomarola",
      "carozzi",
      "3 kg"
    ],
    "categories": [
      "pizzeria"
    ]
  },
  {
    "id": "prod-combo-pura-carne",
    "slug": "combo-pura-carne-valle-lindo",
    "name": "Combo Pura Carne Vacuno Selección (4 kg)",
    "brand": "Valle Lindo Carnes",
    "sku": "CAR-COMBO-PURA-4K",
    "category": "carnes",
    "categoryName": "Carnes",
    "subCategory": "Combos Vacuno",
    "price": 48990,
    "originalPrice": 56990,
    "discountPercent": 14,
    "stock": 45,
    "stockStatus": "in_stock",
    "unit": "Pack 4 kg surtido al vacío",
    "weight": "4 kg",
    "origin": "Chile / Selección Premium",
    "rating": 5,
    "reviewCount": 68,
    "image": "productos/WhatsApp Image 2026-11-18 at 10.42.07 (3).jpeg",
    "shortDescription": "Todo por $48.990. Incluye 1 kg Bistec carne magra, 1 kg Carne para mechar, 1 kg Carne para el horno o guisar y 1 kg Carne molida especial.",
    "description": "La mejor selección de carnes para compartir en familia o con amigos. Carne 100% magra, fresca y garantizada, ideal para todas tus recetas cotidianas. Calidad asegurada con despacho refrigerado.",
    "storage": "Mantener refrigerado entre 0°C y 4°C o congelado a -18°C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 48990,
        "label": "1 a 2 combos"
      },
      {
        "minQty": 3,
        "price": 46990,
        "label": "3+ combos mayorista"
      }
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "isOffer": false,
    "tags": [
      "carnes",
      "combo",
      "pura carne",
      "vacuno",
      "bistec",
      "molida",
      "mechar"
    ],
    "categories": [
      "carnes"
    ]
  },
  {
    "id": "prod-combo-medio-kilates",
    "slug": "combo-medio-kilates-surtido",
    "name": "Combo Medio Kilates Surtido Esencial (2.5 kg)",
    "brand": "Valle Lindo Carnes",
    "sku": "CAR-COMBO-MEDIO-25K",
    "category": "carnes",
    "categoryName": "Carnes",
    "subCategory": "Combos Surtidos",
    "price": 26990,
    "originalPrice": 31990,
    "discountPercent": 16,
    "stock": 50,
    "stockStatus": "in_stock",
    "unit": "Pack 2.5 kg surtido",
    "weight": "2.5 kg",
    "origin": "Chile / Nacional",
    "rating": 4.9,
    "reviewCount": 54,
    "image": "productos/WhatsApp Image 2026-11-18 at 10.42.07 (4).jpeg",
    "shortDescription": "Todo por $26.990. Incluye 1/2 kg Bistec (Lomo Liso o Asiento), 1/2 kg Carne para mechar, 1/2 kg Carne molida especial, 1/2 kg Pechuga deshuesada y 1/2 kg Bistec de pulpa de cerdo.",
    "description": "Todo lo que necesitas para disfrutar en familia o con amigos. Porciones perfectas de vacuno, ave y cerdo listas para la semana o una parrillada express con frescura inigualable.",
    "storage": "Refrigerado 0°C a 4°C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 26990,
        "label": "Precio unitario"
      },
      {
        "minQty": 4,
        "price": 24990,
        "label": "4+ combos"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "carnes",
      "combo medio kilates",
      "lomo liso",
      "pollo",
      "cerdo"
    ],
    "categories": [
      "carnes"
    ]
  },
  {
    "id": "prod-super-combo-parrillero",
    "slug": "super-combo-parrillero-valle-lindo",
    "name": "Súper Combo Parrillero Premium (6 kg + Prietas)",
    "brand": "Valle Lindo Carnes",
    "sku": "CAR-COMBO-PARR-SUP",
    "category": "carnes",
    "categoryName": "Carnes",
    "subCategory": "Combos Parrilleros",
    "price": 53990,
    "originalPrice": 62990,
    "discountPercent": 14,
    "stock": 40,
    "stockStatus": "in_stock",
    "unit": "Pack parrillero familiar 6 kg aprox.",
    "weight": "6 kg",
    "origin": "Chile / Selección Parrillera",
    "rating": 5,
    "reviewCount": 92,
    "image": "productos/WhatsApp Image 2026-11-18 at 10.42.08 (1).jpeg",
    "shortDescription": "Todo por $53.990. Incluye 2 kg Lomo Liso o Vetado, 1 kg Trutro de pollo, 1 kg Costillar de cerdo, 1 kg Chorizo de la casa y 1 paquete Morcilla / Prieta.",
    "description": "El combo definitivo para los amantes del asado. Cortes nobles seleccionados para lograr la máxima terneza y jugosidad al carbón o leña. Calidad, frescura y sabor incomparables.",
    "storage": "Refrigerado 0°C a 4°C o congelado -18°C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 53990,
        "label": "Por combo"
      },
      {
        "minQty": 3,
        "price": 50990,
        "label": "3+ combos asado"
      }
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "isOffer": false,
    "tags": [
      "carnes",
      "combo parrillero",
      "lomo vetado",
      "costillar",
      "chorizo",
      "prietas"
    ],
    "categories": [
      "carnes"
    ]
  },
  {
    "id": "prod-combo-fitness",
    "slug": "combo-fitness-proteina-limpia",
    "name": "Combo Fitness Proteico Saludable (5.5 kg)",
    "brand": "Valle Lindo Carnes",
    "sku": "CAR-COMBO-FIT-55K",
    "category": "carnes",
    "categoryName": "Carnes",
    "subCategory": "Combos Saludables",
    "price": 34990,
    "originalPrice": 41990,
    "discountPercent": 17,
    "stock": 35,
    "stockStatus": "in_stock",
    "unit": "Pack 5.5 kg magro al vacío",
    "weight": "5.5 kg",
    "origin": "Chile / Selección Magra",
    "rating": 4.9,
    "reviewCount": 47,
    "image": "productos/WhatsApp Image 2026-11-18 at 10.42.08 (2).jpeg",
    "shortDescription": "Todo por $34.990. Incluye 1/2 kg Carne molida especial magra, 2 kg Trutro entero sin piel, 2 kg Pechuga deshuesada y 1 kg Pollo molido.",
    "description": "Todo lo que necesitas para tu mejor versión. Máxima proteína magra con bajo contenido graso, ideal para atletas, deportistas y alimentación balanceada familiar.",
    "storage": "Refrigerado 0°C a 4°C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 34990,
        "label": "Precio normal"
      },
      {
        "minQty": 3,
        "price": 32990,
        "label": "3+ unidades"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "carnes",
      "combo fitness",
      "pechuga deshuesada",
      "trutro",
      "proteina"
    ],
    "categories": [
      "carnes"
    ]
  },
  {
    "id": "prod-combo-familiar-mega",
    "slug": "combo-familiar-mega-seleccion",
    "name": "Combo Familiar Mega Selección Completa (7 kg)",
    "brand": "Valle Lindo Carnes",
    "sku": "CAR-COMBO-FAM-7K",
    "category": "carnes",
    "categoryName": "Carnes",
    "subCategory": "Combos Familiares",
    "price": 62990,
    "originalPrice": 72990,
    "discountPercent": 14,
    "stock": 30,
    "stockStatus": "in_stock",
    "unit": "Mega Pack 7 kg surtido",
    "weight": "7 kg",
    "origin": "Chile",
    "rating": 5,
    "reviewCount": 61,
    "image": "productos/WhatsApp Image 2026-11-18 at 10.42.08 (3).jpeg",
    "shortDescription": "Todo por $62.990. Incluye 1 kg Molida especial, 1 kg Bistec, 1 kg Carne picada o para mechar, 1 kg Chuleta centro, 1 kg Chuleta ahumada, 1 kg Truto entero y 1 kg Pechuga deshuesada.",
    "description": "El pack más completo para toda la familia. 7 kilos de carnes seleccionadas que resuelven los almuerzos y cenas de todo el mes con cortes premium y frescura absoluta.",
    "storage": "Mantener refrigerado entre 0°C y 4°C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 62990,
        "label": "Por combo"
      },
      {
        "minQty": 2,
        "price": 59990,
        "label": "2+ combos familiares"
      }
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "isOffer": false,
    "tags": [
      "carnes",
      "combo familiar",
      "chuleta centro",
      "bistec",
      "pechuga"
    ],
    "categories": [
      "carnes"
    ]
  },
  {
    "id": "prod-combo-familiar-20",
    "slug": "combo-familiar-2-0-economico",
    "name": "Combo Familiar 2.0 Ahorro Inteligente (5.5 kg)",
    "brand": "Valle Lindo Carnes",
    "sku": "CAR-COMBO-FAM2-55K",
    "category": "carnes",
    "categoryName": "Carnes",
    "subCategory": "Combos Familiares",
    "price": 54990,
    "originalPrice": 61990,
    "discountPercent": 11,
    "stock": 38,
    "stockStatus": "in_stock",
    "unit": "Pack 5.5 kg cortes nobles",
    "weight": "5.5 kg",
    "origin": "Chile",
    "rating": 4.9,
    "reviewCount": 39,
    "image": "productos/WhatsApp Image 2026-11-18 at 10.42.08 (4).jpeg",
    "shortDescription": "Todo por $54.990. Incluye 1 kg Molida especial, 1/2 kg Carne picada, 1/2 kg Carne para mechar, 1 kg Lomo liso bistec, 1.5 kg Pechuga deshuesada y 1 kg Truto entero.",
    "description": "Excelente balance entre carnes rojas y blancas de primera calidad. Variedad para guisar, asar a la plancha o preparar al horno con rendimiento superior.",
    "storage": "Refrigerado 0°C a 4°C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 54990,
        "label": "Precio normal"
      },
      {
        "minQty": 3,
        "price": 51990,
        "label": "3+ combos"
      }
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "carnes",
      "combo familiar 2.0",
      "lomo liso",
      "mechar",
      "pechuga"
    ],
    "categories": [
      "carnes"
    ]
  },
  {
    "id": "prod-combo-parrillero-clasico",
    "slug": "combo-parrillero-clasico-4-5kg",
    "name": "Combo Parrillero Clásico Fin de Semana (4.5 kg)",
    "brand": "Valle Lindo Carnes",
    "sku": "CAR-COMBO-PARR-45K",
    "category": "carnes",
    "categoryName": "Carnes",
    "subCategory": "Combos Parrilleros",
    "price": 39990,
    "originalPrice": 46990,
    "discountPercent": 15,
    "stock": 42,
    "stockStatus": "in_stock",
    "unit": "Pack 4.5 kg para asado",
    "weight": "4.5 kg",
    "origin": "Chile",
    "rating": 4.8,
    "reviewCount": 41,
    "image": "productos/WhatsApp Image 2026-11-18 at 10.42.08 (5).jpeg",
    "shortDescription": "Todo por $39.990. Incluye 1.5 kg Lomo liso, 1 kg Chuleta parrillera de cerdo, 1 kg Truto entero y 1 kg Chorizo artesanal de la casa.",
    "description": "El asado perfecto en un solo paquete. Cortes seleccionados listos para la parrilla con sabor criollo tradicional.",
    "storage": "Refrigerado 0°C a 4°C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 39990,
        "label": "Precio normal"
      },
      {
        "minQty": 3,
        "price": 37990,
        "label": "3+ combos"
      }
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "carnes",
      "combo parrillero",
      "lomo liso",
      "chuleta",
      "chorizo"
    ],
    "categories": [
      "carnes"
    ]
  },
  {
    "id": "prod-combo-kilate-completo",
    "slug": "combo-kilate-completo-5kg",
    "name": "Combo Kilate Completo Multicortes (5 kg)",
    "brand": "Valle Lindo Carnes",
    "sku": "CAR-COMBO-KIL-5K",
    "category": "carnes",
    "categoryName": "Carnes",
    "subCategory": "Combos Surtidos",
    "price": 52990,
    "originalPrice": 59990,
    "discountPercent": 12,
    "stock": 35,
    "stockStatus": "in_stock",
    "unit": "Pack 5 kg surtido al vacío",
    "weight": "5 kg",
    "origin": "Chile",
    "rating": 4.9,
    "reviewCount": 58,
    "image": "productos/WhatsApp Image 2026-11-18 at 10.42.08.jpeg",
    "shortDescription": "Todo por $52.990. Incluye 1 kg Bistec (Lomo Liso o Asiento), 1 kg Carne para mechar, 1 kg Carne molida especial, 1 kg Pechuga deshuesada y 1 kg Bistec de pulpa de cerdo.",
    "description": "5 kilos de carne de primera calidad. Todo lo necesario para disfrutar en familia o abastecer el menú semanal con terneza y rendimiento garantizados.",
    "storage": "Refrigerado 0°C a 4°C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 52990,
        "label": "Precio normal"
      },
      {
        "minQty": 3,
        "price": 49990,
        "label": "3+ combos mayorista"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "carnes",
      "combo kilate",
      "bistec",
      "asiento",
      "pulpa de cerdo"
    ],
    "categories": [
      "carnes"
    ]
  },
  {
    "id": "prod-chuleta-ahumada-premium",
    "slug": "chuleta-ahumada-premium-cerdo",
    "name": "Chuleta Ahumada Premium de Cerdo Seleccionada (Por Kilo)",
    "brand": "Valle Lindo Ahumados",
    "sku": "CAR-CHUL-AHUM-KG",
    "category": "carnes",
    "categoryName": "Carnes",
    "subCategory": "Ahumados",
    "price": 5990,
    "originalPrice": 6990,
    "discountPercent": 14,
    "stock": 120,
    "stockStatus": "in_stock",
    "unit": "Kilo (Con Hueso $5.990 / Sin Hueso $6.390)",
    "weight": "1 kg",
    "origin": "Chile",
    "rating": 4.9,
    "reviewCount": 73,
    "image": "productos/WhatsApp Image 2026-11-19 at 09.16.39.jpeg",
    "shortDescription": "Ahumado natural a leña. Con hueso $5.990 el kilo | Sin hueso $6.390 el kilo. 100% carne de cerdo seleccionada con sabor único que realza cada momento.",
    "description": "Chuletas de cerdo seleccionadas ahumadas lentamente al calor de maderas nobles. Jugosas, tiernas y con el punto justo de sal, ideales para asar, hornear o sellar a la plancha.",
    "storage": "Mantener refrigerado entre 2°C y 6°C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 5990,
        "label": "Con Hueso ($5.990/kg)"
      },
      {
        "minQty": 10,
        "price": 5690,
        "label": "10+ kg Con Hueso ($5.690/kg)"
      },
      {
        "minQty": 1,
        "price": 6390,
        "label": "Sin Hueso ($6.390/kg)"
      },
      {
        "minQty": 10,
        "price": 5990,
        "label": "10+ kg Sin Hueso ($5.990/kg)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "isOffer": false,
    "tags": [
      "carnes",
      "chuleta ahumada",
      "cerdo",
      "ahumados",
      "parrilla"
    ],
    "categories": [
      "carnes"
    ]
  },
  {
    "id": "prod-tocino-ahumado-laminado",
    "slug": "tocino-ahumado-laminado-premium",
    "name": "Tocino Ahumado Laminado Selección Premium (Por Kilo)",
    "brand": "Santa Bárbara / Valle Lindo",
    "sku": "CAR-TOC-LAM-KG",
    "category": "carnes",
    "categoryName": "Carnes",
    "subCategory": "Ahumados",
    "price": 8990,
    "originalPrice": 9990,
    "discountPercent": 10,
    "stock": 80,
    "stockStatus": "in_stock",
    "unit": "Kilo laminado al vacío",
    "weight": "1 kg",
    "origin": "Chile / Venezuela",
    "rating": 5,
    "reviewCount": 65,
    "image": "productos/WhatsApp Image 2026-11-19 at 09.17.15.jpeg",
    "shortDescription": "Ahumado lentamente para un sabor único e irresistible. $8.990 el kilo. 100% carne de cerdo premium seleccionada.",
    "description": "Tocino de panceta curada y ahumada con maderas seleccionadas. Láminas homogéneas de dorado crujiente y aroma inconfundible, indispensables en hamburguesas, desayunos y platos gourmet.",
    "storage": "Mantener refrigerado entre 2°C y 5°C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 8990,
        "label": "1 a 4 kg ($8.990)"
      },
      {
        "minQty": 5,
        "price": 8490,
        "label": "5+ kg ($8.490)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "carnes",
      "tocino ahumado",
      "panceta",
      "bacon",
      "ahumados"
    ],
    "categories": [
      "carnes"
    ]
  },
  {
    "id": "prod-tocino-ahumado-tipo-molde-kg",
    "slug": "tocino-ahumado-tipo-molde-barra",
    "name": "Tocino Ahumado Tipo Molde en Bloque / Barra (Por Kilo)",
    "brand": "Santa Bárbara R&E",
    "sku": "CAR-TOC-MOLDE-KG",
    "category": "carnes",
    "categoryName": "Carnes",
    "subCategory": "Ahumados",
    "price": 6990,
    "originalPrice": 7990,
    "discountPercent": 13,
    "stock": 95,
    "stockStatus": "in_stock",
    "unit": "Bloque / Kilo ($6.990 el kilo)",
    "weight": "1 kg",
    "origin": "Chile / Venezuela",
    "rating": 4.9,
    "reviewCount": 42,
    "image": "productos/WhatsApp Image 2026-11-19 at 09.18.28.jpeg",
    "shortDescription": "Precio por kilo $6.990 | A partir de 20 kilos $6.390 el kilo. Ahumado natural lentamente para un sabor único y rendimiento profesional.",
    "description": "Tocino tipo molde con alto rendimiento en máquina rebanadora o para corte en cubos. Perfecto para restaurantes, locales de comida rápida y cecinas.",
    "storage": "Mantener refrigerado entre 2°C y 6°C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 6990,
        "label": "1 a 19 kg ($6.990/kg)"
      },
      {
        "minQty": 20,
        "price": 6390,
        "label": "Desde 20 kg ($6.390/kg)"
      }
    ],
    "isFeatured": false,
    "isBestSeller": true,
    "isOffer": true,
    "tags": [
      "pizzeria",
      "ahumado",
      "tipo molde",
      "pizza",
      "tocino",
      "carnes",
      "tocino pizza",
      "mayorista"
    ],
    "categories": [
      "carnes"
    ]
  },
  {
    "id": "prod-combos-familia-personalizado",
    "slug": "pack-combos-familia-carnes-seleccionadas",
    "name": "Pack Selección Carnes Familiares & Asesoría a Medida",
    "brand": "Valle Lindo Especial",
    "sku": "CAR-PACK-CUSTOM",
    "category": "carnes",
    "categoryName": "Carnes",
    "subCategory": "Combos Especiales",
    "price": 45990,
    "originalPrice": 52990,
    "discountPercent": 13,
    "stock": 25,
    "stockStatus": "in_stock",
    "unit": "Pack personalizado según requerimiento",
    "weight": "4 a 6 kg",
    "origin": "Chile",
    "rating": 5,
    "reviewCount": 33,
    "image": "productos/WhatsApp Image 2026-11-19 at 09.22.26.jpeg",
    "shortDescription": "Prácticos, completos y económicos. Combos de carne pensados para tu familia con calidad premium y compras por volumen garantizadas.",
    "description": "Arma el combo a la medida de tu hogar o negocio con nuestros maestros carniceros. Cotiza vacuno, cerdo y ave con el mejor precio por kilo y despacho a domicilio.",
    "storage": "Refrigerado 0°C a 4°C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 45990,
        "label": "Pack estándar sugerido"
      },
      {
        "minQty": 5,
        "price": 42990,
        "label": "5+ packs a medida"
      }
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "carnes",
      "combos de carne",
      "familia",
      "ahorro",
      "personalizado"
    ],
    "categories": [
      "carnes"
    ]
  }
];
export const PRODUCTS: Product[] = PRODUCTS_DATA;

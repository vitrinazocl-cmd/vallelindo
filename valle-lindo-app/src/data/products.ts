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
    "description": "Llanero, Madurado, Mano, Guayanés, Mantecoso, Natillas, Sueros, Mantequilla y Tequeños"
  },
  {
    "id": "pizzeria",
    "name": "Productos para Pizzería",
    "icon": "🍕",
    "description": "Mozzarella Barra y Granulado, Fondi, Pepperoni PF, Salame, Tocinos, Salsas Pomarola y Orégano"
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
    "price": 7990,
    "originalPrice": 8990,
    "discountPercent": 11,
    "stock": 100,
    "stockStatus": "in_stock",
    "unit": "Barra sellada (~5 kg | Precio por Kilo)",
    "weight": "5 kilos aproximadamente",
    "origin": "Chile / Estilo Venezolano",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-llanero-santa-barbara-barra-5kg.jpg",
    "shortDescription": "Precio por kilo: $7.990/kg | Barra completa (~5 kg): $39.950 aprox. Desde 20 kg $7.690/kg | Desde 60 kg $7.390/kg. Queso llanero estilo venezolano elaborado con leche de vaca pasteurizada.",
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
        "price": 7990,
        "label": "1 a 19 kg ($7.990/kg)"
      },
      {
        "minQty": 20,
        "price": 7690,
        "label": "20 a 59 kg ($7.690/kg)"
      },
      {
        "minQty": 60,
        "price": 7390,
        "label": "Desde 60 kg ($7.390/kg)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "isOffer": true,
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
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 5,
    "pieceWeight": "~5 kg",
    "piecePrice": 39950,
    "pieceLabel": "Pieza completa (~5 kg): $39.950"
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
    "price": 7990,
    "originalPrice": 8990,
    "discountPercent": 11,
    "stock": 100,
    "stockStatus": "in_stock",
    "unit": "Pieza redonda envasada al vacío (1 kg aprox.)",
    "weight": "1 kilo aproximadamente",
    "origin": "Chile / Estilo Venezolano",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-llanero-santa-barbara-redondo-1kg.jpg",
    "shortDescription": "Precio pieza 1 kg sellada: $7.990 | Desde 2 cajas: $7.590/kg. Queso blanco estilo venezolano de textura firme, en pieza redonda envasada al vacío (~1 kg).",
    "description": "Queso blanco de estilo venezolano, de textura firme. Rállalo sobre cachapas o arepas, córtalo en láminas para rellenarlas o sírvelo en trozos con tus desayunos.",
    "ingredients": "Leche de vaca pasteurizada. Alérgenos: contiene leche.",
    "storage": "Mantener refrigerado.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 7990,
        "label": "1 caja ($7.990/kg)"
      },
      {
        "minQty": 2,
        "price": 7590,
        "label": "2+ cajas ($7.590/kg)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": true,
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
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 1,
    "pieceWeight": "Pieza 1 kg",
    "piecePrice": 7990,
    "pieceLabel": "Pieza completa (1 kg): $7.990"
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
    "price": 8490,
    "originalPrice": 9490,
    "discountPercent": 11,
    "stock": 100,
    "stockStatus": "in_stock",
    "unit": "Pieza sellada (~5 kg | Precio por Kilo)",
    "weight": "5 kilos aproximadamente",
    "origin": "Artesanal / 100% Leche Natural",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-madurado-santa-barbara-2026.jpg",
    "shortDescription": "Precio por kilo: $8.490/kg | Pieza completa (~5 kg aprox.): $42.450 aprox. | 10+ kg: $7.990/kg. Queso madurado artesanal Santa Bárbara R&E (>30 días), 100% leche natural, libre de gluten.",
    "description": "Queso maduro artesanal Santa Bárbara R&E con más de 30 días de maduración, elaborado con leche de vaca natural pasteurizada, cuajo, cloruro de calcio y cultivos lácteos. La pieza entera pesa 5 kilos aproximadamente. Producto libre de gluten y alto en sodio.",
    "ingredients": "Leche de vaca natural pasteurizada, cuajo, cloruro de calcio, cultivos lácteos. Producto artesanal libre de gluten. Alto en sodio. Alérgenos: contiene leche.",
    "storage": "Mantener refrigerado entre 1 °C y 6 °C. Una vez abierto, conservar en refrigeración y consumir en un máximo de 7 días.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 8490,
        "label": "1 a 9 kg ($8.490)"
      },
      {
        "minQty": 10,
        "price": 7990,
        "label": "10+ kg mayorista"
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
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 5,
    "pieceWeight": "~5 kg",
    "piecePrice": 42450,
    "pieceLabel": "Pieza completa (~5 kg): $42.450"
  },
  {
    "id": "prod-queso-mano-santa-barbara-descremado",
    "slug": "queso-de-mano-santa-barbara-leche-parcialmente-descremada",
    "name": "Queso de Mano Arepero Santa Bárbara R&E | Envase 500 g",
    "brand": "Santa Bárbara R&E",
    "sku": "QUE-MANO-SB-PD",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Queso de Mano",
    "price": 7590,
    "originalPrice": 8590,
    "discountPercent": 12,
    "stock": 100,
    "stockStatus": "in_stock",
    "unit": "Envase 500 g",
    "weight": "500 g",
    "origin": "Venezuela",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-mano-santa-barbara-descremado-2026.jpg",
    "shortDescription": "Formato Arepero en envase de 500 g | Precio por kilo: $7.590/kg | 10+ kg: $7.190/kg. Queso de Mano venezolano Santa Bárbara R&E elaborado con leche pasteurizada parcialmente descremada, libre de gluten.",
    "description": "Queso de Mano Arepero de origen venezolano marca Santa Bárbara R&E, presentación en envase de 500 g. Elaborado con leche de vaca natural pasteurizada parcialmente descremada. Producto libre de gluten y alto en sodio, ideal para rellenar arepas.",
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
        "price": 7590,
        "label": "1 a 9 kg ($7.590)"
      },
      {
        "minQty": 10,
        "price": 7190,
        "label": "10+ kg mayorista"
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
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 0.5,
    "pieceWeight": "Envase 500 g",
    "piecePrice": 3795,
    "pieceLabel": "Envase 500 g: $3.795"
  },
  {
    "id": "prod-queso-mano-santa-barbara-entero",
    "slug": "queso-de-mano-santa-barbara-leche-natural-pasteurizada",
    "name": "Queso de Mano Cachapero Santa Bárbara R&E | Formato 1 kg",
    "brand": "Santa Bárbara R&E",
    "sku": "QUE-MANO-SB-ENT",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Queso de Mano",
    "price": 7590,
    "originalPrice": 8590,
    "discountPercent": 12,
    "stock": 100,
    "stockStatus": "in_stock",
    "unit": "Formato 1 kg",
    "weight": "1 kg",
    "origin": "Venezuela",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-mano-santa-barbara-entero-2026.jpg",
    "shortDescription": "Formato Cachapero de 1 kg | Precio por kilo: $7.590/kg | 10+ kg: $7.190/kg. Queso de Mano venezolano Santa Bárbara R&E elaborado con leche de vaca natural pasteurizada, libre de gluten.",
    "description": "Queso de Mano Cachapero de origen venezolano marca Santa Bárbara R&E, presentación de 1 kg. Elaborado con leche de vaca natural pasteurizada, sal, cuajo, cloruro de calcio y fermentos lácticos. Producto libre de gluten y alto en sodio, ideal para cachapas.",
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
        "price": 7590,
        "label": "1 a 9 kg ($7.590)"
      },
      {
        "minQty": 10,
        "price": 7190,
        "label": "10+ kg mayorista"
      }
    ],
    "isFeatured": true,
    "isBestSeller": true,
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
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 1,
    "pieceWeight": "Rueda 1 kg",
    "piecePrice": 7590,
    "pieceLabel": "Pieza / Rueda (1 kg): $7.590"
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
    "price": 7590,
    "originalPrice": 8590,
    "discountPercent": 12,
    "stock": 100,
    "stockStatus": "in_stock",
    "unit": "Por Kilo",
    "weight": "1 kg",
    "origin": "Chile",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-guayanes-santa-barbara-2026.jpg",
    "shortDescription": "Precio por kilo / formato 1 kg: $7.590 | 10+ kg: $7.190/kg. Queso Guayanés artesanal Santa Bárbara R&E, producto chileno libre de lactosa y alto en sodio.",
    "description": "Queso Guayanés artesanal de quesos lácteos naturales Santa Bárbara R&E. Producto chileno libre de lactosa, ideal para acompañar cachapas y arepas.",
    "ingredients": "Queso lácteo natural artesanal. Libre de lactosa. Alto en sodio.",
    "storage": "Mantener refrigerado entre 2 °C y 6 °C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 7590,
        "label": "1 a 9 kg ($7.590)"
      },
      {
        "minQty": 10,
        "price": 7190,
        "label": "10+ kg ($7.190)"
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
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 1,
    "pieceWeight": "Formato 1 kg",
    "piecePrice": 7590,
    "pieceLabel": "Pieza cuña (1 kg): $7.590"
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
    "price": 6790,
    "originalPrice": 7590,
    "discountPercent": 11,
    "stock": 150,
    "stockStatus": "in_stock",
    "unit": "Kilo (Caja 20 kg aprox)",
    "weight": "Por Kilo",
    "origin": "Argentina",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-mozzarella-pampa-cheese-2026.jpg",
    "shortDescription": "Precio por kilo: $6.790/kg | Pieza en barra (~5 kg): $33.950 aprox. | Desde 60 kg: $6.490/kg. Queso Mozzarella Pampa Cheese industria argentina para venta al peso.",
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
        "price": 6790,
        "label": "Caja 20 kg ($6.790/kg)"
      },
      {
        "minQty": 60,
        "price": 6490,
        "label": "Desde 60 kg ($6.490/kg)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "isOffer": true,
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
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 5,
    "pieceWeight": "~5 kg",
    "piecePrice": 33950,
    "pieceLabel": "Pieza completa (~5 kg): $33.950"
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
    "price": 5490,
    "originalPrice": 6290,
    "discountPercent": 13,
    "stock": 120,
    "stockStatus": "in_stock",
    "unit": "Kilo (Barra aprox 3,2 kg)",
    "weight": "3,2 kg aprox.",
    "origin": "Lituania",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-sucedaneo-gauda-lago-gaive-2026.jpg",
    "shortDescription": "Precio por kilo: $5.490/kg | Barra completa (~3,2 kg): $17.568 aprox. | 20+ kg: $5.190/kg. Producto lácteo europeo sabor Gauda Lago Gaive (Elvicia), origen Lituania.",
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
        "price": 5490,
        "label": "Por Kilo ($5.490)"
      },
      {
        "minQty": 20,
        "price": 5190,
        "label": "20+ kg ($5.190)"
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
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 3.2,
    "pieceWeight": "~3,2 kg",
    "piecePrice": 17568,
    "pieceLabel": "Pieza completa (~3,2 kg): $17.568"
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
    "price": 8790,
    "originalPrice": 9690,
    "discountPercent": 9,
    "stock": 120,
    "stockStatus": "in_stock",
    "unit": "Kilo (Caja 20 kg aprox)",
    "weight": "Por Kilo",
    "origin": "Chile - Valdivia",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-mantecoso-el-orgullo-de-valdivia-2026.jpg",
    "shortDescription": "Precio por kilo: $8.790/kg | Pieza en barra (~5 kg): $43.950 aprox. | Desde 60 kg: $8.290/kg. Queso Mantecoso El Orgullo de Valdivia con leche bovina, libre de gluten.",
    "description": "Queso Mantecoso El Orgullo de Valdivia, elaborado con leche bovina, de sabor suave y certificado libre de gluten. Ideal para empanadas, sándwiches y cocina diaria.",
    "ingredients": "Leche bovina. Producto libre de gluten. Alérgenos: contiene leche.",
    "storage": "Mantener refrigerado entre 2 °C y 6 °C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 8790,
        "label": "Caja 20 kg ($8.790/kg)"
      },
      {
        "minQty": 60,
        "price": 8290,
        "label": "Desde 60 kg ($8.290/kg)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": true,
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
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 5,
    "pieceWeight": "~5 kg",
    "piecePrice": 43950,
    "pieceLabel": "Pieza completa (~5 kg): $43.950"
  },
  {
    "id": "prod-natilla-santa-barbara-250g",
    "slug": "natilla-santa-barbara-250g",
    "name": "Natilla Santa Bárbara | 250 g",
    "brand": "Santa Bárbara R&E",
    "sku": "LAC-NAT-SB-250",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Lácteos",
    "price": 1990,
    "originalPrice": 1990,
    "stock": 150,
    "stockStatus": "in_stock",
    "unit": "Pote 250 g",
    "weight": "250 g",
    "origin": "Chile / Estilo Venezolano",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/natilla-santa-barbara-250g-2026.jpg",
    "shortDescription": "Precio por unidad: $1.990 (pote 250 g). Natilla de textura cremosa para untar en pan, arepas o tostadas, práctica para acompañar el desayuno o la once.",
    "description": "Natilla de textura cremosa para untar en pan, arepas o tostadas. El pote de 250 g es práctico para acompañar el desayuno o la once.",
    "ingredients": "Crema de leche pasteurizada, sal y cultivos lácticos seleccionados. Alérgenos: contiene leche.",
    "storage": "Mantener refrigerado entre 2 °C y 6 °C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 1990,
        "label": "Por unidad ($1.990)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "quesos",
      "lacteos",
      "natilla",
      "santa barbara",
      "250g",
      "arepas",
      "desayuno",
      "once"
    ],
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-natilla-santa-barbara-500g",
    "slug": "natilla-santa-barbara-500g",
    "name": "Natilla Santa Bárbara | 500 g",
    "brand": "Santa Bárbara R&E",
    "sku": "LAC-NAT-SB-500",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Lácteos",
    "price": 3190,
    "originalPrice": 3190,
    "stock": 140,
    "stockStatus": "in_stock",
    "unit": "Pote 500 g",
    "weight": "500 g",
    "origin": "Chile / Estilo Venezolano",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/natilla-santa-barbara-500g-2026.jpg",
    "shortDescription": "Precio por unidad: $3.190 (pote 500 g). Natilla cremosa en formato de 500 g para compartir con arepas recién hechas, cachapas o pan tostado.",
    "description": "Natilla cremosa en formato de 500 g para compartir. Sírvela con arepas recién hechas, cachapas o pan tostado.",
    "ingredients": "Producto lácteo cremoso elaborado con leche y crema pasteurizada. Alérgenos: contiene leche.",
    "storage": "Mantener refrigerado entre 2 °C y 6 °C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 3190,
        "label": "Por unidad ($3.190)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "quesos",
      "lacteos",
      "natilla",
      "santa barbara",
      "500g",
      "arepas",
      "cachapas",
      "pan tostado"
    ],
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-suero-cremoso-santa-barbara",
    "slug": "suero-cremoso-santa-barbara-500ml",
    "name": "Suero Cremoso Santa Bárbara | 500 ml",
    "brand": "Santa Bárbara R&E",
    "sku": "LAC-SUE-CREM-500",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Sueros",
    "price": 2190,
    "originalPrice": 2190,
    "stock": 160,
    "stockStatus": "in_stock",
    "unit": "Botella 500 ml",
    "weight": "500 ml",
    "origin": "Chile / Estilo Venezolano",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/suero-cremoso-santa-barbara-2026.jpg",
    "shortDescription": "Precio por unidad: $2.190 (500 ml). Suero de estilo venezolano y textura cremosa para servir con arepas, cachapas, empanadas o como dip para tequeños.",
    "description": "Suero de estilo venezolano y textura cremosa. Sírvelo con arepas, cachapas o empanadas, o úsalo como dip para tequeños.",
    "ingredients": "Crema de leche pasteurizada, leche, estabilizantes (almidón y goma xantana), sal, cuajo y cultivos lácticos. Alérgenos: contiene leche.",
    "storage": "Conservar refrigerado entre 2 °C y 6 °C.",
    "nutrition": {
      "calories": "11,0 kcal (porción 15g)",
      "protein": "0,2 g",
      "fat": "0,9 g",
      "sodium": "56,0 mg"
    },
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 2190,
        "label": "Por unidad ($2.190)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "isOffer": false,
    "tags": [
      "quesos",
      "lacteos",
      "suero",
      "suero cremoso",
      "santa barbara",
      "500ml",
      "arepas",
      "cachapas",
      "empanadas",
      "tequenos"
    ],
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-suero-picante-santa-barbara",
    "slug": "suero-picante-santa-barbara-500ml",
    "name": "Suero Picante Santa Bárbara | 500 ml",
    "brand": "Santa Bárbara R&E",
    "sku": "LAC-SUE-PIC-500",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Sueros",
    "price": 2390,
    "originalPrice": 2390,
    "stock": 150,
    "stockStatus": "in_stock",
    "unit": "Botella 500 ml",
    "weight": "500 ml",
    "origin": "Chile / Estilo Venezolano",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/suero-picante-santa-barbara-2026.jpg",
    "shortDescription": "Precio por unidad: $2.390 (500 ml). Suero cremoso con un toque picante, ideal para acompañar empanadas, tequeños y arepas calientes.",
    "description": "Suero cremoso con un toque picante, ideal para acompañar empanadas, tequeños y arepas calientes.",
    "ingredients": "Crema de leche pasteurizada, ají picante, especias, sal y cultivos lácticos. Alérgenos: contiene leche.",
    "storage": "Conservar refrigerado entre 2 °C y 6 °C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 2390,
        "label": "Por unidad ($2.390)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "quesos",
      "lacteos",
      "suero",
      "suero picante",
      "santa barbara",
      "500ml",
      "empanadas",
      "tequenos",
      "arepas"
    ],
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-mantequilla-con-sal-santa-barbara-250g",
    "slug": "mantequilla-con-sal-santa-barbara-250g",
    "name": "Mantequilla con Sal Santa Bárbara | 250 g",
    "brand": "Santa Bárbara R&E",
    "sku": "LAC-MANT-SB-250",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Lácteos",
    "price": 2490,
    "originalPrice": 2490,
    "stock": 150,
    "stockStatus": "in_stock",
    "unit": "Bloque 250 g",
    "weight": "250 g",
    "origin": "Chile / Leche Natural",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/mantequilla-con-sal-santa-barbara-250g-2026.jpg",
    "shortDescription": "Precio por unidad: $2.490 (bloque 250 g). Mantequilla con sal para untar en pan caliente o arepas, dorar verduras o darle sabor a un puré.",
    "description": "Mantequilla con sal para untar en pan caliente o arepas, dorar verduras o darle sabor a un puré. Cada bloque contiene 250 g.",
    "ingredients": "Crema de leche natural pasteurizada y sal. Alérgenos: contiene leche.",
    "storage": "Mantener refrigerado entre 2 °C y 6 °C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 2490,
        "label": "Por unidad ($2.490)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "quesos",
      "lacteos",
      "mantequilla",
      "con sal",
      "santa barbara",
      "250g",
      "arepas",
      "pan"
    ],
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-tequenos-santa-barbara-20u",
    "slug": "tequenos-santa-barbara-20-unidades",
    "name": "Tequeños Santa Bárbara | 20 unidades",
    "brand": "Santa Bárbara R&E",
    "sku": "QUE-TEQ-SB-20U",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Tequeños",
    "price": 6890,
    "originalPrice": 6890,
    "stock": 130,
    "stockStatus": "in_stock",
    "unit": "Paquete 20 unidades",
    "weight": "20 unidades",
    "origin": "Chile / Estilo Venezolano",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/tequenos-santa-barbara-20u-2026.jpg",
    "shortDescription": "Precio por paquete: $6.890 (20 unidades). Palitos de masa rellenos de queso blanco, perfectos para el picoteo.",
    "description": "Palitos de masa rellenos de queso blanco, perfectos para el picoteo. Cocínalos según las indicaciones del envase y sírvelos calientes con tus salsas favoritas.",
    "ingredients": "Harina de trigo, agua, queso blanco, margarina vegetal, huevos, leche entera, azúcar y sal. Alérgenos: contiene trigo (gluten), leche y huevo.",
    "storage": "Conservar según indicaciones del envase; consumir cocido.",
    "nutrition": {
      "calories": "348 kcal",
      "protein": "10 g",
      "fat": "16 g",
      "sodium": "935 mg"
    },
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 6890,
        "label": "Por paquete ($6.890)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "isOffer": false,
    "tags": [
      "quesos",
      "tequenos",
      "santa barbara",
      "20 unidades",
      "queso blanco",
      "picoteo",
      "pasapalos"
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
    "price": 6690,
    "originalPrice": 7490,
    "discountPercent": 11,
    "stock": 140,
    "stockStatus": "in_stock",
    "unit": "Kilo (Bolsa de 2 kg a $13.380)",
    "weight": "2 kg",
    "origin": "Consultar envase",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-granulado-2kg-2026.jpg",
    "shortDescription": "Precio por kilo: $6.690/kg | Bolsa completa 2 kg: $13.380 | Caja 20 kg: $5.990/kg | 80+ kg: $5.690/kg. Queso granulado suelto en bolsa sellada de 2 kilos.",
    "description": "Queso granulado en presentación bolsa de 2 kilos. Formato cómodo para dosificar directamente sobre masas de pizza, lasañas y gratinados.",
    "storage": "Mantener refrigerado.",
    "wholesaleTiers": [
      {
        "minQty": 2,
        "price": 6690,
        "label": "Bolsa 2 kg ($6.690/kg)"
      },
      {
        "minQty": 20,
        "price": 5990,
        "label": "Caja 20 kg (10 bolsas a $5.990/kg)"
      },
      {
        "minQty": 80,
        "price": 5690,
        "label": "Desde 4 cajas / 80 kg ($5.690/kg)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "isOffer": true,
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
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 2,
    "pieceWeight": "Bolsa 2 kg",
    "piecePrice": 13380,
    "pieceLabel": "Bolsa completa (2 kg): $13.380"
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
    "price": 7990,
    "originalPrice": 8890,
    "discountPercent": 10,
    "stock": 150,
    "stockStatus": "in_stock",
    "unit": "Bolsa Cont. Neto 1 kg ($7.990)",
    "weight": "1 kg",
    "origin": "Elaborado con leche natural procedente de Argentina",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-mozzarella-granulado-fondi-1kg-2026.jpg",
    "shortDescription": "Bolsa sellada 1 kg: $7.990 | Desde 4 kg: $7.790/kg. Queso Mozzarella Granulado Fondi Industrial (Quesos Don Jaime), elaborado con leche natural de Argentina.",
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
        "price": 7990,
        "label": "1 Kilo ($7.990)"
      },
      {
        "minQty": 4,
        "price": 7790,
        "label": "Desde 4 kg ($7.790/kg)"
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
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 1,
    "pieceWeight": "Bolsa 1 kg",
    "piecePrice": 7990,
    "pieceLabel": "Bolsa completa (1 kg): $7.990"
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
    "price": 7790,
    "originalPrice": 8890,
    "discountPercent": 12,
    "stock": 140,
    "stockStatus": "in_stock",
    "unit": "Kilo (Bolsa Peso Neto 4 kg a $31.160)",
    "weight": "4 kg",
    "origin": "Fondi",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-mozzarella-granulado-fondi-4kg-2026.jpg",
    "shortDescription": "Precio por kilo: $7.790/kg | Bolsa completa 4 kg: $31.160. Queso Mozzarella Granulado Fondi en formato gastronómico peso neto 4 kg.",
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
        "price": 7790,
        "label": "Por Kilo / Bolsa 4 kg ($7.790/kg | $31.160 total)"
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
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 4,
    "pieceWeight": "Bolsa 4 kg",
    "piecePrice": 31160,
    "pieceLabel": "Bolsa completa (4 kg): $31.160"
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
    "price": 3990,
    "originalPrice": 4690,
    "discountPercent": 15,
    "stock": 120,
    "stockStatus": "in_stock",
    "unit": "Bolsa 500 gramos",
    "weight": "500 g",
    "origin": "Seleccionado",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/oregano-500g-2026.jpg",
    "shortDescription": "Presentación 500 gramos: $3.990 | Desde 5 bolsas: $3.690 c/u. Orégano seleccionado en bolsa sellada de 500 g para pizzas, salsas y preparaciones.",
    "description": "Orégano en bolsa de 500 g, formato práctico para pizzerías y cocinas en la preparación de pizzas, salsas de tomate y masas.",
    "storage": "Almacenar en lugar fresco, seco y oscuro, bien cerrado.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 3990,
        "label": "1 a 4 bolsas ($3.990 c/u)"
      },
      {
        "minQty": 5,
        "price": 3690,
        "label": "Desde 5 bolsas ($3.690 c/u)"
      }
    ],
    "isFeatured": true,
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
    "price": 6990,
    "originalPrice": 7990,
    "discountPercent": 13,
    "stock": 150,
    "stockStatus": "in_stock",
    "unit": "Bolsa 1 Kilo Mayorista",
    "weight": "1 kg",
    "origin": "Seleccionado",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/oregano-1kg-2026.jpg",
    "shortDescription": "Presentación Mayorista 1 Kilo: $6.990 | Desde 5 kg: $6.490 c/u. Orégano seleccionado en bolsa de 1 kg para pizzerías y cocinas de alto consumo.",
    "description": "Orégano en bolsa mayorista de 1 kg pensado para pizzerías, panaderías y locales gastronómicos.",
    "storage": "Almacenar en lugar fresco, seco y oscuro, bien cerrado.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 6990,
        "label": "1 a 4 kg ($6.990 c/u)"
      },
      {
        "minQty": 5,
        "price": 6490,
        "label": "Desde 5 kg ($6.490 c/u)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": true,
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
    "price": 2990,
    "originalPrice": 3490,
    "discountPercent": 14,
    "stock": 150,
    "stockStatus": "in_stock",
    "unit": "Bolsa 1 kg sellada",
    "weight": "1 kg",
    "origin": "Chile / Carozzi",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/pomarola-salsa-pizza-1kg-2026.jpg",
    "shortDescription": "Formato 1 Kilo: $2.990 | Desde 5 bolsas: $2.790 c/u. Salsa lista para usar como base de pizza. Bolsa de 1 kg, práctica para preparar tandas pequeñas.",
    "description": "Salsa lista para usar como base de pizza. Extiéndela sobre la masa antes de añadir el queso y los demás ingredientes. Bolsa de 1 kg, práctica para preparar tandas pequeñas.",
    "storage": "Conservar en lugar fresco y seco; una vez abierto, mantener refrigerado.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 2990,
        "label": "1 a 4 bolsas ($2.990 c/u)"
      },
      {
        "minQty": 5,
        "price": 2790,
        "label": "Desde 5 bolsas ($2.790 c/u)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": true,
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
    "price": 6690,
    "originalPrice": 7490,
    "discountPercent": 11,
    "stock": 150,
    "stockStatus": "in_stock",
    "unit": "Bolsa 3 kg gastronómica",
    "weight": "3 kg",
    "origin": "Chile / Carozzi",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/pomarola-salsa-pizza-3kg-2026.jpg",
    "shortDescription": "Presentación Mayorista 3 Kilos: $6.690 ($2.230 el kilo) | Desde 5 bolsas: $6.290 c/u. Salsa lista para usar para pizzerías y cocinas.",
    "description": "Salsa lista para usar, en formato de 3 kg para pizzerías y cocinas que preparan varias tandas. Aplícala directamente sobre la masa y agrega tus ingredientes antes de hornear.",
    "storage": "Conservar en lugar fresco y seco; una vez abierto, mantener refrigerado.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 6690,
        "label": "1 a 4 bolsas ($6.690 c/u)"
      },
      {
        "minQty": 5,
        "price": 6290,
        "label": "Desde 5 bolsas ($6.290 c/u)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": true,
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
    ],
    "pricePerUnitLabel": "/ 3 kg ($2.230/kg)"
  },
  {
    "id": "prod-pepperoni-pf-850g",
    "slug": "pepperoni-pf-850g",
    "name": "Pepperoni PF | 850 g",
    "brand": "PF Alimentos",
    "sku": "PIZ-PEPP-PF-850",
    "category": "pizzeria",
    "categoryName": "Productos para Pizzería",
    "subCategory": "Fiambres Pizza",
    "price": 9990,
    "originalPrice": 9990,
    "stock": 120,
    "stockStatus": "in_stock",
    "unit": "Paquete 850 g",
    "weight": "850 g",
    "origin": "Chile / PF Alimentos",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/pepperoni-pf-850g-2026.jpg",
    "shortDescription": "Precio (IVA incluido): $9.990 el paquete (850 g). Pepperoni de sabor especiado, cortado en rodajas y listo para repartir sobre pizzas y calzones.",
    "description": "Pepperoni de sabor especiado, cortado en rodajas y listo para repartir sobre pizzas y calzones. El paquete de 850 g es práctico para preparar varias tandas.",
    "ingredients": "Carne de cerdo, agua, sal, especias, azúcar, dextrosa, ajo, extracto de levadura, conservante (nitrito de sodio), antioxidante (eritorbato de sodio), colorante (extracto de pimentón). Libre de gluten. Puede contener trazas de soya, leche, huevo y gluten.",
    "storage": "Mantener refrigerado entre 0 °C y 5 °C. Una vez abierto, consumir dentro de 5 días.",
    "nutrition": {
      "calories": "390 kcal",
      "protein": "24,4 g",
      "fat": "31,3 g",
      "sodium": "1.360 mg"
    },
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 9990,
        "label": "Por paquete 850 g ($9.990)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "isOffer": false,
    "tags": [
      "pizzeria",
      "pepperoni",
      "pf",
      "pf alimentos",
      "850g",
      "pizzas",
      "calzones",
      "libre de gluten"
    ],
    "categories": [
      "pizzeria"
    ]
  },
  {
    "id": "prod-salame-la-preferida-1-6kg",
    "slug": "salame-la-preferida-1-6kg",
    "name": "Salame La Preferida | 1,6 kg",
    "brand": "La Preferida",
    "sku": "PIZ-SALAME-16K",
    "category": "pizzeria",
    "categoryName": "Productos para Pizzería",
    "subCategory": "Fiambres Pizza",
    "price": 15990,
    "originalPrice": 15990,
    "stock": 80,
    "stockStatus": "in_stock",
    "unit": "Paquete 1,6 kg",
    "weight": "1,6 kg",
    "origin": "Chile / La Preferida",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/salame-la-preferida-1-6kg-2026.jpg",
    "shortDescription": "Precio (IVA incluido): $15.990 el paquete | Desde 5 paquetes: $15.490 c/u. Salame laminado de sabor intenso en paquete de 1,6 kg.",
    "description": "Salame laminado de sabor intenso, ideal para pizzas, sándwiches y tablas de picoteo. Viene en un paquete de 1,6 kg.",
    "ingredients": "Carne de cerdo, tocino, agua, sal, proteína de soya, azúcar, dextrosa, condimentos naturales, conservadores (INS 250, INS 252), antioxidante (INS 300). Libre de gluten.",
    "storage": "Mantener refrigerado entre 0 °C y 5 °C.",
    "nutrition": {
      "calories": "430 kcal",
      "protein": "22,0 g",
      "fat": "34,0 g",
      "sodium": "980 mg"
    },
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 15990,
        "label": "1 a 4 paquetes ($15.990 c/u)"
      },
      {
        "minQty": 5,
        "price": 15490,
        "label": "Desde 5 paquetes ($15.490 c/u)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "pizzeria",
      "salame",
      "la preferida",
      "1.6 kg",
      "1,6 kg",
      "pizzas",
      "sandwiches",
      "picoteo",
      "libre de gluten"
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
    "id": "prod-chuleta-ahumada-sin-hueso-santa-barbara",
    "slug": "chuleta-ahumada-sin-hueso-santa-barbara",
    "name": "Chuleta Ahumada Sin Hueso Santa Bárbara",
    "brand": "Santa Bárbara R&E",
    "sku": "CAR-CHUL-SH-SB",
    "category": "carnes",
    "categoryName": "Carnes",
    "subCategory": "Ahumados",
    "price": 6390,
    "originalPrice": 6390,
    "stock": 110,
    "stockStatus": "in_stock",
    "unit": "Paquetes de ~500 g aprox. (Precio por kilo)",
    "weight": "Paquetes de 500 g aprox.",
    "origin": "Chile",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/chuleta-ahumada-sin-hueso-santa-barbara-2026.jpg",
    "shortDescription": "Precio por kilo: $6.390/kg | Paquetes de 500 g aproximadamente. Chuleta de cerdo sin hueso, en cortes de sabor ahumado.",
    "description": "Chuleta de cerdo sin hueso, en cortes de sabor ahumado. Cocínala a la plancha y sírvela con arroz, puré o ensalada.",
    "ingredients": "Lomo de cerdo, sal común, almidón de maíz, polifosfato de sodio, nitrito de sodio, antioxidante (eritorbato de sodio), saborizante y especias.",
    "storage": "Mantener refrigerado entre 0 °C y 4 °C. Una vez abierto, mantener en refrigeración. Se recomienda calentar previamente.",
    "nutrition": {
      "calories": "103 kcal (porción 40g)",
      "protein": "8,9 g",
      "fat": "6,4 g",
      "sodium": "846 mg"
    },
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 6390,
        "label": "Por Kilo ($6.390/kg)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "isOffer": false,
    "tags": [
      "carnes",
      "chuleta ahumada",
      "sin hueso",
      "santa barbara",
      "cerdo",
      "ahumados",
      "500g"
    ],
    "categories": [
      "carnes"
    ],
    "pricePerUnitLabel": "/ kg"
  },
  {
    "id": "prod-chuleta-ahumada-con-hueso-santa-barbara",
    "slug": "chuleta-ahumada-con-hueso-santa-barbara",
    "name": "Chuleta Ahumada con hueso Santa Bárbara",
    "brand": "Santa Bárbara R&E",
    "sku": "CAR-CHUL-CH-SB",
    "category": "carnes",
    "categoryName": "Carnes",
    "subCategory": "Ahumados",
    "price": 5990,
    "originalPrice": 5990,
    "stock": 120,
    "stockStatus": "in_stock",
    "unit": "Por Kilo",
    "weight": "1 kg",
    "origin": "Chile",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/chuleta-ahumada-con-hueso-santa-barbara-2026.jpg",
    "shortDescription": "Precio por kilo: $5.990/kg. Chuleta de cerdo con hueso de sabor ahumado, para preparar a la sartén o a la parrilla.",
    "description": "Chuleta de cerdo de sabor ahumado, para preparar a la sartén o a la parrilla. Va muy bien con papas doradas o verduras asadas.",
    "ingredients": "Carne de cerdo, agua, sal (cloruro de sodio), mezcla de fosfatos (tripolifosfato de sodio, polifosfato de sodio), azúcar, ácido ascórbico (vitamina C), nitrito de sodio y especias.",
    "storage": "Mantener refrigerado de 0 °C a 5 °C. Una vez abierto, consumir dentro de 5 días.",
    "nutrition": {
      "calories": "112 kcal",
      "protein": "11,4 g",
      "fat": "7,5 g",
      "sodium": "520 mg"
    },
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 5990,
        "label": "Por Kilo ($5.990/kg)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "isOffer": false,
    "tags": [
      "carnes",
      "chuleta ahumada",
      "con hueso",
      "santa barbara",
      "cerdo",
      "ahumados",
      "parrilla"
    ],
    "categories": [
      "carnes"
    ],
    "pricePerUnitLabel": "/ kg"
  },
  {
    "id": "prod-tocino-ahumado-laminado",
    "slug": "tocino-ahumado-laminado-premium",
    "name": "Tocino Ahumado Santa Bárbara",
    "brand": "Santa Bárbara R&E",
    "sku": "CAR-TOC-LAM-KG",
    "category": "carnes",
    "categoryName": "Carnes",
    "subCategory": "Ahumados",
    "price": 8990,
    "originalPrice": 8990,
    "stock": 80,
    "stockStatus": "in_stock",
    "unit": "En tiras (Precio por kilo)",
    "weight": "1 kg",
    "origin": "Chile / Venezuela",
    "rating": 5,
    "reviewCount": 65,
    "image": "assets/products/clean/tocino-ahumado-santa-barbara-2026.jpg",
    "shortDescription": "Precio (IVA incluido): $8.990 por kilo. Tocino de cerdo ahumado en tiras, ideal para hamburguesas, desayunos, pizzas y pastas.",
    "description": "Tocino de cerdo ahumado en tiras. Dóralo en la sartén para servirlo crujiente en hamburguesas y desayunos, o córtalo en trozos para pizzas y pastas.",
    "storage": "Mantener refrigerado entre 2 °C y 5 °C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 8990,
        "label": "Por Kilo ($8.990/kg)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "carnes",
      "pizzeria",
      "tocino ahumado",
      "tiras",
      "santa barbara",
      "hamburguesas",
      "pizzas",
      "pastas",
      "ahumados"
    ],
    "categories": [
      "carnes",
      "pizzeria"
    ],
    "pricePerUnitLabel": "/ kg"
  },
  {
    "id": "prod-tocino-ahumado-tipo-molde-kg",
    "slug": "tocino-ahumado-tipo-molde-barra",
    "name": "Tocino Ahumado Tipo Molde Santa Bárbara",
    "brand": "Santa Bárbara R&E",
    "sku": "CAR-TOC-MOLDE-KG",
    "category": "carnes",
    "categoryName": "Carnes",
    "subCategory": "Ahumados",
    "price": 6990,
    "originalPrice": 6990,
    "stock": 95,
    "stockStatus": "in_stock",
    "unit": "Formato tipo molde (Precio por kilo)",
    "weight": "1 kg",
    "origin": "Chile / Venezuela",
    "rating": 4.9,
    "reviewCount": 42,
    "image": "assets/products/clean/tocino-ahumado-tipo-molde-santa-barbara.jpg",
    "shortDescription": "Precio (IVA incluido): $6.990 por kilo | Desde 20 kg: $6.390 por kilo. Tocino de cerdo ahumado en formato tipo molde, práctico para cortar y porcionar.",
    "description": "Tocino de cerdo ahumado en formato tipo molde, práctico para cortar y porcionar. Úsalo para darle un toque ahumado a pizzas, hamburguesas y sándwiches calientes.",
    "storage": "Mantener refrigerado entre 2 °C y 6 °C.",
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
    "isFeatured": true,
    "isBestSeller": true,
    "isOffer": true,
    "tags": [
      "carnes",
      "pizzeria",
      "tocino ahumado",
      "tipo molde",
      "santa barbara",
      "pizzas",
      "hamburguesas",
      "sandwiches",
      "ahumados"
    ],
    "categories": [
      "carnes",
      "pizzeria"
    ],
    "pricePerUnitLabel": "/ kg"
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

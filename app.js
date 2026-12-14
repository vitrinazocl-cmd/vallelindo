// ========================================================
// COMERCIALIZADORA VALLE LINDO - CORE ENGINE & DATA
// ========================================================

const PRODUCTS_DATA = [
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
    "unit": "Por Kilo",
    "weight": "1 kg",
    "origin": "Artesanal / 100% Leche Natural",
    "rating": 5,
    "reviewCount": 0,
    "image": "assets/products/clean/queso-madurado-santa-barbara-2026.jpg",
    "shortDescription": "Precio por kilo: $8.490/kg | Pieza completa (~5 kg): $42.450 aprox. | 10+ kg: $7.990/kg. Queso madurado artesanal Santa Bárbara R&E (>30 días), 100% leche natural, libre de gluten.",
    "description": "Queso maduro artesanal Santa Bárbara R&E con más de 30 días de maduración, elaborado con leche de vaca natural pasteurizada, cuajo, cloruro de calcio y cultivos lácteos. Producto libre de gluten y alto en sodio.",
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
    "image": "productos/WhatsApp Image 2026-11-19 at 09.18.28.jpeg",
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
// ========================================================
// SISTEMA DE ESTADO GLOBAL (LOCALSTORAGE SYNCHRONIZED)
// ========================================================
class CartManager {
  constructor() {
    this.cart = this.loadCart();
    this.wishlist = this.loadWishlist();
    this.coupon = localStorage.getItem("valle_coupon") || "";
    // Validación estricta con SecurityGuard para mitigar manipulación en LocalStorage
    const validated = typeof SecurityGuard !== 'undefined'
      ? SecurityGuard.validateCoupon(this.coupon)
      : (this.coupon === "BIENVENIDAB2B" ? { valid: true, discount: 0.10 } : { valid: false, discount: 0 });
    this.discountRate = validated.valid ? validated.discount : 0;
    const savedShipping = localStorage.getItem("valle_shipping_type");
    this.shippingType = (savedShipping === "retiro_tienda") ? "retiro_tienda" : "despacho";
  }

  isSoldByKg(product) {
    return product && product.pricePerUnitLabel === "/ kg";
  }

  hasPieceOption(product) {
    return this.isSoldByKg(product) && Boolean(product.pieceWeightKg && product.pieceWeightKg > 1);
  }

  getDefaultMode(product) {
    return this.isSoldByKg(product) ? "kg" : "unit";
  }

  resolveMode(item) {
    return item.purchaseMode || this.getDefaultMode(item.product);
  }

  normalizeQty(qty, mode) {
    const num = Number(qty);
    if (mode === "kg") {
      if (!Number.isFinite(num) || num <= 0) return 0.5;
      return Math.max(0.5, Math.min(9999, Math.round(num * 2) / 2));
    }
    return Math.max(1, Math.min(9999, Math.round(num) || 1));
  }

  getEffectiveTierQty(product, qty, mode) {
    if (mode === "piece") return qty * (product.pieceWeightKg || 1);
    return qty;
  }

  calculateModePricing(product, tierQty, mode) {
    const basePrice = this.calculateUnitPrice(product, tierQty);
    const baseOrig = product.originalPrice || product.price;
    if (mode === "piece") {
      const pieceKg = product.pieceWeightKg || 1;
      const unitPrice = (basePrice === product.price && product.piecePrice)
        ? product.piecePrice
        : Math.round(basePrice * pieceKg);
      return {
        unitPrice,
        originalPrice: Math.round(baseOrig * pieceKg)
      };
    }
    return { unitPrice: basePrice, originalPrice: baseOrig };
  }

  recalculateProductItems(productId) {
    const totalEffectiveQty = this.cart
      .filter(i => i.product.id === productId)
      .reduce((sum, i) => sum + this.getEffectiveTierQty(i.product, i.quantity, this.resolveMode(i)), 0);

    this.cart.forEach(item => {
      if (item.product.id === productId) {
        const mode = this.resolveMode(item);
        const pricing = this.calculateModePricing(item.product, totalEffectiveQty, mode);
        item.purchaseMode = mode;
        item.unitPrice = pricing.unitPrice;
        item.originalPrice = pricing.originalPrice;
      }
    });
  }

  loadCart() {
    try {
      const data = localStorage.getItem("valle_lindo_cart");
      if (!data) return [];
      const parsed = JSON.parse(data);
      if (!Array.isArray(parsed)) return [];

      // Blindaje de integridad: Se re-valida contra el catálogo inmutable PRODUCTS_DATA
      const loaded = parsed.map(item => {
        if (!item || !item.product || !item.product.id) return null;
        const realProduct = PRODUCTS_DATA.find(p => p.id === item.product.id);
        if (!realProduct) return null;

        const mode = (item.purchaseMode === "piece" && this.hasPieceOption(realProduct))
          ? "piece"
          : (item.purchaseMode === "kg" && this.isSoldByKg(realProduct))
            ? "kg"
            : this.getDefaultMode(realProduct);
        const qty = this.normalizeQty(item.quantity, mode);
        const pricing = this.calculateModePricing(realProduct, this.getEffectiveTierQty(realProduct, qty, mode), mode);

        return {
          product: realProduct,
          quantity: qty,
          purchaseMode: mode,
          unitPrice: pricing.unitPrice,
          originalPrice: pricing.originalPrice
        };
      }).filter(Boolean);

      return loaded;
    } catch (e) {
      if (typeof SecurityGuard !== 'undefined') {
        SecurityGuard.logAuditEvent('CART_INTEGRITY_ANOMALY', 'WARNING', { error: e.message });
      }
      return [];
    }
  }

  saveCart() {
    localStorage.setItem("valle_lindo_cart", JSON.stringify(this.cart));
    this.notify();
  }

  loadWishlist() {
    try {
      const data = localStorage.getItem("valle_lindo_wishlist");
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  saveWishlist() {
    localStorage.setItem("valle_lindo_wishlist", JSON.stringify(this.wishlist));
    this.notify();
  }

  calculateUnitPrice(product, qty) {
    if (!product.wholesaleTiers || product.wholesaleTiers.length === 0) return product.price;
    const sorted = [...product.wholesaleTiers].sort((a, b) => b.minQty - a.minQty);
    for (const t of sorted) {
      if (qty >= t.minQty) return t.price;
    }
    return product.price;
  }

  addItem(productId, qty = 1, mode = null) {
    const product = PRODUCTS_DATA.find(p => p.id === productId || p.slug === productId);
    if (!product) return;

    const targetMode = (mode === "piece" && this.hasPieceOption(product))
      ? "piece"
      : (mode === "kg" && this.isSoldByKg(product))
        ? "kg"
        : this.getDefaultMode(product);

    const safeQty = this.normalizeQty(qty, targetMode);
    const existing = this.cart.find(i => i.product.id === product.id && this.resolveMode(i) === targetMode);

    if (existing) {
      existing.quantity = this.normalizeQty(existing.quantity + safeQty, targetMode);
      existing.purchaseMode = targetMode;
    } else {
      const pricing = this.calculateModePricing(product, this.getEffectiveTierQty(product, safeQty, targetMode), targetMode);
      this.cart.push({
        product,
        quantity: safeQty,
        purchaseMode: targetMode,
        unitPrice: pricing.unitPrice,
        originalPrice: pricing.originalPrice
      });
    }
    this.recalculateProductItems(product.id);
    this.saveCart();
    if (typeof SecurityGuard !== 'undefined') {
      SecurityGuard.logAuditEvent('CART_ITEM_ADDED', 'INFO', { productId: product.id, qty: safeQty, mode: targetMode });
    }
    openCartDrawer();
  }

  updateQuantity(productId, qty, mode = null) {
    const numQty = Number(qty) || 0;
    if (numQty <= 0) return this.removeItem(productId, mode);
    const item = this.cart.find(i => i.product.id === productId && (!mode || this.resolveMode(i) === mode));
    if (item) {
      const itemMode = this.resolveMode(item);
      item.quantity = this.normalizeQty(numQty, itemMode);
      item.purchaseMode = itemMode;
      this.recalculateProductItems(productId);
      this.saveCart();
    }
  }

  removeItem(productId, mode = null) {
    this.cart = this.cart.filter(i => {
      if (i.product.id !== productId) return true;
      if (!mode) return false;
      return this.resolveMode(i) !== mode;
    });
    this.recalculateProductItems(productId);
    this.saveCart();
  }

  clear() {
    this.cart = [];
    this.saveCart();
  }

  toggleWishlist(productId) {
    if (this.wishlist.includes(productId)) {
      this.wishlist = this.wishlist.filter(id => id !== productId);
    } else {
      this.wishlist.push(productId);
    }
    this.saveWishlist();
  }

  isWishlisted(productId) {
    return this.wishlist.includes(productId);
  }

  applyCoupon(code) {
    if (!code || typeof code !== 'string') {
      return { success: false, message: "Ingrese un cupón válido." };
    }
    if (typeof SecurityGuard !== 'undefined') {
      const res = SecurityGuard.validateCoupon(code);
      if (res.valid) {
        this.coupon = code.trim().toUpperCase();
        this.discountRate = res.discount;
        localStorage.setItem("valle_coupon", this.coupon);
        localStorage.setItem("valle_discount", this.discountRate.toString());
        this.saveCart();
        return { success: true, message: `¡${res.label} activado!` };
      } else {
        return { success: false, message: res.label };
      }
    }
    const clean = code.trim().toUpperCase();
    if (clean === "BIENVENIDAB2B") {
      this.coupon = clean;
      this.discountRate = 0.10;
      localStorage.setItem("valle_coupon", this.coupon);
      localStorage.setItem("valle_discount", this.discountRate.toString());
      this.saveCart();
      return { success: true, message: "¡Cupón 10% B2B aplicado con éxito!" };
    }
    return { success: false, message: "Cupón inválido o expirado." };
  }

  removeCoupon() {
    this.coupon = "";
    this.discountRate = 0;
    localStorage.removeItem("valle_coupon");
    localStorage.removeItem("valle_discount");
    this.saveCart();
  }

  setShippingType(type) {
    this.shippingType = (type === "retiro_tienda") ? "retiro_tienda" : "despacho";
    localStorage.setItem("valle_shipping_type", this.shippingType);
    this.notify();
  }

  getTotals() {
    const count = this.cart.reduce((sum, i) => {
      const m = this.resolveMode(i);
      return sum + (m === "kg" ? 1 : Math.round(i.quantity));
    }, 0);
    const rawSubtotal = this.cart.reduce((sum, i) => sum + Math.round(i.unitPrice * i.quantity), 0);
    const discountAmt = Math.round(rawSubtotal * this.discountRate);
    const subtotal = Math.max(0, rawSubtotal - discountAmt);
    const originalTotal = this.cart.reduce((sum, i) => sum + Math.round((i.originalPrice || i.unitPrice) * i.quantity), 0);
    const savings = Math.max(0, originalTotal - subtotal);

    // Reglas Comerciales de Entrega Valle Lindo:
    // - Retiro en Tienda: SIN mínimo de compra, costo $0 (GRATIS), el cliente paga solo sus productos.
    // - Despacho a Domicilio: Pedido mínimo $30.000. Tarifa única $3.990 (GRATIS sobre $299.990).
    const isStorePickup = this.shippingType === "retiro_tienda";
    const minOrder = 30000;
    const freeThreshold = 299990;

    let shipping = 0;
    if (subtotal === 0 || isStorePickup) {
      shipping = 0;
    } else if (subtotal > freeThreshold) {
      shipping = 0;
    } else {
      shipping = 3990;
    }

    const total = subtotal + shipping;
    const isFreeShipping = subtotal > freeThreshold;
    const isMinOrderMet = isStorePickup || subtotal >= minOrder;
    const missingForMin = isStorePickup ? 0 : Math.max(0, minOrder - subtotal);
    const missingForFree = Math.max(0, (freeThreshold + 1) - subtotal);

    return { 
      count, 
      subtotal, 
      savings, 
      shipping, 
      total, 
      discountAmt, 
      coupon: this.coupon,
      shippingType: this.shippingType,
      isStorePickup,
      minOrder,
      freeThreshold,
      isMinOrderMet,
      isFreeShipping,
      missingForMin,
      missingForFree
    };
  }

  notify() {
    renderCartDrawer();
    updateBadges();
  }
}

const Cart = new CartManager();

// ========================================================
// RENDERIZADO DE UI & INTERACTIVIDAD
// ========================================================
function formatCLP(val) {
  if (val === 0) return "Cotizar";
  return "$" + Number(val || 0).toLocaleString("es-CL");
}

function updateBadges() {
  const { count } = Cart.getTotals();
  const badges = document.querySelectorAll(".cart-count-badge");
  badges.forEach(b => {
    b.textContent = count;
    b.style.display = count > 0 ? "flex" : "none";
  });

  const favBadges = document.querySelectorAll(".fav-count-badge");
  favBadges.forEach(b => {
    b.textContent = Cart.wishlist.length;
    b.style.display = Cart.wishlist.length > 0 ? "flex" : "none";
  });
}

function openCartDrawer() {
  const drawer = document.getElementById("cartDrawer");
  if (drawer) {
    drawer.classList.remove("hidden");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    renderCartDrawer();
  }
}

function closeCartDrawer() {
  const drawer = document.getElementById("cartDrawer");
  if (drawer) {
    drawer.classList.add("hidden");
    drawer.setAttribute("aria-hidden", "true");
    const mobileDrawer = document.getElementById("mobileNavDrawer");
    if (!mobileDrawer || mobileDrawer.classList.contains("hidden")) {
      document.body.style.overflow = "";
    }
  }
}

function renderCartDrawer() {
  const container = document.getElementById("cartDrawerItems");
  const totalsContainer = document.getElementById("cartDrawerTotals");
  if (!container || !totalsContainer) return;

  const { 
    count, 
    subtotal, 
    savings, 
    shipping, 
    total, 
    coupon, 
    shippingType,
    isStorePickup,
    minOrder, 
    freeThreshold, 
    isMinOrderMet, 
    isFreeShipping, 
    missingForMin, 
    missingForFree 
  } = Cart.getTotals();

  // Envío Gratis Progress (Sobre $299.990)
  const progress = Math.min(100, Math.round((subtotal / freeThreshold) * 100));

  const progContainer = document.getElementById("freeShippingProgress");
  if (progContainer) {
    progContainer.innerHTML = isStorePickup ? `
      <div class="flex items-center gap-2 text-xs text-emerald-900 font-semibold">
        <i data-lucide="store" class="w-4 h-4 text-emerald-700 shrink-0"></i>
        <span><strong class="text-emerald-800">Retiro en Local / Tienda GRATIS ($0)</strong> — Sin mínimo de compra, pagas solo tus productos.</span>
      </div>
    ` : `
      <div class="space-y-1.5">
        <div class="flex items-center justify-between font-semibold text-xs">
          <span class="flex items-center gap-1.5 text-emerald-900">
            ${isFreeShipping 
              ? '<strong class="text-emerald-700 font-bold">¡Felicidades! Tienes Despacho GRATIS 🚚</strong>' 
              : `Te faltan <strong class="text-emerald-700 font-bold">${formatCLP(missingForFree)}</strong> para Despacho Gratis`}
          </span>
          <span class="font-mono text-emerald-700 font-bold">${progress}%</span>
        </div>
        <div class="w-full bg-emerald-200 h-2 rounded-full overflow-hidden">
          <div class="bg-emerald-600 h-full rounded-full transition-all duration-300" style="width: ${progress}%"></div>
        </div>
        ${!isMinOrderMet && subtotal > 0 ? `
          <div class="flex items-center gap-1.5 text-[11px] text-amber-900 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md font-semibold mt-1">
            <i data-lucide="alert-circle" class="w-3.5 h-3.5 text-amber-700 shrink-0"></i>
            <span>Despacho mín. <strong>$30.000</strong> (faltan <strong>${formatCLP(missingForMin)}</strong>) — o usa <strong>Retiro en Local</strong> sin mínimo.</span>
          </div>
        ` : ''}
      </div>
    `;
  }

  if (Cart.cart.length === 0) {
    container.innerHTML = `
      <div class="h-64 flex flex-col items-center justify-center text-center p-6 text-gray-500">
        <div class="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mb-2">
          <i data-lucide="shopping-bag" class="w-6 h-6 text-gray-400"></i>
        </div>
        <h4 class="font-bold text-gray-900 text-sm">Tu carro está vacío</h4>
        <p class="text-xs text-gray-400 mt-1 max-w-xs">Agrega carnes, quesos para pizza y productos con precios mayoristas.</p>
        <a href="catalogo.html" onclick="closeCartDrawer()" class="mt-4 px-4 py-2 bg-[#B71C1C] text-white text-xs font-bold rounded-lg shadow">Ver Catálogo</a>
      </div>
    `;
    totalsContainer.classList.add("hidden");
    if (window.lucide) lucide.createIcons();
    return;
  }

  totalsContainer.classList.remove("hidden");

  container.innerHTML = Cart.cart.map(item => {
    const mode = Cart.resolveMode(item);
    const step = mode === "kg" ? 0.5 : 1;
    const nextMinus = item.quantity - step < step ? 0 : Math.round((item.quantity - step) * 2) / 2;
    const nextPlus = Math.round((item.quantity + step) * 2) / 2;
    const modeBadge = mode === "kg"
      ? "Por Kilo"
      : mode === "piece"
        ? `Pieza (${item.product.pieceWeight || `${item.product.pieceWeightKg} kg`})`
        : "Por Unidad";
    const qtyLabel = mode === "kg" ? `${item.quantity} kg` : item.quantity;

    return `
    <div class="flex gap-3 py-3 border-b border-gray-100 items-start">
      <img src="${item.product.image}" alt="${item.product.name}" class="w-14 h-14 object-cover rounded-lg bg-gray-50 border border-gray-200 shrink-0" />
      <div class="flex-1 min-w-0">
        <div class="flex justify-between items-start">
          <a href="producto.html?slug=${item.product.slug}" class="text-xs font-bold text-gray-900 hover:text-[#B71C1C] line-clamp-2">
            ${item.product.name}
          </a>
          <button onclick="Cart.removeItem('${item.product.id}', '${mode}')" class="text-gray-400 hover:text-red-600 p-1 ml-1" title="Eliminar">
            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
          </button>
        </div>
        <div class="flex flex-wrap items-center gap-1.5 text-[11px] text-gray-500 mt-0.5">
          <span class="font-bold text-[#B71C1C] bg-red-50 border border-red-100 px-1.5 py-0.2 rounded">${modeBadge}</span>
          <span>SKU: ${item.product.sku}</span>
        </div>
        <div class="flex items-center justify-between mt-2">
          <div class="flex items-center border border-gray-300 rounded-md overflow-hidden bg-white">
            <button onclick="Cart.updateQuantity('${item.product.id}', ${nextMinus}, '${mode}')" class="px-2 py-0.5 hover:bg-gray-100 text-gray-600 text-xs font-bold">-</button>
            <span class="px-2 text-xs font-bold text-gray-800 font-mono">${qtyLabel}</span>
            <button onclick="Cart.updateQuantity('${item.product.id}', ${nextPlus}, '${mode}')" class="px-2 py-0.5 hover:bg-gray-100 text-gray-600 text-xs font-bold">+</button>
          </div>
          <div class="text-right">
            <div class="text-xs font-black text-[#B71C1C]">${formatCLP(Math.round(item.unitPrice * item.quantity))}</div>
            <div class="text-[10px] text-gray-500">${formatCLP(item.unitPrice)} ${mode === 'kg' ? '/ kg' : mode === 'piece' ? '/ pieza' : 'c/u'}</div>
            ${item.unitPrice < item.originalPrice ? `<div class="text-[10px] text-emerald-600 font-semibold">Tramo mayorista</div>` : ''}
          </div>
        </div>
      </div>
    </div>
  `;
  }).join("");

  // Totales
  totalsContainer.innerHTML = `
    <!-- Selector de Modalidad de Entrega -->
    <div class="mb-2.5 pb-2.5 border-b border-gray-200 space-y-1.5">
      <div class="flex justify-between items-center text-[11px] font-bold text-gray-700">
        <span>Modalidad de Entrega:</span>
        ${isStorePickup
          ? '<span class="text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded font-extrabold text-[10px]">Sin mínimo · $0</span>'
          : isFreeShipping 
            ? '<span class="text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded font-extrabold text-[10px]">¡Despacho GRATIS aplicado!</span>' 
            : '<span class="text-gray-500 text-[10px]">Retiro o Despacho</span>'}
      </div>
      <button type="button" onclick="Cart.setShippingType('retiro_tienda')" class="w-full px-2.5 py-2 rounded-lg border text-left transition-all ${isStorePickup ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold shadow-xs ring-1 ring-emerald-200' : 'border-gray-200 bg-white text-gray-700 hover:border-emerald-400'}">
        <div class="flex items-center justify-between text-xs">
          <span class="flex items-center gap-1.5 font-bold"><i data-lucide="store" class="w-3.5 h-3.5 text-emerald-700"></i> Retiro en Local / Tienda</span>
          <span class="font-black text-emerald-700 text-[11px]">GRATIS ($0)</span>
        </div>
        <span class="text-[10px] text-emerald-800/80 block mt-0.5">Sin mínimo de compra · Solo pagas tu producto</span>
      </button>
      <button type="button" onclick="Cart.setShippingType('despacho')" class="w-full px-2.5 py-2 rounded-lg border text-left transition-all ${shippingType === 'despacho' ? 'border-[#B71C1C] bg-red-50 text-[#B71C1C] font-bold shadow-xs' : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'}">
        <div class="flex items-center justify-between text-xs">
          <span class="flex items-center gap-1.5 font-bold"><i data-lucide="truck" class="w-3.5 h-3.5"></i> Despacho a Domicilio (Tarifa única)</span>
          <span class="font-extrabold ${isFreeShipping ? 'text-emerald-700 line-through text-[10px]' : ''}">$3.990</span>
        </div>
        ${isFreeShipping ? '<span class="text-[10px] text-emerald-700 font-bold block mt-0.5">GRATIS (Sobre $299.990)</span>' : '<span class="text-[10px] text-gray-500 block mt-0.5">Cualquier despacho / comuna · Mín. $30.000</span>'}
      </button>
    </div>

    <div class="space-y-1.5 text-xs text-gray-600">
      <div class="flex justify-between"><span>Subtotal:</span><strong class="text-gray-900 font-bold">${formatCLP(subtotal)}</strong></div>
      ${savings > 0 ? `<div class="flex justify-between text-emerald-700 font-bold"><span>Ahorro Mayorista:</span><span>-${formatCLP(savings)}</span></div>` : ''}
      <div class="flex justify-between items-center">
        <span>${isStorePickup ? 'Retiro en Local / Tienda:' : 'Despacho a Domicilio:'}</span>
        <strong>${shipping === 0 ? '<span class="text-emerald-700 font-bold">GRATIS ($0)</span>' : formatCLP(shipping)}</strong>
      </div>
      <div class="flex justify-between text-sm font-black text-gray-900 pt-2 border-t border-gray-200">
        <span>Total IVA Incluido:</span>
        <span class="text-[#B71C1C] text-base">${formatCLP(total)}</span>
      </div>
    </div>

    <!-- Cupón -->
    <div class="mt-3">
      ${coupon ? `
        <div class="p-2 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800 flex justify-between items-center">
          <span class="font-bold">Cupón: ${coupon} activo</span>
          <button onclick="Cart.removeCoupon()" class="text-red-600 hover:underline text-[11px] font-semibold">Quitar</button>
        </div>
      ` : `
        <form onsubmit="event.preventDefault(); const c = this.querySelector('input').value; const r = Cart.applyCoupon(c); alert(r.message);" class="flex gap-1.5">
          <input type="text" placeholder="Cupón (ej: BIENVENIDO10)" class="flex-1 px-3 py-1.5 text-xs border border-gray-300 rounded-lg uppercase font-mono" />
          <button type="submit" class="px-3 py-1.5 bg-gray-900 hover:bg-black text-white text-xs font-bold rounded-lg">Aplicar</button>
        </form>
      `}
    </div>

    <!-- Botones Checkout -->
    <div class="mt-4 space-y-2">
      ${!isMinOrderMet ? `
        <a href="checkout.html" onclick="Cart.setShippingType('retiro_tienda')" class="w-full flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl shadow-lg transition-all">
          <i data-lucide="store" class="w-4 h-4"></i>
          <span>Pagar con Retiro en Local (Sin mínimo)</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
        <div class="text-[10px] text-center text-amber-800 bg-amber-50 border border-amber-200 rounded-lg py-1.5 px-2 font-semibold">
          Para despacho a domicilio faltan <strong>${formatCLP(missingForMin)}</strong> (mín. $30.000).
        </div>
      ` : `
        <a href="checkout.html" class="w-full flex items-center justify-center gap-2 py-3 bg-[#B71C1C] hover:bg-[#8E0000] text-white font-black text-xs rounded-xl shadow-lg transition-all">
          <span>${isStorePickup ? 'Ir a Pagar (Retiro en Local)' : 'Ir al Checkout de 1 Paso'}</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      `}
      <a href="${getWhatsAppCartUrl()}" target="_blank" class="w-full flex items-center justify-center gap-2 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow transition-colors">
        <i data-lucide="message-circle" class="w-4 h-4"></i>
        <span>Pedir y Facturar vía WhatsApp</span>
      </a>
    </div>
  `;

  if (window.lucide) lucide.createIcons();
}

function getWhatsAppCartUrl() {
  const { subtotal, shipping, total, shippingType, isStorePickup, isFreeShipping } = Cart.getTotals();
  let msg = `Hola Comercializadora Valle Lindo! Deseo confirmar el siguiente pedido:\n\n`;
  Cart.cart.forEach((i, idx) => {
    const mode = Cart.resolveMode(i);
    const modeLabel = mode === "kg" ? "Por Kilo" : mode === "piece" ? `Pieza ${i.product.pieceWeight || ""}` : "Unidad";
    const qtyTxt = mode === "kg" ? `${i.quantity} kg` : `${i.quantity}`;
    msg += `${idx + 1}. ${i.product.name} [${modeLabel}] (SKU: ${i.product.sku}) - Cantidad: ${qtyTxt} x ${formatCLP(i.unitPrice)}\n`;
  });
  msg += `\nSubtotal: ${formatCLP(subtotal)}\n`;
  const shipText = isStorePickup
    ? "Retiro en Local / Tienda — GRATIS ($0 · Sin mínimo)"
    : isFreeShipping 
      ? "GRATIS (Pedido sobre $299.990)" 
      : `${formatCLP(shipping)} (Despacho a domicilio · Tarifa única)`;
  msg += `${isStorePickup ? 'Entrega' : 'Despacho'}: ${shipText}\n`;
  msg += `*TOTAL A PAGAR:* ${formatCLP(total)}\n\n`;
  msg += isStorePickup
    ? `Por favor confirmar disponibilidad para retiro en local. ¡Gracias!`
    : `Por favor coordinar emisión de factura y horario de entrega. ¡Gracias!`;
  return `https://wa.me/56987907981?text=${encodeURIComponent(msg)}`;
}

// Helpers interactivos por tarjeta (Por Kilo vs Pieza Completa + pasos de 0.5 kg)
function getCardState(el) {
  const card = el.closest("article[data-prod-id]");
  if (!card) return null;
  const prodId = card.getAttribute("data-prod-id");
  const p = PRODUCTS_DATA.find(item => item.id === prodId);
  if (!p) return null;
  const mode = card.getAttribute("data-mode") || Cart.getDefaultMode(p);
  const qty = Cart.normalizeQty(card.getAttribute("data-qty") || 1, mode);
  return { card, p, mode, qty };
}

function updateCardDisplay(state) {
  const { card, p, mode, qty } = state;
  const tierQty = Cart.getEffectiveTierQty(p, qty, mode);
  const { unitPrice } = Cart.calculateModePricing(p, tierQty, mode);
  const total = Math.round(unitPrice * qty);

  const kgBtn = card.querySelector("[data-mode-btn='kg']");
  const pieceBtn = card.querySelector("[data-mode-btn='piece']");
  if (kgBtn && pieceBtn) {
    kgBtn.className = `py-1 px-1 rounded border font-bold truncate transition-all ${mode === 'kg' ? 'bg-red-50 border-[#C62828] text-[#C62828]' : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'}`;
    pieceBtn.className = `py-1 px-1 rounded border font-bold truncate transition-all ${mode === 'piece' ? 'bg-amber-50 border-amber-600 text-amber-950' : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'}`;
  }

  const labelEl = card.querySelector("[data-qty-label]");
  if (labelEl) {
    const qtyText = mode === "kg" ? `${qty} kg` : `${qty} ${qty === 1 ? "pza" : "pzas"}`;
    labelEl.innerHTML = `${qtyText} · <span class="text-[#C62828]">${formatCLP(total)}</span>`;
  }
}

function setCardMode(btn, nextMode) {
  const state = getCardState(btn);
  if (!state) return;
  state.card.setAttribute("data-mode", nextMode);
  state.card.setAttribute("data-qty", "1");
  updateCardDisplay({ ...state, mode: nextMode, qty: 1 });
}

function stepCardQty(btn, dir) {
  const state = getCardState(btn);
  if (!state) return;
  const step = state.mode === "kg" ? 0.5 : 1;
  const nextQty = Cart.normalizeQty(state.qty + dir * step, state.mode);
  state.card.setAttribute("data-qty", String(nextQty));
  updateCardDisplay({ ...state, qty: nextQty });
}

function addFromCard(btn) {
  const state = getCardState(btn);
  if (!state) return;
  Cart.addItem(state.p.id, state.qty, state.mode);
}

function quickBuyFromCard(btn) {
  const state = getCardState(btn);
  if (!state) return;
  Cart.addItem(state.p.id, state.qty, state.mode);
  window.location.href = "checkout.html";
}

// Renderizar tarjeta de producto (Alta Jerarquía Visual, Accesibilidad y Rendimiento)
function renderProductCard(p, isGrid = true) {
  const isFav = Cart.isWishlisted(p.id);
  const isFreeOrQuote = !p.price || p.price === 0;
  const soldByKg = Cart.isSoldByKg(p);
  const hasPiece = Cart.hasPieceOption(p);
  const defaultMode = Cart.getDefaultMode(p);
  const tiersText = p.wholesaleTiers && p.wholesaleTiers.length > 1 && !isFreeOrQuote
    ? `<div class="mt-1.5 text-[10px] sm:text-[11px] text-emerald-900 bg-emerald-50/90 px-2 py-0.5 rounded-lg border border-emerald-200/80 flex items-center justify-between">
         <span class="truncate font-medium">Mayorista (${p.wholesaleTiers[1].minQty}+):</span>
         <strong class="text-emerald-700 ml-1 shrink-0 font-extrabold">${formatCLP(p.wholesaleTiers[1].price)}</strong>
       </div>`
    : '';

  const safeImg = encodeURI(p.image);

  return `
    <article data-prod-id="${p.id}" data-mode="${defaultMode}" data-qty="1" class="group relative bg-white rounded-2xl border border-neutral-200/90 hover:border-red-300/70 hover:shadow-[0_14px_32px_-8px_rgba(183,28,28,0.16)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden">
      <!-- Badges Superiores -->
      <div class="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1 items-start pointer-events-none">
        ${p.discountPercent ? `<span class="bg-gradient-to-r from-emerald-600 to-green-600 text-white text-[10px] sm:text-[11px] font-black px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1">-${p.discountPercent}% OFF</span>` : ''}
        ${p.isBestSeller ? `<span class="bg-[#121212]/90 backdrop-blur-xs text-white text-[9px] sm:text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-xs border border-white/10">⭐ Top Ventas</span>` : ''}
      </div>

      <!-- Fav button con feedback accesible -->
      <button 
        onclick="event.preventDefault(); Cart.toggleWishlist('${p.id}'); this.querySelector('i').classList.toggle('fill-[#B71C1C]');" 
        class="absolute top-2.5 right-2.5 z-10 p-2 rounded-full bg-white/90 backdrop-blur-xs shadow-sm hover:bg-white text-gray-400 hover:text-[#B71C1C] transition-all hover:scale-110 active:scale-95 focus-visible:ring-2 focus-visible:ring-[#B71C1C]" 
        aria-label="Guardar ${p.name} en Favoritos"
        title="Favorito"
      >
        <i data-lucide="heart" class="w-3.5 h-3.5 sm:w-4 sm:h-4 ${isFav ? 'fill-[#B71C1C] text-[#B71C1C]' : ''}"></i>
      </button>

      <!-- Contenedor Imagen con aspect-ratio fijo anti-CLS -->
      <a href="producto.html?slug=${p.slug}" class="block relative aspect-square bg-gradient-to-b from-neutral-50/90 to-white overflow-hidden" aria-label="Ver ficha de ${p.name}">
        <img 
          src="${safeImg}" 
          alt="${p.name}" 
          width="400"
          height="400"
          class="w-full h-full object-contain p-3 sm:p-5 group-hover:scale-105 transition-transform duration-500 ease-out" 
          loading="lazy" 
          decoding="async" 
        />
      </a>

      <!-- Info del Producto -->
      <div class="p-3 sm:p-4 flex-1 flex flex-col justify-between border-t border-neutral-100/80">
        <div>
          <div class="flex items-center justify-between text-[10px] sm:text-[11px] text-gray-400 mb-1">
            <span class="font-extrabold text-[#B71C1C] uppercase tracking-wider truncate mr-1">${p.brand}</span>
            <span class="font-mono text-[9px] sm:text-[10px] text-gray-500 shrink-0 bg-gray-100 px-1.5 py-0.5 rounded">SKU: ${p.sku}</span>
          </div>

          <a href="producto.html?slug=${p.slug}" class="focus-visible:outline-none focus-visible:underline">
            <h3 class="text-xs sm:text-sm font-extrabold text-neutral-900 group-hover:text-[#B71C1C] transition-colors line-clamp-2 min-h-[2rem] sm:min-h-[2.5rem] leading-snug">
              ${p.name}
            </h3>
          </a>

          <div class="text-[10px] sm:text-[11px] text-gray-500 mt-1 flex items-center gap-1.5">
            <span class="truncate font-medium">${p.unit}</span>
            <span class="text-gray-300">•</span>
            <span class="inline-flex items-center gap-1 text-emerald-700 font-semibold shrink-0">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Stock Disponible
            </span>
          </div>

          <div class="flex items-center gap-1.5 mt-1.5">
            <div class="flex text-amber-500 text-[11px] sm:text-xs font-bold">
              ⭐ <span class="text-neutral-900 ml-0.5">${p.rating}</span>
            </div>
            <span class="text-[10px] sm:text-[11px] text-neutral-400">(${p.reviewCount} opiniones)</span>
          </div>

          <div class="mt-2.5 pt-2 border-t border-neutral-100">
            <div class="flex items-baseline gap-1.5 flex-wrap">
              ${isFreeOrQuote ? `
                <span class="text-base sm:text-xl font-black text-emerald-700 tracking-tight">Cotización Mayorista</span>
                <span class="text-[10px] text-gray-400 font-semibold">Atención B2B</span>
              ` : `
                <span class="text-lg sm:text-2xl font-black text-[#B71C1C] tracking-tight">${formatCLP(p.price)}</span>
                ${p.pricePerUnitLabel ? `<span class="text-xs font-bold text-gray-500">${p.pricePerUnitLabel}</span>` : ''}
                ${p.originalPrice > p.price ? `<span class="text-[11px] sm:text-xs text-neutral-400 line-through font-semibold">${formatCLP(p.originalPrice)}</span>` : ''}
              `}
            </div>
            ${p.piecePrice && p.pieceWeightKg && p.pieceWeightKg > 1 ? `
              <div class="mt-1.5 text-[9px] xs:text-[10px] sm:text-[11px] text-amber-950 bg-amber-50/95 px-1.5 sm:px-2 py-1 rounded-lg border border-amber-200 flex items-center justify-between font-semibold shadow-2xs">
                <span class="truncate">🧀 Pieza (${p.pieceWeight}):</span>
                <strong class="text-[#B71C1C] ml-1 shrink-0 font-black">${formatCLP(p.piecePrice)}</strong>
              </div>
            ` : ''}
            ${tiersText}
            ${!isFreeOrQuote && hasPiece ? `
              <div class="mt-1.5 grid grid-cols-2 gap-1 text-[10px]">
                <button type="button" data-mode-btn="kg" onclick="event.preventDefault(); setCardMode(this, 'kg')" class="py-1 px-1 rounded border font-bold truncate transition-all bg-red-50 border-[#C62828] text-[#C62828]">
                  Por Kilo
                </button>
                <button type="button" data-mode-btn="piece" onclick="event.preventDefault(); setCardMode(this, 'piece')" class="py-1 px-1 rounded border font-bold truncate transition-all bg-white border-gray-200 text-gray-600 hover:border-gray-300">
                  Pieza (${p.pieceWeight})
                </button>
              </div>
            ` : ''}
          </div>
        </div>

        <div class="mt-2.5 space-y-1.5">
          ${isFreeOrQuote ? `
            <a 
              href="cotizacion.html?prod=${p.id}" 
              class="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white text-[11px] sm:text-xs font-black flex items-center justify-center gap-1.5 shadow-sm hover:shadow-md transition-all duration-200 active:scale-[0.97]"
              aria-label="Solicitar Cotización de ${p.name}"
            >
              <i data-lucide="file-text" class="w-3.5 h-3.5 shrink-0"></i>
              <span class="truncate">Solicitar Asesoría B2B</span>
            </a>
          ` : `
            ${(soldByKg || hasPiece) ? `
              <div class="flex items-center justify-between border border-gray-200 rounded-lg bg-gray-50 px-1 py-0.5 min-w-0">
                <button type="button" onclick="event.preventDefault(); stepCardQty(this, -1)" class="p-1 rounded hover:bg-white text-gray-700 font-bold text-xs shrink-0" aria-label="Disminuir">-</button>
                <span data-qty-label class="text-[10px] sm:text-[11px] font-extrabold text-gray-900 truncate px-0.5 text-center min-w-0">1 kg · <span class="text-[#C62828]">${formatCLP(p.price)}</span></span>
                <button type="button" onclick="event.preventDefault(); stepCardQty(this, 1)" class="p-1 rounded hover:bg-white text-gray-700 font-bold text-xs shrink-0" aria-label="Aumentar">+</button>
              </div>
            ` : ''}
            <button 
              onclick="addFromCard(this)" 
              class="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#D32F2F] to-[#B71C1C] hover:from-[#E53935] hover:to-[#9A0007] text-white text-[11px] sm:text-xs font-black flex items-center justify-center gap-1.5 shadow-sm hover:shadow-md hover:shadow-red-900/20 transition-all duration-200 active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-[#B71C1C]"
              aria-label="Añadir ${p.name} al Carrito"
            >
              <i data-lucide="shopping-cart" class="w-3.5 h-3.5 shrink-0"></i>
              <span class="truncate">Añadir al Carrito</span>
            </button>
          `}

          <div class="grid grid-cols-2 gap-1.5">
            ${isFreeOrQuote ? `
              <a 
                href="catalogo_pizzerias_vallelindo.pdf" 
                target="_blank" 
                class="py-1.5 px-2 bg-neutral-900 hover:bg-black text-white text-[10px] sm:text-[11px] font-bold rounded-lg flex items-center justify-center gap-0.5 transition-all active:scale-[0.97] truncate shadow-xs" 
                title="Ver Catálogo PDF"
              >
                📄 PDF Oficial
              </a>
            ` : `
              <button 
                onclick="quickBuyFromCard(this)" 
                class="py-1.5 px-2 bg-neutral-900 hover:bg-black text-white text-[10px] sm:text-[11px] font-bold rounded-lg flex items-center justify-center gap-0.5 transition-all active:scale-[0.97] truncate shadow-xs focus-visible:ring-2 focus-visible:ring-black" 
                title="Compra Rápida"
                aria-label="Compra rápida de ${p.name}"
              >
                ⚡ <span class="hidden sm:inline">Compra </span>Rápida
              </button>
            `}
            <a 
              href="https://wa.me/56987907981?text=${encodeURIComponent(`Hola Valle Lindo! Deseo consultar información y precio mayorista de: ${p.name} (SKU: ${p.sku})`)}" 
              target="_blank" 
              rel="noopener noreferrer"
              class="py-1.5 px-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300/70 text-[10px] sm:text-[11px] font-bold rounded-lg flex items-center justify-center gap-0.5 truncate text-center transition-all active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-emerald-600" 
              title="Cotizar por WhatsApp"
              aria-label="Consultar precio mayorista de ${p.name} por WhatsApp"
            >
              💬 WhatsApp
            </a>
          </div>
        </div>
      </div>
    </article>
  `;
}

// Búsqueda predictiva global (con debounce para óptimo INP)
function setupGlobalSearch() {
  const inputs = document.querySelectorAll(".global-search-input");
  const dropdown = document.getElementById("searchDropdown");
  let debounceTimer = null;

  inputs.forEach(input => {
    input.addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      if (!dropdown) return;

      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        if (q.length < 2) {
          dropdown.classList.add("hidden");
          return;
        }

        const results = PRODUCTS_DATA.filter(p => 
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q)
        ).slice(0, 5);

        if (results.length === 0) {
          dropdown.innerHTML = `<div class="p-4 text-center text-xs text-gray-500">No se encontraron productos para "${q}"</div>`;
        } else {
          dropdown.innerHTML = `
            <div class="p-2 bg-gray-50 text-[11px] font-bold text-gray-600 border-b border-gray-100 flex justify-between">
              <span>Resultados sugeridos (${results.length})</span>
              <span class="text-[#B71C1C]">Precios Mayoristas</span>
            </div>
            <div class="divide-y divide-gray-100">
              ${results.map(r => `
                <a href="producto.html?slug=${r.slug}" class="p-3 flex items-center gap-3 hover:bg-gray-50 transition-colors">
                  <img src="${encodeURI(r.image)}" alt="${r.name}" width="40" height="40" loading="lazy" decoding="async" class="w-10 h-10 object-cover rounded-lg bg-gray-100 border border-gray-200 shrink-0" />
                  <div class="flex-1 min-w-0">
                    <div class="text-xs font-bold text-gray-900 truncate">${r.name}</div>
                    <div class="text-[10px] text-gray-500 font-mono">SKU: ${r.sku} • ${r.unit}</div>
                  </div>
                  <div class="text-xs font-black text-[#B71C1C] shrink-0">${formatCLP(r.price)}</div>
                </a>
              `).join("")}
            </div>
            <div class="p-2 bg-gray-50 text-center border-t border-gray-100">
              <a href="catalogo.html?q=${encodeURIComponent(q)}" class="text-xs font-bold text-[#B71C1C] hover:underline">Ver todos los resultados</a>
            </div>
          `;
        }
        dropdown.classList.remove("hidden");
      }, 110);
    });
  });

  document.addEventListener("click", (e) => {
    if (dropdown && !e.target.closest(".global-search-container")) {
      dropdown.classList.add("hidden");
    }
  });
}

// Helpers de Navegación Móvil
function toggleMobileNav() {
  const drawer = document.getElementById("mobileNavDrawer");
  if (!drawer) return;
  drawer.classList.toggle("hidden");
  const isOpen = !drawer.classList.contains("hidden");
  drawer.setAttribute("aria-hidden", isOpen ? "false" : "true");
  document.body.style.overflow = isOpen ? "hidden" : "";
}

function closeMobileNav() {
  const drawer = document.getElementById("mobileNavDrawer");
  if (!drawer) return;
  drawer.classList.add("hidden");
  drawer.setAttribute("aria-hidden", "true");
  const cartDrawer = document.getElementById("cartDrawer");
  if (!cartDrawer || cartDrawer.classList.contains("hidden")) {
    document.body.style.overflow = "";
  }
}

function toggleMobileFilters() {
  const filterBox = document.getElementById("catalogFilterSidebar");
  const filterBtnText = document.getElementById("mobileFilterToggleText");
  const filterIcon = document.getElementById("mobileFilterIcon");
  if (!filterBox) return;

  filterBox.classList.toggle("hidden");
  const isHidden = filterBox.classList.contains("hidden");
  if (filterBtnText) {
    filterBtnText.textContent = isHidden ? "Mostrar Filtros" : "Ocultar Filtros";
  }
  if (filterIcon) {
    filterIcon.setAttribute("data-lucide", isHidden ? "sliders-horizontal" : "x");
    if (window.lucide) lucide.createIcons();
  }
}

// Notificación automática de venta por correo al administrador (vallelindocl@gmail.com)
async function sendSaleEmailNotification(orderPayload) {
  if (!orderPayload || !orderPayload.orderNum) {
    return { sent: false, skipped: true, reason: 'missing_order' };
  }

  const dedupKey = `valle_email_notified_${orderPayload.orderNum}`;
  try {
    if (localStorage.getItem(dedupKey)) {
      return { sent: true, alreadyNotified: true };
    }
  } catch (_) {}

  const endpoints = ['/api/notify-sale', '/.netlify/functions/notify-sale'];
  for (const url of endpoints) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
        keepalive: true
      });
      if (res.status === 404 || res.status === 405) {
        continue;
      }
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.sent) {
        try {
          localStorage.setItem(dedupKey, new Date().toISOString());
        } catch (_) {}
        return { sent: true, provider: data.provider || 'server', data };
      }
      return { sent: false, status: res.status, error: data.error || 'Error enviando notificación' };
    } catch (err) {
      console.warn(`Error contactando ${url} para notificación de venta:`, err);
    }
  }

  return { sent: false, error: 'No se pudo contactar el servicio de notificaciones.' };
}

// Inicialización & Accesibilidad Teclado (ESC cierra drawers y búsqueda)
document.addEventListener("DOMContentLoaded", () => {
  updateBadges();
  setupGlobalSearch();
  if (window.lucide) lucide.createIcons();

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const cartDrawer = document.getElementById("cartDrawer");
    if (cartDrawer && !cartDrawer.classList.contains("hidden")) {
      closeCartDrawer();
    }
    const mobileDrawer = document.getElementById("mobileNavDrawer");
    if (mobileDrawer && !mobileDrawer.classList.contains("hidden")) {
      closeMobileNav();
    }
    const dropdown = document.getElementById("searchDropdown");
    if (dropdown && !dropdown.classList.contains("hidden")) {
      dropdown.classList.add("hidden");
    }
  });
});

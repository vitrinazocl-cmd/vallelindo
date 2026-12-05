// ========================================================
// COMERCIALIZADORA VALLE LINDO - CORE ENGINE & DATA
// ========================================================

const PRODUCTS_DATA = [
  {
    "id": "prod-catalogo-general-muestrario",
    "slug": "catalogo-oficial-valle-lindo-muestrario",
    "name": "Catálogo General Valle Lindo & Degustación Mayorista",
    "brand": "Valle Lindo Comercializadora",
    "sku": "CAT-OFICIAL-VL",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Institucional",
    "price": 0,
    "originalPrice": 0,
    "discountPercent": 0,
    "stock": 999,
    "stockStatus": "in_stock",
    "unit": "Catálogo digital & Muestrario comercial B2B",
    "weight": "Digital / Físico",
    "origin": "Chile / Venezuela",
    "rating": 5.0,
    "reviewCount": 115,
    "image": "assets/products/clean/prod-catalogo-general-muestrario.jpg",
    "shortDescription": "¡Calidad que se siente, sabor que se recuerda! Carnes de primera calidad, quesos seleccionados y ahumados con despachos rápidos y confiables a todo Chile.",
    "description": "Accede a la lista de precios mayoristas completa y solicita asesoría comercial personalizada para tu negocio, restaurante, pizzería o tequeñería.",
    "storage": "Disponible en línea o vía WhatsApp.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 0,
        "label": "Cotización Gratuita"
      }
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "catalogo",
      "valle lindo",
      "mayorista",
      "degustacion",
      "precios"
    ],
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-queso-llanero-barra",
    "slug": "queso-llanero-por-barra-santa-barbara",
    "name": "Queso Llanero Artesanal por Barra (Santa Bárbara R&C)",
    "brand": "Santa Bárbara R&C",
    "sku": "QUE-LLAN-BARRA",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Llanero",
    "price": 7990,
    "originalPrice": 8990,
    "discountPercent": 11,
    "stock": 250,
    "stockStatus": "in_stock",
    "unit": "Barra sellada (Precio por Kilo)",
    "weight": "Por Kilo",
    "origin": "Venezuela / Elaboración Certificada",
    "rating": 5.0,
    "reviewCount": 184,
    "image": "assets/products/clean/prod-queso-llanero-barra.jpg",
    "shortDescription": "Precio por kilo: $7.990/kg | Pieza completa en barra (~5 kg): $39.950 aprox. Precio por barra $7.990/kg | Desde 20 kg $7.690/kg | Desde 60 kg $7.390/kg. 100% Leche bovina, sabor auténtico que hace la diferencia.",
    "description": "Auténtico queso llanero blanco tradicional, con consistencia firme, textura ideal para rallar fino o freír en la plancha sin desarmarse. Excelente punto de sal para tequeños, empanadas, arepas y cachapas.",
    "storage": "Mantener refrigerado entre 2°C y 5°C.",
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
      "arepas",
      "tequeños",
      "mayorista"
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 5,
    "pieceWeight": "~5 kg",
    "piecePrice": 39950,
    "pieceLabel": "Pieza completa (~5 kg): $39.950",
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-queso-llanero-kilo",
    "slug": "queso-llanero-presentacion-kilo-santa-barbara",
    "name": "Queso Llanero Formato Kilo Sellado (Santa Bárbara R&C)",
    "brand": "Santa Bárbara R&C",
    "sku": "QUE-LLAN-1K",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Llanero",
    "price": 7990,
    "originalPrice": 8990,
    "discountPercent": 11,
    "stock": 200,
    "stockStatus": "in_stock",
    "unit": "Pieza sellada al vacío 1 kg",
    "weight": "1 kg",
    "origin": "Venezuela / Santa Bárbara",
    "rating": 4.9,
    "reviewCount": 97,
    "image": "assets/products/clean/prod-queso-llanero-kilo.jpg",
    "shortDescription": "Precio pieza 1 kg sellada: $7.990 | Desde 2 cajas: $7.590/kg. Desde 1 caja $7.990 el kilo | Desde 2 cajas $7.590 el kilo. 100% Leche Bovina. Ingredientes: Leche de vaca pasteurizada, sal, cuajo, cloruro de calcio.",
    "description": "Presentación individual de 1 kilo envasado higiénicamente al vacío. Perfecto para negocios gastronómicos que requieren control exacto de porciones y rotación continua.",
    "storage": "Conservar refrigerado entre 2°C y 6°C.",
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
      "formato kilo",
      "caja",
      "santa barbara"
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 1,
    "pieceWeight": "Pieza 1 kg",
    "piecePrice": 7990,
    "pieceLabel": "Pieza completa (1 kg): $7.990",
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-queso-guayanes",
    "slug": "queso-guayanes-artesanal-santa-barbara",
    "name": "Queso Guayanés Artesanal Cremoso (Santa Bárbara R&C)",
    "brand": "Santa Bárbara R&C",
    "sku": "QUE-GUAY-KG",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Guayanés",
    "price": 7590,
    "originalPrice": 8590,
    "discountPercent": 12,
    "stock": 110,
    "stockStatus": "in_stock",
    "unit": "Por Kilo",
    "weight": "1 kg",
    "origin": "Venezuela",
    "rating": 5.0,
    "reviewCount": 112,
    "image": "assets/products/clean/prod-queso-guayanes.jpg",
    "shortDescription": "Precio por kilo / formato 1 kg: $7.590. 100% Leche bovina. $7.590 el kilo. Sabor auténtico que hace la diferencia, textura suave y untuosa inigualable.",
    "description": "El tradicional queso Guayanés venezolano, de textura elástica, blanda y cremosa, con un suave toque salino. Se derrite sutilmente con el calor de la cachapa o la arepa recién salida del budare.",
    "storage": "Mantener refrigerado entre 2°C y 6°C.",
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
      "cachapas",
      "arepas",
      "santa barbara"
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 1,
    "pieceWeight": "Formato 1 kg",
    "piecePrice": 7590,
    "pieceLabel": "Pieza cuña (1 kg): $7.590",
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-queso-mano-arepero",
    "slug": "queso-de-mano-arepero-santa-barbara",
    "name": "Queso de Mano Arepero Artesanal (Santa Bárbara R&C)",
    "brand": "Santa Bárbara R&C",
    "sku": "QUE-MANO-AREP",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Queso de Mano",
    "price": 7590,
    "originalPrice": 8590,
    "discountPercent": 12,
    "stock": 90,
    "stockStatus": "in_stock",
    "unit": "Por Kilo (Ruedas tamaño arepa)",
    "weight": "1 kg",
    "origin": "Venezuela",
    "rating": 4.9,
    "reviewCount": 84,
    "image": "assets/products/clean/prod-queso-mano-arepero.jpg",
    "shortDescription": "Precio por kilo (paquete ruedas tamaño arepa): $7.590. 100% Leche bovina. Libre de gluten. $7.590 el kilo. Tamaño perfecto para rellenar arepas con capas suaves e hiladas.",
    "description": "Queso hilado en capas concéntricas con la técnica ancestral de los llanos. Textura jugosa que al morder desprende toda la frescura de la leche entera pasteurizada.",
    "storage": "Conservar refrigerado entre 2°C y 6°C.",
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
    "isFeatured": false,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "quesos",
      "queso de mano",
      "arepero",
      "venezolano",
      "hilado"
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 1,
    "pieceWeight": "Paquete 1 kg",
    "piecePrice": 7590,
    "pieceLabel": "Paquete ruedas (1 kg): $7.590",
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-queso-mano-cachapero",
    "slug": "queso-de-mano-cachapero-santa-barbara",
    "name": "Queso de Mano Cachapero Rueda Grande (Santa Bárbara R&C)",
    "brand": "Santa Bárbara R&C",
    "sku": "QUE-MANO-CACH",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Queso de Mano",
    "price": 7590,
    "originalPrice": 8590,
    "discountPercent": 12,
    "stock": 95,
    "stockStatus": "in_stock",
    "unit": "Por Kilo (Ruedas grandes para cachapas)",
    "weight": "1 kg",
    "origin": "Venezuela",
    "rating": 5.0,
    "reviewCount": 105,
    "image": "assets/products/clean/prod-queso-mano-cachapero.jpg",
    "shortDescription": "Precio por kilo (rueda grande tamaño cachapa): $7.590. 100% Leche bovina natural. $7.590 el kilo. Diámetro amplio especial para abrazar la cachapa con fundido suave.",
    "description": "La estrella de las cachaperas. Ruedas grandes de queso hilado artesanal que cubren por completo la cachapa caliente. Sabor lácteo fresco y punto de sal exacto.",
    "storage": "Conservar refrigerado entre 2°C y 6°C.",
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
      "rueda grande"
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 1,
    "pieceWeight": "Rueda 1 kg",
    "piecePrice": 7590,
    "pieceLabel": "Rueda grande (1 kg): $7.590",
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-queso-de-ano",
    "slug": "queso-de-ano-madurado-santa-barbara",
    "name": "Queso de Año Madurado Intenso (Santa Bárbara R&C)",
    "brand": "Santa Bárbara R&C",
    "sku": "QUE-ANO-MAD",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Madurados",
    "price": 2790,
    "originalPrice": 3290,
    "discountPercent": 15,
    "stock": 140,
    "stockStatus": "in_stock",
    "unit": "200g ($2.790) / 400g ($4.290)",
    "weight": "200g / 400g",
    "origin": "Venezuela",
    "rating": 4.9,
    "reviewCount": 78,
    "image": "assets/products/clean/prod-queso-de-ano.jpg",
    "shortDescription": "Presentación 200g $2.790 | Presentación 400g $4.290. 100% natural, sabor fuerte, seco y salado ideal para rallar sobre arepas y pastas.",
    "description": "Queso madurado por meses hasta alcanzar una pasta dura, seca y quebradiza. Su sabor punzante y aromático rinde el doble al rallarse en hebras finas.",
    "storage": "Refrigerado 2°C a 6°C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 2790,
        "label": "Formato 200g ($2.790)"
      },
      {
        "minQty": 1,
        "price": 4290,
        "label": "Formato 400g ($4.290)"
      },
      {
        "minQty": 10,
        "price": 3890,
        "label": "10+ unidades 400g ($3.890 c/u)"
      }
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "quesos",
      "queso de año",
      "rallar",
      "madurado",
      "arepas"
    ],
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-queso-madurado-premium",
    "slug": "queso-madurado-premium-santa-barbara",
    "name": "Queso Madurado Selección Especial (Santa Bárbara R&C)",
    "brand": "Santa Bárbara R&C",
    "sku": "QUE-MAD-ESP-KG",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Madurados",
    "price": 8490,
    "originalPrice": 9490,
    "discountPercent": 11,
    "stock": 75,
    "stockStatus": "in_stock",
    "unit": "Por Kilo",
    "weight": "1 kg",
    "origin": "Venezuela",
    "rating": 5.0,
    "reviewCount": 62,
    "image": "assets/products/clean/prod-queso-madurado-premium.jpg",
    "shortDescription": "Precio por kilo: $8.490/kg | Pieza completa en bloque (~5 kg): $42.450 aprox. Precio por kilo $8.490. 100% Leche bovina. Maduración premium, sabor intenso y consistencia firme perfecta para picar o rallar.",
    "description": "Queso de curación controlada con textura firme y notas lácteas concentradas. Ideal para tablas de degustación, acompañamiento con vinos o recetas de alta gastronomía.",
    "storage": "Mantener refrigerado entre 2°C y 6°C.",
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
      "tabla de quesos",
      "santa barbara"
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 5,
    "pieceWeight": "~5 kg",
    "piecePrice": 42450,
    "pieceLabel": "Pieza completa (~5 kg): $42.450",
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-queso-gouda-santa-barbara",
    "slug": "queso-gouda-barra-santa-barbara",
    "name": "Queso Gouda Barra Tradicional (Santa Bárbara R&C)",
    "brand": "Santa Bárbara R&C",
    "sku": "QUE-GOUDA-BARRA",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Gouda",
    "price": 7290,
    "originalPrice": 8190,
    "discountPercent": 11,
    "stock": 130,
    "stockStatus": "in_stock",
    "unit": "Kilo (Caja de 20 kg aprox)",
    "weight": "Por Kilo",
    "origin": "Venezuela / Chile",
    "rating": 4.9,
    "reviewCount": 77,
    "image": "assets/products/clean/prod-queso-gouda-santa-barbara.jpg",
    "shortDescription": "Precio por kilo: $7.290/kg | Pieza completa en barra (~5 kg): $36.450 aprox. Desde 1 caja $7.290 el kilo | Desde 60 kilos $6.990 el kilo. Sabor suave y cremoso, 100% leche bovina sin gluten, ideal para toda ocasión.",
    "description": "Queso Gouda madurado con ojos pequeños y pasta semidura dorada. Se funde con facilidad sin quemarse, brindando excelente color y sabor en sándwiches, hamburguesas y gratinados.",
    "storage": "Mantener refrigerado entre 2°C y 6°C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 7290,
        "label": "Caja 20 kg ($7.290/kg)"
      },
      {
        "minQty": 60,
        "price": 6990,
        "label": "Desde 60 kg ($6.990/kg)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "quesos",
      "queso gouda",
      "gouda barra",
      "sandwiches",
      "gratinar"
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 5,
    "pieceWeight": "~5 kg",
    "piecePrice": 36450,
    "pieceLabel": "Pieza completa (~5 kg): $36.450",
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-queso-mantecoso-valdivia",
    "slug": "queso-mantecoso-el-orgullo-de-valdivia",
    "name": "Queso Mantecoso Tradicional (El Orgullo de Valdivia)",
    "brand": "El Orgullo de Valdivia",
    "sku": "QUE-MANT-VALD",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Mantecoso",
    "price": 8790,
    "originalPrice": 9690,
    "discountPercent": 9,
    "stock": 115,
    "stockStatus": "in_stock",
    "unit": "Kilo (Caja 20 kg aprox)",
    "weight": "Por Kilo",
    "origin": "Chile - Valdivia",
    "rating": 5.0,
    "reviewCount": 134,
    "image": "assets/products/clean/prod-queso-mantecoso-valdivia.jpg",
    "shortDescription": "Precio por kilo: $8.790/kg | Pieza completa en barra (~5 kg): $43.950 aprox. Desde 1 caja $8.790 el kilo | Desde 60 kilos $8.290 el kilo. Sabor suave y cremoso que nos representa, libre de gluten.",
    "description": "El auténtico queso mantecoso del sur de Chile. Textura tierna, elástica y cremosa que se funde en boca con notas a mantequilla fresca. El favorito para empanadas de queso, sándwiches de campo y picoteos.",
    "storage": "Mantener refrigerado entre 2°C y 6°C.",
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
      "sur de chile",
      "empanadas"
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 5,
    "pieceWeight": "~5 kg",
    "piecePrice": 43950,
    "pieceLabel": "Pieza completa (~5 kg): $43.950",
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-queso-mozzarella-barra-pampa",
    "slug": "queso-mozzarella-barra-pampa-cheese-kg",
    "name": "Queso Mozzarella en Barra Pampa Cheese (Por Kilo)",
    "brand": "Pampa Cheese",
    "sku": "QUE-MOZZ-PAMPA-KG",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Mozzarella & Pizzería",
    "price": 6790,
    "originalPrice": 7590,
    "discountPercent": 11,
    "stock": 160,
    "stockStatus": "in_stock",
    "unit": "Kilo (Caja 20 kg aprox)",
    "weight": "Por Kilo",
    "origin": "Chile / Argentina",
    "rating": 4.9,
    "reviewCount": 89,
    "image": "assets/products/clean/prod-queso-mozzarella-barra-pampa.jpg",
    "shortDescription": "Precio por kilo: $6.790/kg | Pieza completa en barra (~5 kg): $33.950 aprox. Desde 1 caja $6.790 el kilo | Desde 60 kilos $6.490 el kilo. Sabor suave y elástico, fundido uniforme ideal para derretir.",
    "description": "Mozzarella de primera calidad gastronómica. Hebra elástica larga, dorado perfecto sin aceitar y aroma lácteo suave que realza cualquier preparación caliente.",
    "storage": "Mantener refrigerado entre 2°C y 6°C.",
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
      "pampa cheese",
      "pizzeria",
      "quesos",
      "barra",
      "queso pizza",
      "pizza",
      "fundido",
      "mozzarella"
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 5,
    "pieceWeight": "~5 kg",
    "piecePrice": 33950,
    "pieceLabel": "Pieza completa (~5 kg): $33.950",
    "categories": [
      "quesos",
      "pizzeria"
    ]
  },
  {
    "id": "prod-queso-mozzarella-barra-1k",
    "slug": "queso-mozzarella-barra-1kg-sellada",
    "name": "Queso Mozzarella Barra Formato 1 kg (Caja 4 kg)",
    "brand": "Valle Lindo Select",
    "sku": "QUE-MOZZ-1K-CJ4",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Mozzarella",
    "price": 7990,
    "originalPrice": 8890,
    "discountPercent": 10,
    "stock": 120,
    "stockStatus": "in_stock",
    "unit": "Pieza 1 kg ($7.990) / Caja 4 kg ($31.160)",
    "weight": "1 kg / 4 kg",
    "origin": "Chile / 100% Leche Bovina",
    "rating": 4.8,
    "reviewCount": 64,
    "image": "assets/products/clean/prod-queso-mozzarella-barra-1k.jpg",
    "shortDescription": "Barra sellada 1 kg: $7.990 | Caja 4 kg (4 barras): $31.160 ($7.790/kg). Desde 1 kilo $7.990 | Caja de 4 kilos por $31.160 ($7.790/kg). 100% Leche bovina, libre de gluten, elasticidad superior.",
    "description": "Formato práctico de 1 kilo diseñado para rotación rápida sin mermas. Ideal para cafeterías, restaurantes medianos y preparaciones caseras de alto nivel.",
    "storage": "Refrigerado 2°C a 6°C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 7990,
        "label": "1 Kilo ($7.990)"
      },
      {
        "minQty": 4,
        "price": 7790,
        "label": "Caja 4 kg ($31.160 total)"
      }
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "quesos",
      "mozzarella 1kg",
      "caja 4kg",
      "derretir",
      "pizzas"
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 1,
    "pieceWeight": "Barra 1 kg",
    "piecePrice": 7990,
    "pieceLabel": "Pieza barra (1 kg): $7.990",
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-queso-gouda-sucedaneo-barra",
    "slug": "queso-gouda-sucedaneo-la-gogaive-barra",
    "name": "Queso Gouda Sucedáneo Económico (La Gogaive Barra 3.2 kg)",
    "brand": "La Gogaive",
    "sku": "QUE-GOUDA-SUC-32K",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Sucedáneos",
    "price": 5490,
    "originalPrice": 6290,
    "discountPercent": 13,
    "stock": 110,
    "stockStatus": "in_stock",
    "unit": "Kilo (Barra aprox 3.2 kg)",
    "weight": "3.2 kg aprox.",
    "origin": "Chile",
    "rating": 4.8,
    "reviewCount": 51,
    "image": "assets/products/clean/prod-queso-gouda-sucedaneo-barra.jpg",
    "shortDescription": "Precio por kilo: $5.490/kg | Barra completa (~3.2 kg): $17.568 aprox. Precio desde 1 kilo $5.490 el kilo. Barra de aprox 3.2 kg. Sabor suave y cremoso, sin colorantes artificiales, ideal para maximizar margen.",
    "description": "Producto lácteo sabor Gouda de óptimo rendimiento culinario. Funde rápido y homogéneo con un costo por kilo sumamente competitivo para locales de alto volumen.",
    "storage": "Mantener refrigerado entre 2°C y 6°C.",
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
      "pizzeria",
      "quesos",
      "barra",
      "economico",
      "pizza",
      "gouda sucedaneo",
      "la gogaive"
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 3.2,
    "pieceWeight": "~3.2 kg",
    "piecePrice": 17568,
    "pieceLabel": "Pieza completa (~3.2 kg): $17.568",
    "categories": [
      "quesos",
      "pizzeria"
    ]
  },
  {
    "id": "prod-natillas-santa-barbara",
    "slug": "natillas-cremosas-dulce-santa-barbara",
    "name": "Natillas Tradicionales Venezolanas (Santa Bárbara R&C)",
    "brand": "Santa Bárbara R&C",
    "sku": "LAC-NAT-SB",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Lácteos Dulces",
    "price": 1990,
    "originalPrice": 2490,
    "discountPercent": 20,
    "stock": 160,
    "stockStatus": "in_stock",
    "unit": "250g ($1.990) / 500g ($3.190)",
    "weight": "250g / 500g",
    "origin": "Venezuela",
    "rating": 5.0,
    "reviewCount": 82,
    "image": "assets/products/clean/prod-natillas-santa-barbara.jpg",
    "shortDescription": "Presentación 250g $1.990 | Presentación 500g $3.190. 100% Leche bovina, suave, cremosa y deliciosa, libre de gluten. ¡El postre que todos aman!",
    "description": "Postre lácteo artesanal tradicional elaborado con pura leche entera de vaca. Su textura aterciopelada y sabor dulce natural lo convierten en el complemento favorito de niños y adultos.",
    "storage": "Mantener refrigerado 2°C a 6°C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 1990,
        "label": "Pote 250g ($1.990)"
      },
      {
        "minQty": 1,
        "price": 3190,
        "label": "Pote 500g ($3.190)"
      },
      {
        "minQty": 12,
        "price": 2890,
        "label": "Docena 500g ($2.890 c/u)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "lacteos",
      "natillas",
      "postre",
      "venezolano",
      "dulce de leche"
    ],
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-suero-criollo-santa-barbara",
    "slug": "suero-criollo-cremoso-santa-barbara",
    "name": "Suero Criollo Cremoso Llanero (Santa Bárbara R&C 500ml)",
    "brand": "Santa Bárbara R&C",
    "sku": "LAC-SUERO-500",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Sueros",
    "price": 2190,
    "originalPrice": 2690,
    "discountPercent": 19,
    "stock": 180,
    "stockStatus": "in_stock",
    "unit": "Normal 500ml ($2.190) / Picante 500ml ($2.390)",
    "weight": "500 ml",
    "origin": "Venezuela",
    "rating": 5.0,
    "reviewCount": 129,
    "image": "assets/products/clean/prod-suero-criollo-santa-barbara.jpg",
    "shortDescription": "Suero Normal Cremoso 500ml: $2.190 | Suero Picante Cremoso 500ml: $2.390. 100% leche bovina, libre de gluten, textura cremosa ideal para arepas.",
    "description": "El auténtico suero de leche llanero pasteurizado. De acidez equilibrada y cuerpo espeso, perfecto para acompañar arepas calientes, empanadas, yuca frita y tostones.",
    "storage": "Conservar refrigerado 2°C a 6°C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 2190,
        "label": "Normal 500ml ($2.190)"
      },
      {
        "minQty": 1,
        "price": 2390,
        "label": "Picante 500ml ($2.390)"
      },
      {
        "minQty": 12,
        "price": 1950,
        "label": "Caja 12 un. ($1.950 c/u)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "isOffer": false,
    "tags": [
      "lacteos",
      "suero",
      "suero criollo",
      "picante",
      "arepas"
    ],
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-mantequilla-santa-barbara",
    "slug": "mantequilla-con-sal-100-leche-santa-barbara",
    "name": "Mantequilla con Sal 100% Leche Bovina (Santa Bárbara 250g)",
    "brand": "Santa Bárbara R&C",
    "sku": "LAC-MANT-250",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Lácteos",
    "price": 2390,
    "originalPrice": 2890,
    "discountPercent": 17,
    "stock": 150,
    "stockStatus": "in_stock",
    "unit": "Pote 250g ($2.390 la unidad)",
    "weight": "250g",
    "origin": "Venezuela / Santa Bárbara",
    "rating": 4.9,
    "reviewCount": 71,
    "image": "assets/products/clean/prod-mantequilla-santa-barbara.jpg",
    "shortDescription": "Presentación 250 gramos $2.390 la unidad. 100% leche bovina, con sal, libre de gluten. Sabor auténtico que realza cada receta.",
    "description": "Mantequilla cremosa pura de leche entera con el toque exacto de sal. Textura suavemente untable a temperatura ambiente y aroma lácteo inigualable para panes, arepas y repostería.",
    "storage": "Mantener refrigerado 2°C a 6°C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 2390,
        "label": "Unidad 250g ($2.390)"
      },
      {
        "minQty": 12,
        "price": 2100,
        "label": "Pack 12 un. ($2.100 c/u)"
      }
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "lacteos",
      "mantequilla",
      "con sal",
      "santa barbara",
      "untable"
    ],
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-tequenos-artesanales-20u",
    "slug": "tequenos-queso-artesanales-20-unidades",
    "name": "Tequeños Artesanales de Queso (Bandeja 20 Unidades)",
    "brand": "Santa Bárbara R&C",
    "sku": "QUE-TEQ-20U",
    "category": "quesos",
    "categoryName": "Quesos",
    "subCategory": "Tequeños",
    "price": 6890,
    "originalPrice": 7990,
    "discountPercent": 14,
    "stock": 130,
    "stockStatus": "in_stock",
    "unit": "Paquete 20 unidades congeladas",
    "weight": "700g aprox.",
    "origin": "Venezuela / Chile",
    "rating": 5.0,
    "reviewCount": 160,
    "image": "assets/products/clean/prod-tequenos-artesanales-20u.jpg",
    "shortDescription": "Presentación 20 unidades por $6.890 el paquete. Crujientes por fuera, cremosos por dentro con generoso relleno de queso llanero. Listos para freír u hornear.",
    "description": "Los auténticos tequeños venezolanos elaborados con masa fina hojaldrada y un bloque entero de queso llanero fundente. Ideales para fiestas, cócteles, eventos y venta rápida en locales gastronómicos.",
    "storage": "Mantener congelado a -18°C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 6890,
        "label": "1 a 4 paquetes ($6.890)"
      },
      {
        "minQty": 5,
        "price": 6490,
        "label": "5 a 19 paq. ($6.490 c/u)"
      },
      {
        "minQty": 20,
        "price": 5990,
        "label": "20+ paq. mayorista ($5.990 c/u)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "isOffer": false,
    "tags": [
      "tequeños",
      "pasapalos",
      "queso llanero",
      "congelados",
      "fiesta"
    ],
    "categories": [
      "quesos"
    ]
  },
  {
    "id": "prod-queso-granulado-2k",
    "slug": "queso-granulado-pampa-cheese-bolsa-2kg",
    "name": "Queso Granulado Hebras Bolsa 2 kg (Pampa Cheese)",
    "brand": "Pampa Cheese",
    "sku": "QUE-GRAN-2K",
    "category": "pizzeria",
    "categoryName": "Productos para Pizzería",
    "subCategory": "Mozzarella",
    "price": 6690,
    "originalPrice": 7490,
    "discountPercent": 11,
    "stock": 140,
    "stockStatus": "in_stock",
    "unit": "Kilo (Bolsa de 2 kg a $13.380)",
    "weight": "2 kg",
    "origin": "Chile / Argentina",
    "rating": 5.0,
    "reviewCount": 96,
    "image": "assets/products/clean/prod-queso-granulado-2k.jpg",
    "shortDescription": "Precio por kilo: $6.690/kg | Bolsa completa 2 kg: $13.380. Por bolsa 2 kg: $6.690/kg | Caja 20 kg: $5.990/kg | Desde 80 kg: $5.690/kg. Más sabor y mejor rendimiento para hornos.",
    "description": "Queso granulado suelto IQF. Ahorra mano de obra y tiempo en cocina: se esparce de forma pareja sobre pizzas, lasañas y gratinados sin aglomerarse.",
    "storage": "Mantener refrigerado o congelado.",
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
      "quesos",
      "granulado",
      "rallado",
      "pizzas",
      "pampa cheese"
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 2,
    "pieceWeight": "Bolsa 2 kg",
    "piecePrice": 13380,
    "pieceLabel": "Bolsa completa (2 kg): $13.380",
    "categories": [
      "pizzeria"
    ]
  },
  {
    "id": "prod-salame-preferida-16k",
    "slug": "salame-premium-la-preferida-1-6kg",
    "name": "Salame Premium Curación Natural (La Preferida 1.6 kg)",
    "brand": "La Preferida",
    "sku": "PIZ-SALAME-16K",
    "category": "pizzeria",
    "categoryName": "Productos para Pizzería",
    "subCategory": "Fiambres Pizza",
    "price": 15990,
    "originalPrice": 17990,
    "discountPercent": 11,
    "stock": 70,
    "stockStatus": "in_stock",
    "unit": "Paquete 1.6 kg ($15.990 c/u)",
    "weight": "1.6 kg",
    "origin": "Chile / La Preferida",
    "rating": 5.0,
    "reviewCount": 59,
    "image": "assets/products/clean/prod-salame-preferida-16k.jpg",
    "shortDescription": "Presentación 1.6 kilos $15.990 el paquete | Desde 5 paquetes $15.490 c/u. Carne de cerdo seleccionada con curación natural, sabor intenso y especiado.",
    "description": "Salame madurado de perfil gourmet. Su condimentación tradicional y textura compacta permiten un laminado perfecto sin roturas, otorgando un aroma cautivador en pizzas horneadas.",
    "storage": "Mantener refrigerado entre 2°C y 6°C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 15990,
        "label": "1 a 4 paquetes ($15.990)"
      },
      {
        "minQty": 5,
        "price": 15490,
        "label": "5+ paquetes ($15.490 c/u)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "pizzeria",
      "salame",
      "la preferida",
      "embutidos",
      "pizza gourmet"
    ],
    "categories": [
      "pizzeria"
    ]
  },
  {
    "id": "prod-kit-pizzerias-asesoria",
    "slug": "kit-especial-abastecimiento-pizzerias",
    "name": "Catálogo & Asesoría Especial para Pizzerías y Emprendedores",
    "brand": "Valle Lindo Pizzerías",
    "sku": "PIZ-KIT-ASESOR",
    "category": "pizzeria",
    "categoryName": "Productos para Pizzería",
    "subCategory": "Institucional",
    "price": 0,
    "originalPrice": 0,
    "discountPercent": 0,
    "stock": 999,
    "stockStatus": "in_stock",
    "unit": "Catálogo especializado pizzerías & degustación técnica",
    "weight": "Digital / Presencial",
    "origin": "Chile",
    "rating": 5.0,
    "reviewCount": 88,
    "image": "assets/products/clean/prod-kit-pizzerias-asesoria.jpg",
    "shortDescription": "¡Los mejores ingredientes para el sabor que tus clientes merecen! Distribución especializada para pizzerías, restaurantes y emprendedores con abastecimiento confiable.",
    "description": "Solicita cotizaciones por volumen de queso mozzarella, salsas base, harinas, fiambres y condimentos con despacho programado directo a tu local.",
    "storage": "Contacto directo vía WhatsApp +56 9 8790 7981.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 0,
        "label": "Asesoría Gratuita"
      }
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "isOffer": false,
    "tags": [
      "pizzeria",
      "asesoria",
      "abastecimiento",
      "mozzarella",
      "restaurantes"
    ],
    "categories": [
      "pizzeria"
    ]
  },
  {
    "id": "prod-mozzarella-president-pizza",
    "slug": "queso-mozzarella-president-gourmet-pizza",
    "name": "Queso Mozzarella Président Gourmet Especial Pizzería (Por Kilo)",
    "brand": "Président",
    "sku": "PIZ-MOZZ-PRESID",
    "category": "pizzeria",
    "categoryName": "Productos para Pizzería",
    "subCategory": "Quesos Pizza",
    "price": 6980,
    "originalPrice": 7790,
    "discountPercent": 10,
    "stock": 190,
    "stockStatus": "in_stock",
    "unit": "Kilo en barra gastronómica",
    "weight": "Por Kilo",
    "origin": "Lactalis / Francia - Chile",
    "rating": 5.0,
    "reviewCount": 118,
    "image": "assets/products/clean/prod-mozzarella-president-pizza.jpg",
    "shortDescription": "Precio por kilo: $6.980/kg | Pieza completa en barra gastronómica (~5 kg): $34.900 aprox. Precio por kilo $6.980 | Desde 40 kilos $6.680/kg. Calidad europea superior, fundido cremoso de elasticidad legendaria para pizzas gourmet.",
    "description": "Elaborada bajo estándares internacionales de Président. Proporciona una cobertura lechosa sedosa con un dorado apetitoso y cero desprendimiento acuoso sobre la masa.",
    "storage": "Mantener refrigerado entre 2°C y 6°C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 6980,
        "label": "1 a 39 kg ($6.980/kg)"
      },
      {
        "minQty": 40,
        "price": 6680,
        "label": "Desde 40 kg ($6.680/kg)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "isOffer": false,
    "tags": [
      "pizzeria",
      "mozzarella president",
      "president",
      "gourmet",
      "pizzas artesanales"
    ],
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 5,
    "pieceWeight": "~5 kg",
    "piecePrice": 34900,
    "pieceLabel": "Pieza completa (~5 kg): $34.900",
    "categories": [
      "pizzeria"
    ]
  },
  {
    "id": "prod-pepperoni-pf-850g",
    "slug": "pepperoni-pf-laminado-pizzeria-850g",
    "name": "Pepperoni Laminado Pizza Sabor Intenso (PF 850 g)",
    "brand": "PF Alimentos",
    "sku": "PIZ-PEPP-PF-850",
    "category": "pizzeria",
    "categoryName": "Productos para Pizzería",
    "subCategory": "Fiambres Pizza",
    "price": 10990,
    "originalPrice": 12490,
    "discountPercent": 12,
    "stock": 115,
    "stockStatus": "in_stock",
    "unit": "Bolsa 850 gramos sellada",
    "weight": "850 g",
    "origin": "Chile / PF Alimentos",
    "rating": 5.0,
    "reviewCount": 132,
    "image": "assets/products/clean/prod-pepperoni-pf-850g.jpg",
    "shortDescription": "Precio por bolsa $10.990 | Desde 3 bolsas precio especial. Sabor ahumado irresistible, textura perfecta para pizzas gourmet.",
    "description": "El pepperoni más vendido en Chile de la marca PF. Rodajas calibradas listas para aplicar sobre el queso. No se encoge en exceso ni despide exceso de grasa.",
    "storage": "Mantener refrigerado 2°C a 5°C.",
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 10990,
        "label": "1 a 2 bolsas ($10.990)"
      },
      {
        "minQty": 3,
        "price": 9990,
        "label": "Desde 3 bolsas ($9.990 c/u)"
      }
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "isOffer": true,
    "tags": [
      "pizzeria",
      "pepperoni pf",
      "pf alimentos",
      "pizza pepperoni",
      "850g"
    ],
    "categories": [
      "pizzeria"
    ]
  },
  {
    "id": "prod-salsa-tomate-pomarola-1k",
    "slug": "salsa-tomate-pomarola-pizza-sauce-1kg",
    "name": "Salsa de Tomate Pomarola Pizza Sauce (1 kg)",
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
    "rating": 5.0,
    "reviewCount": 112,
    "image": "assets/products/clean/prod-salsa-tomate-pomarola-1k.jpg",
    "shortDescription": "Formato 1 Kilo: $2.990. Sabor casero y natural, lista para usar, textura espesa y acidez calibrada para pizzas artesanales.",
    "description": "Salsa espesa lista para usar elaborada con tomates maduros seleccionados. Sin exceso de agua para evitar humedecer la masa en el horno napolitano o a la piedra. Rinde de 8 a 10 pizzas medianas por bolsa.",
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
      "salsa de tomate",
      "pomarola",
      "pizza sauce",
      "1kg",
      "carozzi"
    ],
    "categories": [
      "pizzeria"
    ]
  },
  {
    "id": "prod-salsa-tomate-pomarola-3k",
    "slug": "salsa-tomate-pomarola-pizza-sauce-3kg",
    "name": "Salsa de Tomate Pomarola Pizza Sauce Grande (3 kg)",
    "brand": "Pomarola / Carozzi",
    "sku": "PIZ-SALSA-3K",
    "category": "pizzeria",
    "categoryName": "Productos para Pizzería",
    "subCategory": "Salsas Pizza",
    "price": 6690,
    "originalPrice": 7490,
    "discountPercent": 11,
    "stock": 210,
    "stockStatus": "in_stock",
    "unit": "Bolsa 3 kg gastronómica",
    "weight": "3 kg",
    "pricePerUnitLabel": "/ 3 kg ($2.230/kg)",
    "origin": "Chile / Carozzi",
    "rating": 5.0,
    "reviewCount": 185,
    "image": "assets/products/clean/prod-salsa-tomate-pomarola-3k.jpg",
    "shortDescription": "Presentación Mayorista 3 Kilos: $6.690 ($2.230 el kilo). Alto rendimiento y máximo ahorro para pizzerías de alto flujo.",
    "description": "Presentación institucional de 3 kilos ideal para cadenas y pizzerías de alta producción. Salsa espesa con consistencia pareja, color rojo intenso y condimentación equilibrada. Rinde entre 25 y 30 pizzas familiares por envase.",
    "storage": "Conservar en lugar fresco y seco; una vez abierto, refrigerar.",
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
      "salsa de tomate",
      "pomarola",
      "pizza sauce",
      "3kg",
      "institucional",
      "carozzi"
    ],
    "categories": [
      "pizzeria"
    ]
  },
  {
    "id": "prod-oregano-premium-500g",
    "slug": "oregano-seleccionado-premium-500g",
    "name": "Orégano Seleccionado Premium Aromático (500 g)",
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
    "origin": "Chile - Arica / Valle de Azapa",
    "rating": 5.0,
    "reviewCount": 64,
    "image": "assets/products/clean/prod-oregano-premium-500g.jpg",
    "shortDescription": "Presentación 500 gramos: $3.990. 100% natural, sin aditivos ni conservantes, calidad premium e intenso aroma que realza tus pizzas.",
    "description": "Hojas enteras seleccionadas de orégano chileno secadas a la sombra para preservar sus aceites esenciales volátiles (timol y carvacrol). Aroma fresco y potente al contacto con el queso fundido.",
    "storage": "Almacenar en lugar fresco, seco y oscuro bien cerrado.",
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
      "aromatico",
      "500g",
      "100% natural"
    ],
    "categories": [
      "pizzeria"
    ]
  },
  {
    "id": "prod-oregano-premium-1k",
    "slug": "oregano-seleccionado-premium-1kg",
    "name": "Orégano Seleccionado Premium Aromático Grande (1 kg)",
    "brand": "Valle Lindo Especias",
    "sku": "PIZ-OREG-1K",
    "category": "pizzeria",
    "categoryName": "Productos para Pizzería",
    "subCategory": "Especias Pizza",
    "price": 6990,
    "originalPrice": 7990,
    "discountPercent": 13,
    "stock": 175,
    "stockStatus": "in_stock",
    "unit": "Bolsa 1 Kilo Mayorista",
    "weight": "1 kg",
    "origin": "Chile - Arica / Valle de Azapa",
    "rating": 5.0,
    "reviewCount": 118,
    "image": "assets/products/clean/prod-oregano-premium-1k.jpg",
    "shortDescription": "Presentación Mayorista 1 Kilo: $6.990. Máximo rendimiento y aroma superior para cocinas y pizzerías de alto volumen.",
    "description": "Envase mayorista de 1 Kilo pensado para el uso intensivo en pizzerías, panaderías y fábricas de empanadas. Orégano calibrado, libre de polvo o ramas, con fragancia penetrante y color verde oliva natural.",
    "storage": "Almacenar en lugar seco y oscuro bien cerrado.",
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
      "aromatico",
      "1kg",
      "mayorista",
      "100% natural"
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
    "rating": 5.0,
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
    "rating": 5.0,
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
    "rating": 5.0,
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
    "rating": 5.0,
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
    "brand": "Santa Bárbara R&C",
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
      "carnes",
      "pizzeria"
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
    "rating": 5.0,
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
    this.shippingType = (savedShipping === "retiro_tienda" || savedShipping === "mas_8km" || savedShipping === "radio_8km")
      ? savedShipping
      : "radio_8km";
  }

  loadCart() {
    try {
      const data = localStorage.getItem("valle_lindo_cart");
      if (!data) return [];
      const parsed = JSON.parse(data);
      if (!Array.isArray(parsed)) return [];

      // Blindaje de integridad: Se re-valida contra el catálogo inmutable PRODUCTS_DATA
      return parsed.map(item => {
        if (!item || !item.product || !item.product.id) return null;
        const realProduct = PRODUCTS_DATA.find(p => p.id === item.product.id);
        if (!realProduct) return null;

        const qty = Math.max(1, Math.min(9999, parseInt(item.quantity, 10) || 1));
        const unitPrice = this.calculateUnitPrice(realProduct, qty);

        return {
          product: realProduct,
          quantity: qty,
          unitPrice: unitPrice,
          originalPrice: realProduct.originalPrice || realProduct.price
        };
      }).filter(Boolean);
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

  addItem(productId, qty = 1) {
    const product = PRODUCTS_DATA.find(p => p.id === productId || p.slug === productId);
    if (!product) return;

    const safeQty = Math.max(1, Math.min(999, parseInt(qty, 10) || 1));
    const existing = this.cart.find(i => i.product.id === product.id);
    let newQty = safeQty;
    if (existing) {
      newQty = Math.min(9999, existing.quantity + safeQty);
    }
    const unitPrice = this.calculateUnitPrice(product, newQty);

    if (existing) {
      existing.quantity = newQty;
      existing.unitPrice = unitPrice;
    } else {
      this.cart.push({
        product,
        quantity: newQty,
        unitPrice,
        originalPrice: product.originalPrice || product.price
      });
    }
    this.saveCart();
    if (typeof SecurityGuard !== 'undefined') {
      SecurityGuard.logAuditEvent('CART_ITEM_ADDED', 'INFO', { productId: product.id, qty: safeQty });
    }
    openCartDrawer();
  }

  updateQuantity(productId, qty) {
    const safeQty = parseInt(qty, 10) || 0;
    if (safeQty <= 0) return this.removeItem(productId);
    const item = this.cart.find(i => i.product.id === productId);
    if (item) {
      item.quantity = Math.min(9999, safeQty);
      item.unitPrice = this.calculateUnitPrice(item.product, item.quantity);
      this.saveCart();
    }
  }

  removeItem(productId) {
    this.cart = this.cart.filter(i => i.product.id !== productId);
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
    if (type === "retiro_tienda") {
      this.shippingType = "retiro_tienda";
    } else if (type === "mas_8km") {
      this.shippingType = "mas_8km";
    } else {
      this.shippingType = "radio_8km";
    }
    localStorage.setItem("valle_shipping_type", this.shippingType);
    this.notify();
  }

  getTotals() {
    const count = this.cart.reduce((sum, i) => sum + i.quantity, 0);
    const rawSubtotal = this.cart.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
    const discountAmt = Math.round(rawSubtotal * this.discountRate);
    const subtotal = Math.max(0, rawSubtotal - discountAmt);
    const originalTotal = this.cart.reduce((sum, i) => sum + (i.product.originalPrice || i.unitPrice) * i.quantity, 0);
    const savings = Math.max(0, originalTotal - subtotal);

    // Reglas Comerciales de Entrega Valle Lindo:
    // - Retiro en Tienda: SIN mínimo de compra, costo $0 (GRATIS), el cliente paga solo sus productos.
    // - Despacho a Domicilio: Pedido mínimo $50.000. GRATIS sobre $299.990.
    //   Entre $50.000 y $299.990: $3.000 (radio hasta 8 km) | $4.000 (más de 8 km).
    const isStorePickup = this.shippingType === "retiro_tienda";
    const minOrder = 50000;
    const freeThreshold = 299990;

    let shipping = 0;
    if (subtotal === 0 || isStorePickup) {
      shipping = 0;
    } else if (subtotal > freeThreshold) {
      shipping = 0;
    } else {
      shipping = (this.shippingType === "mas_8km") ? 4000 : 3000;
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
            <span>Despacho mín. <strong>$50.000</strong> (faltan <strong>${formatCLP(missingForMin)}</strong>) — o usa <strong>Retiro en Local</strong> sin mínimo.</span>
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

  container.innerHTML = Cart.cart.map(item => `
    <div class="flex gap-3 py-3 border-b border-gray-100 items-start">
      <img src="${item.product.image}" alt="${item.product.name}" class="w-14 h-14 object-cover rounded-lg bg-gray-50 border border-gray-200 shrink-0" />
      <div class="flex-1 min-w-0">
        <div class="flex justify-between items-start">
          <a href="producto.html?slug=${item.product.slug}" class="text-xs font-bold text-gray-900 hover:text-[#B71C1C] line-clamp-2">
            ${item.product.name}
          </a>
          <button onclick="Cart.removeItem('${item.product.id}')" class="text-gray-400 hover:text-red-600 p-1 ml-1" title="Eliminar">
            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
          </button>
        </div>
        <div class="text-[11px] text-gray-500 mt-0.5">${item.product.unit} • SKU: ${item.product.sku}</div>
        <div class="flex items-center justify-between mt-2">
          <div class="flex items-center border border-gray-300 rounded-md overflow-hidden bg-white">
            <button onclick="Cart.updateQuantity('${item.product.id}', ${item.quantity - 1})" class="px-2 py-0.5 hover:bg-gray-100 text-gray-600 text-xs font-bold">-</button>
            <span class="px-2 text-xs font-bold text-gray-800 font-mono">${item.quantity}</span>
            <button onclick="Cart.updateQuantity('${item.product.id}', ${item.quantity + 1})" class="px-2 py-0.5 hover:bg-gray-100 text-gray-600 text-xs font-bold">+</button>
          </div>
          <div class="text-right">
            <div class="text-xs font-black text-[#B71C1C]">${formatCLP(item.unitPrice * item.quantity)}</div>
            ${item.unitPrice < item.originalPrice ? `<div class="text-[10px] text-emerald-600 font-semibold">Mayorista (${formatCLP(item.unitPrice)} c/u)</div>` : ''}
          </div>
        </div>
      </div>
    </div>
  `).join("");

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
      <div class="grid grid-cols-2 gap-2 text-xs">
        <button type="button" onclick="Cart.setShippingType('radio_8km')" class="px-2.5 py-1.5 rounded-lg border text-left transition-all ${shippingType === 'radio_8km' ? 'border-[#B71C1C] bg-red-50 text-[#B71C1C] font-bold shadow-xs' : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'}">
          <div class="flex items-center justify-between">
            <span class="text-[11px]">Hasta 8 km</span>
            <span class="font-extrabold ${isFreeShipping ? 'text-emerald-700 line-through text-[10px]' : ''}">$3.000</span>
          </div>
          ${isFreeShipping ? '<span class="text-[10px] text-emerald-700 font-bold block">GRATIS</span>' : '<span class="text-[9px] text-gray-400 block">Mín. $50.000</span>'}
        </button>
        <button type="button" onclick="Cart.setShippingType('mas_8km')" class="px-2.5 py-1.5 rounded-lg border text-left transition-all ${shippingType === 'mas_8km' ? 'border-[#B71C1C] bg-red-50 text-[#B71C1C] font-bold shadow-xs' : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'}">
          <div class="flex items-center justify-between">
            <span class="text-[11px]">Más de 8 km</span>
            <span class="font-extrabold ${isFreeShipping ? 'text-emerald-700 line-through text-[10px]' : ''}">$4.000</span>
          </div>
          ${isFreeShipping ? '<span class="text-[10px] text-emerald-700 font-bold block">GRATIS</span>' : '<span class="text-[9px] text-gray-400 block">Mín. $50.000</span>'}
        </button>
      </div>
    </div>

    <div class="space-y-1.5 text-xs text-gray-600">
      <div class="flex justify-between"><span>Subtotal:</span><strong class="text-gray-900 font-bold">${formatCLP(subtotal)}</strong></div>
      ${savings > 0 ? `<div class="flex justify-between text-emerald-700 font-bold"><span>Ahorro Mayorista:</span><span>-${formatCLP(savings)}</span></div>` : ''}
      <div class="flex justify-between items-center">
        <span>${isStorePickup ? 'Retiro en Local / Tienda:' : `Despacho (${shippingType === 'mas_8km' ? 'Más de 8 km' : 'Hasta 8 km'}):`}</span>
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
          Para despacho a domicilio faltan <strong>${formatCLP(missingForMin)}</strong> (mín. $50.000).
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
    msg += `${idx + 1}. ${i.product.name} (SKU: ${i.product.sku}) - Cantidad: ${i.quantity} x ${formatCLP(i.unitPrice)}\n`;
  });
  msg += `\nSubtotal: ${formatCLP(subtotal)}\n`;
  const shipText = isStorePickup
    ? "Retiro en Local / Tienda — GRATIS ($0 · Sin mínimo)"
    : isFreeShipping 
      ? "GRATIS (Pedido sobre $299.990)" 
      : `${formatCLP(shipping)} (${shippingType === 'mas_8km' ? 'Más de 8 km' : 'Radio hasta 8 km'})`;
  msg += `${isStorePickup ? 'Entrega' : 'Despacho'}: ${shipText}\n`;
  msg += `*TOTAL A PAGAR:* ${formatCLP(total)}\n\n`;
  msg += isStorePickup
    ? `Por favor confirmar disponibilidad para retiro en local. ¡Gracias!`
    : `Por favor coordinar emisión de factura y horario de entrega. ¡Gracias!`;
  return `https://wa.me/56987907981?text=${encodeURIComponent(msg)}`;
}

// Renderizar tarjeta de producto (Alta Jerarquía Visual, Accesibilidad y Rendimiento)
function renderProductCard(p, isGrid = true) {
  const isFav = Cart.isWishlisted(p.id);
  const isFreeOrQuote = !p.price || p.price === 0;
  const tiersText = p.wholesaleTiers && p.wholesaleTiers.length > 1 && !isFreeOrQuote
    ? `<div class="mt-1.5 text-[10px] sm:text-[11px] text-emerald-900 bg-emerald-50/90 px-2 py-0.5 rounded-lg border border-emerald-200/80 flex items-center justify-between">
         <span class="truncate font-medium">Mayorista (${p.wholesaleTiers[1].minQty}+):</span>
         <strong class="text-emerald-700 ml-1 shrink-0 font-extrabold">${formatCLP(p.wholesaleTiers[1].price)}</strong>
       </div>`
    : '';

  const safeImg = encodeURI(p.image);

  return `
    <article class="group relative bg-white rounded-2xl border border-neutral-200/90 hover:border-[#B71C1C]/40 hover:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden">
      <!-- Badges Superiores -->
      <div class="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1 items-start pointer-events-none">
        ${p.discountPercent ? `<span class="bg-[#2E7D32] text-white text-[10px] sm:text-[11px] font-black px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1">-${p.discountPercent}% OFF</span>` : ''}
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
          </div>
        </div>

        <div class="mt-3 space-y-1.5">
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
            <button 
              onclick="Cart.addItem('${p.id}', 1)" 
              class="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#B71C1C] to-[#991515] hover:from-[#A01818] hover:to-[#801010] text-white text-[11px] sm:text-xs font-black flex items-center justify-center gap-1.5 shadow-sm hover:shadow-md hover:shadow-red-900/20 transition-all duration-200 active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-[#B71C1C]"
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
                onclick="Cart.addItem('${p.id}', 1); window.location.href='checkout.html';" 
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

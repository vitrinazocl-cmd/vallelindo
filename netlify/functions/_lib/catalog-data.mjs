// Catálogo servidor derivado de PRODUCTS_DATA para validar totales en Webpay y Órdenes.
export const CATALOG_PRODUCTS = [
  {
    "id": "prod-queso-llanero-santa-barbara-barra",
    "slug": "queso-llanero-santa-barbara-barra-5kg",
    "name": "Queso Llanero Santa Bárbara",
    "price": 7990,
    "originalPrice": 8990,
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
    ]
  },
  {
    "id": "prod-queso-llanero-santa-barbara-redondo-1k",
    "slug": "queso-llanero-santa-barbara-formato-redondo-1kg",
    "name": "Queso Llanero Santa Bárbara | Formato redondo (1 kg)",
    "price": 7990,
    "originalPrice": 8990,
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
    ]
  },
  {
    "id": "prod-queso-madurado-santa-barbara",
    "slug": "queso-madurado-santa-barbara",
    "name": "Queso Madurado Santa Bárbara R&E",
    "price": 8490,
    "originalPrice": 9490,
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 5,
    "pieceWeight": "~5 kg",
    "piecePrice": 42450,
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
    ]
  },
  {
    "id": "prod-queso-mano-santa-barbara-descremado",
    "slug": "queso-de-mano-santa-barbara-leche-parcialmente-descremada",
    "name": "Queso de Mano Santa Bárbara R&E | Leche Parcialmente Descremada",
    "price": 7590,
    "originalPrice": 8590,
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
    ]
  },
  {
    "id": "prod-queso-mano-santa-barbara-entero",
    "slug": "queso-de-mano-santa-barbara-leche-natural-pasteurizada",
    "name": "Queso de Mano Santa Bárbara R&E | Leche Natural Pasteurizada",
    "price": 7590,
    "originalPrice": 8590,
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
    ]
  },
  {
    "id": "prod-queso-guayanes-santa-barbara",
    "slug": "queso-guayanes-artesanal-santa-barbara",
    "name": "Queso Guayanés Artesanal | Santa Bárbara R&E",
    "price": 7590,
    "originalPrice": 8590,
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
    ]
  },
  {
    "id": "prod-queso-mozzarella-pampa-cheese",
    "slug": "queso-mozzarella-pampa-cheese",
    "name": "Queso Mozzarella en Barra | Pampa Cheese",
    "price": 6790,
    "originalPrice": 7590,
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
    ]
  },
  {
    "id": "prod-queso-sucedaneo-gauda-lago-gaive",
    "slug": "queso-sucedaneo-gauda-lago-gaive-elvicia",
    "name": "Queso Sucedáneo Sabor Gauda | Lago Gaive (Elvicia)",
    "price": 5490,
    "originalPrice": 6290,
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
    ]
  },
  {
    "id": "prod-queso-mantecoso-valdivia",
    "slug": "queso-mantecoso-el-orgullo-de-valdivia",
    "name": "Queso Mantecoso | El Orgullo de Valdivia",
    "price": 8790,
    "originalPrice": 9690,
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
    ]
  },
  {
    "id": "prod-natilla-santa-barbara-250g",
    "slug": "natilla-santa-barbara-250g",
    "name": "Natilla Santa Bárbara | 250 g",
    "price": 1990,
    "originalPrice": 1990,
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 1990,
        "label": "Por unidad ($1.990)"
      }
    ]
  },
  {
    "id": "prod-natilla-santa-barbara-500g",
    "slug": "natilla-santa-barbara-500g",
    "name": "Natilla Santa Bárbara | 500 g",
    "price": 3190,
    "originalPrice": 3190,
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 3190,
        "label": "Por unidad ($3.190)"
      }
    ]
  },
  {
    "id": "prod-suero-cremoso-santa-barbara",
    "slug": "suero-cremoso-santa-barbara-500ml",
    "name": "Suero Cremoso Santa Bárbara | 500 ml",
    "price": 2190,
    "originalPrice": 2190,
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 2190,
        "label": "Por unidad ($2.190)"
      }
    ]
  },
  {
    "id": "prod-suero-picante-santa-barbara",
    "slug": "suero-picante-santa-barbara-500ml",
    "name": "Suero Picante Santa Bárbara | 500 ml",
    "price": 2390,
    "originalPrice": 2390,
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 2390,
        "label": "Por unidad ($2.390)"
      }
    ]
  },
  {
    "id": "prod-mantequilla-con-sal-santa-barbara-250g",
    "slug": "mantequilla-con-sal-santa-barbara-250g",
    "name": "Mantequilla con Sal Santa Bárbara | 250 g",
    "price": 2490,
    "originalPrice": 2490,
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 2490,
        "label": "Por unidad ($2.490)"
      }
    ]
  },
  {
    "id": "prod-tequenos-santa-barbara-20u",
    "slug": "tequenos-santa-barbara-20-unidades",
    "name": "Tequeños Santa Bárbara | 20 unidades",
    "price": 6890,
    "originalPrice": 6890,
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 6890,
        "label": "Por paquete ($6.890)"
      }
    ]
  },
  {
    "id": "prod-queso-granulado-2k",
    "slug": "queso-granulado-bolsa-2kg",
    "name": "Queso Granulado | Bolsa 2 kg",
    "price": 6690,
    "originalPrice": 7490,
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 2,
    "pieceWeight": "Bolsa 2 kg",
    "piecePrice": 13380,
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
    ]
  },
  {
    "id": "prod-mozzarella-granulado-fondi-1k",
    "slug": "queso-mozzarella-granulado-fondi-industrial-1kg",
    "name": "Queso Mozzarella Granulado Fondi Industrial | 1 kg",
    "price": 7990,
    "originalPrice": 8890,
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
    ]
  },
  {
    "id": "prod-mozzarella-granulado-fondi-4k",
    "slug": "queso-mozzarella-granulado-fondi-4kg",
    "name": "Queso Mozzarella Granulado Fondi | 4 kg",
    "price": 7790,
    "originalPrice": 8890,
    "pricePerUnitLabel": "/ kg",
    "pieceWeightKg": 4,
    "pieceWeight": "Bolsa 4 kg",
    "piecePrice": 31160,
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 7790,
        "label": "Por Kilo / Bolsa 4 kg ($7.790/kg | $31.160 total)"
      }
    ]
  },
  {
    "id": "prod-oregano-500g",
    "slug": "oregano-seleccionado-500g",
    "name": "Orégano Seleccionado | 500 g",
    "price": 3990,
    "originalPrice": 4690,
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
    ]
  },
  {
    "id": "prod-oregano-1k",
    "slug": "oregano-seleccionado-1kg",
    "name": "Orégano Seleccionado | 1 kg",
    "price": 6990,
    "originalPrice": 7990,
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
    ]
  },
  {
    "id": "prod-salsa-tomate-pomarola-1k",
    "slug": "salsa-tomate-pomarola-pizza-1kg",
    "name": "Salsa de tomate para pizza Pomarola | 1 kg",
    "price": 2990,
    "originalPrice": 3490,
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
    ]
  },
  {
    "id": "prod-salsa-tomate-pomarola-3k",
    "slug": "salsa-tomate-pomarola-pizza-3kg",
    "name": "Salsa de tomate para pizza Pomarola | 3 kg",
    "price": 6690,
    "originalPrice": 7490,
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
    ]
  },
  {
    "id": "prod-pepperoni-pf-850g",
    "slug": "pepperoni-pf-850g",
    "name": "Pepperoni PF | 850 g",
    "price": 9990,
    "originalPrice": 9990,
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 9990,
        "label": "Por paquete 850 g ($9.990)"
      }
    ]
  },
  {
    "id": "prod-salame-la-preferida-1-6kg",
    "slug": "salame-la-preferida-1-6kg",
    "name": "Salame La Preferida | 1,6 kg",
    "price": 15990,
    "originalPrice": 15990,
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
    ]
  },
  {
    "id": "prod-combo-pura-carne",
    "slug": "combo-pura-carne-valle-lindo",
    "name": "Combo Pura Carne Vacuno Selección (4 kg)",
    "price": 48990,
    "originalPrice": 56990,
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
    ]
  },
  {
    "id": "prod-combo-medio-kilates",
    "slug": "combo-medio-kilates-surtido",
    "name": "Combo Medio Kilates Surtido Esencial (2.5 kg)",
    "price": 26990,
    "originalPrice": 31990,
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
    ]
  },
  {
    "id": "prod-super-combo-parrillero",
    "slug": "super-combo-parrillero-valle-lindo",
    "name": "Súper Combo Parrillero Premium (6 kg + Prietas)",
    "price": 53990,
    "originalPrice": 62990,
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
    ]
  },
  {
    "id": "prod-combo-fitness",
    "slug": "combo-fitness-proteina-limpia",
    "name": "Combo Fitness Proteico Saludable (5.5 kg)",
    "price": 34990,
    "originalPrice": 41990,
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
    ]
  },
  {
    "id": "prod-combo-familiar-mega",
    "slug": "combo-familiar-mega-seleccion",
    "name": "Combo Familiar Mega Selección Completa (7 kg)",
    "price": 62990,
    "originalPrice": 72990,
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
    ]
  },
  {
    "id": "prod-combo-familiar-20",
    "slug": "combo-familiar-2-0-economico",
    "name": "Combo Familiar 2.0 Ahorro Inteligente (5.5 kg)",
    "price": 54990,
    "originalPrice": 61990,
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
    ]
  },
  {
    "id": "prod-combo-parrillero-clasico",
    "slug": "combo-parrillero-clasico-4-5kg",
    "name": "Combo Parrillero Clásico Fin de Semana (4.5 kg)",
    "price": 39990,
    "originalPrice": 46990,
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
    ]
  },
  {
    "id": "prod-combo-kilate-completo",
    "slug": "combo-kilate-completo-5kg",
    "name": "Combo Kilate Completo Multicortes (5 kg)",
    "price": 52990,
    "originalPrice": 59990,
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
    ]
  },
  {
    "id": "prod-chuleta-ahumada-sin-hueso-santa-barbara",
    "slug": "chuleta-ahumada-sin-hueso-santa-barbara",
    "name": "Chuleta Ahumada Sin Hueso Santa Bárbara",
    "price": 6390,
    "originalPrice": 6390,
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 6390,
        "label": "Por Kilo ($6.390/kg)"
      }
    ]
  },
  {
    "id": "prod-chuleta-ahumada-con-hueso-santa-barbara",
    "slug": "chuleta-ahumada-con-hueso-santa-barbara",
    "name": "Chuleta Ahumada con hueso Santa Bárbara",
    "price": 5990,
    "originalPrice": 5990,
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 5990,
        "label": "Por Kilo ($5.990/kg)"
      }
    ]
  },
  {
    "id": "prod-tocino-ahumado-laminado",
    "slug": "tocino-ahumado-laminado-premium",
    "name": "Tocino Ahumado Santa Bárbara",
    "price": 8990,
    "originalPrice": 8990,
    "wholesaleTiers": [
      {
        "minQty": 1,
        "price": 8990,
        "label": "Por Kilo ($8.990/kg)"
      }
    ]
  },
  {
    "id": "prod-tocino-ahumado-tipo-molde-kg",
    "slug": "tocino-ahumado-tipo-molde-barra",
    "name": "Tocino Ahumado Tipo Molde Santa Bárbara",
    "price": 6990,
    "originalPrice": 6990,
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
    ]
  },
  {
    "id": "prod-combos-familia-personalizado",
    "slug": "pack-combos-familia-carnes-seleccionadas",
    "name": "Pack Selección Carnes Familiares & Asesoría a Medida",
    "price": 45990,
    "originalPrice": 52990,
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
    ]
  }
];

import { Product } from "@/data/products";

export type PurchaseMode = "kg" | "piece" | "unit";

/**
 * Indica si el producto tiene precio base expresado por kilogramo.
 */
export function isSoldByKg(product: Product): boolean {
  return product.pricePerUnitLabel === "/ kg";
}

/**
 * Indica si el producto ofrece una pieza/formato completo distinto de 1 kg.
 */
export function hasPieceOption(product: Product): boolean {
  return isSoldByKg(product) && Boolean(product.pieceWeightKg && product.pieceWeightKg > 1);
}

/**
 * Modalidad de compra por defecto según el tipo de producto.
 */
export function getDefaultPurchaseMode(product: Product): PurchaseMode {
  return isSoldByKg(product) ? "kg" : "unit";
}

/**
 * Paso mínimo y cantidad mínima permitida según modalidad.
 */
export function getQuantityStep(mode: PurchaseMode): number {
  return mode === "kg" ? 0.5 : 1;
}

/**
 * Normaliza cantidades (evita errores de punto flotante en pasos de 0.5 kg).
 */
export function normalizeQuantity(qty: number, mode: PurchaseMode): number {
  if (mode === "kg") {
    const rounded = Math.round(qty * 2) / 2;
    return Math.max(0.5, rounded);
  }
  return Math.max(1, Math.round(qty));
}

/**
 * Cantidad equivalente en la unidad de los tramos mayoristas (kg para productos por kilo).
 */
export function getEffectiveTierQty(
  product: Product,
  quantity: number,
  mode: PurchaseMode
): number {
  if (mode === "piece") {
    return quantity * (product.pieceWeightKg || 1);
  }
  return quantity;
}

/**
 * Calcula el precio unitario por kg/unidad aplicando la escala mayorista.
 */
export function calculateBaseTierPrice(product: Product, tierQty: number): number {
  if (!product.wholesaleTiers || product.wholesaleTiers.length === 0) {
    return product.price;
  }
  const sortedTiers = [...product.wholesaleTiers].sort((a, b) => b.minQty - a.minQty);
  for (const tier of sortedTiers) {
    if (tierQty >= tier.minQty) {
      return tier.price;
    }
  }
  return product.price;
}

/**
 * Calcula precio unitario y precio original de referencia según la modalidad elegida.
 */
export function calculateModePricing(
  product: Product,
  quantity: number,
  mode: PurchaseMode
): { unitPrice: number; originalPrice: number; pricePerKg: number } {
  const effectiveQty = getEffectiveTierQty(product, quantity, mode);
  const basePrice = calculateBaseTierPrice(product, effectiveQty);
  const baseOriginal = product.originalPrice || product.price;

  if (mode === "piece") {
    const pieceKg = product.pieceWeightKg || 1;
    // Si está en el precio base (primer tramo) y existe piecePrice explícito, respetarlo
    const unitPrice =
      basePrice === product.price && product.piecePrice
        ? product.piecePrice
        : Math.round(basePrice * pieceKg);
    const originalPrice = Math.round(baseOriginal * pieceKg);
    return { unitPrice, originalPrice, pricePerKg: basePrice };
  }

  return {
    unitPrice: basePrice,
    originalPrice: baseOriginal,
    pricePerKg: basePrice,
  };
}

/**
 * Formatea la cantidad con su unidad legible ("1.5 kg", "2 piezas (~10 kg)", "3 un.").
 */
export function formatQuantityLabel(
  product: Product,
  quantity: number,
  mode: PurchaseMode
): string {
  if (mode === "kg") {
    return `${quantity} kg`;
  }
  if (mode === "piece") {
    const pieceKg = product.pieceWeightKg || 1;
    const totalKg = Math.round(quantity * pieceKg * 10) / 10;
    return `${quantity} ${quantity === 1 ? "pieza" : "piezas"} (~${totalKg} kg)`;
  }
  return `${quantity} ${quantity === 1 ? "un." : "un."}`;
}

/**
 * Etiqueta corta de la modalidad para badges en carrito y checkout.
 */
export function getModeBadgeLabel(product: Product, mode: PurchaseMode): string {
  if (mode === "kg") return "Por Kilo";
  if (mode === "piece") return `Pieza (${product.pieceWeight || `${product.pieceWeightKg} kg`})`;
  return "Por Unidad";
}

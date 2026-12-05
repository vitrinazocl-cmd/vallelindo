"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, XCircle, AlertCircle, Clock, ShoppingBag, Printer, MessageCircle, RefreshCw, Truck, Store } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface SavedOrder {
  orderNumber?: string;
  docType?: string;
  shippingType?: string;
  isStorePickup?: boolean;
  shipLabel?: string;
  customer?: {
    nombre?: string;
    apellido?: string;
    telefono?: string;
    email?: string;
    rut?: string;
    razonSocial?: string;
    giro?: string;
    direccion?: string;
    numero?: string;
    comuna?: string;
  };
  items?: Array<{
    product: { id: string; name: string };
    quantity: number;
    unitPrice: number;
  }>;
}

function ComprobanteContent() {
  const searchParams = useSearchParams();
  const { clearCart } = useCart();
  const [pendingOrder, setPendingOrder] = useState<SavedOrder | null>(null);

  const status = searchParams.get("status") || "unknown";
  const buyOrder = searchParams.get("order") || "";
  const amount = Number(searchParams.get("amount") || 0);
  const authCode = searchParams.get("auth") || "";
  const cardNumber = searchParams.get("card") || "";
  const paymentTypeCode = searchParams.get("type") || "";
  const shares = Number(searchParams.get("shares") || 0);
  const dateStr = searchParams.get("date") || "";
  const errorMessage = searchParams.get("message") || "";

  const isApprovedValid = status === "approved" && Boolean(buyOrder) && Boolean(authCode) && Number.isFinite(amount) && amount > 0;

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem("valle_pending_order") || localStorage.getItem("valle_last_order");
      if (stored) {
        setPendingOrder(JSON.parse(stored));
      }
    } catch {
      // Ignorar errores de almacenamiento
    }
  }, []);

  useEffect(() => {
    if (isApprovedValid) {
      clearCart();
    }
  }, [isApprovedValid, clearCart]);

  function getPaymentTypeName(code: string, sharesNum: number) {
    switch (code) {
      case "VD": return "Tarjeta de Débito (Redcompra)";
      case "VN": return "Tarjeta de Crédito (1 Cuota)";
      case "VC": return `Tarjeta de Crédito (${sharesNum || 1} Cuotas)`;
      case "SI": return "Tarjeta de Crédito (3 Cuotas Sin Interés)";
      case "S2": return "Tarjeta de Crédito (2 Cuotas Sin Interés)";
      case "NC": return `Tarjeta de Crédito (${sharesNum || 1} Cuotas Sin Interés)`;
      case "VP": return "Tarjeta de Prepago";
      default: return "Tarjeta Bancaria (Webpay Plus)";
    }
  }

  function formatDate(raw: string) {
    if (!raw) return new Date().toLocaleString("es-CL");
    const d = new Date(raw);
    return isNaN(d.getTime()) ? raw : d.toLocaleString("es-CL");
  }

  const formattedAmount = "$" + (Number.isFinite(amount) ? amount : 0).toLocaleString("es-CL");
  const paymentTypeTitle = getPaymentTypeName(paymentTypeCode, shares);

  if (isApprovedValid) {
    const customer = pendingOrder?.customer;
    const isStorePickup = Boolean(pendingOrder?.isStorePickup || pendingOrder?.shippingType === "retiro_tienda");
    const fullName = customer ? `${customer.nombre || ""} ${customer.apellido || ""}`.trim() : "";
    const addressLine = customer ? `${customer.direccion || ""} ${customer.numero || ""}`.trim() : "";
    const facturaLine = pendingOrder?.docType === "factura" && customer?.rut
      ? `\n• Facturación: RUT ${customer.rut}${customer.razonSocial ? " | " + customer.razonSocial : ""}`
      : "";

    const wspMessage =
      `¡Hola Valle Lindo! Pagué mi orden Webpay *#${buyOrder}* por un total de *${formattedAmount}*.\n` +
      `• Código Auth: *${authCode}*\n` +
      `• Medio: ${paymentTypeTitle} (**** ${cardNumber || "----"})` +
      (fullName ? `\n• Cliente: ${fullName}${customer?.telefono ? " (" + customer.telefono + ")" : ""}` : "") +
      (isStorePickup
        ? `\n• Entrega: ${pendingOrder?.shipLabel || "Retiro en Tienda — GRATIS ($0)"}`
        : addressLine ? `\n• Dirección: ${addressLine}${customer?.comuna ? ", " + customer.comuna : ""}` : "") +
      facturaLine;
    const wspUrl = `https://wa.me/56987907981?text=${encodeURIComponent(wspMessage)}`;

    return (
      <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-gray-200 shadow-xl p-8 space-y-6">
        <div className="text-center space-y-3">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <span className="text-[11px] font-black tracking-widest text-emerald-800 uppercase bg-emerald-50 px-3 py-1 rounded-full">
            Transacción Aprobada Exitosamente
          </span>
          <h1 className="text-2xl font-black text-gray-900">¡Gracias por tu compra en Valle Lindo!</h1>
          <p className="text-xs text-gray-600">Tu pago a través de Webpay Plus Transbank ha sido procesado de forma correcta.</p>
        </div>

        <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200 space-y-3 text-xs">
          <div className="flex justify-between items-center pb-2 border-b border-gray-200">
            <span className="font-bold text-gray-700">Comprobante de Pago Webpay</span>
            <span className="font-mono font-bold text-[#B71C1C]">#{buyOrder}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div><span className="text-gray-500 block">Comercio:</span><strong>Comercializadora Valle Lindo SpA</strong></div>
            <div><span className="text-gray-500 block">Código Autorización:</span><strong className="text-emerald-700 font-mono">{authCode}</strong></div>
            <div><span className="text-gray-500 block">Monto:</span><strong className="text-[#B71C1C] text-sm">{formattedAmount} CLP</strong></div>
            <div><span className="text-gray-500 block">Tarjeta:</span><strong className="font-mono">**** **** **** {cardNumber || "••••"}</strong></div>
            <div><span className="text-gray-500 block">Tipo de Pago:</span><strong>{paymentTypeTitle}</strong></div>
            <div><span className="text-gray-500 block">Fecha:</span><strong>{formatDate(dateStr)}</strong></div>
            {shares > 0 && (
              <div><span className="text-gray-500 block">Cuotas:</span><strong>{shares} cuotas</strong></div>
            )}
            {pendingOrder?.docType && (
              <div>
                <span className="text-gray-500 block">Documento:</span>
                <strong className="uppercase">{pendingOrder.docType}{customer?.rut ? ` (${customer.rut})` : ""}</strong>
              </div>
            )}
          </div>
        </div>

        {customer && (fullName || addressLine) && (
          <div className="bg-white rounded-2xl p-5 border border-gray-200 space-y-2 text-xs">
            <h2 className="font-black uppercase text-gray-700 flex items-center gap-1.5">
              {isStorePickup ? (
                <>
                  <Store className="w-4 h-4 text-emerald-700" /> Datos de Retiro en Local / Tienda
                </>
              ) : (
                <>
                  <Truck className="w-4 h-4 text-[#B71C1C]" /> Datos de Despacho
                </>
              )}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-gray-700">
              {fullName && <div><span className="text-gray-500 block">Cliente:</span><strong>{fullName}</strong></div>}
              {isStorePickup ? (
                <div>
                  <span className="text-gray-500 block">Punto de Retiro:</span>
                  <strong className="text-emerald-700">Local Comercializadora Valle Lindo</strong>
                  {addressLine && addressLine !== "Retiro en Tienda" && addressLine !== "Retiro en Local" && (
                    <span className="block text-gray-500">{addressLine}</span>
                  )}
                </div>
              ) : (
                addressLine && <div><span className="text-gray-500 block">Dirección:</span><strong>{addressLine}{customer.comuna ? `, ${customer.comuna}` : ""}</strong></div>
              )}
            </div>
          </div>
        )}

        {pendingOrder?.items && pendingOrder.items.length > 0 && (
          <div className="border border-gray-200 rounded-xl divide-y divide-gray-100 text-xs overflow-hidden">
            {pendingOrder.items.map((item) => (
              <div key={item.product.id} className="p-3 bg-white flex justify-between items-center">
                <span><strong>{item.quantity}x</strong> {item.product.name}</span>
                <span className="font-bold">${(item.unitPrice * item.quantity).toLocaleString("es-CL")}</span>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <a href={wspUrl} target="_blank" rel="noopener noreferrer" className="px-5 py-3 bg-emerald-600 text-white font-bold text-xs rounded-xl shadow flex items-center justify-center gap-2">
            <MessageCircle className="w-4 h-4" /> {isStorePickup ? "Coordinar Retiro en Local por WhatsApp" : "Confirmar por WhatsApp"}
          </a>
          <button onClick={() => window.print()} className="px-5 py-3 bg-gray-100 text-gray-800 font-bold text-xs rounded-xl border flex items-center justify-center gap-2">
            <Printer className="w-4 h-4" /> Imprimir
          </button>
          <Link href="/catalogo" className="px-5 py-3 bg-[#B71C1C] text-white font-bold text-xs rounded-xl shadow flex items-center justify-center gap-2">
            <ShoppingBag className="w-4 h-4" /> Seguir Comprando
          </Link>
        </div>
      </div>
    );
  }

  if (status === "rejected") {
    return (
      <div className="max-w-xl mx-auto bg-white rounded-3xl border border-gray-200 shadow-xl p-8 space-y-6 text-center">
        <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto">
          <XCircle className="w-10 h-10" />
        </div>
        <h1 className="text-2xl font-black text-gray-900">Orden de Compra #{buyOrder || "VL-Pendiente"} Rechazada</h1>
        <p className="text-xs text-gray-600">La transacción por un monto de {formattedAmount} no pudo ser autorizada por el banco.</p>
        <div className="bg-red-50 p-4 rounded-xl border border-red-200 text-left text-xs space-y-1 text-gray-600">
          <strong className="text-[#B71C1C] block pb-1">Causas posibles:</strong>
          <p>• Datos de tarjeta incorrectos (fecha o CVV).</p>
          <p>• Saldo o cupo insuficiente.</p>
          <p>• Tarjeta no habilitada para compras por internet.</p>
        </div>
        <Link href="/checkout" className="inline-flex items-center gap-2 px-6 py-3 bg-[#B71C1C] text-white font-bold text-xs rounded-xl shadow">
          <RefreshCw className="w-4 h-4" /> Reintentar Pago
        </Link>
      </div>
    );
  }

  if (status === "aborted") {
    return (
      <div className="max-w-xl mx-auto bg-white rounded-3xl border border-gray-200 shadow-xl p-8 space-y-6 text-center">
        <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto">
          <AlertCircle className="w-10 h-10" />
        </div>
        <h1 className="text-2xl font-black text-gray-900">Pago Cancelado</h1>
        <p className="text-xs text-gray-600">
          La operación {buyOrder ? `#${buyOrder} ` : ""}fue cancelada en el portal de Webpay. No se realizó ningún cargo.
        </p>
        <Link href="/checkout" className="inline-block px-6 py-3 bg-[#B71C1C] text-white font-bold text-xs rounded-xl shadow">
          Volver al Checkout
        </Link>
      </div>
    );
  }

  if (status === "timeout") {
    return (
      <div className="max-w-xl mx-auto bg-white rounded-3xl border border-gray-200 shadow-xl p-8 space-y-6 text-center">
        <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto">
          <Clock className="w-10 h-10" />
        </div>
        <h1 className="text-2xl font-black text-gray-900">Sesión Expirada en Webpay</h1>
        <p className="text-xs text-gray-600">
          La sesión de pago {buyOrder ? `para #${buyOrder} ` : ""}expiró por inactividad (10 minutos). No se realizó ningún cargo.
        </p>
        <Link href="/checkout" className="inline-block px-6 py-3 bg-[#B71C1C] text-white font-bold text-xs rounded-xl shadow">
          Volver al Checkout y Reintentar
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto bg-white rounded-3xl border border-gray-200 shadow-xl p-8 space-y-6 text-center">
      <div className="w-16 h-16 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center mx-auto">
        <AlertCircle className="w-10 h-10" />
      </div>
      <h1 className="text-2xl font-black text-gray-900">Estado de Transacción</h1>
      <p className="text-xs text-gray-600">
        {errorMessage || "No se pudo verificar el comprobante de la transacción o el enlace ha caducado."}
      </p>
      <Link href="/checkout" className="inline-block px-6 py-3 bg-[#B71C1C] text-white font-bold text-xs rounded-xl shadow">
        Volver al Checkout
      </Link>
    </div>
  );
}

export default function ComprobantePage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      <Suspense fallback={<div>Cargando...</div>}>
        <ComprobanteContent />
      </Suspense>
    </main>
  );
}

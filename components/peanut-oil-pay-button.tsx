"use client";

import { useState } from "react";
import { usePiAuth } from "@/contexts/pi-auth-context";
import { PRODUCT_CONFIG } from "@/lib/product-config";
import { discardPayment, markPaymentPaid, recordPendingPayment } from "@/lib/payment-history";
import type { Product as PiProduct } from "@/lib/sdklite-types";

type Lang = "fr" | "en" | "ar";

const copy = {
  fr: {
    pay: "Payer en Pi",
    paying: "Paiement en cours...",
    unavailable: "Le paiement Pi n'est pas disponible pour le moment.",
    success: "Paiement réussi. Merci pour votre achat !",
    cancelled: "Paiement annulé. Aucun montant n'a été débité.",
    failed: "Le paiement a échoué. Merci de réessayer.",
    owned: "Déjà acheté :",
  },
  en: {
    pay: "Pay in Pi",
    paying: "Payment in progress...",
    unavailable: "Pi payment is not available right now.",
    success: "Payment successful. Thank you for your purchase!",
    cancelled: "Payment cancelled. Nothing was charged.",
    failed: "The payment failed. Please try again.",
    owned: "Already purchased:",
  },
  ar: {
    pay: "ادفع بعملة Pi",
    paying: "جار الدفع...",
    unavailable: "الدفع بعملة Pi غير متاح حاليا.",
    success: "تم الدفع بنجاح. شكرا لشرائك!",
    cancelled: "تم إلغاء الدفع. لم يتم خصم أي مبلغ.",
    failed: "فشل الدفع. يرجى المحاولة مرة أخرى.",
    owned: "تم شراؤه:",
  },
} as const;

const PRODUCT_NAME = {
  fr: "Huile d'arachide 50cl",
  en: "Peanut oil 50cl",
  ar: "زيت الفول السوداني 50 سل",
} as const;

export function PeanutOilPayButton({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const auth = usePiAuth();
  const sdk = auth?.sdk ?? null;
  const products = auth?.products;
  const product = products?.find((p) => p.id === PRODUCT_CONFIG.PRODUCT_6b2bc2a556781191677bfc46) as
    | (PiProduct & { slug?: string })
    | undefined;
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(null);

  const amount = product?.price_in_pi;
  const slug = product?.slug ?? product?.id;
  const quantity =
    (auth?.restoredPurchases?.purchases?.find((p) => p.productId === slug)?.quantity as number | undefined) ?? 0;
  const ready = Boolean(sdk && product && slug);

  async function pay() {
    if (!sdk || !product || !slug || busy) return;
    setBusy(true);
    setMessage(null);
    const historyId = amount != null ? await recordPendingPayment(PRODUCT_NAME, amount) : null;
    try {
      const result = await sdk.makePurchase(slug);
      if (result.ok) await markPaymentPaid(historyId);
      setMessage(result.ok ? { text: c.success, ok: true } : { text: c.failed, ok: false });
    } catch (error) {
      const code = (error as { code?: string } | null)?.code;
      if (code === "purchase_cancelled") await discardPayment(historyId);
      setMessage({ text: code === "purchase_cancelled" ? c.cancelled : c.failed, ok: false });
    } finally {
      setBusy(false);
    }
  }

  const notice = message?.text ?? (!ready ? c.unavailable : null);

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={pay}
        disabled={!ready || busy}
        className="rounded-full border-2 border-brand bg-surface px-4 py-3 text-base font-bold text-brand disabled:opacity-50"
      >
        {busy ? c.paying : `${c.pay} - ${PRODUCT_NAME[lang]}${amount != null ? ` - ${Number(amount.toFixed(4))} Pi` : ""}`}
      </button>
      {quantity > 0 ? (
        <p className="text-xs font-semibold text-muted">
          {c.owned} {quantity}
        </p>
      ) : null}
      {notice ? (
        <p role="status" className="text-pretty text-xs font-semibold text-muted">
          {notice}
        </p>
      ) : null}
    </div>
  );
}

"use client";

import { useState } from "react";
import useSWR from "swr";
import { loadPayments, PAYMENTS_KEY, type PaymentEntry, type PaymentKind } from "@/lib/payment-history";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

type Lang = "fr" | "en" | "ar";

const copy = {
  fr: {
    title: "Paiements",
    intro: "Le journal de tous vos paiements dans Saopaye. Les opérations ne peuvent pas être supprimées.",
    signIn: "Connectez-vous avec Pi pour voir vos paiements.",
    loading: "Chargement...",
    error: "Impossible de charger vos paiements. Réessayez plus tard.",
    empty: "Aucun paiement pour le moment.",
    paid: "Payé",
    pending: "En attente",
    refunded: "Remboursé",
    code: "Code de confirmation",
    date: "Date et heure",
    search: "Rechercher par date, code, pays ou ville",
    noResult: "Aucune opération ne correspond à votre recherche.",
    receipt: "Reçu",
    item: "Article ou service",
    type: "Type",
    seller: "Vendeur ou numéro",
    country: "Pays",
    city: "Ville",
    district: "Quartier",
    status: "Statut",
    amount: "Montant",
    kinds: {
      shop: "Boutique",
      express: "Express",
      topup: "Recharge",
      fuel: "Carburant",
      gas: "Gaz",
      transport: "Transport",
      utilities: "Eau et électricité",
      health: "Santé",
    },
    balanceTitle: "Mon solde Saopaye",
    earnings: "Solde de gains",
    commissions: "Commissions distributeur",
    cashback: "Cashback",
    balanceText:
      "Tes gains Saopaye. Utilise-les en réduction sur tes achats, ou retire-les vers ton Pi Wallet.",
    withdraw: "Retirer vers mon Pi Wallet",
    soon: "Bientôt disponible",
  },
  en: {
    title: "Payments",
    intro: "The log of all your payments in Saopaye. Operations cannot be deleted.",
    signIn: "Sign in with Pi to see your payments.",
    loading: "Loading...",
    error: "Could not load your payments. Please try again later.",
    empty: "No payments yet.",
    paid: "Paid",
    pending: "Pending",
    refunded: "Refunded",
    code: "Confirmation code",
    date: "Date and time",
    search: "Search by date, code, country or city",
    noResult: "No operation matches your search.",
    receipt: "Receipt",
    item: "Item or service",
    type: "Type",
    seller: "Seller or number",
    country: "Country",
    city: "City",
    district: "District",
    status: "Status",
    amount: "Amount",
    kinds: {
      shop: "Shop",
      express: "Express",
      topup: "Top-up",
      fuel: "Fuel",
      gas: "Gas",
      transport: "Transport",
      utilities: "Water and electricity",
      health: "Health",
    },
    balanceTitle: "My Saopaye balance",
    earnings: "Earnings balance",
    commissions: "Distributor commissions",
    cashback: "Cashback",
    balanceText:
      "Your Saopaye earnings. Use them as a discount on your purchases, or withdraw them to your Pi Wallet.",
    withdraw: "Withdraw to my Pi Wallet",
    soon: "Coming soon",
  },
  ar: {
    title: "المدفوعات",
    intro: "سجل جميع مدفوعاتك في Saopaye. لا يمكن حذف العمليات.",
    signIn: "سجّل الدخول عبر Pi لعرض مدفوعاتك.",
    loading: "جارٍ التحميل...",
    error: "تعذر تحميل مدفوعاتك. حاول لاحقا.",
    empty: "لا توجد مدفوعات حتى الآن.",
    paid: "مدفوع",
    pending: "قيد الانتظار",
    refunded: "مسترد",
    code: "رمز التأكيد",
    date: "التاريخ والوقت",
    search: "ابحث بالتاريخ أو الرمز أو البلد أو المدينة",
    noResult: "لا توجد عملية مطابقة لبحثك.",
    receipt: "الإيصال",
    item: "المنتج أو الخدمة",
    type: "النوع",
    seller: "البائع أو الرقم",
    country: "البلد",
    city: "المدينة",
    district: "الحي",
    status: "الحالة",
    amount: "المبلغ",
    kinds: {
      shop: "المتجر",
      express: "إكسبرس",
      topup: "شحن رصيد",
      fuel: "وقود",
      gas: "غاز",
      transport: "نقل",
      utilities: "المياه والكهرباء",
      health: "الصحة",
    },
    balanceTitle: "رصيدي في Saopaye",
    earnings: "رصيد الأرباح",
    commissions: "عمولات الموزع",
    cashback: "كاش باك",
    balanceText:
      "أرباحك في Saopaye. استخدمها كخصم على مشترياتك، أو اسحبها إلى محفظة Pi الخاصة بك.",
    withdraw: "السحب إلى محفظة Pi",
    soon: "قريبا",
  },
} as const;

function BalanceCard({ t }: { t: (typeof copy)[Lang] }) {
  const rows = [
    { label: t.earnings, value: 0 },
    { label: t.commissions, value: 0 },
    { label: t.cashback, value: 0 },
  ];
  return (
    <section aria-labelledby="balance-title" className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4">
      <h2 id="balance-title" className="text-lg font-bold text-navy-deep">
        {t.balanceTitle}
      </h2>
      <dl className="flex flex-col gap-2">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-3">
            <dt className="text-sm text-foreground">{row.label}</dt>
            <dd dir="ltr" className="text-base font-extrabold text-brand">
              {row.value} Pi
            </dd>
          </div>
        ))}
      </dl>
      <p className="text-sm text-muted">{t.balanceText}</p>
      <button
        type="button"
        disabled
        className="w-full rounded-full border-2 border-line bg-surface px-4 py-3 text-sm font-bold text-muted disabled:cursor-not-allowed"
      >
        {t.withdraw}
      </button>
      <p className="text-center text-sm font-semibold text-foreground">{t.soon}</p>
    </section>
  );
}

const locales: Record<Lang, string> = { fr: "fr-FR", en: "en-GB", ar: "ar-u-nu-latn" };

export function PaymentsSection({ lang, username }: { lang: Lang; username?: string | null }) {
  const t = copy[lang];
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { data, error, isLoading } = useSWR(username ? PAYMENTS_KEY : null, loadPayments, {
    revalidateOnFocus: true,
  });

  if (!username) {
    return (
      <div className="flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-navy-deep">{t.title}</h1>
        <BalanceCard t={t} />
        <p className="text-base text-foreground">{t.signIn}</p>
      </div>
    );
  }

  const dateFormat = new Intl.DateTimeFormat(locales[lang], { dateStyle: "medium", timeStyle: "short" });
  const entries = data ?? [];
  const needle = query.trim().toLowerCase();
  const visible = needle
    ? entries.filter((entry) =>
        [dateFormat.format(new Date(entry.date)), entry.date.slice(0, 10), entry.code, entry.country, entry.city]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(needle)),
      )
    : entries;
  const selected = entries.find((entry) => entry.id === selectedId) ?? null;
  const statusLabel = (entry: PaymentEntry) =>
    entry.status === "paid" ? t.paid : entry.status === "refunded" ? t.refunded : t.pending;
  const kindLabel = (kind?: PaymentKind) => t.kinds[kind ?? "shop"];
  const piText = (entry: PaymentEntry) => (entry.price > 0 ? `${Number(entry.price.toFixed(4))} Pi` : "— Pi");
  const fcfaText = (entry: PaymentEntry) =>
    typeof entry.fcfa === "number" ? `${entry.fcfa.toLocaleString(locales[lang])} FCFA` : null;
  const place = (entry: PaymentEntry) =>
    [entry.district, entry.city, entry.country].filter(Boolean).join(", ");

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold text-navy-deep">{t.title}</h1>
      <BalanceCard t={t} />
      <p className="text-base text-foreground">{t.intro}</p>

      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={t.search}
        aria-label={t.search}
        className="w-full rounded-full border-2 border-line bg-surface px-4 py-3 text-base text-foreground"
      />

      {isLoading ? <p role="status" className="text-sm text-muted">{t.loading}</p> : null}
      {error ? <p role="alert" className="text-sm font-semibold text-foreground">{t.error}</p> : null}
      {data && entries.length === 0 ? (
        <p className="rounded-2xl border border-line bg-surface p-5 text-base text-foreground">{t.empty}</p>
      ) : null}
      {entries.length > 0 && visible.length === 0 ? (
        <p className="rounded-2xl border border-line bg-surface p-5 text-base text-foreground">{t.noResult}</p>
      ) : null}

      <ul className="flex flex-col gap-3">
        {visible.map((entry) => (
          <li key={entry.id}>
            <button
              type="button"
              onClick={() => setSelectedId(entry.id)}
              className="flex w-full flex-col gap-2 rounded-2xl border border-line bg-surface p-4 text-start"
            >
              <span className="flex items-start justify-between gap-3">
                <span className="text-lg font-bold text-navy-deep">{entry.name[lang]}</span>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${
                    entry.status === "paid" ? "bg-market text-on-dark" : "border-2 border-line bg-surface text-navy-deep"
                  }`}
                >
                  {statusLabel(entry)}
                </span>
              </span>
              <span className="text-sm font-semibold text-muted">{kindLabel(entry.kind)}</span>
              <span dir="ltr" className="text-start text-lg font-extrabold text-brand">
                {fcfaText(entry) ? `${fcfaText(entry)} · ` : ""}
                {piText(entry)}
              </span>
              <span dir="ltr" className="text-start text-sm text-muted">
                {dateFormat.format(new Date(entry.date))}
              </span>
              <span className="text-sm text-muted">
                {t.code} : <span dir="ltr" className="font-bold tracking-widest text-foreground">{entry.code}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={selected !== null} onOpenChange={(open) => (open ? null : setSelectedId(null))}>
        <DialogContent>
          {selected ? (
            <>
              <DialogHeader>
                <DialogTitle>{t.receipt}</DialogTitle>
                <DialogDescription>{selected.name[lang]}</DialogDescription>
              </DialogHeader>
              <dl className="flex flex-col gap-2 text-sm">
                {[
                  [t.item, selected.name[lang]],
                  [t.type, kindLabel(selected.kind)],
                  [t.amount, [fcfaText(selected), piText(selected)].filter(Boolean).join(" · ")],
                  [t.date, dateFormat.format(new Date(selected.date))],
                  [t.seller, selected.seller ?? "—"],
                  [t.country, selected.country ?? "—"],
                  [t.city, selected.city ?? "—"],
                  [t.district, selected.district ?? "—"],
                  [t.code, selected.code],
                  [t.status, statusLabel(selected)],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-start justify-between gap-3 border-b border-line pb-2">
                    <dt className="text-muted">{label}</dt>
                    <dd dir="ltr" className="text-end font-bold text-foreground">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}

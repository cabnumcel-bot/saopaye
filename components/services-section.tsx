"use client";

import { useState, type FormEvent } from "react";
import { recordPendingOperation, type PaymentEntry, type PaymentKind } from "@/lib/payment-history";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

type Lang = "fr" | "en" | "ar";
type ServiceId = "express" | "topup" | "fuel" | "gas" | "transport" | "utilities" | "health";

const gridServices: ServiceId[] = ["topup", "fuel", "gas", "transport", "utilities", "health"];

const copy = {
  fr: {
    title: "Services",
    expressTitle: "Saopaye Express",
    expressText: "Paye n'importe quel vendeur en Pi, même sans boutique",
    names: {
      express: "Saopaye Express",
      topup: "Recharge téléphone",
      fuel: "Carburant",
      gas: "Gaz",
      transport: "Transport",
      utilities: "Eau et électricité",
      health: "Santé",
    },
    back: "Retour",
    sellerNumber: "Numéro du vendeur",
    reference: "Numéro ou référence",
    item: "Article",
    amount: "Montant en FCFA",
    country: "Pays",
    city: "Ville",
    district: "Quartier (optionnel)",
    validate: "Valider",
    saving: "Enregistrement...",
    signIn: "Connectez-vous avec Pi pour valider une opération.",
    required: "Merci de remplir tous les champs obligatoires.",
    badAmount: "Entrez un montant en FCFA supérieur à 0.",
    failed: "L'opération n'a pas pu être enregistrée. Réessayez.",
    defaultCountry: "Tchad",
    defaultCity: "N'Djamena",
    receipt: "Reçu",
    receiptNote: "Opération enregistrée dans Paiements.",
    close: "Fermer",
    labels: {
      item: "Article ou service",
      type: "Type",
      amount: "Montant",
      date: "Date et heure",
      seller: "Vendeur ou numéro",
      country: "Pays",
      city: "Ville",
      district: "Quartier",
      code: "Code de confirmation",
      status: "Statut",
    },
    pending: "En attente",
  },
  en: {
    title: "Services",
    expressTitle: "Saopaye Express",
    expressText: "Pay any seller in Pi, even without a shop",
    names: {
      express: "Saopaye Express",
      topup: "Phone top-up",
      fuel: "Fuel",
      gas: "Gas",
      transport: "Transport",
      utilities: "Water and electricity",
      health: "Health",
    },
    back: "Back",
    sellerNumber: "Seller number",
    reference: "Number or reference",
    item: "Item",
    amount: "Amount in FCFA",
    country: "Country",
    city: "City",
    district: "District (optional)",
    validate: "Confirm",
    saving: "Saving...",
    signIn: "Sign in with Pi to confirm an operation.",
    required: "Please fill in all required fields.",
    badAmount: "Enter an amount in FCFA greater than 0.",
    failed: "The operation could not be saved. Please try again.",
    defaultCountry: "Chad",
    defaultCity: "N'Djamena",
    receipt: "Receipt",
    receiptNote: "Operation saved in Payments.",
    close: "Close",
    labels: {
      item: "Item or service",
      type: "Type",
      amount: "Amount",
      date: "Date and time",
      seller: "Seller or number",
      country: "Country",
      city: "City",
      district: "District",
      code: "Confirmation code",
      status: "Status",
    },
    pending: "Pending",
  },
  ar: {
    title: "الخدمات",
    expressTitle: "Saopaye Express",
    expressText: "ادفع لأي بائع بعملة Pi، حتى بدون متجر",
    names: {
      express: "Saopaye Express",
      topup: "شحن الهاتف",
      fuel: "وقود",
      gas: "غاز",
      transport: "نقل",
      utilities: "المياه والكهرباء",
      health: "الصحة",
    },
    back: "رجوع",
    sellerNumber: "رقم البائع",
    reference: "الرقم أو المرجع",
    item: "المنتج",
    amount: "المبلغ بالفرنك CFA",
    country: "البلد",
    city: "المدينة",
    district: "الحي (اختياري)",
    validate: "تأكيد",
    saving: "جارٍ الحفظ...",
    signIn: "سجّل الدخول عبر Pi لتأكيد العملية.",
    required: "يرجى ملء جميع الحقول المطلوبة.",
    badAmount: "أدخل مبلغا بالفرنك CFA أكبر من 0.",
    failed: "تعذر حفظ العملية. حاول مرة أخرى.",
    defaultCountry: "تشاد",
    defaultCity: "انجمينا",
    receipt: "الإيصال",
    receiptNote: "تم حفظ العملية في المدفوعات.",
    close: "إغلاق",
    labels: {
      item: "المنتج أو الخدمة",
      type: "النوع",
      amount: "المبلغ",
      date: "التاريخ والوقت",
      seller: "البائع أو الرقم",
      country: "البلد",
      city: "المدينة",
      district: "الحي",
      code: "رمز التأكيد",
      status: "الحالة",
    },
    pending: "قيد الانتظار",
  },
} as const;

const locales: Record<Lang, string> = { fr: "fr-FR", en: "en-GB", ar: "ar-u-nu-latn" };

const fieldClass =
  "w-full rounded-xl border-2 border-line bg-surface px-4 py-3 text-base text-foreground";

function Field({
  id,
  label,
  value,
  onChange,
  inputMode,
  required,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  inputMode?: "numeric" | "tel" | "text";
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-semibold text-navy-deep">
        {label}
      </label>
      <input
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        inputMode={inputMode}
        required={required}
        className={fieldClass}
      />
    </div>
  );
}

function OperationForm({
  service,
  lang,
  signedIn,
  onBack,
  onDone,
}: {
  service: ServiceId;
  lang: Lang;
  signedIn: boolean;
  onBack: () => void;
  onDone: (entry: PaymentEntry) => void;
}) {
  const t = copy[lang];
  const isExpress = service === "express";
  const [seller, setSeller] = useState("");
  const [item, setItem] = useState("");
  const [amount, setAmount] = useState("");
  const [country, setCountry] = useState<string>(t.defaultCountry);
  const [city, setCity] = useState<string>(t.defaultCity);
  const [district, setDistrict] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!signedIn || busy) return;
    const fcfa = Number(amount.replace(/\s/g, ""));
    if (!seller.trim() || !country.trim() || !city.trim() || (isExpress && !item.trim())) {
      setMessage(t.required);
      return;
    }
    if (!Number.isFinite(fcfa) || fcfa <= 0) {
      setMessage(t.badAmount);
      return;
    }
    setBusy(true);
    setMessage(null);
    try {
      const name = isExpress
        ? { fr: item.trim(), en: item.trim(), ar: item.trim() }
        : { fr: copy.fr.names[service], en: copy.en.names[service], ar: copy.ar.names[service] };
      const entry = await recordPendingOperation({
        kind: service as PaymentKind,
        name,
        fcfa: Math.round(fcfa),
        seller: seller.trim(),
        country: country.trim(),
        city: city.trim(),
        district: district.trim(),
      });
      onDone(entry);
    } catch {
      setMessage(t.failed);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4 pb-32" noValidate>
      <button type="button" onClick={onBack} className="self-start text-sm font-semibold text-navy">
        {t.back}
      </button>
      <h1 className="text-2xl font-bold text-navy-deep">{t.names[service]}</h1>
      <Field
        id="op-seller"
        label={isExpress ? t.sellerNumber : t.reference}
        value={seller}
        onChange={setSeller}
        inputMode={isExpress ? "tel" : "text"}
        required
      />
      {isExpress ? <Field id="op-item" label={t.item} value={item} onChange={setItem} required /> : null}
      <Field id="op-amount" label={t.amount} value={amount} onChange={setAmount} inputMode="numeric" required />
      <Field id="op-country" label={t.country} value={country} onChange={setCountry} required />
      <Field id="op-city" label={t.city} value={city} onChange={setCity} required />
      <Field id="op-district" label={t.district} value={district} onChange={setDistrict} />
      {!signedIn ? <p className="text-sm font-semibold text-foreground">{t.signIn}</p> : null}
      {message ? (
        <p role="alert" className="text-sm font-semibold text-foreground">
          {message}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={!signedIn || busy}
        className="w-full rounded-full bg-navy px-4 py-3 text-base font-bold text-on-dark disabled:cursor-not-allowed disabled:opacity-50"
      >
        {busy ? t.saving : t.validate}
      </button>
    </form>
  );
}

function ReceiptDialog({
  entry,
  lang,
  onClose,
}: {
  entry: PaymentEntry | null;
  lang: Lang;
  onClose: () => void;
}) {
  const t = copy[lang];
  const dateFormat = new Intl.DateTimeFormat(locales[lang], { dateStyle: "medium", timeStyle: "short" });
  return (
    <Dialog open={entry !== null} onOpenChange={(open) => (open ? null : onClose())}>
      <DialogContent>
        {entry ? (
          <>
            <DialogHeader>
              <DialogTitle>{t.receipt}</DialogTitle>
              <DialogDescription>{t.receiptNote}</DialogDescription>
            </DialogHeader>
            <dl className="flex flex-col gap-2 text-sm">
              {[
                [t.labels.item, entry.name[lang]],
                [t.labels.type, t.names[(entry.kind ?? "express") as ServiceId]],
                [t.labels.amount, `${(entry.fcfa ?? 0).toLocaleString(locales[lang])} FCFA · — Pi`],
                [t.labels.date, dateFormat.format(new Date(entry.date))],
                [t.labels.seller, entry.seller ?? "—"],
                [t.labels.country, entry.country ?? "—"],
                [t.labels.city, entry.city ?? "—"],
                [t.labels.district, entry.district ?? "—"],
                [t.labels.code, entry.code],
                [t.labels.status, t.pending],
              ].map(([label, value]) => (
                <div key={label} className="flex items-start justify-between gap-3 border-b border-line pb-2">
                  <dt className="text-muted">{label}</dt>
                  <dd dir="ltr" className="text-end font-bold text-foreground">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-full bg-navy px-4 py-3 text-base font-bold text-on-dark"
            >
              {t.close}
            </button>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

export function ServicesSection({ lang, signedIn }: { lang: Lang; signedIn: boolean }) {
  const t = copy[lang];
  const [active, setActive] = useState<ServiceId | null>(null);
  const [receipt, setReceipt] = useState<PaymentEntry | null>(null);

  return (
    <div className="flex flex-col gap-4">
      {active ? (
        <OperationForm
          key={active}
          service={active}
          lang={lang}
          signedIn={signedIn}
          onBack={() => setActive(null)}
          onDone={(entry) => {
            setReceipt(entry);
            setActive(null);
          }}
        />
      ) : (
        <>
          <h1 className="text-2xl font-bold text-navy-deep">{t.title}</h1>
          <button
            type="button"
            onClick={() => setActive("express")}
            className="flex w-full flex-col items-start gap-2 rounded-3xl bg-navy p-6 text-start text-on-dark"
          >
            <span className="text-2xl font-extrabold">{t.expressTitle}</span>
            <span className="text-pretty text-base leading-relaxed">{t.expressText}</span>
          </button>
          <ul className="grid grid-cols-2 gap-3">
            {gridServices.map((id) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => setActive(id)}
                  className="flex h-full min-h-24 w-full items-center rounded-2xl border-2 border-line bg-surface p-4 text-start text-lg font-bold leading-tight text-navy-deep"
                >
                  <span className="text-balance">{t.names[id]}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
      <ReceiptDialog entry={receipt} lang={lang} onClose={() => setReceipt(null)} />
    </div>
  );
}

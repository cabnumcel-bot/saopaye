"use client";

import { useState, type FormEvent } from "react";

type Lang = "fr" | "en" | "ar";
type L3 = { fr: string; en: string; ar: string };

export type Format = L3 & { price?: number };

export type Product = {
  id: string;
  name: L3;
  formats: Format[];
  livestock?: boolean;
};

export function formatPi(amount: number) {
  return `${Number(amount.toFixed(2))} Pi`;
}

type Category = {
  id: string;
  name: L3;
  products: Product[];
};

const f = (fr: string, en: string, ar: string): L3 => ({ fr, en, ar });
const pf = (price: number, fr: string, en: string, ar: string): Format => ({ fr, en, ar, price });

export const categories: Category[] = [
  {
    id: "huiles",
    name: f("Huiles", "Oils", "الزيوت"),
    products: [
      {
        id: "huile-arachide",
        name: f("Huile d'arachide", "Peanut oil", "زيت الفول السوداني"),
        formats: [pf(1, "50 cl", "50 cl", "50 سل"), pf(2, "1 L", "1 L", "1 لتر"), pf(10, "5 L", "5 L", "5 لتر")],
      },
      {
        id: "huile-sesame",
        name: f("Huile de sésame", "Sesame oil", "زيت السمسم"),
        formats: [pf(4, "1 L", "1 L", "1 لتر"), pf(2, "50 cl", "50 cl", "50 سل"), pf(20, "5 L", "5 L", "5 لتر")],
      },
      {
        id: "huile-karite",
        name: f("Huile de karité", "Shea oil", "زيت الشيا"),
        formats: [pf(2, "1 L", "1 L", "1 لتر"), pf(1, "50 cl", "50 cl", "50 سل"), pf(10, "5 L", "5 L", "5 لتر")],
      },
    ],
  },
  {
    id: "tomates",
    name: f("Tomates", "Tomatoes", "الطماطم"),
    products: [
      {
        id: "tomate-conserve",
        name: f("Tomates en conserve Saopaye 400g", "Saopaye canned tomatoes 400g", "طماطم معلبة سوباي 400 غ"),
        formats: [pf(0.33, "Boîte 400 g", "400 g can", "علبة 400 غ")],
      },
      {
        id: "tomate-concentree",
        name: f("Tomate concentrée", "Tomato paste", "معجون الطماطم"),
        formats: [pf(0.33, "Conserve", "Can", "علبة")],
      },
    ],
  },
  {
    id: "epices",
    name: f("Épices du Tchad", "Chad spices", "توابل تشاد"),
    products: [
      {
        id: "nere",
        name: f("Néré en poudre", "Néré powder", "مسحوق النيري"),
        formats: [pf(0.13, "Sachet", "Sachet", "كيس صغير"), pf(0.33, "250 g", "250 g", "250 غ")],
      },
      {
        id: "gomme",
        name: f("Gomme arabique", "Gum arabic", "الصمغ العربي"),
        formats: [pf(6.67, "1 kg", "1 kg", "1 كغ"), pf(333.33, "Sac 50 kg", "50 kg bag", "كيس 50 كغ")],
      },
    ],
  },
  {
    id: "farines",
    name: f("Farines et céréales", "Flours and grains", "الدقيق والحبوب"),
    products: [
      {
        id: "bere-bere",
        name: f("Bere Bere", "Bere Bere", "بيري بيري"),
        formats: [pf(13.33, "Sac 50 kg", "50 kg bag", "كيس 50 كغ")],
      },
      {
        id: "mais",
        name: f("Maïs", "Maize", "الذرة"),
        formats: [pf(13.33, "Sac 50 kg", "50 kg bag", "كيس 50 كغ")],
      },
      {
        id: "riz",
        name: f("Riz", "Rice", "الأرز"),
        formats: [pf(14.67, "Sac 50 kg", "50 kg bag", "كيس 50 كغ")],
      },
      {
        id: "sorgho",
        name: f("Sorgho", "Sorghum", "الذرة الرفيعة"),
        formats: [pf(13.33, "Sac 50 kg", "50 kg bag", "كيس 50 كغ")],
      },
      {
        id: "farine-sorgho-berbere",
        name: f("Farine de sorgho bérbéré", "Bérbéré sorghum flour", "دقيق الذرة الرفيعة بربري"),
        formats: [pf(13.33, "Sac 50 kg", "50 kg bag", "كيس 50 كغ")],
      },
      {
        id: "farine-riz",
        name: f("Farine de riz", "Rice flour", "دقيق الأرز"),
        formats: [pf(14.67, "Sac 50 kg", "50 kg bag", "كيس 50 كغ")],
      },
      {
        id: "farine-mil",
        name: f("Farine de mil", "Millet flour", "دقيق الدخن"),
        formats: [pf(13.33, "Sac 50 kg", "50 kg bag", "كيس 50 كغ")],
      },
    ],
  },
  {
    id: "eau",
    name: f("Eau pure", "Pure water", "المياه النقية"),
    products: [
      {
        id: "eau-pure",
        name: f("Eau pure", "Pure water", "مياه نقية"),
        formats: [
          pf(0.67, "1 L", "1 L", "1 لتر"),
          pf(4, "1,5 L, pack de 6", "1.5 L, pack of 6", "1.5 لتر، عبوة 6"),
          pf(6.67, "Bidon 10 L", "10 L jerrycan", "جالون 10 لتر"),
        ],
      },
    ],
  },
  {
    id: "betail",
    name: f("Bétail", "Livestock", "الماشية"),
    products: [
      {
        id: "boeufs",
        name: f("Bœufs", "Cattle", "الأبقار"),
        formats: [pf(200, "Par tête", "Per head", "للرأس")],
        livestock: true,
      },
      {
        id: "chevres",
        name: f("Chèvres", "Goats", "الماعز"),
        formats: [pf(26.67, "Par tête", "Per head", "للرأس")],
        livestock: true,
      },
      {
        id: "moutons",
        name: f("Moutons", "Sheep", "الأغنام"),
        formats: [pf(40, "Par tête", "Per head", "للرأس")],
        livestock: true,
      },
    ],
  },
  {
    id: "poissons",
    name: f("Poissons", "Fish", "الأسماك"),
    products: [
      {
        id: "poisson-lac-tchad",
        name: f("Poisson frais du Lac Tchad", "Fresh fish from Lake Chad", "سمك طازج من بحيرة تشاد"),
        formats: [pf(2, "1 kg", "1 kg", "1 كغ")],
      },
    ],
  },
];

const copy = {
  fr: {
    title: "Marché local",
    back: "Retour",
    pick: "Choisissez une catégorie",
    origin: "Origine Tchad",
    photo: "Photo bientôt",
    format: "Format",
    qty: "Quantité",
    price: "Prix à confirmer",
    total: "Total :",
    order: "Commander",
    reserve: "Réserver",
    orderTitle: "Votre commande",
    reserveTitle: "Votre réservation",
    mode: "Mode de réception",
    pickup: "Retrait au point de vente Saopaye",
    delivery: "Livraison à la demande du client",
    city: "Ville",
    district: "Quartier",
    phone: "Téléphone",
    confirm: "Confirmer",
    required: "Merci de remplir tous les champs de livraison.",
    doneTitle: "Commande enregistrée",
    doneReserve: "Réservation enregistrée",
    code: "Votre code SAO",
    keep: "Gardez ce code. Le prix en Pi sera confirmé avant tout paiement.",
    again: "Retour au marché",
    sample: "Exemple",
  },
  en: {
    title: "Local market",
    back: "Back",
    pick: "Choose a category",
    origin: "Origin Chad",
    photo: "Photo coming soon",
    format: "Size",
    qty: "Quantity",
    price: "Price to be confirmed",
    total: "Total:",
    order: "Order",
    reserve: "Reserve",
    orderTitle: "Your order",
    reserveTitle: "Your reservation",
    mode: "How to receive",
    pickup: "Pick-up at a Saopaye point of sale",
    delivery: "Delivery on customer request",
    city: "City",
    district: "District",
    phone: "Phone",
    confirm: "Confirm",
    required: "Please fill in all delivery fields.",
    doneTitle: "Order saved",
    doneReserve: "Reservation saved",
    code: "Your SAO code",
    keep: "Keep this code. The price in Pi will be confirmed before any payment.",
    again: "Back to the market",
    sample: "Sample",
  },
  ar: {
    title: "السوق المحلي",
    back: "رجوع",
    pick: "اختر فئة",
    origin: "المنشأ تشاد",
    photo: "الصورة قريبا",
    format: "الحجم",
    qty: "الكمية",
    price: "السعر يحدد لاحقا",
    total: "الإجمالي:",
    order: "اطلب",
    reserve: "احجز",
    orderTitle: "طلبك",
    reserveTitle: "حجزك",
    mode: "طريقة الاستلام",
    pickup: "الاستلام من نقطة بيع Saopaye",
    delivery: "التوصيل حسب طلب العميل",
    city: "المدينة",
    district: "الحي",
    phone: "الهاتف",
    confirm: "تأكيد",
    required: "يرجى ملء جميع حقول التوصيل.",
    doneTitle: "تم تسجيل الطلب",
    doneReserve: "تم تسجيل الحجز",
    code: "رمزك SAO",
    keep: "احتفظ بهذا الرمز. سيتم تأكيد السعر بعملة Pi قبل أي دفع.",
    again: "العودة إلى السوق",
    sample: "مثال",
  },
} as const;

export type Pending = { product: Product; format: Format; qty: number };

const codeAlphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function makeSaoCode() {
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  return `SAO-${Array.from(bytes, (b) => codeAlphabet[b % codeAlphabet.length]).join("")}`;
}

function ProductCard({
  product,
  lang,
  onOrder,
}: {
  product: Product;
  lang: Lang;
  onOrder: (p: Pending) => void;
}) {
  const c = copy[lang];
  const [formatIndex, setFormatIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const unitPrice = product.formats[formatIndex].price;

  return (
    <li className="flex flex-col gap-3 rounded-3xl border border-line bg-surface p-4">
      <div className="flex h-28 items-center justify-center rounded-2xl bg-market text-sm font-semibold text-on-dark">
        {c.photo}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-lg font-bold text-navy">{product.name[lang]}</h3>
        <span className="rounded-full bg-market px-2 py-0.5 text-xs font-bold text-on-dark">{c.origin}</span>
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className="text-sm font-semibold text-muted">{c.format}</legend>
        <div className="flex flex-wrap gap-2">
          {product.formats.map((fm, i) => (
            <button
              key={fm.fr}
              type="button"
              onClick={() => setFormatIndex(i)}
              aria-pressed={formatIndex === i}
              className={`rounded-full border-2 px-3 py-1.5 text-sm font-bold ${
                formatIndex === i
                  ? "border-navy bg-navy text-on-dark"
                  : "border-line bg-surface text-navy"
              }`}
            >
              {fm[lang]}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-muted">{c.qty}</span>
        <div className="flex items-center gap-3" dir="ltr">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            aria-label="-"
            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-line text-xl font-bold text-navy"
          >
            -
          </button>
          <span className="min-w-6 text-center text-lg font-bold text-navy">{qty}</span>
          <button
            type="button"
            onClick={() => setQty((q) => Math.min(99, q + 1))}
            aria-label="+"
            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-line text-xl font-bold text-navy"
          >
            +
          </button>
        </div>
      </div>

      <p dir="ltr" className="text-start text-lg font-extrabold text-brand">
        {unitPrice != null ? formatPi(unitPrice) : c.price}
        {unitPrice != null && qty > 1 ? ` x ${qty} = ${formatPi(unitPrice * qty)}` : ""}
      </p>

      <button
        type="button"
        disabled={unitPrice == null}
        onClick={() => onOrder({ product, format: product.formats[formatIndex], qty })}
        className="rounded-full bg-brand px-4 py-3 text-base font-bold text-on-dark disabled:opacity-50"
      >
        {product.livestock ? c.reserve : c.order}
      </button>
    </li>
  );
}

export function OrderForm({
  pending,
  lang,
  onCancel,
  onConfirm,
}: {
  pending: Pending;
  lang: Lang;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const c = copy[lang];
  const [mode, setMode] = useState<"pickup" | "delivery">("pickup");
  const [city, setCity] = useState("");
  const [district, setDistrict] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState(false);

  function isValid() {
    if (mode === "delivery" && (!city.trim() || !district.trim() || !phone.trim())) {
      setError(true);
      return false;
    }
    setError(false);
    return true;
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!isValid()) return;
    onConfirm();
  }

  const inputClass =
    "w-full rounded-2xl border-2 border-line bg-surface px-4 py-3 text-base text-foreground";

  return (
    <form onSubmit={submit} className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-4">
      <h2 className="text-xl font-bold text-navy">
        {pending.product.livestock ? c.reserveTitle : c.orderTitle}
      </h2>
      <p className="text-base font-semibold text-foreground">
        {pending.product.name[lang]} - {pending.format[lang]} x {pending.qty}
      </p>
      {pending.format.price != null ? (
        <p className="text-base font-extrabold text-brand">
          {c.total}{" "}
          <span dir="ltr">{formatPi(pending.format.price * pending.qty)}</span>
        </p>
      ) : null}

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1 text-sm font-semibold text-muted">{c.mode}</legend>
        {(["pickup", "delivery"] as const).map((m) => (
          <label
            key={m}
            className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 text-base font-semibold ${
              mode === m ? "border-navy text-navy" : "border-line text-foreground"
            }`}
          >
            <input
              type="radio"
              name="mode"
              checked={mode === m}
              onChange={() => {
                setMode(m);
                setError(false);
              }}
              className="h-5 w-5 accent-[#122E9E]"
            />
            {m === "pickup" ? c.pickup : c.delivery}
          </label>
        ))}
      </fieldset>

      {mode === "delivery" ? (
        <div className="flex flex-col gap-3">
          <label className="flex flex-col gap-1 text-sm font-semibold text-muted">
            {c.city}
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              autoComplete="address-level2"
              className={inputClass}
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-semibold text-muted">
            {c.district}
            <input
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className={inputClass}
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-semibold text-muted">
            {c.phone}
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              dir="ltr"
              className={inputClass}
            />
          </label>
        </div>
      ) : null}

      {error ? (
        <p role="alert" className="text-sm font-semibold text-[#C60C30]">
          {c.required}
        </p>
      ) : null}

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 rounded-full border-2 border-line px-4 py-3 text-base font-bold text-navy"
        >
          {c.back}
        </button>
        <button type="submit" className="flex-1 rounded-full bg-brand px-4 py-3 text-base font-bold text-on-dark">
          {c.confirm}
        </button>
      </div>
    </form>
  );
}

export function MarketSection({ lang, onExit }: { lang: Lang; onExit: () => void }) {
  const c = copy[lang];
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [pending, setPending] = useState<Pending | null>(null);
  const [doneCode, setDoneCode] = useState<string | null>(null);

  const category = categories.find((x) => x.id === categoryId) ?? null;

  function goBack() {
    if (doneCode) {
      setDoneCode(null);
      setPending(null);
    } else if (pending) setPending(null);
    else if (category) setCategoryId(null);
    else onExit();
  }

  return (
    <>
      <button type="button" onClick={goBack} className="self-start text-sm font-semibold text-navy">
        {c.back}
      </button>
      <h1 className="text-2xl font-bold text-navy">{category ? category.name[lang] : c.title}</h1>

      {doneCode && pending ? (
        <section className="flex flex-col items-center gap-3 rounded-3xl border border-line bg-surface p-5 text-center">
          <h2 className="text-xl font-bold text-market">
            {pending.product.livestock ? c.doneReserve : c.doneTitle}
          </h2>
          <p className="text-base font-semibold text-foreground">
            {pending.product.name[lang]} - {pending.format[lang]} x {pending.qty}
          </p>
          <p className="text-sm text-muted">{c.code}</p>
          <p dir="ltr" className="rounded-2xl bg-navy px-5 py-3 text-2xl font-extrabold tracking-widest text-on-dark">
            {doneCode}
          </p>
          <p className="text-pretty text-sm text-muted">{c.keep}</p>
          <button
            type="button"
            onClick={() => {
              setDoneCode(null);
              setPending(null);
              setCategoryId(null);
            }}
            className="mt-1 rounded-full bg-brand px-5 py-3 text-base font-bold text-on-dark"
          >
            {c.again}
          </button>
        </section>
      ) : pending ? (
        <OrderForm
          pending={pending}
          lang={lang}
          onCancel={() => setPending(null)}
          onConfirm={() => setDoneCode(makeSaoCode())}
        />
      ) : category ? (
        <ul className="flex flex-col gap-4">
          {category.products.map((p) => (
            <ProductCard key={p.id} product={p} lang={lang} onOrder={setPending} />
          ))}
        </ul>
      ) : (
        <>
          <p className="text-sm text-muted">{c.pick}</p>
          <ul className="flex flex-col gap-3">
            {categories.map((cat, i) => (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => setCategoryId(cat.id)}
                  className="flex w-full items-center justify-between gap-3 rounded-3xl bg-market p-4 text-start text-lg font-bold text-on-dark"
                >
                  <span className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface text-base font-extrabold text-market"
                    >
                      {i + 1}
                    </span>
                    {cat.name[lang]}
                  </span>
                  <span className="text-sm font-semibold">{cat.products.length}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

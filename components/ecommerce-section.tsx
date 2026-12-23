"use client";

import { useState, type FormEvent } from "react";
import { PeanutOilPayButton } from "@/components/peanut-oil-pay-button";
import { categories, formatPi, makeSaoCode, OrderForm, type Pending, type Product } from "@/components/market-section";

type Lang = "fr" | "en" | "ar";
type L3 = { fr: string; en: string; ar: string };
type Part = "shop" | "wholesale" | "network";
type NetPage = "join" | "code" | "team" | "sales" | "bonus" | "withdraw" | "training";

const f = (fr: string, en: string, ar: string): L3 => ({ fr, en, ar });

const wholesaleCategories: { id: string; name: L3 }[] = [
  { id: "food", name: f("Alimentation", "Food", "المواد الغذائية") },
  { id: "drinks", name: f("Boissons", "Drinks", "المشروبات") },
  { id: "hygiene", name: f("Hygiène", "Hygiene", "النظافة الشخصية") },
  { id: "cleaning", name: f("Entretien", "Cleaning", "مواد التنظيف") },
];

const copy = {
  fr: {
    back: "Retour",
    pick: "Choisissez un volet",
    shopTitle: "Boutique Saopaye",
    shopSub: "Les produits Saopaye, d'origine Tchad.",
    wholesaleTitle: "Grossiste Partenaires",
    wholesaleSub: "Produits d'autres entreprises vendus en gros.",
    networkTitle: "Réseau de vente",
    networkSub: "Vendez avec Saopaye et gagnez des primes.",
    shopBadge: "Produit Saopaye",
    partnerBadge: "Partenaire",
    photo: "Photo bientôt",
    format: "Format",
    price: "Prix à confirmer",
    order: "Commander",
    reserve: "Réserver",
    reserveNote: "Bétail sur réservation",
    wholesaleSoon: "Produits partenaires bientôt disponibles.",
    becomePartner: "Devenir partenaire",
    company: "Nom de l'entreprise",
    phone: "Téléphone",
    category: "Catégorie",
    send: "Envoyer la demande",
    partnerDone: "Demande de partenariat",
    code: "Votre code SAO",
    notSent: "Gardez ce code. Cette demande n'est pas encore transmise aux équipes Saopaye : le service s'active bientôt.",
    rulesTitle: "Règles des primes",
    rule1: "Niveau 1 : prime de 5 %.",
    rule2: "Niveau 2 : prime de 2 %.",
    rule3: "Uniquement sur un produit payé et livré.",
    rule4: "Aucune prime sur l'inscription.",
    joinFree: "Devenir vendeur gratuit",
    sponsor: "Code parrain (facultatif)",
    sponsorNote: "Le code parrain n'est pas encore vérifié.",
    joinNow: "Je deviens vendeur",
    welcome: "Vous êtes vendeur.",
    myCode: "Mon code",
    myTeam: "Mon équipe",
    mySales: "Mes ventes",
    myBonus: "Mes primes",
    withdraw: "Retrait",
    training: "Formation",
    needSeller: "Devenez d'abord vendeur pour utiliser cette page.",
    dashboard: "Tableau de bord",
    monthSales: "Ventes du mois",
    bonusN1: "Primes N1",
    bonusN2: "Primes N2",
    members: "Membres de l'équipe",
    withdrawable: "Solde retirable",
    noTeam: "Aucun membre pour l'instant.",
    noSales: "Aucune vente pour l'instant.",
    noBonus: "Aucune prime pour l'instant.",
    withdrawSoon: "Le retrait sera disponible bientôt. Seul un solde réel de primes pourra être retiré.",
    shareCode: "Partagez ce code pour agrandir votre équipe.",
    sponsorEntered: "Code parrain saisi",
    trainingSteps: [
      "Partagez votre code avec des personnes de confiance.",
      "Présentez les produits Saopaye à vos clients.",
      "Votre prime est calculée après paiement et livraison.",
      "Niveau 1 : 5 %. Niveau 2 : 2 %.",
    ],
    notSavedNote: "Ces données ne sont pas encore conservées après fermeture de l'app.",
  },
  en: {
    back: "Back",
    pick: "Choose a section",
    shopTitle: "Saopaye Shop",
    shopSub: "Saopaye products, origin Chad.",
    wholesaleTitle: "Partner Wholesale",
    wholesaleSub: "Products from other companies sold in bulk.",
    networkTitle: "Sales network",
    networkSub: "Sell with Saopaye and earn bonuses.",
    shopBadge: "Saopaye product",
    partnerBadge: "Partner",
    photo: "Photo coming soon",
    format: "Size",
    price: "Price to be confirmed",
    order: "Order",
    reserve: "Reserve",
    reserveNote: "Livestock on reservation",
    wholesaleSoon: "Partner products coming soon.",
    becomePartner: "Become a partner",
    company: "Company name",
    phone: "Phone",
    category: "Category",
    send: "Send the request",
    partnerDone: "Partnership request",
    code: "Your SAO code",
    notSent: "Keep this code. This request is not yet sent to the Saopaye team: the service opens soon.",
    rulesTitle: "Bonus rules",
    rule1: "Level 1: 5% bonus.",
    rule2: "Level 2: 2% bonus.",
    rule3: "Only on a product that is paid and delivered.",
    rule4: "No bonus on sign-up.",
    joinFree: "Become a seller for free",
    sponsor: "Sponsor code (optional)",
    sponsorNote: "The sponsor code is not verified yet.",
    joinNow: "I become a seller",
    welcome: "You are a seller.",
    myCode: "My code",
    myTeam: "My team",
    mySales: "My sales",
    myBonus: "My bonuses",
    withdraw: "Withdrawal",
    training: "Training",
    needSeller: "Become a seller first to use this page.",
    dashboard: "Dashboard",
    monthSales: "Sales this month",
    bonusN1: "L1 bonuses",
    bonusN2: "L2 bonuses",
    members: "Team members",
    withdrawable: "Withdrawable balance",
    noTeam: "No member yet.",
    noSales: "No sale yet.",
    noBonus: "No bonus yet.",
    withdrawSoon: "Withdrawal opens soon. Only a real bonus balance can be withdrawn.",
    shareCode: "Share this code to grow your team.",
    sponsorEntered: "Sponsor code entered",
    trainingSteps: [
      "Share your code with people you trust.",
      "Present Saopaye products to your customers.",
      "Your bonus is calculated after payment and delivery.",
      "Level 1: 5%. Level 2: 2%.",
    ],
    notSavedNote: "This data is not yet kept after you close the app.",
  },
  ar: {
    back: "رجوع",
    pick: "اختر قسما",
    shopTitle: "متجر Saopaye",
    shopSub: "منتجات Saopaye، المنشأ تشاد.",
    wholesaleTitle: "جملة الشركاء",
    wholesaleSub: "منتجات شركات أخرى تباع بالجملة.",
    networkTitle: "شبكة البيع",
    networkSub: "بع مع Saopaye واكسب مكافآت.",
    shopBadge: "منتج Saopaye",
    partnerBadge: "شريك",
    photo: "الصورة قريبا",
    format: "الحجم",
    price: "السعر يحدد لاحقا",
    order: "اطلب",
    reserve: "احجز",
    reserveNote: "الماشية بالحجز",
    wholesaleSoon: "منتجات الشركاء قريبا.",
    becomePartner: "كن شريكا",
    company: "اسم الشركة",
    phone: "الهاتف",
    category: "الفئة",
    send: "إرسال الطلب",
    partnerDone: "طلب شراكة",
    code: "رمزك SAO",
    notSent: "احتفظ بهذا الرمز. لم يرسل هذا الطلب بعد إلى فريق Saopaye: الخدمة ستفتح قريبا.",
    rulesTitle: "قواعد المكافآت",
    rule1: "المستوى 1: مكافأة 5%.",
    rule2: "المستوى 2: مكافأة 2%.",
    rule3: "فقط على منتج مدفوع ومسلّم.",
    rule4: "لا مكافأة على التسجيل.",
    joinFree: "كن بائعا مجانا",
    sponsor: "رمز الراعي (اختياري)",
    sponsorNote: "لم يتم التحقق من رمز الراعي بعد.",
    joinNow: "أصبح بائعا",
    welcome: "أنت بائع.",
    myCode: "رمزي",
    myTeam: "فريقي",
    mySales: "مبيعاتي",
    myBonus: "مكافآتي",
    withdraw: "السحب",
    training: "التدريب",
    needSeller: "كن بائعا أولا لاستخدام هذه الصفحة.",
    dashboard: "لوحة التحكم",
    monthSales: "مبيعات الشهر",
    bonusN1: "مكافآت م1",
    bonusN2: "مكافآت م2",
    members: "أعضاء الفريق",
    withdrawable: "الرصيد القابل للسحب",
    noTeam: "لا يوجد أعضاء بعد.",
    noSales: "لا توجد مبيعات بعد.",
    noBonus: "لا توجد مكافآت بعد.",
    withdrawSoon: "السحب سيتوفر قريبا. يمكن سحب رصيد مكافآت حقيقي فقط.",
    shareCode: "شارك هذا الرمز لتكبير فريقك.",
    sponsorEntered: "رمز الراعي المدخل",
    trainingSteps: [
      "شارك رمزك مع أشخاص تثق بهم.",
      "قدّم منتجات Saopaye لزبائنك.",
      "تحسب مكافأتك بعد الدفع والتسليم.",
      "المستوى 1: 5%. المستوى 2: 2%.",
    ],
    notSavedNote: "هذه البيانات لا تحفظ بعد إغلاق التطبيق.",
  },
} as const;

function ShopCard({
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
  const unitPrice = product.formats[formatIndex].price;

  return (
    <li className="flex flex-col gap-3 rounded-3xl border border-line bg-surface p-4">
      <div className="flex h-28 items-center justify-center rounded-2xl bg-market text-sm font-semibold text-on-dark">
        {c.photo}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-lg font-bold text-navy">{product.name[lang]}</h3>
        <span className="rounded-full bg-brand px-2 py-0.5 text-xs font-bold text-on-dark">{c.shopBadge}</span>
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
                formatIndex === i ? "border-navy bg-navy text-on-dark" : "border-line bg-surface text-navy"
              }`}
            >
              {fm[lang]}
            </button>
          ))}
        </div>
      </fieldset>
      <p dir="ltr" className="text-start text-lg font-extrabold text-brand">
        {unitPrice != null ? formatPi(unitPrice) : c.price}
      </p>
      <button
        type="button"
        disabled={unitPrice == null}
        onClick={() => onOrder({ product, format: product.formats[formatIndex], qty: 1 })}
        className="rounded-full bg-brand px-4 py-3 text-base font-bold text-on-dark disabled:opacity-50"
      >
        {product.livestock ? c.reserve : c.order}
      </button>
      {product.id === "huile-arachide" ? <PeanutOilPayButton lang={lang} /> : null}
    </li>
  );
}

function Shop({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const [pending, setPending] = useState<Pending | null>(null);
  const [doneCode, setDoneCode] = useState<string | null>(null);

  if (doneCode && pending) {
    return (
      <section className="flex flex-col items-center gap-3 rounded-3xl border border-line bg-surface p-5 text-center">
        <h2 className="text-xl font-bold text-market">{pending.product.name[lang]}</h2>
        <p className="text-sm text-muted">{c.code}</p>
        <p dir="ltr" className="rounded-2xl bg-navy px-5 py-3 text-2xl font-extrabold tracking-widest text-on-dark">
          {doneCode}
        </p>
        <button
          type="button"
          onClick={() => {
            setDoneCode(null);
            setPending(null);
          }}
          className="mt-1 rounded-full bg-brand px-5 py-3 text-base font-bold text-on-dark"
        >
          {c.back}
        </button>
      </section>
    );
  }

  if (pending) {
    return (
      <OrderForm
        pending={pending}
        lang={lang}
        onCancel={() => setPending(null)}
        onConfirm={() => setDoneCode(makeSaoCode())}
      />
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {categories.map((cat) => (
        <section key={cat.id} className="flex flex-col gap-3">
          <h2 className="text-lg font-bold text-navy">{cat.name[lang]}</h2>
          {cat.products.some((p) => p.livestock) ? (
            <p className="text-sm text-muted">{c.reserveNote}</p>
          ) : null}
          <ul className="flex flex-col gap-4">
            {cat.products.map((p) => (
              <ShopCard key={p.id} product={p} lang={lang} onOrder={setPending} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Wholesale({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const [openId, setOpenId] = useState<string | null>(null);
  const [form, setForm] = useState(false);
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [catId, setCatId] = useState(wholesaleCategories[0].id);
  const [doneCode, setDoneCode] = useState<string | null>(null);

  const inputClass = "w-full rounded-2xl border-2 border-line bg-surface px-4 py-3 text-base text-foreground";
  const open = wholesaleCategories.find((x) => x.id === openId) ?? null;

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!company.trim() || !phone.trim()) return;
    setDoneCode(makeSaoCode());
  }

  if (doneCode) {
    return (
      <section className="flex flex-col items-center gap-3 rounded-3xl border border-line bg-surface p-5 text-center">
        <h2 className="text-xl font-bold text-navy">{c.partnerDone}</h2>
        <p className="text-sm text-muted">{c.code}</p>
        <p dir="ltr" className="rounded-2xl bg-navy px-5 py-3 text-2xl font-extrabold tracking-widest text-on-dark">
          {doneCode}
        </p>
        <p className="text-pretty text-sm text-muted">{c.notSent}</p>
        <button
          type="button"
          onClick={() => {
            setDoneCode(null);
            setForm(false);
            setCompany("");
            setPhone("");
          }}
          className="rounded-full bg-brand px-5 py-3 text-base font-bold text-on-dark"
        >
          {c.back}
        </button>
      </section>
    );
  }

  if (form) {
    return (
      <form onSubmit={submit} className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-4">
        <h2 className="text-xl font-bold text-navy">{c.becomePartner}</h2>
        <label className="flex flex-col gap-1 text-sm font-semibold text-muted">
          {c.company}
          <input value={company} onChange={(e) => setCompany(e.target.value)} required className={inputClass} />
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
            required
            className={inputClass}
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-semibold text-muted">
          {c.category}
          <select value={catId} onChange={(e) => setCatId(e.target.value)} className={inputClass}>
            {wholesaleCategories.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name[lang]}
              </option>
            ))}
          </select>
        </label>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setForm(false)}
            className="flex-1 rounded-full border-2 border-line px-4 py-3 text-base font-bold text-navy"
          >
            {c.back}
          </button>
          <button type="submit" className="flex-1 rounded-full bg-brand px-4 py-3 text-base font-bold text-on-dark">
            {c.send}
          </button>
        </div>
      </form>
    );
  }

  if (open) {
    return (
      <section className="flex flex-col gap-3 rounded-3xl border border-line bg-surface p-5">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-lg font-bold text-navy">{open.name[lang]}</h2>
          <span className="rounded-full bg-pi px-2 py-0.5 text-xs font-bold text-foreground">{c.partnerBadge}</span>
        </div>
        <p className="text-base text-muted">{c.wholesaleSoon}</p>
        <button
          type="button"
          onClick={() => setOpenId(null)}
          className="self-start rounded-full border-2 border-line px-4 py-2 text-sm font-bold text-navy"
        >
          {c.back}
        </button>
      </section>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <ul className="flex flex-col gap-3">
        {wholesaleCategories.map((w) => (
          <li key={w.id}>
            <button
              type="button"
              onClick={() => setOpenId(w.id)}
              className="flex w-full items-center justify-between gap-3 rounded-3xl bg-navy p-4 text-start text-lg font-bold text-on-dark"
            >
              {w.name[lang]}
              <span className="rounded-full bg-pi px-2 py-0.5 text-xs font-bold text-foreground">
                {c.partnerBadge}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => setForm(true)}
        className="rounded-full bg-brand px-4 py-3 text-base font-bold text-on-dark"
      >
        {c.becomePartner}
      </button>
    </div>
  );
}

function Network({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const [sellerCode, setSellerCode] = useState<string | null>(null);
  const [sponsor, setSponsor] = useState("");
  const [sponsorUsed, setSponsorUsed] = useState("");
  const [page, setPage] = useState<NetPage | null>(null);

  const inputClass = "w-full rounded-2xl border-2 border-line bg-surface px-4 py-3 text-base text-foreground";

  const rules = (
    <section className="flex flex-col gap-1 rounded-3xl border border-line bg-surface p-4">
      <h2 className="text-base font-bold text-navy">{c.rulesTitle}</h2>
      <ul className="flex flex-col gap-1 text-sm text-foreground">
        <li>{c.rule1}</li>
        <li>{c.rule2}</li>
        <li>{c.rule3}</li>
        <li>{c.rule4}</li>
      </ul>
    </section>
  );

  function join(e: FormEvent) {
    e.preventDefault();
    setSponsorUsed(sponsor.trim().toUpperCase().slice(0, 20));
    setSellerCode(makeSaoCode());
    setPage(null);
  }

  const back = (
    <button
      type="button"
      onClick={() => setPage(null)}
      className="self-start rounded-full border-2 border-line px-4 py-2 text-sm font-bold text-navy"
    >
      {c.back}
    </button>
  );

  if (page === "join") {
    return (
      <>
        {rules}
        <form onSubmit={join} className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-4">
          <h2 className="text-xl font-bold text-navy">{c.joinFree}</h2>
          <label className="flex flex-col gap-1 text-sm font-semibold text-muted">
            {c.sponsor}
            <input
              value={sponsor}
              onChange={(e) => setSponsor(e.target.value)}
              maxLength={20}
              dir="ltr"
              className={inputClass}
            />
          </label>
          <p className="text-xs text-muted">{c.sponsorNote}</p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setPage(null)}
              className="flex-1 rounded-full border-2 border-line px-4 py-3 text-base font-bold text-navy"
            >
              {c.back}
            </button>
            <button type="submit" className="flex-1 rounded-full bg-brand px-4 py-3 text-base font-bold text-on-dark">
              {c.joinNow}
            </button>
          </div>
        </form>
      </>
    );
  }

  if (page && page !== "training" && !sellerCode) {
    return (
      <section className="flex flex-col gap-3 rounded-3xl border border-line bg-surface p-5">
        <p className="text-base text-foreground">{c.needSeller}</p>
        {back}
      </section>
    );
  }

  if (page === "code" && sellerCode) {
    return (
      <section className="flex flex-col items-center gap-3 rounded-3xl border border-line bg-surface p-5 text-center">
        <h2 className="text-xl font-bold text-navy">{c.myCode}</h2>
        <p dir="ltr" className="rounded-2xl bg-navy px-5 py-3 text-2xl font-extrabold tracking-widest text-on-dark">
          {sellerCode}
        </p>
        <p className="text-sm text-muted">{c.shareCode}</p>
        {sponsorUsed ? (
          <p className="text-sm text-foreground">
            {c.sponsorEntered} : <span dir="ltr">{sponsorUsed}</span>
          </p>
        ) : null}
        <p className="text-xs text-muted">{c.notSavedNote}</p>
        {back}
      </section>
    );
  }

  if (page === "team" || page === "sales" || page === "bonus" || page === "withdraw") {
    const title =
      page === "team" ? c.myTeam : page === "sales" ? c.mySales : page === "bonus" ? c.myBonus : c.withdraw;
    const text =
      page === "team"
        ? c.noTeam
        : page === "sales"
          ? c.noSales
          : page === "bonus"
            ? c.noBonus
            : c.withdrawSoon;
    return (
      <>
        <section className="flex flex-col gap-3 rounded-3xl border border-line bg-surface p-5">
          <h2 className="text-xl font-bold text-navy">{title}</h2>
          <p className="text-base text-muted">{text}</p>
          {page === "withdraw" ? (
            <p className="text-lg font-bold text-navy">
              {c.withdrawable} : <span dir="ltr">0 π</span>
            </p>
          ) : null}
          {back}
        </section>
        {page === "bonus" ? rules : null}
      </>
    );
  }

  if (page === "training") {
    return (
      <>
        <section className="flex flex-col gap-3 rounded-3xl border border-line bg-surface p-5">
          <h2 className="text-xl font-bold text-navy">{c.training}</h2>
          <ol className="flex list-decimal flex-col gap-2 ps-5 text-base text-foreground">
            {c.trainingSteps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          {back}
        </section>
        {rules}
      </>
    );
  }

  const stats: { label: string; value: string }[] = [
    { label: c.monthSales, value: "0 π" },
    { label: c.bonusN1, value: "0 π" },
    { label: c.bonusN2, value: "0 π" },
    { label: c.members, value: "0" },
    { label: c.withdrawable, value: "0 π" },
  ];
  const menu: { id: NetPage; label: string }[] = [
    { id: "code", label: c.myCode },
    { id: "team", label: c.myTeam },
    { id: "sales", label: c.mySales },
    { id: "bonus", label: c.myBonus },
    { id: "withdraw", label: c.withdraw },
    { id: "training", label: c.training },
  ];

  return (
    <>
      {rules}
      {sellerCode ? (
        <section className="flex flex-col gap-3 rounded-3xl border border-line bg-surface p-4">
          <h2 className="text-base font-bold text-navy">{c.dashboard}</h2>
          <p className="text-sm font-semibold text-market">{c.welcome}</p>
          <dl className="grid grid-cols-2 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-1 rounded-2xl bg-background p-3">
                <dt className="text-xs font-semibold text-muted">{s.label}</dt>
                <dd dir="ltr" className="text-start text-xl font-extrabold text-navy">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="text-xs text-muted">{c.notSavedNote}</p>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => setPage("join")}
          className="rounded-full bg-brand px-4 py-3 text-base font-bold text-on-dark"
        >
          {c.joinFree}
        </button>
      )}
      <ul className="flex flex-col gap-3">
        {menu.map((m) => (
          <li key={m.id}>
            <button
              type="button"
              onClick={() => setPage(m.id)}
              className="w-full rounded-3xl bg-pi p-4 text-start text-lg font-bold text-foreground"
            >
              {m.label}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

export function EcommerceSection({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const [part, setPart] = useState<Part | null>(null);

  const cards: { id: Part; title: string; sub: string; className: string }[] = [
    { id: "shop", title: c.shopTitle, sub: c.shopSub, className: "bg-market text-on-dark" },
    { id: "wholesale", title: c.wholesaleTitle, sub: c.wholesaleSub, className: "bg-navy text-on-dark" },
    { id: "network", title: c.networkTitle, sub: c.networkSub, className: "bg-brand text-on-dark" },
  ];

  const current = cards.find((x) => x.id === part) ?? null;

  return (
    <>
      {current ? (
        <>
          <button type="button" onClick={() => setPart(null)} className="self-start text-sm font-semibold text-navy">
            {c.back}
          </button>
          <h1 className="text-2xl font-bold text-navy">{current.title}</h1>
          {part === "shop" ? <Shop lang={lang} /> : null}
          {part === "wholesale" ? <Wholesale lang={lang} /> : null}
          {part === "network" ? <Network lang={lang} /> : null}
        </>
      ) : (
        <>
          <h1 className="text-2xl font-bold text-navy">E-commerce</h1>
          <p className="text-sm text-muted">{c.pick}</p>
          <ul className="flex flex-col gap-4">
            {cards.map((card) => (
              <li key={card.id}>
                <button
                  type="button"
                  onClick={() => setPart(card.id)}
                  className={`flex w-full flex-col gap-1 rounded-3xl p-5 text-start ${card.className}`}
                >
                  <span className="text-xl font-bold">{card.title}</span>
                  <span className="text-sm">{card.sub}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

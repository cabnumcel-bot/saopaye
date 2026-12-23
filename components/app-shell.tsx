"use client";

import { useEffect, useRef, useState, type ReactNode, type TouchEvent as ReactTouchEvent } from "react";
import { MarketSection } from "@/components/market-section";
import { HotelsSection } from "@/components/hotels-section";
import { EcommerceSection } from "@/components/ecommerce-section";
import { PaymentsSection } from "@/components/payments-section";
import { ServicesSection } from "@/components/services-section";
import { ProfileSection } from "@/components/profile-section";
import { SectionIcon, type SectionId } from "@/components/section-icons";
import { usePiAuth } from "@/contexts/pi-auth-context";

type Lang = "fr" | "en" | "ar";
type Tab = "home" | "services" | "sao" | "payments" | "countries" | "profile";

const tabOrder: Tab[] = ["home", "services", "sao", "payments", "countries", "profile"];
const swipeOrder: Tab[] = ["home", "services", "sao", "payments", "profile"];

const langs: { id: Lang; label: string }[] = [
  { id: "fr", label: "FR" },
  { id: "en", label: "EN" },
  { id: "ar", label: "عربي" },
];

const text = {
  fr: {
    tagline: "Payez vos services du quotidien en Pi",
    intro:
      "Saopaye connecte pionniers, producteurs, hôtels, écoles, agences partout dans le monde pour promouvoir, acheter et vendre des biens et services.",
    lead: "Réservez, inscrivez-vous et achetez auprès de prestataires locaux. Hôtels, écoles, agences et producteurs, tout en un seul endroit.",
    banner: "Tous les tarifs sont en Pi",
    loginIntro:
      "Saopaye connecte pionniers, producteurs, hôtels, écoles et agences partout dans le monde pour promouvoir, acheter et vendre des biens et services en Pi.",
    connect: "Se connecter avec Pi Browser",
    connecting: "Connexion en cours...",
    visitor: "Continuer en visiteur",
    footer: "Saopaye • Écosystème Pi Network",
    loginError: "Connexion impossible. Réessayez ou continuez en visiteur.",
    saoTitle: "SAO / RWA",
    saoText:
      "Actifs réels et jeton de service Saopaye. Section en préparation, aucun solde n'est affiché pour l'instant.",
    soon: "Cette section arrive bientôt.",
    back: "Retour",
    tabs: {
      home: "Accueil",
      services: "Services",
      sao: "SAO/RWA",
      payments: "Paiements",
      countries: "Boutique",
      profile: "Profil",
    },
    sections: {
      market: "Marché local",
      hotels: "Hôtels",
      education: "Éducation",
      travel: "Voyage et transport",
      daily: "Services du quotidien",
      sport: "Sport",
      sao: "SAO/RWA",
      sne: "SNE Électricité",
      ste: "STE Eau",
      airtel: "Airtel Money",
      moov: "Moov Money",
      health: "Santé",
    },
  },
  en: {
    tagline: "Pay for your everyday services in Pi",
    intro:
      "Saopaye connects pioneers, producers, hotels, schools and agencies worldwide to promote, buy and sell goods and services.",
    lead: "Book, sign up and buy from local providers. Hotels, schools, agencies and producers, all in one place.",
    banner: "All prices are in Pi",
    loginIntro:
      "Saopaye connects pioneers, producers, hotels, schools and agencies worldwide to promote, buy and sell goods and services in Pi.",
    connect: "Sign in with Pi Browser",
    connecting: "Signing in...",
    visitor: "Continue as a visitor",
    footer: "Saopaye • Pi Network ecosystem",
    loginError: "Sign-in failed. Try again or continue as a visitor.",
    saoTitle: "SAO / RWA",
    saoText:
      "Real-world assets and the Saopaye service token. Section in preparation, no balance is shown for now.",
    soon: "This section is coming soon.",
    back: "Back",
    tabs: {
      home: "Home",
      services: "Services",
      sao: "SAO/RWA",
      payments: "Payments",
      countries: "Shop",
      profile: "Profile",
    },
    sections: {
      market: "Local market",
      hotels: "Hotels",
      education: "Education",
      travel: "Travel and transport",
      daily: "Everyday services",
      sport: "Sport",
      sao: "SAO/RWA",
      sne: "SNE Electricity",
      ste: "STE Water",
      airtel: "Airtel Money",
      moov: "Moov Money",
      health: "Health",
    },
  },
  ar: {
    tagline: "ادفع مقابل خدماتك اليومية بعملة Pi",
    intro:
      "تربط Saopaye الرواد والمنتجين والفنادق والمدارس والوكالات في كل أنحاء العالم للترويج وشراء وبيع السلع والخدمات.",
    lead: "احجز وسجّل واشترِ من مقدمي خدمات محليين. فنادق ومدارس ووكالات ومنتجون، كل شيء في مكان واحد.",
    banner: "جميع الأسعار بعملة Pi",
    loginIntro:
      "تربط Saopaye الرواد والمنتجين والفنادق والمدارس والوكالات في كل أنحاء العالم للترويج وشراء وبيع السلع والخدمات بعملة Pi.",
    connect: "تسجيل الدخول عبر Pi Browser",
    connecting: "جار تسجيل الدخول...",
    visitor: "المتابعة كزائر",
    footer: "Saopaye • منظومة Pi Network",
    loginError: "تعذر تسجيل الدخول. حاول مجددا أو تابع كزائر.",
    saoTitle: "SAO / RWA",
    saoText:
      "الأصول الحقيقية ورمز خدمة Saopaye. القسم قيد الإعداد ولا يوجد رصيد معروض حاليا.",
    soon: "هذا القسم سيتوفر قريبا.",
    back: "رجوع",
    tabs: {
      home: "الرئيسية",
      services: "الخدمات",
      sao: "SAO/RWA",
      payments: "المدفوعات",
      countries: "المتجر",
      profile: "الملف",
    },
    sections: {
      market: "السوق المحلي",
      hotels: "الفنادق",
      education: "التعليم",
      travel: "السفر والنقل",
      daily: "خدمات يومية",
      sport: "الرياضة",
      sao: "SAO/RWA",
      sne: "SNE الكهرباء",
      ste: "STE المياه",
      airtel: "Airtel Money",
      moov: "Moov Money",
      health: "الصحة",
    },
  },
} as const;

type Copy = (typeof text)[Lang];

const sectionStyles: { id: SectionId; className: string }[] = [
  { id: "market", className: "bg-market text-on-dark" },
  { id: "hotels", className: "bg-hotel text-on-dark" },
  { id: "education", className: "bg-edu text-foreground" },
  { id: "travel", className: "bg-travel text-on-dark" },
  { id: "daily", className: "bg-daily text-on-dark" },
  { id: "sport", className: "bg-sport text-foreground" },
];

const extraStyles: { id: SectionId; className: string }[] = [
  { id: "sao", className: "bg-[#334155] text-on-dark" },
  { id: "sne", className: "bg-[#F59E0B] text-foreground" },
  { id: "ste", className: "bg-[#0284C7] text-on-dark" },
  { id: "airtel", className: "bg-[#E40000] text-on-dark" },
  { id: "moov", className: "bg-[#EA580C] text-on-dark" },
  { id: "health", className: "bg-[#DB2777] text-on-dark" },
];

const langClass: Record<Lang, string> = {
  fr: "border-2 border-navy bg-navy text-on-dark",
  en: "border-2 border-market bg-surface text-market",
  ar: "border-2 border-[#9CA3AF] bg-surface text-foreground",
};

function LangSwitch({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <div
      className="flex items-center gap-1 rounded-full bg-surface p-1"
      dir="ltr"
      role="group"
      aria-label="Langue / Language / اللغة"
    >
      {langs.map((l) => (
        <button
          key={l.id}
          type="button"
          onClick={() => setLang(l.id)}
          aria-pressed={lang === l.id}
          className={`flex h-8 min-w-10 items-center justify-center rounded-full px-3 text-sm font-bold ${langClass[l.id]} ${
            lang === l.id ? "ring-2 ring-sun ring-offset-1 ring-offset-surface" : ""
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}

function NavIcon({ id }: { id: Tab }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {id === "home" ? <path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /> : null}
      {id === "services" ? (
        <>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </>
      ) : null}
      {id === "payments" ? (
        <>
          <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
          <path d="M9 8h6M9 12h6" />
        </>
      ) : null}
      {id === "countries" ? (
        <>
          <path d="M3 4h2l2.4 11h10.2L20 7H6" />
          <circle cx="9" cy="19" r="1.3" />
          <circle cx="17" cy="19" r="1.3" />
        </>
      ) : null}
      {id === "profile" ? (
        <>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" />
        </>
      ) : null}
    </svg>
  );
}

function ChadFlag() {
  return (
    <span
      role="img"
      aria-label="Tchad"
      className="flex h-9 w-9 shrink-0 overflow-hidden rounded-full border-2 border-surface"
    >
      <span className="h-full flex-1 bg-[#002664]" />
      <span className="h-full flex-1 bg-[#FECB00]" />
      <span className="h-full flex-1 bg-[#C60C30]" />
    </span>
  );
}

function LoginScreen({
  lang,
  setLang,
  t,
  busy,
  failed,
  onPi,
  onVisitor,
}: {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Copy;
  busy: boolean;
  failed: boolean;
  onPi: () => void;
  onVisitor: () => void;
}) {
  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      lang={lang}
      className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-between gap-8 bg-gradient-to-b from-[#1C47D6] via-navy to-[#0A1B63] px-6 pb-6 pt-5 text-center text-on-dark"
    >
      <div className="flex w-full items-center justify-between" dir="ltr">
        <ChadFlag />
        <LangSwitch lang={lang} setLang={setLang} />
      </div>

      <main className="flex flex-col items-center gap-5">
        <span className="flex h-28 w-28 items-center justify-center rounded-full bg-brand text-6xl font-extrabold leading-none text-on-dark">
          π
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight text-on-dark">Saopaye</h1>
        <p className="max-w-xs text-pretty text-base leading-relaxed text-on-dark">{t.loginIntro}</p>
      </main>

      <div className="flex w-full flex-col items-center gap-4">
        <button
          type="button"
          onClick={onPi}
          disabled={busy}
          className="flex w-full items-center justify-center gap-3 rounded-full bg-surface px-6 py-4 text-lg font-bold text-navy disabled:opacity-70"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-xl font-extrabold leading-none text-on-dark"
          >
            π
          </span>
          {busy ? t.connecting : t.connect}
        </button>
        {failed ? (
          <p role="alert" className="text-sm font-semibold text-sun">
            {t.loginError}
          </p>
        ) : null}
        <button
          type="button"
          onClick={onVisitor}
          className="py-1 text-base font-semibold text-on-dark underline underline-offset-4"
        >
          {t.visitor}
        </button>
        <p className="text-sm text-on-dark">{t.footer}</p>
      </div>
    </div>
  );
}

function SectionCards({
  t,
  onSection,
  wide,
}: {
  t: Copy;
  onSection: (id: SectionId) => void;
  wide?: boolean;
}) {
  const items = wide ? [...sectionStyles, ...extraStyles] : sectionStyles;
  return (
    <ul className={wide ? "flex flex-col gap-4" : "grid grid-cols-2 gap-3"}>
      {items.map((s) => (
        <li key={s.id}>
          <button
            type="button"
            onClick={() => onSection(s.id)}
            className={
              wide
                ? `flex w-full items-center gap-4 rounded-3xl p-4 text-start text-xl font-bold leading-tight ${s.className}`
                : `flex h-full min-h-44 w-full flex-col items-start justify-between gap-3 rounded-3xl p-4 text-start text-lg font-bold leading-tight ${s.className}`
            }
          >
            <SectionIcon id={s.id} />
            <span className="text-balance">{t.sections[s.id]}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function SaoCard({ t }: { t: Copy }) {
  return (
    <article className="flex flex-col gap-2 rounded-3xl border border-line bg-surface p-5">
      <h2 className="text-xl font-bold text-brand">{t.saoTitle}</h2>
      <p className="text-pretty text-sm leading-relaxed text-foreground">{t.saoText}</p>
    </article>
  );
}

function ComingSoon({ title, t }: { title: string; t: Copy }) {
  return (
    <>
      <h1 className="text-2xl font-bold text-navy">{title}</h1>
      <p className="text-muted">{t.soon}</p>
    </>
  );
}

const rayAngles = Array.from({ length: 16 }, (_, i) => i * 22.5);

function SunMark({ uid, className }: { uid: string; className: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-ray`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF1A8" />
          <stop offset="1" stopColor="#D4A017" />
        </linearGradient>
        <radialGradient id={`${uid}-core`} cx="0.4" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#FFF6C8" />
          <stop offset="0.55" stopColor="#F5C542" />
          <stop offset="1" stopColor="#B8860B" />
        </radialGradient>
      </defs>
      <g className="sp-rays">
        {rayAngles.map((angle, i) => (
          <polygon
            key={angle}
            points={i % 2 === 0 ? "100,6 108,56 92,56" : "100,22 105,56 95,56"}
            fill={`url(#${uid}-ray)`}
            transform={`rotate(${angle} 100 100)`}
          />
        ))}
      </g>
      <circle cx="100" cy="100" r="40" fill={`url(#${uid}-core)`} />
      <circle cx="100" cy="100" r="40" fill="none" stroke="#FFF6C8" strokeOpacity="0.6" strokeWidth="2" />
    </svg>
  );
}

function SaoLogoAnim({ uid, compact }: { uid: string; compact?: boolean }) {
  return (
    <span className="sp-sun-in flex flex-col items-center">
      <SunMark uid={uid} className={compact ? "h-24 w-24" : "h-48 w-48"} />
      <span
        className={`sp-gold-text pb-1 font-extrabold leading-normal tracking-tight ${compact ? "text-3xl" : "text-5xl"}`}
      >
        Saopaye
      </span>
      <span className={`sp-tagline mt-1 font-bold text-[#F5C542] ${compact ? "text-base" : "text-xl"}`}>
        {"π Web3 est là"}
      </span>
    </span>
  );
}

function IntroSplash({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 4000);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <button
      type="button"
      onClick={onDone}
      aria-label="Passer l'animation / Skip"
      dir="ltr"
      className="sp-splash fixed inset-0 z-50 flex cursor-pointer items-center justify-center overflow-hidden"
      style={{ background: "radial-gradient(circle at 50% 40%, #16245f 0%, #0a1233 75%)" }}
    >
      <SaoLogoAnim uid="intro" />
    </button>
  );
}

function HomeSun() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      dir="ltr"
      className="sp-home-sun pointer-events-none fixed inset-x-0 top-16 z-40 flex justify-center rounded-b-3xl py-3"
      style={{ background: "radial-gradient(circle at 50% 40%, #16245f 0%, #0a1233 80%)" }}
    >
      <SaoLogoAnim uid="home" compact />
    </div>
  );
}

function OceanBanner({ text }: { text: string }) {
  const wavePath =
    "M0 20 Q150 0 300 20 T600 20 T900 20 T1200 20 T1500 20 T1800 20 T2100 20 T2400 20 V60 H0 Z";
  return (
    <section className="sp-ocean relative overflow-hidden px-5 py-7" dir="ltr">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 2400 60" preserveAspectRatio="none" className="sp-wave sp-wave-slow absolute bottom-0 h-14">
          <path d={wavePath} fill="#ffffff" fillOpacity="0.22" />
        </svg>
      </div>
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <span className="sp-glint absolute left-[12%] top-3 h-0.5 w-10 rounded-full bg-white" />
        <span className="sp-glint absolute right-[14%] top-5 h-0.5 w-14 rounded-full bg-white" style={{ animationDelay: "-0.8s" }} />
        <span className="sp-glint absolute bottom-5 left-[30%] h-0.5 w-12 rounded-full bg-white" style={{ animationDelay: "-1.5s" }} />
        <span className="sp-glint absolute bottom-3 right-[22%] h-0.5 w-8 rounded-full bg-white" style={{ animationDelay: "-2s" }} />
      </div>
      <div className="sp-float relative z-10 flex items-center gap-4 rounded-2xl bg-surface px-4 py-4 shadow-lg">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand text-4xl font-extrabold leading-none text-on-dark">
          π
        </span>
        <p className="text-pretty text-lg font-bold text-navy">{text}</p>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 2400 60" preserveAspectRatio="none" className="sp-wave absolute bottom-0 h-8">
          <path d={wavePath} fill="#0b4aa8" fillOpacity="0.55" />
        </svg>
      </div>
    </section>
  );
}

export function AppShell() {
  const [lang, setLang] = useState<Lang>("fr");
  const [tab, setTab] = useState<Tab>("home");
  const [section, setSection] = useState<SectionId | null>(null);

  const { user, reinitialize } = usePiAuth();
  const [entered, setEntered] = useState<"none" | "visitor" | "pi">("none");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [slide, setSlide] = useState<"" | "next" | "prev">("");
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const t = text[lang];

  async function connectWithPi() {
    if (busy) return;
    setBusy(true);
    setFailed(false);
    try {
      const ok = await reinitialize();
      if (ok) setEntered("pi");
      else setFailed(true);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  if (entered === "none") {
    return (
      <>
        <LoginScreen
          lang={lang}
          setLang={setLang}
          t={t}
          busy={busy}
          failed={failed}
          onPi={connectWithPi}
          onVisitor={() => setEntered("visitor")}
        />
        {introDone ? null : <IntroSplash onDone={() => setIntroDone(true)} />}
      </>
    );
  }

  function goTab(next: Tab) {
    setSlide(next === tab ? "" : tabOrder.indexOf(next) > tabOrder.indexOf(tab) ? "next" : "prev");
    setTab(next);
    setSection(null);
  }

  function onTouchStart(e: ReactTouchEvent) {
    const point = e.touches[0];
    touchStart.current = { x: point.clientX, y: point.clientY };
  }

  function onTouchEnd(e: ReactTouchEvent) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const point = e.changedTouches[0];
    const dx = point.clientX - start.x;
    const dy = point.clientY - start.y;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    const forward = dx < 0;
    let target: Tab | undefined;
    if (tab === "countries") {
      target = forward ? "profile" : "payments";
    } else {
      target = swipeOrder[swipeOrder.indexOf(tab) + (forward ? 1 : -1)];
    }
    if (target) goTab(target);
  }

  let content: ReactNode;
  if (section === "market") {
    content = <MarketSection lang={lang} onExit={() => setSection(null)} />;
  } else if (section === "hotels") {
    content = <HotelsSection lang={lang} onExit={() => setSection(null)} />;
  } else if (section) {
    content = (
      <>
        <button
          type="button"
          onClick={() => setSection(null)}
          className="self-start text-sm font-semibold text-navy"
        >
          {t.back}
        </button>
        <ComingSoon title={t.sections[section]} t={t} />
      </>
    );
  } else if (tab === "home") {
    content = (
      <>
        <SectionCards t={t} onSection={setSection} />
        <SaoCard t={t} />
      </>
    );
  } else if (tab === "services") {
    content = <ServicesSection lang={lang} signedIn={entered === "pi"} />;
  } else if (tab === "sao") {
    content = (
      <>
        <h1 className="text-2xl font-bold text-navy">{t.tabs.sao}</h1>
        <SaoCard t={t} />
      </>
    );
  } else if (tab === "payments") {
    content = <PaymentsSection lang={lang} username={entered === "pi" ? user?.username : null} />;
  } else if (tab === "countries") {
    content = <EcommerceSection lang={lang} />;
  } else {
    content = (
      <ProfileSection
        lang={lang}
        username={entered === "pi" ? user?.username : null}
        onOpenPayments={() => goTab("payments")}
      />
    );
  }

  const navItem = (id: Tab) => (
    <li key={id} className="flex-1">
      <button
        type="button"
        onClick={() => goTab(id)}
        aria-current={tab === id ? "page" : undefined}
        className={`flex w-full min-w-0 flex-col items-center gap-1 px-1 py-3 text-center text-sm font-extrabold ${
          id === "payments" ? "text-brand-deep" : "text-navy-deep"
        } ${tab === id ? "" : "opacity-80"}`}
      >
        <NavIcon id={id} />
        {t.tabs[id]}
      </button>
    </li>
  );

  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      lang={lang}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="mx-auto flex min-h-dvh w-full max-w-md touch-pan-y flex-col overflow-x-hidden bg-background"
    >
      <HomeSun />
      <header className="flex flex-col items-center gap-5 bg-navy px-5 pb-8 pt-5 text-center text-on-dark">
        <div className="flex w-full items-center justify-between gap-3">
          {entered === "pi" && user?.username ? (
            <span dir="ltr" className="truncate rounded-full bg-surface px-3 py-1 text-sm font-bold text-brand">
              @{user.username}
            </span>
          ) : (
            <span />
          )}
          <LangSwitch lang={lang} setLang={setLang} />
        </div>
        <div className="flex items-center justify-center gap-3" dir="ltr">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand text-3xl font-extrabold leading-none text-on-dark">
            π
          </span>
          <p className="text-3xl font-extrabold tracking-tight text-on-dark">Saopaye</p>
        </div>
        <div className="flex items-center justify-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface text-xl font-extrabold leading-none text-brand">
            π
          </span>
          <p className="max-w-56 text-balance text-xl font-bold leading-snug text-sun">{t.tagline}</p>
        </div>
        <p className="text-pretty text-base leading-relaxed text-on-dark">{t.lead}</p>
      </header>

      <OceanBanner text={t.banner} />

      <main
        key={`${tab}-${section ?? ""}`}
        className={`flex flex-1 flex-col gap-5 px-5 pb-32 pt-6 ${
          slide === "next" ? "sp-slide-next" : slide === "prev" ? "sp-slide-prev" : ""
        }`}
      >
        {content}
      </main>

      <nav
        aria-label="Navigation principale"
        className="fixed inset-x-0 bottom-0 border-t border-line bg-surface"
      >
        <ul className="mx-auto flex max-w-md items-center">
          {navItem("home")}
          {navItem("services")}
          {navItem("payments")}
          {navItem("countries")}
          {navItem("profile")}
        </ul>
      </nav>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import useSWR from "swr";
import { pi } from "@/lib/pi";
import { countryOptions, flagOf, isCountryCode } from "@/lib/countries";

type Lang = "fr" | "en" | "ar";

const copy = {
  fr: {
    title: "Profil",
    signIn: "Connectez-vous avec Pi pour voir votre profil.",
    payments: "Mes paiements",
    paymentsText: "Historique de vos achats en Pi",
    openPayments: "Ouvrir",
    country: "Pays d'origine",
    choose: "Choisir mon pays",
    saved: "Pays enregistré.",
    failed: "Enregistrement impossible. Réessayez.",
    saving: "Enregistrement...",
  },
  en: {
    title: "Profile",
    signIn: "Sign in with Pi to see your profile.",
    payments: "My payments",
    paymentsText: "History of your Pi purchases",
    openPayments: "Open",
    country: "Country of origin",
    choose: "Choose my country",
    saved: "Country saved.",
    failed: "Could not save. Please try again.",
    saving: "Saving...",
  },
  ar: {
    title: "الملف الشخصي",
    signIn: "سجّل الدخول عبر Pi لعرض ملفك الشخصي.",
    payments: "مدفوعاتي",
    paymentsText: "سجل مشترياتك بعملة Pi",
    openPayments: "فتح",
    country: "بلد الأصل",
    choose: "اختر بلدي",
    saved: "تم حفظ البلد.",
    failed: "تعذر الحفظ. حاول مرة أخرى.",
    saving: "جارٍ الحفظ...",
  },
} as const;

const STATE_KEY = "profile";

async function loadCountry(): Promise<string> {
  const record = await pi.userState.get(STATE_KEY);
  const value = record?.blob?.country;
  return isCountryCode(value) ? value : "";
}

export function ProfileSection({
  lang,
  username,
  onOpenPayments,
}: {
  lang: Lang;
  username?: string | null;
  onOpenPayments: () => void;
}) {
  const t = copy[lang];
  const { data: country, mutate } = useSWR(username ? "profile-country" : null, loadCountry, {
    revalidateOnFocus: false,
  });
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "failed">("idle");
  const options = useMemo(() => countryOptions(lang), [lang]);

  if (!username) {
    return (
      <div className="flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-navy-deep">{t.title}</h1>
        <p className="text-base text-foreground">{t.signIn}</p>
      </div>
    );
  }

  async function chooseCountry(code: string) {
    setStatus("saving");
    try {
      await pi.userState.set(STATE_KEY, { country: code });
      await mutate(code, { revalidate: false });
      setStatus("saved");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-3 rounded-3xl border border-line bg-surface p-6 text-center">
        <span
          aria-hidden="true"
          className="flex h-24 w-24 items-center justify-center rounded-full bg-brand text-5xl font-extrabold uppercase text-on-dark"
        >
          {username.charAt(0)}
        </span>
        <p dir="ltr" className="flex items-center justify-center gap-2 text-3xl font-extrabold text-navy-deep">
          <span className="break-all">@{username}</span>
          {country ? (
            <span role="img" aria-label={options.find((o) => o.code === country)?.name} className="text-3xl">
              {flagOf(country)}
            </span>
          ) : null}
        </p>
      </div>

      <button
        type="button"
        onClick={onOpenPayments}
        className="flex items-center justify-between gap-3 rounded-2xl bg-brand-deep p-5 text-start text-on-dark"
      >
        <span className="flex flex-col gap-1">
          <span className="text-lg font-extrabold">{t.payments}</span>
          <span className="text-sm">{t.paymentsText}</span>
        </span>
        <span className="rounded-full bg-surface px-4 py-2 text-sm font-bold text-brand-deep">{t.openPayments}</span>
      </button>

      <div className="flex flex-col gap-2">
        <label htmlFor="profile-country" className="text-base font-bold text-navy-deep">
          {t.country}
        </label>
        <select
          id="profile-country"
          value={country ?? ""}
          onChange={(e) => e.target.value && chooseCountry(e.target.value)}
          className="rounded-xl border border-line bg-surface px-4 py-3 text-base text-foreground"
        >
          <option value="" disabled>
            {t.choose}
          </option>
          {options.map((o) => (
            <option key={o.code} value={o.code}>
              {flagOf(o.code)} {o.name}
            </option>
          ))}
        </select>
        <p role="status" className="min-h-5 text-sm text-muted">
          {status === "saving" ? t.saving : status === "saved" ? t.saved : status === "failed" ? t.failed : ""}
        </p>
      </div>
    </div>
  );
}

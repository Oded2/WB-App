// components/LanguageToggle.tsx
"use client";
import { useTransition } from "react";
import { useLocale } from "next-intl";
import { setLocale } from "@/lib/locale";

export default function LanguageToggle() {
  const locale = useLocale();
  const [pending, startTransition] = useTransition();
  const next = locale === "en" ? "he" : "en";

  return (
    <button
      onClick={() => startTransition(() => setLocale(next))}
      disabled={pending}
      lang={next}
      className="cursor-pointer rounded-md border border-slate-50 bg-rose-400 px-3 py-1 text-sm text-slate-50 transition-transform hover:opacity-90 active:scale-95 active:opacity-80 disabled:cursor-default disabled:opacity-50"
    >
      {next === "he" ? "עברית" : "English"}
    </button>
  );
}

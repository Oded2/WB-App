import { useTranslations } from "next-intl";

export default function NotFound() {
  const t = useTranslations("NotFound");
  const email = process.env.NEXT_PUBLIC_SUPPORT_EMAIL;

  return (
    <div className="flex flex-1 bg-rose-500 p-5 sm:p-10">
      <div className="mx-auto my-auto flex flex-col gap-4">
        <div className="mx-auto w-xs rounded-2xl p-2 sm:w-lg">
          {/* eslint-disable @next/next/no-img-element */}
          <img src="/images/not-found.svg" alt={t("imageAlt")} loading="lazy" />
        </div>
        <h1 className="text-center text-2xl font-bold text-slate-50 sm:text-6xl">
          {t("title")}
        </h1>
        <span className="text-slate-50">
          {t.rich("message", {
            email: (chunks) => (
              <a href={`mailto:${email}`} className="underline">
                {chunks}
              </a>
            ),
          })}
        </span>
      </div>
    </div>
  );
}

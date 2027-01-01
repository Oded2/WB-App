import { useTranslations } from "next-intl";
import Link from "next/link";

export default function Footer() {
  const email = process.env.NEXT_PUBLIC_SUPPORT_EMAIL;
  const t = useTranslations("Footer");

  return (
    <div className="flex flex-col gap-4 bg-slate-900 px-2 py-4 *:mx-auto *:w-full *:max-w-7xl">
      <div className="flex flex-col justify-around gap-4 *:flex *:flex-col *:gap-0.5 *:text-center **:text-xs sm:flex-row *:[&>a]:text-slate-300 *:[&>a]:underline *:[&>a]:transition-colors *:[&>a]:hover:text-slate-400 *:[&>a]:active:text-slate-500 *:[&>h4]:text-slate-500">
        <div>
          <h4>{t("quickLinks")}</h4>
          <Link href="/">{t("home")}</Link>
          <a
            href="https://github.com/Oded2/WB-App"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("repository")}
          </a>
        </div>
        <div>
          <h4>{t("contact")}</h4>
          <a href={`mailto:${email}`} dir="ltr">
            {email}
          </a>
        </div>
        <div>
          <h4>{t("legal")}</h4>
          <Link href="/tos">{t("terms")}</Link>
          <Link href="/privacypolicy">{t("privacy")}</Link>
        </div>
      </div>
      <div className="flex flex-col gap-1 *:text-xs *:text-slate-500">
        <span>{t("disclaimer")}</span>
        <span>&copy; {`2026 ${t("name")}`}</span>
      </div>
    </div>
  );
}

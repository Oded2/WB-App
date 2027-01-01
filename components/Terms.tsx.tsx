import { useTranslations } from "next-intl";

type Props = {
  pageType: "privacy" | "tos";
};
type Section = { title: string; body: string };

export default function Terms({ pageType }: Props) {
  const t = useTranslations(
    pageType === "privacy" ? "PrivacyPolicy" : "TermsOfService",
  );
  const sections = t.raw("sections") as Record<string, Section>;

  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-10 text-start sm:py-16">
      <header className="border-b border-current/15 pb-6">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {t("title")}
        </h1>
        <p className="mt-2 text-sm opacity-70">{t("lastUpdated")}</p>
        <p className="mt-5 leading-7">{t("intro")}</p>
      </header>

      {Object.entries(sections).map(([key, section]) => (
        <section key={key} id={key} className="mt-8 scroll-mt-6">
          <h2 className="text-lg font-semibold">{section.title}</h2>
          <p className="mt-2 leading-7 wrap-break-word whitespace-pre-line opacity-85">
            {section.body}
          </p>
        </section>
      ))}
    </main>
  );
}

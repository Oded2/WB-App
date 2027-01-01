import { useTranslations } from "next-intl";

export default function Notice() {
  const t = useTranslations("Notice");

  return (
    <div className="mx-auto flex max-w-lg flex-col gap-2">
      <h1 className="text-center text-3xl text-red-500">{t("title")}</h1>
      <p className="whitespace-pre-line">{t("body")}</p>
    </div>
  );
}

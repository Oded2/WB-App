import Terms from "@/components/Terms.tsx";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("TermsOfService");
  return { title: t("title") };
}

export default function TOS() {
  return <Terms pageType="tos" />;
}

// i18n/request.ts
import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";

export default getRequestConfig(async () => {
  const value = (await cookies()).get("locale")?.value;
  const locale = value === "he" ? "he" : "en";

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});

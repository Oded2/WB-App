// app/actions/locale.ts
"use server";
import { cookies } from "next/headers";

export async function setLocale(locale: "en" | "he") {
  (await cookies()).set("locale", locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
}

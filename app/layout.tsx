import type { Metadata } from "next";
import "./globals.css";
import { Poppins, Heebo } from "next/font/google";
import Navbar from "@/components/Navbar";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import Footer from "@/components/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  adjustFontFallback: false,
});

const heebo = Heebo({
  subsets: ["hebrew"],
  variable: "--font-heebo",
});

export const metadata: Metadata = {
  title: "Weight and Balance",
  description: "Weight and balance web application",
};

export const instant = false;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      dir={locale === "he" ? "rtl" : "ltr"}
      className={`${poppins.variable} ${heebo.variable}`}
    >
      <body>
        <NextIntlClientProvider>
          <div className="flex min-h-screen flex-col bg-slate-100">
            <Navbar />
            <div className="flex flex-1 flex-col text-slate-950 *:px-2 *:py-5">
              {children}
            </div>
            <Footer />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import { Poppins } from "next/font/google";
import Navbar from "@/components/Navbar";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Weight and Balance",
  description: "Weight and balance web application",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <div className="flex min-h-screen flex-col bg-slate-100">
          <Navbar />
          <div className="flex flex-1 flex-col text-slate-950 *:px-2 *:py-5">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}

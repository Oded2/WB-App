import Link from "next/link";
import LanguageToggle from "./mini/LanguageToggle";

export default function Navbar() {
  return (
    <div
      className="flex items-center justify-around bg-rose-500 px-5 py-5 text-slate-50 sm:px-20"
      dir="ltr"
    >
      <a
        href="https://github.com/Oded2/WB-App"
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm hover:text-slate-100 hover:underline active:text-slate-200 sm:text-base"
      >
        GitHub
      </a>
      <Link href="/" className="text-lg font-bold italic sm:text-xl">
        Weight &amp; Balance
      </Link>
      <LanguageToggle />
    </div>
  );
}

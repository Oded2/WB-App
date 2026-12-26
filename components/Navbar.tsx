import Link from "next/link";

export default function Navbar() {
  return (
    <div className="flex justify-around bg-rose-500 px-5 py-5 text-slate-50 sm:px-20">
      <Link
        href="/"
        className="hover:text-slate-100 hover:underline active:text-slate-200"
      >
        Home
      </Link>
      <span className="text-xl font-bold italic">Weight &amp; Balance</span>
      <a
        href="https://github.com/Oded2/WB-App"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-slate-100 hover:underline active:text-slate-200"
      >
        GitHub
      </a>
    </div>
  );
}

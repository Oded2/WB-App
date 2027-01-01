import Link from "next/link";

export default function Footer() {
  const email = process.env.NEXT_PUBLIC_SUPPORT_EMAIL;

  return (
    <div className="flex flex-col gap-4 bg-slate-900 px-2 py-4 *:mx-auto *:w-full *:max-w-7xl">
      <div className="flex justify-around *:flex *:flex-col *:gap-0.5 *:text-center **:text-xs *:[&>a]:text-slate-300 *:[&>a]:underline *:[&>a]:transition-colors *:[&>a]:hover:text-slate-400 *:[&>a]:active:text-slate-500 *:[&>h4]:text-slate-500">
        <div>
          <h4>Quick Links</h4>
          <Link href="/">Home</Link>
          <a
            href="https://github.com/Oded2/WB-App"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub Repository
          </a>
        </div>
        <div>
          <h4>Contact</h4>
          <a href={`mailto:${email}`}>{email}</a>
        </div>
        <div>
          <h4>Legal</h4>
          <Link href="/tos">Terms of Service</Link>
          <Link href="/privacypolicy">Privacy Policy</Link>
        </div>
      </div>
      <div className="flex flex-col gap-1 *:text-xs *:text-slate-500">
        <span>
          For planning only. The pilot in command must verify all figures
          against the aircraft's official documents.
        </span>
        <span>&copy; 2026 Oded Benamotz</span>
      </div>
    </div>
  );
}

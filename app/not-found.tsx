export default function NotFound() {
  const email = process.env.NEXT_PUBLIC_SUPPORT_EMAIL;

  return (
    <div className="flex flex-1 bg-rose-500 p-5 sm:p-10">
      <div className="mx-auto my-auto flex flex-col gap-4">
        <div className="mx-auto w-xs rounded-2xl bg-slate-50 p-2 shadow-lg sm:w-md">
          {/* eslint-disable @next/next/no-img-element */}
          <img
            src="/images/not-found.svg"
            alt="404 error: a weight and balance chart with the center of gravity marker outside the envelope, showing that this page is out of limits."
            loading="lazy"
          />
        </div>
        <h1 className="text-center text-6xl font-bold text-slate-50">
          This page doesn&apos;t exist.
        </h1>
        <span className="text-center text-slate-50">
          If you were looking for a specific aircraft, feel free to{" "}
          <a href={`mailto:${email}`} className="underline">
            email me
          </a>{" "}
          and request an aircraft to be added.
        </span>
      </div>
    </div>
  );
}

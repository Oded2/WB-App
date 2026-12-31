export default function VerifiedBadge() {
  return (
    <div className="relative w-fit">
      <div
        tabIndex={0}
        className="peer cursor-default rounded-lg border border-emerald-500 bg-emerald-100 p-1 text-xs text-emerald-500 italic select-none"
      >
        Verified
      </div>
      <div className="invisible absolute top-[105%] left-1/2 z-50 w-max max-w-3xs -translate-x-1/2 -translate-y-1 rounded-lg bg-slate-900 p-2 text-xs text-slate-50 opacity-0 shadow-2xl transition-all delay-25 duration-200 peer-hover:visible peer-hover:translate-y-0 peer-hover:opacity-100 peer-focus:visible peer-focus:translate-y-0 peer-focus:opacity-100 hover:visible hover:translate-y-0 hover:opacity-100">
        <h4 className="font-bold">What does this mean?</h4>
        <p>
          This aircraft has been further examined to ensure that the information
          shown is as correct and up-to-date as possible. This does{" "}
          <span className="font-semibold">not</span> mean that the information
          is promised to be correct. As mentioned in the home page disclaimer,
          the responsibility falls solely on the pilot in command.
        </p>
      </div>
    </div>
  );
}

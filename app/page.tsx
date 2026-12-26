"use client";

import Notice from "@/components/Notice";
import { addParams, REGISTRATION_REGEX } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Home() {
  const router = useRouter();
  const [reg, setReg] = useState("");
  const [inProgress, setInProgress] = useState(false);
  const confirm = () => {
    if (!REGISTRATION_REGEX.test(reg)) {
      alert("Invalid registration");
      return;
    }
    setInProgress(true);
    const ref = addParams("/aircraft", { registration: reg });
    router.push(ref);
  };

  useEffect(() => {
    return () => setInProgress(false);
  }, []);

  return (
    <div className="mx-auto flex flex-col gap-4 *:transition-all">
      <div className="mx-auto w-md max-w-screen sm:max-w-sm">
        {/* eslint-disable @next/next/no-img-element */}
        <img
          src="/images/aircraft.svg"
          alt="Weight and balance logo: a rose-colored aircraft seen from above, with a center of gravity symbol at its center"
        />
      </div>
      <h2 className="text-center text-5xl">
        Hello, <span className="text-rose-500">Pilot.</span>
      </h2>
      <div className="flex flex-wrap overflow-hidden rounded-lg ring-rose-300 has-[button:active]:scale-98 has-[input:focus]:ring-4 sm:flex-nowrap">
        <input
          type="text"
          spellCheck="false"
          onInput={(e) => setReg(e.currentTarget.value.toUpperCase())}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              if (reg.length == 0 || inProgress) return;
              confirm();
            }
          }}
          value={reg}
          placeholder="Enter aircraft registration"
          className="w-full bg-slate-200 px-3 py-5 text-center text-xl text-slate-700 shadow outline-none sm:min-w-md sm:text-3xl"
        />

        <button
          onClick={confirm}
          disabled={reg.length == 0 || inProgress}
          className="w-full cursor-pointer bg-rose-600 p-3 text-3xl text-slate-50 transition-colors hover:bg-rose-700 disabled:bg-rose-400 sm:w-auto"
        >
          Go
        </button>
      </div>
      <Notice />
    </div>
  );
}

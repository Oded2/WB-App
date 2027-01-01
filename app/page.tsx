"use client";

import Notice from "@/components/mini/Notice";
import { addParams, REGISTRATION_REGEX } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Home() {
  const t = useTranslations("Home");
  const router = useRouter();
  const [reg, setReg] = useState("");
  const [inProgress, setInProgress] = useState(false);
  const confirm = () => {
    if (!REGISTRATION_REGEX.test(reg)) {
      alert(t("invalidRegistration"));
      return;
    }
    setInProgress(true);
    const ref = addParams("/aircraft", { registration: reg });
    router.push(ref);
  };

  useEffect(() => {
    return () => {
      setInProgress(false);
      setReg("");
    };
  }, []);

  return (
    <div className="mx-auto flex flex-col gap-4 *:transition-all">
      <div className="mx-auto w-xs sm:w-sm">
        {/* eslint-disable @next/next/no-img-element */}
        <img src="/images/aircraft.svg" alt={t("logoAlt")} />
      </div>
      <h2 className="text-center text-5xl">
        {t.rich("greeting", {
          highlight: (chunks) => (
            <span className="text-rose-500">{chunks}</span>
          ),
        })}
      </h2>
      <div className="flex flex-wrap overflow-hidden rounded-lg ring-2 ring-rose-400 has-[button:active]:scale-98 has-[input:focus]:ring-4 has-[input:focus]:ring-rose-400 sm:flex-nowrap">
        <input
          type="text"
          spellCheck="false"
          dir="ltr"
          aria-label={t("registrationLabel")}
          onInput={(e) => setReg(e.currentTarget.value.toUpperCase())}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              if (reg.length == 0 || inProgress) return;
              confirm();
            }
          }}
          value={reg}
          placeholder={t("registrationPlaceholder")}
          className="px-3 py-4 text-center text-xl text-slate-700 shadow outline-none sm:min-w-md sm:text-3xl"
        />

        <button
          onClick={confirm}
          disabled={reg.length == 0 || inProgress}
          className="w-full cursor-pointer bg-rose-600 p-3 text-3xl text-slate-50 transition-colors hover:bg-rose-700 disabled:bg-rose-400 sm:w-auto"
        >
          {t("go")}
        </button>
      </div>
      <Notice />
    </div>
  );
}

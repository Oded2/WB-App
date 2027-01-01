"use client";

import { Aircraft, Localized } from "@/lib/types";
import { WeightBalanceGraph } from "./WeightBalanceChart";
import { useState } from "react";
import { isValidNumber } from "@/lib/utils";
import Image from "next/image";
import VerifiedBadge from "./mini/VerifiedBadge";
import { useTranslations, useFormatter, useLocale } from "next-intl";

type Props = {
  aircraft: Aircraft;
};

export default function AircraftComponent({ aircraft }: Props) {
  const t = useTranslations("Aircraft");
  const format = useFormatter();
  const locale = useLocale() as keyof Localized;
  const oneDecimal = (n: number) =>
    format.number(n, { maximumFractionDigits: 1 });
  const mtow =
    aircraft.chart.envelope[aircraft.chart.envelope.length - 2].weight;

  const armsSorted = [...aircraft.arms].sort((a, b) => a.arm - b.arm);
  const [weights, setWeights] = useState<Record<string, number>>({});

  const updateWeight = (id: string, newWeight: number) => {
    setWeights((prev) => ({ ...prev, [id]: newWeight }));
  };

  const totalWeight = armsSorted.reduce(
    (sum, { id }) => sum + (weights[id] ?? 0),
    aircraft.emptyWeight,
  );
  const totalMoment = armsSorted.reduce(
    (sum, { id, arm }) => sum + (weights[id] ?? 0) * arm,
    aircraft.emptyWeight * aircraft.emptyArm,
  );
  const cg = totalWeight > 0 ? totalMoment / totalWeight : 0;
  return (
    <>
      <div className="mx-auto flex flex-col">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-xl italic">{aircraft.type[locale]}</h4>
          {aircraft.verified && <VerifiedBadge />}
        </div>
        <h1 className="text-8xl font-bold">
          <bdi dir="ltr">{aircraft.registration.toUpperCase()}</bdi>
        </h1>
      </div>
      {aircraft.image && (
        <div
          className="relative mx-auto w-90 overflow-hidden rounded-xl sm:w-xl"
          style={{ aspectRatio: "16/9" }}
        >
          <Image
            src={aircraft.image.url}
            alt={`${aircraft.type[locale]} ${aircraft.registration}`}
            sizes={"1000px"}
            fill
            style={{ objectFit: "cover" }}
            loading="eager"
          />
          <span className="absolute inset-s-2 bottom-2 text-slate-50">
            &copy; <span></span>
            {aircraft.image.credit[locale]}
          </span>
        </div>
      )}
      <div className="mx-auto mt-4 flex w-full max-w-7xl flex-col items-center gap-8 md:flex-row md:items-stretch md:justify-center">
        <div className="flex flex-1 flex-col gap-4">
          <h2 className="text-center text-lg font-medium">{t("details")}</h2>
          <div className="flex flex-col gap-2 rounded-lg px-3 py-5">
            <div className="flex justify-between gap-2 border-b border-slate-300 pb-2 *:text-xs *:text-slate-500">
              <span>
                {t("emptyWeight", { value: oneDecimal(aircraft.emptyWeight) })}
              </span>
              <span>
                {t("emptyMoment", {
                  value: oneDecimal(aircraft.emptyWeight * aircraft.emptyArm),
                })}
              </span>
              <span>{t("mtow", { value: oneDecimal(mtow) })}</span>
            </div>
            <div className="grid gap-3 xl:grid-cols-3">
              {armsSorted.map(({ id, name, arm }) => {
                const isFuel = id === "fuel";
                const weight = weights[id] ?? 0;
                return (
                  <div key={id} className="flex flex-col text-nowrap">
                    <div className="mb-0.5 overflow-auto">
                      <label htmlFor={id} className="text-sm text-slate-700">
                        {isFuel
                          ? t("fuelLabel", { item: name[locale] })
                          : name[locale]}
                      </label>
                    </div>
                    <input
                      type="number"
                      dir="ltr"
                      id={id}
                      placeholder={`0 ${isFuel ? "gal" : "lbs"}`}
                      onInput={(e) => {
                        const {
                          currentTarget: { value },
                        } = e;
                        if (isValidNumber(value))
                          updateWeight(
                            id,
                            isFuel ? Number(value) * 6 : Number(value),
                          );
                        else if (value.length == 0) updateWeight(id, 0);
                      }}
                      className="rounded bg-slate-100 p-2 ring ring-slate-300 transition-all outline-none focus:ring-2 focus:ring-rose-400 rtl:text-right"
                    />
                    <div className="mt-2 flex flex-col gap-0.5 *:text-xs *:text-slate-500">
                      <span>{t("arm", { value: format.number(arm) })}</span>
                      <span>
                        {t("moment", { value: format.number(weight * arm) })}
                      </span>
                    </div>
                    {isFuel && weight > aircraft.maxFuel && (
                      <span className="text-xs text-red-400">
                        {t("fuelExceeded", { gallons: aircraft.maxFuel / 6 })}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        {/* Ensures that the weight and balance graph doesn't render if the weight exceeds the maximum weight by over a reasonable amount
            Done to prevent crashes since the weight and balance graph is heavy */}
        {totalWeight < mtow * 5 ? (
          <div className="flex w-full max-w-lg flex-col gap-4 sm:min-w-md">
            <h2 className="text-center text-lg font-medium">
              {aircraft.chart.name[locale]}
            </h2>
            <div>
              <WeightBalanceGraph
                chart={aircraft.chart}
                cg={cg}
                weight={totalWeight}
              />
            </div>
          </div>
        ) : (
          <span>{t("weightTooHigh")}</span>
        )}
      </div>
    </>
  );
}

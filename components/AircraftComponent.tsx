"use client";

import { Aircraft } from "@/lib/types";
import { WeightBalanceGraph } from "./WeightBalanceChart";
import { useState } from "react";
import { isValidNumber } from "@/lib/utils";
import Image from "next/image";
import VerifiedBadge from "./mini/VerifiedBadge";
import { useTranslations, useFormatter } from "next-intl";

type Props = {
  aircraft: Aircraft;
};

export default function AircraftComponent({ aircraft }: Props) {
  const t = useTranslations("Aircraft");
  const format = useFormatter();
  const oneDecimal = (n: number) =>
    format.number(n, { maximumFractionDigits: 1 });
  const mtow =
    aircraft.chart.envelope[aircraft.chart.envelope.length - 2].weight;

  const armsSorted = Object.entries(aircraft.arms).sort((a, b) => a[1] - b[1]);
  const [weights, setWeights] = useState<number[]>(
    Array(armsSorted.length).fill(0),
  );

  const updateWeight = (index: number, newWeight: number) => {
    setWeights((prev) => prev.map((w, i) => (i === index ? newWeight : w)));
  };

  const totalWeight =
    aircraft.emptyWeight + weights.reduce((sum, w) => sum + w, 0);
  const totalMoment =
    aircraft.emptyWeight * aircraft.emptyArm +
    weights.reduce((sum, w, i) => sum + w * armsSorted[i][1], 0);
  const cg = totalWeight > 0 ? totalMoment / totalWeight : 0;
  return (
    <>
      <div className="mx-auto flex flex-col">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-xl italic">
            <bdi dir="ltr">{aircraft.type}</bdi>
          </h4>
          {!aircraft.verified && <VerifiedBadge />}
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
            alt={`${aircraft.type} ${aircraft.registration}`}
            sizes={"1000px"}
            fill
            style={{ objectFit: "cover" }}
            loading="eager"
          />
          <span dir="ltr" className="absolute right-2 bottom-2 text-slate-50">
            &copy; {aircraft.image.credit}
          </span>
        </div>
      )}
      <div className="mt-4 flex flex-col items-center gap-8 md:flex-row md:items-stretch md:justify-center">
        <div className="flex max-w-2xl flex-1 flex-col gap-4">
          <h2 className="text-center text-lg font-medium">{t("details")}</h2>
          <div className="flex h-full flex-col gap-4 rounded-lg bg-slate-200 px-3 py-5">
            <div className="grid gap-3 xl:grid-cols-3">
              {armsSorted.map(([itemName, arm], index) => {
                const isFuel = itemName.toLowerCase().includes("fuel");
                return (
                  <div key={index} className="flex flex-col gap-2 text-nowrap">
                    <div className="overflow-auto">
                      <label htmlFor={index.toString()}>
                        {isFuel ? t("fuelLabel", { item: itemName }) : itemName}
                      </label>
                    </div>
                    <input
                      type="number"
                      dir="ltr"
                      id={index.toString()}
                      placeholder={`0 ${isFuel ? "gal" : "lbs"}`}
                      onInput={(e) => {
                        const {
                          currentTarget: { value },
                        } = e;
                        if (isValidNumber(value))
                          updateWeight(
                            index,
                            isFuel ? Number(value) * 6 : Number(value),
                          );
                        else if (value.length == 0) updateWeight(index, 0);
                      }}
                      className="rounded-lg bg-slate-300 p-2 ring-rose-300 transition-all outline-none focus:ring-2 rtl:text-right"
                    />
                    <div className="flex flex-col gap-0.5 *:text-xs *:text-slate-500">
                      <span>{t("arm", { value: format.number(arm) })}</span>
                      <span>
                        {t("moment", {
                          value: format.number(weights[index] * arm),
                        })}
                      </span>
                    </div>
                    {isFuel && weights[index] > aircraft.maxFuel && (
                      <span className="text-xs text-red-400">
                        {t("fuelExceeded", { gallons: aircraft.maxFuel / 6 })}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-auto flex justify-between gap-2 *:text-xs *:text-slate-500">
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
          </div>
        </div>
        {/* Ensures that the weight and balance graph doesn't render if the weight exceeds the maximum weight by over a reasonable amount
            Done to prevent crashes since the weight and balance graph is heavy */}
        {totalWeight < mtow * 5 ? (
          <div className="flex w-full max-w-lg flex-col gap-4 sm:min-w-md">
            <h2 className="text-center text-lg font-medium">
              {t("loadingGraph")}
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

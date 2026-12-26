"use client";

import { Aircraft } from "@/lib/types";
import { WeightBalanceGraph } from "./WeightBalanceChart";
import Link from "next/link";
import Button from "./Button";
import { useState } from "react";
import { isValidNumber } from "@/lib/utils";
import Image from "next/image";

type Props = {
  aircraft: Aircraft;
};

export default function AircraftComponent({ aircraft }: Props) {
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
      <Link href="/" className="absolute max-w-24">
        <Button>Home</Button>
      </Link>
      <div className="mx-auto flex flex-col">
        <div className="flex justify-between gap-2">
          <h4 className="text-xl italic">{aircraft.type}</h4>
          {aircraft.verified ? (
            <span className="mt-auto text-xs text-emerald-400 italic">
              Verified
            </span>
          ) : (
            <span className="mt-auto text-xs text-amber-500 italic">
              Unverified
            </span>
          )}
        </div>
        <h1 className="text-8xl font-bold">
          {aircraft.registration.toUpperCase()}
        </h1>
      </div>
      {aircraft.image && (
        <div
          className="relative mx-auto w-150 max-w-screen overflow-hidden rounded-xl"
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
          <span className="absolute inset-e-2 bottom-2 text-slate-50">
            &copy; {aircraft.image.credit}
          </span>
        </div>
      )}
      <div className="mt-4 flex flex-col items-center gap-8 md:flex-row md:items-stretch md:justify-center">
        <div className="flex flex-col gap-4">
          <h2 className="text-center text-lg font-medium">Aircraft Details</h2>
          <div className="flex h-full flex-col gap-4 rounded-lg bg-slate-200 px-3 py-5">
            <div className="grid gap-3 xl:grid-cols-3">
              {armsSorted.map(([itemName], index) => (
                <div key={index} className="flex flex-col gap-2 text-nowrap">
                  <div className="overflow-auto">
                    <label htmlFor={index.toString()}>
                      {itemName.toLowerCase().includes("fuel")
                        ? `${itemName} (gallons)`
                        : itemName}
                    </label>
                  </div>
                  <input
                    type="number"
                    id={index.toString()}
                    placeholder={`0 ${itemName.toLowerCase().includes("fuel") ? "gal" : "lbs"}`}
                    onInput={(e) => {
                      const {
                        currentTarget: { value },
                      } = e;
                      if (isValidNumber(value))
                        updateWeight(
                          index,
                          itemName.toLowerCase().includes("fuel")
                            ? Number(value) * 6
                            : Number(value),
                        );
                      else if (value.length == 0) updateWeight(index, 0);
                    }}
                    className="rounded-lg bg-slate-300 p-2 ring-rose-300 transition-all outline-none focus:ring-2"
                  />
                  <div className="flex flex-col gap-0.5 *:text-xs *:text-slate-500">
                    <span>{`Arm: ${armsSorted[index][1].toLocaleString()} in`}</span>
                    <span>{`Moment: ${(weights[index] * armsSorted[index][1]).toLocaleString()} lb·in`}</span>
                  </div>
                  {itemName.toLowerCase().includes("fuel") &&
                    weights[index] > aircraft.maxFuel && (
                      <span className="text-xs text-red-400">
                        {`Fuel exceeds maximum amount (${(aircraft.maxFuel / 6).toLocaleString()} gallons)`}
                      </span>
                    )}
                </div>
              ))}
            </div>
            <div className="mt-auto flex justify-between *:text-xs *:text-slate-500">
              <span>{`Empty weight: ${aircraft.emptyWeight.toLocaleString("en-US", { maximumFractionDigits: 1 })} lbs`}</span>
              <span>{`Empty moment: ${(aircraft.emptyWeight * aircraft.emptyArm).toLocaleString("en-US", { maximumFractionDigits: 1 })} lb·in`}</span>
              <span>{`MTOW: ${aircraft.chart.envelope[aircraft.chart.envelope.length - 2].weight.toLocaleString("en-US", { maximumFractionDigits: 1 })} lbs`}</span>
            </div>
          </div>
        </div>
        {/* Ensures that the weight and balance graph doesn't render if the weight exceeds the maximum weight by over a reasonable amount
            Done to prevent crashes since the weight and balance graph is heavy */}
        {totalWeight <
        aircraft.chart.envelope[aircraft.chart.envelope.length - 2].weight *
          5 ? (
          <div className="flex w-full max-w-lg flex-col gap-4 sm:min-w-md">
            <h2 className="text-center text-lg font-medium">Loading Graph</h2>
            <WeightBalanceGraph
              chart={aircraft.chart}
              cg={cg}
              weight={totalWeight}
            />
          </div>
        ) : (
          <span>Maximum takeoff weight is too high</span>
        )}
      </div>
    </>
  );
}

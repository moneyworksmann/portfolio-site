"use client";
import { useSyncExternalStore } from "react";
import { altStore } from "@/lib/altStore";
import Dial from "./Dial";

/** The hero's big altimeter: thousands of feet on the face, the orange arc is canopy height. */
export default function HeroDial() {
  const { ft, label } = useSyncExternalStore(altStore.subscribe, altStore.get, altStore.get);
  return (
    <div className="relative w-full aspect-square rounded-full" style={{ background: "var(--sky-high)", boxShadow: "0 10px 30px rgb(0 0 0 / .35)" }} role="img" aria-label={`Altimeter: ${ft.toLocaleString()} feet, ${label}`}>
      <div className="absolute inset-0"><Dial size={440} big fluid /></div>
      <span className="absolute inset-x-0 bottom-[20%] text-center mono text-[13px] lg:text-[15px] font-medium">{ft.toLocaleString()} ft</span>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { festive } from "@/data/content";

/** True when the visitor's local date falls inside the festive window
 * (`festive.months`, December by default). Computed on the client after mount,
 * so a statically built page still switches on and off by itself each year.
 * Preview outside the season with `?fetes=1`, force it off with `?fetes=0`. */
export function useFestiveSeason(): boolean {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const override = new URLSearchParams(window.location.search).get("fetes");
    const inSeason = festive.months.includes(new Date().getMonth() + 1);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional: date is only known on the client, flips once after hydration.
    setActive(override === "1" ? true : override === "0" ? false : inSeason);
  }, []);
  return active;
}

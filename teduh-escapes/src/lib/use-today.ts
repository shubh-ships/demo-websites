"use client";
import { useSyncExternalStore } from "react";
import { isoDate } from "./format";

const noop = () => () => {};

/** Today's date on the visitor's device. Empty during prerender, so static pages never hold a stale date. */
export const useToday = (offsetDays = 0) =>
  useSyncExternalStore(
    noop,
    () => {
      const d = new Date();
      d.setDate(d.getDate() + offsetDays);
      return isoDate(d);
    },
    () => "",
  );

"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Current year, read in the browser so the page can still be prerendered as static. */
export default function CurrentYear() {
  return useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => null,
  );
}

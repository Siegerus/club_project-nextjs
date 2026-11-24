"use client";

import { useSyncExternalStore, useCallback } from "react";

const useMediaQuery = (query: string): boolean => {
  const subscribe = useCallback(
    (cb: () => void) => {
      const matchQueryList = window.matchMedia(query);

      matchQueryList.addEventListener("change", cb);

      return () => {
        matchQueryList.removeEventListener("change", cb);
      };
    },
    [query],
  );
  const matches = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );

  return matches;
};

export default useMediaQuery;

// "use client";

// import { useCallback, useSyncExternalStore } from "react";

// export const useMediaQuery = (query: string): boolean => {
//   const subscribe = useCallback(
//     (cb: () => void) => {
//       const mql = window.matchMedia(query);
//       mql.addEventListener("change", cb);
//       return () => mql.removeEventListener("change", cb);
//     },
//     [query],
//   );

//   return useSyncExternalStore(
//     subscribe,
//     () => window.matchMedia(query).matches,
//     () => false,
//   );
// };

// "use client";

// import { useCallback, useSyncExternalStore } from "react";

// export const useMediaQuery = (query: string): boolean => {
//   const subscribe = useCallback(
//     (cb: () => void) => {
//       const mql = window.matchMedia(query);
//       mql.addEventListener("change", cb);
//       return () => mql.removeEventListener("change", cb);
//     },
//     [query],
//   );

//   return useSyncExternalStore(
//     subscribe,
//     () => window.matchMedia(query).matches,
//     () => false,
//   );
// };

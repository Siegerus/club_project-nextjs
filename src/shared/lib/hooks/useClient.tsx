"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

const useClient = () => {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  return isClient;
};

export default useClient;

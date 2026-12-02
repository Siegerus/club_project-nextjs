"use client";

import { AuthStatus } from "@/shared/lib";
import { useAuthStatus } from "../model";

type CheckAuthProps = {
  authNodeSlot: React.ReactNode;
  noAuthNodeSlot: React.ReactNode;
};

export const CheckAuth = ({ authNodeSlot, noAuthNodeSlot }: CheckAuthProps) => {
  const { status } = useAuthStatus();

  return status === AuthStatus.Auth ? authNodeSlot : noAuthNodeSlot;
};

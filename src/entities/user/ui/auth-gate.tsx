"use client";

import { AuthStatus } from "@/shared/lib";
import { useAuthData } from "../model";

type AuthGateProps = {
  authNodeSlot: React.ReactNode;
  noAuthNodeSlot: React.ReactNode;
};

export const AuthGate = ({ authNodeSlot, noAuthNodeSlot }: AuthGateProps) => {
  const { status } = useAuthData();

  return status === AuthStatus.Auth ? authNodeSlot : noAuthNodeSlot;
};

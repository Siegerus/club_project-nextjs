"use client";
import { AuthStatus } from "@/shared/lib";
import { useCurrentUser, useCheckAuth } from "../model";

type AuthGateProps = {
  authNodeSlot: React.ReactNode;
  noAuthNodeSlot: React.ReactNode;
};

export const AuthGate = ({ authNodeSlot, noAuthNodeSlot }: AuthGateProps) => {
  useCheckAuth();
  const { authStatus } = useCurrentUser();

  return authStatus === AuthStatus.Auth || authStatus === AuthStatus.Unknown
    ? authNodeSlot
    : noAuthNodeSlot;
};

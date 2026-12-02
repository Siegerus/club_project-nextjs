"use client";

import { useAuthStatus } from "@/entities/user";
import { AuthStatus } from "@/shared/lib";

type CheckAuthProps = {
  authNodeSlot: React.ReactNode;
  noAuthNodeSlot: React.ReactNode;
};

const CheckAuth = ({ authNodeSlot, noAuthNodeSlot }: CheckAuthProps) => {
  const { status } = useAuthStatus();

  return status === AuthStatus.Auth ? authNodeSlot : noAuthNodeSlot;
};

export default CheckAuth;

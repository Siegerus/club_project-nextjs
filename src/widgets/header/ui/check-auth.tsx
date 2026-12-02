"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/shared/lib";

type CheckAuthProps = {
  children: React.ReactNode;
};

const CheckAuth = ({ children }: CheckAuthProps) => {
  return children;
};

export default CheckAuth;

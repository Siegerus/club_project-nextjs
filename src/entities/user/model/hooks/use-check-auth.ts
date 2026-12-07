"use client";
import { useEffect } from "react";

import { useAppDispatch } from "@/shared/lib";
import { userSliceActions } from "../user-slice";

export const useCheckAuth = () => {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(userSliceActions.checkAuthAction());
  }, [dispatch]);
};

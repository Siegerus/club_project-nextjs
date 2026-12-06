"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/shared/lib";
import {
  selectAuthStatus,
  selectUserError,
  selectUserLoadingStatus,
  userSliceActions,
} from "../user-slice";

export const useAuthStatus = () => {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectAuthStatus);
  const errorText = useAppSelector(selectUserError);
  const loadingStatus = useAppSelector(selectUserLoadingStatus);

  useEffect(() => {
    // dispatch(userSliceActions.getUserToken());
  }, [dispatch]);

  const reload = () => {
    // dispatch(userSliceActions.getUserToken());
  };

  return { status, errorText, loadingStatus, reload };
};

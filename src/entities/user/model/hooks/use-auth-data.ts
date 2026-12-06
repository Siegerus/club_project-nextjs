"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/shared/lib";
import {
  selectAuthStatus,
  selectUserError,
  selectUserData,
  selectUserLoadingStatus,
  userSliceActions,
} from "../user-slice";

export const useAuthData = () => {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectAuthStatus);
  const errorText = useAppSelector(selectUserError);
  const loadingStatus = useAppSelector(selectUserLoadingStatus);
  const userData = useAppSelector(selectUserData);

  useEffect(() => {
    dispatch(userSliceActions.checkAuthAction());
  }, [dispatch]);

  const reload = () => {
    dispatch(userSliceActions.checkAuthAction());
  };

  return { status, errorText, loadingStatus, userData, reload };
};

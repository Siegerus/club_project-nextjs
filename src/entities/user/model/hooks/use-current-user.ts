"use client";

import { useCallback } from "react";

import { useAppDispatch, useAppSelector } from "@/shared/lib";
import {
  selectAuthStatus,
  selectUserError,
  selectUserData,
  selectUserLoadingStatus,
  userSliceActions,
} from "../user-slice";

export const useCurrentUser = () => {
  const dispatch = useAppDispatch();
  const authStatus = useAppSelector(selectAuthStatus);
  const errorMessage = useAppSelector(selectUserError);
  const loadingStatus = useAppSelector(selectUserLoadingStatus);
  const userData = useAppSelector(selectUserData);

  const logout = useCallback(() => {
    dispatch(userSliceActions.userLogoutAction());
  }, [dispatch]);

  const reload = useCallback(() => {
    dispatch(userSliceActions.checkAuthAction());
  }, [dispatch]);

  return { authStatus, errorMessage, loadingStatus, userData, logout, reload };
};

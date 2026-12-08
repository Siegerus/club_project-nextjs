import { createAsyncThunk } from "@reduxjs/toolkit";

import { type AxiosInstance } from "axios";
import { type AppDispatch, type RootState } from "@/shared/lib";
import { setCookie, AuthStatus } from "@/shared/lib";
import { logoutUser } from "../api";
import { userSliceActions } from "./user-slice";
export const userLogoutAction = createAsyncThunk<
  void,
  void,
  {
    dispatch: AppDispatch;
    state: RootState;
    extra: AxiosInstance;
  }
>("user/userLogoutAction", (_arg, { extra: api, dispatch }) => {
  logoutUser(api);
  dispatch(userSliceActions.setAuthState(AuthStatus.NoAuth));
  setCookie("token", "", { maxAge: -1, secure: true });
});

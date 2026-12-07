import { createAsyncThunk } from "@reduxjs/toolkit";

import { type AxiosInstance } from "axios";
import { type AppDispatch, type RootState } from "@/shared/lib";
import { setCookie } from "@/shared/lib";
import { logoutUser } from "../api";
export const userLogoutAction = createAsyncThunk<
  void,
  void,
  {
    dispatch: AppDispatch;
    state: RootState;
    extra: AxiosInstance;
  }
>("user/userLogoutAction", (_arg, { extra: api }) => {
  logoutUser(api);
  setCookie("token", "", { maxAge: -1, secure: true });
});

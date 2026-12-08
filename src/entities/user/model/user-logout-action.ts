import { createAsyncThunk } from "@reduxjs/toolkit";

import { type AxiosInstance } from "axios";
import { type AppDispatch, type RootState } from "@/shared/lib";
import { setCookie } from "@/shared/lib";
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
>("user/userLogoutAction", async (_arg, { extra: api, dispatch }) => {
  setCookie("token", "", { maxAge: -1, secure: true });

  dispatch(userSliceActions.setUnAuthState());

  await logoutUser(api);
});

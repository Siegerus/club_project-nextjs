import { createAsyncThunk } from "@reduxjs/toolkit";

import { type AxiosInstance } from "axios";
import { type AppDispatch, type RootState, setCookie } from "@/shared/lib";
import { logoutUser } from "../api";
export const userLogoutAction = createAsyncThunk<
  void,
  void,
  {
    dispatch: AppDispatch;
    state: RootState;
    extra: AxiosInstance;
  }
>("user/userLogoutAction", async (_arg, { extra: api }) => {
  try {
    await logoutUser(api);
    setCookie("token", "", { maxAge: -1, secure: true });
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : "User logout Failed",
    );
  }
});

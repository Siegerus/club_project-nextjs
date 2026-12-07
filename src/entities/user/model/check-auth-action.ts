import { createAsyncThunk } from "@reduxjs/toolkit";

import { type AxiosInstance } from "axios";
import { type AppDispatch, type RootState } from "@/shared/lib";

import { fetchCurrenttUser } from "../api";
import { type UserData } from "./types";

export const checkAuthAction = createAsyncThunk<
  UserData,
  void,
  {
    dispatch: AppDispatch;
    state: RootState;
    extra: AxiosInstance;
  }
>("user/checkAuth", async (_arg, { extra: api }): Promise<UserData> => {
  return await fetchCurrenttUser(api);
});

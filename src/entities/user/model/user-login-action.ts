import { createAsyncThunk } from "@reduxjs/toolkit";

import { type AxiosInstance } from "axios";
import { type AppDispatch, type RootState } from "@/shared/lib";

import { setCookie } from "@/shared/lib";
import { fetchUserData } from "../api";
import { AuthData, UserData } from "./types";

export const userLoginAction = createAsyncThunk<
  UserData,
  AuthData,
  {
    dispatch: AppDispatch;
    state: RootState;
    extra: AxiosInstance;
  }
>(
  "user/userLoginAction",
  async ({ email, password }: AuthData, { extra: api }): Promise<UserData> => {
    const data = await fetchUserData(api, { email, password });

    if (data.token)
      setCookie("token", data.token, { maxAge: 3600, secure: true });

    return data;
  },
);

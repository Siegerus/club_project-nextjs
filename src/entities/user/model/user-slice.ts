import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { SliceNameSpace, LoadingStatus, AuthStatus } from "@/shared/lib";
import { getUserToken } from "./get-user-token";

type UserState = {
  userToken: string | null;
  userAuthStatus: (typeof AuthStatus)[keyof typeof AuthStatus];
  userLoadingStatus: (typeof LoadingStatus)[keyof typeof LoadingStatus];
  userError: string | null;
};

const initialUserState: UserState = {
  userToken: null,
  userAuthStatus: AuthStatus.NoAuth,
  userLoadingStatus: LoadingStatus.Idle,
  userError: null,
};

export const userSlice = createSlice({
  name: SliceNameSpace.User,
  initialState: initialUserState,
  reducers: {},

  extraReducers(builder) {
    builder.addCase(getUserToken.pending, (state) => {
      state.userLoadingStatus = LoadingStatus.Loading;
      state.userError = null;
    });
    builder.addCase(getUserToken.fulfilled, (state, action) => {
      state.userToken = action.payload;
      state.userError = null;
      state.userLoadingStatus = LoadingStatus.Success;
    });
    builder.addCase(getUserToken.rejected, (state, action) => {
      state.userError = action.error.message || "Error data fetch";
      state.userLoadingStatus = LoadingStatus.Failed;
    });
  },
});

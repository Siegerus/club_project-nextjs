import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { SliceNameSpace, LoadingStatus, AuthStatus } from "@/shared/lib";
import { getUserToken } from "./get-user-token";
import type { UserData } from "./types";
import { userLoginAction } from "./user-login-action";

type UserState = {
  userToken: string | null;
  userData: UserData | null;
  userAuthStatus: (typeof AuthStatus)[keyof typeof AuthStatus];
  userLoadingStatus: (typeof LoadingStatus)[keyof typeof LoadingStatus];
  userError: string | null;
};

const initialUserState: UserState = {
  userToken: null,
  userData: null,
  userAuthStatus: AuthStatus.Auth,
  userLoadingStatus: LoadingStatus.Idle,
  userError: null,
};

const userSlice = createSlice({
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

    builder.addCase(userLoginAction.pending, (state) => {
      state.userLoadingStatus = LoadingStatus.Loading;
      state.userError = null;
    });
    builder.addCase(
      userLoginAction.fulfilled,
      (state, action: PayloadAction<UserData>) => {
        state.userAuthStatus = AuthStatus.Auth;
        state.userToken = action.payload.token;
        state.userLoadingStatus = LoadingStatus.Success;
        state.userError = null;
      },
    );
    builder.addCase(userLoginAction.rejected, (state, action) => {
      state.userAuthStatus = AuthStatus.NoAuth;
      state.userLoadingStatus = LoadingStatus.Failed;
      state.userError = action.error.message || "Error data send";
    });
  },
  selectors: {
    selectAuthStatus: (state) => state.userAuthStatus,
    selectUserToken: (state) => state.userToken,
    selectUserLoadingStatus: (state) => state.userLoadingStatus,
    selectUserError: (state) => state.userError,
  },
});

export const userSliceActions = {
  ...userSlice.actions,
  getUserToken,
};

export const {
  selectAuthStatus,
  selectUserToken,
  selectUserLoadingStatus,
  selectUserError,
} = userSlice.selectors;

export default userSlice;

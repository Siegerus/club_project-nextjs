import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import {
  SliceNameSpace,
  LoadingStatus,
  AuthStatus,
  UserMessage,
} from "@/shared/lib";
import { checkAuthAction } from "./check-auth-action";
import { type UserData } from "./types";
import { userLoginAction } from "./user-login-action";
import { userLogoutAction } from "./user-logout-action";

type UserState = {
  userData: UserData | null;
  userAuthStatus: (typeof AuthStatus)[keyof typeof AuthStatus];
  userLoadingStatus: (typeof LoadingStatus)[keyof typeof LoadingStatus];
  userError: string | null;
};

const initialUserState: UserState = {
  userData: null,
  userAuthStatus: AuthStatus.NoAuth,
  userLoadingStatus: LoadingStatus.Idle,
  userError: null,
};

const userSlice = createSlice({
  name: SliceNameSpace.User,
  initialState: initialUserState,
  reducers: {
    setUnAuthState: (state) => {
      state.userAuthStatus = AuthStatus.NoAuth;
      state.userLoadingStatus = LoadingStatus.Idle;
      state.userError = null;
      state.userData = null;
    },
  },
  extraReducers(builder) {
    builder.addCase(userLoginAction.pending, (state) => {
      state.userLoadingStatus = LoadingStatus.Loading;
      state.userError = null;
    });
    builder.addCase(
      userLoginAction.fulfilled,
      (state, action: PayloadAction<UserData>) => {
        state.userAuthStatus = AuthStatus.Auth;
        state.userData = action.payload;
        state.userLoadingStatus = LoadingStatus.Success;
        state.userError = null;
      },
    );
    builder.addCase(userLoginAction.rejected, (state, action) => {
      state.userAuthStatus = AuthStatus.NoAuth;
      state.userLoadingStatus = LoadingStatus.Failed;
      state.userError = action.error.message || UserMessage.LoadingError;
    });

    builder.addCase(checkAuthAction.pending, (state) => {
      state.userLoadingStatus = LoadingStatus.Loading;
      state.userError = null;
    });
    builder.addCase(
      checkAuthAction.fulfilled,
      (state, action: PayloadAction<UserData>) => {
        state.userAuthStatus = AuthStatus.Auth;
        state.userData = action.payload;
        state.userLoadingStatus = LoadingStatus.Success;
        state.userError = null;
      },
    );
    builder.addCase(checkAuthAction.rejected, (state, action) => {
      state.userAuthStatus = AuthStatus.NoAuth;
      state.userData = null;
      state.userLoadingStatus = LoadingStatus.Failed;
      state.userError = action.error.message || UserMessage.LoadingError;
    });

    builder.addCase(userLogoutAction.pending, (state) => {
      state.userAuthStatus = AuthStatus.Unknown;
      // state.userLoadingStatus = LoadingStatus.Loading;
      state.userError = null;
    });
    builder.addCase(userLogoutAction.fulfilled, (state) => {
      state.userAuthStatus = AuthStatus.NoAuth;
      // state.userLoadingStatus = LoadingStatus.Success;
      state.userError = null;
      state.userData = null;
    });
    builder.addCase(userLogoutAction.rejected, (state, action) => {
      state.userAuthStatus = AuthStatus.Auth;
      state.userError = action.error.message || "User logout Failed";

      // state.userAuthStatus = AuthStatus.NoAuth;
      // state.userError = null;
      // state.userData = null;
    });
  },
  selectors: {
    selectAuthStatus: (state) => state.userAuthStatus,
    selectUserData: (state) => state.userData,
    selectUserLoadingStatus: (state) => state.userLoadingStatus,
    selectUserError: (state) => state.userError,
  },
});

export const userSliceActions = {
  ...userSlice.actions,
  userLoginAction,
  userLogoutAction,
  checkAuthAction,
};

export const {
  selectAuthStatus,
  selectUserData,
  selectUserLoadingStatus,
  selectUserError,
} = userSlice.selectors;

export default userSlice;

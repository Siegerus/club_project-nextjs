import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { SliceNameSpace, LoadingStatus } from "@/shared/lib";

type SessionState = {
  agreementState: boolean;
  sessionLoadingStatus: (typeof LoadingStatus)[keyof typeof LoadingStatus];
  sessionError: string | null;
};

const sessionInitialState: SessionState = {
  agreementState: false,
  sessionLoadingStatus: LoadingStatus.Idle,
  sessionError: null,
};

const sessionSlice = createSlice({
  name: SliceNameSpace.Session,
  initialState: sessionInitialState,
  reducers: {
    setAgreementState: (state, action: PayloadAction<boolean>) => {
      state.agreementState = action.payload;
    },
  },
  selectors: {
    selectAgreementState: (state) => state.agreementState,
    selectSessionError: (state) => state.sessionError,
    selectSessionLoadingStatus: (state) => state.sessionLoadingStatus,
  },
});

export const sessionSliceActions = { ...sessionSlice.actions };

export const {
  selectAgreementState,

  selectSessionError,
  selectSessionLoadingStatus,
} = sessionSlice.selectors;

export default sessionSlice;

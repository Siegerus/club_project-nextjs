import { configureStore } from "@reduxjs/toolkit";
import { combineReducers } from "@reduxjs/toolkit";

import { commentsSlice, eventSlice } from "@/entities/event";
import { sessionSlice } from "@/entities/session";
import { userSlice } from "@/entities/user";
import { createAPI } from "@/shared/api";
import { SliceNameSpace } from "@/shared/lib";

const rootReducer = combineReducers({
  [SliceNameSpace.Session]: sessionSlice.reducer,
  [SliceNameSpace.Event]: eventSlice.reducer,
  [SliceNameSpace.Comments]: commentsSlice.reducer,
  [SliceNameSpace.User]: userSlice.reducer,
});

const api = createAPI();

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: {
        extraArgument: api,
      },
    }),
});

export default store;

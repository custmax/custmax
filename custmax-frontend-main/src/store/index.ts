import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "./slices/uiSlice";
import websiteReducer from "./slices/websiteSlice";

export const store = configureStore({
    reducer: {
        ui: uiReducer,
        website: websiteReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
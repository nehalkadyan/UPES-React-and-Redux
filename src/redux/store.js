import { combineReducers, configureStore } from "@reduxjs/toolkit";
import playlistReducer from "./slices/playlistSlice"

const rootReducer = combineReducers({
    playlist: playlistReducer
})

export const store = configureStore({
    reducer: rootReducer,
    devTools: process.env.NODE_ENV !== "production",
})
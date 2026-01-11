import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  playlists: [],
};

const userSlice = createSlice({
  name: "user",
  initialState,

  reducers : {

    addToPlaylist : (state, action) => {
        state.playlists = [...state.playlists, action.payload]
    },

    removeFromPlayLists : (state, action) => {
        const {name} = action.payload;
        state.playlists = state.playlists.slice().filter((item) => item.name !== name)
    },

    resetPlaylist : (state) => {
        state.playlists = []
    }

  }
});

export const {addToPlaylist, removeFromPlayLists, resetPlaylist} = userSlice.actions;

export default userSlice.reducer;



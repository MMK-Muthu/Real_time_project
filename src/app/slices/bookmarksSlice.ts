import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface BookmarksState {
  ids: string[];
}

const initialState: BookmarksState = {
  ids: [],
};

const bookmarksSlice = createSlice({
  name: 'bookmarks',
  initialState,
  reducers: {
    toggleBookmark(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (state.ids.includes(id)) {
        state.ids = state.ids.filter((x) => x !== id);
      } else {
        state.ids.push(id);
      }
    },
    hydrateBookmarks(state, action: PayloadAction<string[]>) {
      state.ids = action.payload;
    },
  },
});

export const { toggleBookmark, hydrateBookmarks } = bookmarksSlice.actions;
export default bookmarksSlice.reducer;

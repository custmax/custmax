import { PayloadAction, createSlice } from '@reduxjs/toolkit';

interface UiState {
  isDarkMode: boolean;
  sidebarOpen: boolean;
}

const initialState: UiState = {
  isDarkMode: false,
  sidebarOpen: false,
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.isDarkMode = !state.isDarkMode;
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },
  },
});

export const { toggleDarkMode, toggleSidebar, setSidebarOpen } = uiSlice.actions;

export default uiSlice.reducer;

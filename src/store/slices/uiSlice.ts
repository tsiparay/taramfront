import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type UiState = {
  snackbar: {
    open: boolean;
    message: string;
    severity?: 'success' | 'info' | 'warning' | 'error';
  };
};

const initialState: UiState = {
  snackbar: {
    open: false,
    message: '',
    severity: 'info',
  },
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    showSnackbar(state, action: PayloadAction<{ message: string; severity?: UiState['snackbar']['severity'] }>) {
      state.snackbar.open = true;
      state.snackbar.message = action.payload.message;
      state.snackbar.severity = action.payload.severity;
    },
    hideSnackbar(state) {
      state.snackbar.open = false;
    },
  },
});

export const { showSnackbar, hideSnackbar } = uiSlice.actions;
export default uiSlice.reducer;

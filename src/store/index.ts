import { configureStore } from '@reduxjs/toolkit';

import filtersReducer from './slices/filtersSlice';
import autosaveReducer from './slices/autosaveSlice';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    filters: filtersReducer,
    autosave: autosaveReducer,
    ui: uiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

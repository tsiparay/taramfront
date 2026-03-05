import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type FiltersState = {
  query: string;
  categoryId?: number;
  featured?: boolean;
  status?: 'draft' | 'published';
};

const initialState: FiltersState = {
  query: '',
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>) {
      state.query = action.payload;
    },
    setCategoryId(state, action: PayloadAction<number | undefined>) {
      state.categoryId = action.payload;
    },
    setFeatured(state, action: PayloadAction<boolean | undefined>) {
      state.featured = action.payload;
    },
    setStatus(state, action: PayloadAction<'draft' | 'published' | undefined>) {
      state.status = action.payload;
    },
    resetFilters() {
      return initialState;
    },
  },
});

export const { setQuery, setCategoryId, setFeatured, setStatus, resetFilters } = filtersSlice.actions;
export default filtersSlice.reducer;

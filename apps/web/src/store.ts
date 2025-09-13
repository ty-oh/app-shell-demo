import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { useDispatch, useSelector, Provider } from 'react-redux';
import type { AppEvent } from './appEvents';

const appEvents = createSlice({
  name: 'appEvents',
  initialState: { last: null as AppEvent | null },
  reducers: {
    emit(state, action: PayloadAction<AppEvent>) {
      state.last = action.payload;
    },
    clear(state) {
      state.last = null;
    }
  }
});

export const { emit, clear } = appEvents.actions;

export const store = configureStore({
  reducer: { appEvents: appEvents.reducer }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useLastEvent = () => useSelector((s: RootState) => s.appEvents.last);

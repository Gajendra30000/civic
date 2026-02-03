import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import issueReducer from './issueSlice';

import cityReducer from './citySlice';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        issues: issueReducer,
        city: cityReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

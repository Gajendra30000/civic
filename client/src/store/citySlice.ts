import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface CityState {
    currentCity: string;
}

const initialState: CityState = {
    currentCity: 'Ranchi', // Default city
};

const citySlice = createSlice({
    name: 'city',
    initialState,
    reducers: {
        setCity: (state, action: PayloadAction<string>) => {
            state.currentCity = action.payload;
        },
    },
});

export const { setCity } = citySlice.actions;
export default citySlice.reducer;

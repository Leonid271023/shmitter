import {createSlice} from "@reduxjs/toolkit";


const statsSlice = createSlice({
    name: 'stats',
    initialState: {
        followers: 0,
        following: 0,
    },
    reducers: {
        changeStats: {
            reducer: (state, action) => {
                const { statsType, sum } = action.payload;
                const res = state[statsType] + sum;
                state[statsType] = res >= 0 ? res : 0;
            },
            prepare: (statsType, sum) => {
                return { payload: { statsType, sum } }
            }
        }
    }
});

export const { changeStats } = statsSlice.actions;
export default statsSlice.reducer;
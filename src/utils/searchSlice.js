import { createSlice } from "@reduxjs/toolkit";

const MAX_CACHE_SIZE = 100;

const searchSlice = createSlice({
    name: "search",
    initialState: {
        cache: {},
        order: []
    },
    reducers: {
        cacheResults: (state, action) => {
            // state = Object.assign(state, action.payload);
            const [query, results] = Object.entries(action.payload)[0];

            state.order = state.order.filter((item) => item !== query);

            state.order.push(query);

            state.cache[query] = results;

            if(state.order.length > MAX_CACHE_SIZE) {
                const oldest = state.order.shift();
                delete state.cache[oldest];
            }
        }
    }
})

export default searchSlice.reducer;

export const {cacheResults} = searchSlice.actions;
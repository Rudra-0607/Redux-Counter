import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk
export const fetchCount = createAsyncThunk(
  'counter/fetchCount',
  async (amount) => {
    // Simulated API call with a bit more realistic delay and a bonus
    const response = await new Promise((resolve) =>
      setTimeout(() => resolve({ data: amount * 2 }), 1500)
    );
    return response.data;
  }
);

const counterSlice = createSlice({
  name: 'counter',
  initialState: {
    value: 0,
    status: 'idle',
  },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    },
    // New Reducers
    decrementByAmount: (state, action) => {
      state.value -= action.payload;
    },
    reset: (state) => {
      state.value = 0;
      state.status = 'idle';
    },
    clearStatus: (state) => {
      state.status = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCount.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCount.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.value += action.payload;
      })
      .addCase(fetchCount.rejected, (state) => {
        state.status = 'failed';
        state.value = 0; // Optional: Reset on failure
      });
  },
});

export const {
  increment,
  decrement,
  incrementByAmount,
  decrementByAmount,
  reset,
  clearStatus,
} = counterSlice.actions;

export default counterSlice.reducer;
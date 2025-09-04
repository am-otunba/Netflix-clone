import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk placeholder (won't call any API for now)
export const incrementAsync = createAsyncThunk(
  'counter/fetchCount',
  async (amount) => {
    // Placeholder for async logic; just return the amount
    return amount;
  }
);

const initialState = {
  user: null,
  status: 'idle',
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login: (state, action)=>{
      state.user = action.payload
    },
    logout: (state) =>{
      state.user = null
    }
  },
});

// Export actions
export const { login, logout } = userSlice.actions;

// Selector
export const selectUser = (state) => state.user.user;

// Export reducer
export default userSlice.reducer;

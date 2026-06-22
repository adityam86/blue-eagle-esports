import { createSlice } from "@reduxjs/toolkit";

const userStr = localStorage.getItem('user');
const token = localStorage.getItem('token');
let initialUser = null;
let initialAuth = false;

if (userStr && token) {
  try {
    initialUser = JSON.parse(userStr);
    initialAuth = true;
  } catch {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  }
}

const initialState = {
  user: initialUser,
  isAuthenticated: initialAuth,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      localStorage.setItem('user', JSON.stringify(action.payload));
      if (action.payload.token) {
        localStorage.setItem('token', action.payload.token);
      }
    },

    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { AuthUser } from "@/lib/types/api/auth";

interface AuthState {
  isAuthorized: boolean;
  user: AuthUser | null;
}

const initialState: AuthState = {
  isAuthorized: false,
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthUser: (state, action: PayloadAction<AuthUser>) => {
      state.isAuthorized = true;
      state.user = action.payload;
    },
    clearAuth: () => initialState,
  },
});

export const { setAuthUser, clearAuth } = authSlice.actions;
export const authReducer = authSlice.reducer;

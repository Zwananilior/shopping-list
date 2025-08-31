
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { encrypt, decrypt } from '../../utils/crypto';

export interface User {
  id: number;
  name: string;
  email: string;
  password: string; // encrypted
}

interface AuthState {
  user: User | null;
}

const saved = localStorage.getItem('user');
const initialState: AuthState = {
  user: saved ? JSON.parse(saved) as User : null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    register: (state, action: PayloadAction<{name: string; email: string; password: string;}>) => {
      const newUser: User = {
        id: Date.now(),
        name: action.payload.name,
        email: action.payload.email,
        password: encrypt(action.payload.password),
      };
      localStorage.setItem('user', JSON.stringify(newUser));
      state.user = newUser;
    },
    login: (state, action: PayloadAction<{email: string; password: string;}>) => {
      const raw = localStorage.getItem('user');
      if (!raw) return false as any;
      const u = JSON.parse(raw) as User;
      const ok = u.email === action.payload.email && decrypt(u.password) === action.payload.password;
      if (ok) {
        state.user = u;
        return true as any;
      }
      return false as any;
    },
    logout: (state) => {
      state.user = null;
    }
  }
});

export const { register, login, logout } = authSlice.actions;
export default authSlice.reducer;

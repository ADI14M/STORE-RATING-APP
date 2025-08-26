import { create } from 'zustand';
import { Role } from '../types';

interface AuthState {
  token: string | null;
  role: Role | null;
  setAuth: (t: string, r: Role) => void;
  clear: () => void;
}

export const useAuth = create<AuthState>((set) => ({
  token: localStorage.getItem('token'),
  role: (localStorage.getItem('role') as Role) || null,
  setAuth: (t, r) => { localStorage.setItem('token', t); localStorage.setItem('role', r); set({ token: t, role: r }); },
  clear: () => { localStorage.removeItem('token'); localStorage.removeItem('role'); set({ token: null, role: null }); },
}));
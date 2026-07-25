import { create } from 'zustand';
import { hashPassword, normalizeEmail } from '@/utils/auth';

type RegisteredUser = {
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
};

type AuthUser = {
  name: string;
  email: string;
  createdAt: string;
};

type AuthState = {
  users: RegisteredUser[];
  currentUser: AuthUser | null;
  hydrated: boolean;
  hydrate: () => void;
  signUp: (input: { name: string; email: string; password: string }) => Promise<{ ok: boolean; message: string }>;
  signIn: (input: { email: string; password: string }) => Promise<{ ok: boolean; message: string }>;
  signOut: () => void;
};

const USERS_KEY = 'elegance-users-v1';
const SESSION_KEY = 'elegance-session-v1';

function readUsers() {
  if (typeof window === 'undefined') {
    return [] as RegisteredUser[];
  }

  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (!raw) {
      return [] as RegisteredUser[];
    }
    const parsed = JSON.parse(raw) as RegisteredUser[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [] as RegisteredUser[];
  }
}

function readSession() {
  if (typeof window === 'undefined') {
    return null as AuthUser | null;
  }

  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) {
      return null;
    }
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

function persistUsers(users: RegisteredUser[]) {
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function persistSession(user: AuthUser | null) {
  if (user) {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } else {
    window.localStorage.removeItem(SESSION_KEY);
  }
}

export const useAuth = create<AuthState>((set, get) => ({
  users: [],
  currentUser: null,
  hydrated: false,
  hydrate: () => {
    if (typeof window === 'undefined') {
      return;
    }
    set({
      users: readUsers(),
      currentUser: readSession(),
      hydrated: true,
    });
  },
  signUp: async ({ name, email, password }) => {
    if (typeof window === 'undefined') {
      return { ok: false, message: 'Sign up is unavailable in this environment.' };
    }

    const normalizedEmail = normalizeEmail(email);
    const existingUser = get().users.find((user) => normalizeEmail(user.email) === normalizedEmail);
    if (existingUser) {
      return { ok: false, message: 'An account already exists with that email address.' };
    }

    const user: RegisteredUser = {
      name: name.trim(),
      email: normalizedEmail,
      passwordHash: hashPassword({ email: normalizedEmail, password }),
      createdAt: new Date().toISOString(),
    };

    const users = [...get().users, user];
    const currentUser: AuthUser = {
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
    };

    set({ users, currentUser });
    persistUsers(users);
    persistSession(currentUser);
    return { ok: true, message: 'Account created successfully.' };
  },
  signIn: async ({ email, password }) => {
    if (typeof window === 'undefined') {
      return { ok: false, message: 'Sign in is unavailable in this environment.' };
    }

    const normalizedEmail = normalizeEmail(email);
    const match = get().users.find((user) => normalizeEmail(user.email) === normalizedEmail);
    if (!match) {
      return { ok: false, message: 'No account exists for that email address.' };
    }

    const passwordHash = hashPassword({ email: normalizedEmail, password });
    if (match.passwordHash !== passwordHash) {
      return { ok: false, message: 'That password does not match.' };
    }

    const currentUser: AuthUser = {
      name: match.name,
      email: match.email,
      createdAt: match.createdAt,
    };

    set({ currentUser });
    persistSession(currentUser);
    return { ok: true, message: 'Signed in successfully.' };
  },
  signOut: () => {
    set({ currentUser: null });
    persistSession(null);
  },
}));

if (typeof window !== 'undefined') {
  useAuth.getState().hydrate();
}

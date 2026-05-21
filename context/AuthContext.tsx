'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
  User,
} from 'firebase/auth';
import { getFirebaseAuth, googleProvider, isFirebaseConfigured } from '@/lib/firebase/client';
import { adminApi } from '@/services/adminApi';

const EMAIL_KEY = 'sudhan_admin_email';
const TOKEN_KEY = 'sudhan_admin_token';
const TOKEN_EXPIRY_KEY = 'sudhan_admin_token_expiry';

interface AuthContextValue {
  email: string | null;
  loading: boolean;
  configured: boolean;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  getToken: (forceRefresh?: boolean) => Promise<string | null>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

async function verifyAdminAccess(user: User): Promise<string> {
  const googleEmail = user.email;
  if (!googleEmail) throw new Error('Google account has no email');

  const { admin } = await adminApi.login(googleEmail);
  adminApi.setTokenGetter((forceRefresh = false) => user.getIdToken(forceRefresh));
  return admin.email;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [email, setEmail] = useState<string | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const configured = isFirebaseConfigured();

  const getToken = async (forceRefresh = false) => {
    if (!firebaseUser) return null;

    const idToken = await firebaseUser.getIdToken(forceRefresh);
    const expiresAt = Date.now() + 1000 * 60 * 60;
    localStorage.setItem(TOKEN_KEY, idToken);
    localStorage.setItem(TOKEN_EXPIRY_KEY, expiresAt.toString());
    return idToken;
  };

  useEffect(() => {
    if (!configured) {
      setLoading(false);
      return;
    }

    const auth = getFirebaseAuth();
    return onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);

      if (!user) {
        setEmail(null);
        localStorage.removeItem(EMAIL_KEY);
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(TOKEN_EXPIRY_KEY);
        setLoading(false);
        return;
      }

      try {
        const adminEmail = await verifyAdminAccess(user);
        setEmail(adminEmail);
        localStorage.setItem(EMAIL_KEY, adminEmail);
      } catch {
        await firebaseSignOut(auth);
        setEmail(null);
        localStorage.removeItem(EMAIL_KEY);
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(TOKEN_EXPIRY_KEY);
      }
      setLoading(false);
    });
  }, [configured]);

  const signInWithGoogle = async () => {
    if (!configured) throw new Error('Firebase is not configured');
    await signInWithPopup(getFirebaseAuth(), googleProvider);
  };

  const logout = async () => {
    setEmail(null);
    setFirebaseUser(null);
    localStorage.removeItem(EMAIL_KEY);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(TOKEN_EXPIRY_KEY);
    if (configured) {
      try {
        await firebaseSignOut(getFirebaseAuth());
      } catch {
        // ignore
      }
    }
  };

  return (
    <AuthContext.Provider
      value={{ email, loading, configured, signInWithGoogle, logout, getToken }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

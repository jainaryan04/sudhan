'use client';

import { useState } from 'react';
import Link from 'next/link';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/Button';

export default function AdminLoginPage() {
  const { signInWithGoogle, configured } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    setLoading(true);
    setError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const data = err.response?.data as { message?: string; errors?: Record<string, string[]> } | undefined;
        if (data?.errors?.email) {
          setError(data.errors.email[0]);
        } else if (data?.message) {
          setError(data.message);
        } else if (err.response?.status === 403) {
          setError('Your Google email is not in the admins collection.');
        } else {
          setError('Sign-in failed. Check that the API is running on port 5000.');
        }
      } else if (err instanceof Error && err.message.includes('popup')) {
        setError('Sign-in was cancelled.');
      } else {
        setError('Sign-in failed. Add your Google email as a document ID in Firestore admins.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        

        {!configured && (
          <div className="mb-4 p-3 bg-amber-50 text-amber-800 text-sm rounded-lg">
            Add NEXT_PUBLIC_FIREBASE_* to .env.local for Google sign-in.
          </div>
        )}

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-700 text-sm rounded-lg">{error}</div>
        )}

        <Button
          type="button"
          className="w-full flex items-center justify-center gap-3"
          disabled={loading || !configured}
          onClick={handleSignIn}
        >
          <GoogleIcon />
          {loading ? 'Signing in...' : 'Sign in with Google'}
        </Button>

        <p className="mt-6 text-center text-sm text-gray-500">
          <Link href="/" className="text-orange-600 hover:underline">
            Back to website
          </Link>
        </p>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

import React, { useState } from 'react';
import { useConvexAuth, useQuery } from 'convex/react';
import { useSignInWithGoogle, useOauth } from '@convex-dev/auth/methods/google/react';
import { useAuthActions } from '@convex-dev/auth/react';
import { api } from '../../convex/_generated/api';
import { LogIn, LogOut, Loader2 } from 'lucide-react';

const GoogleMark: React.FC = () => (
  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true">
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.03 9.14 5.38 12 5.38z" />
    <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.68 2.85c2.15-1.99 3.74-4.92 3.74-8.67z" />
    <path fill="#FBBC05" d="M5.84 14.09A7.1 7.1 0 0 1 5.46 12c0-.73.13-1.43.38-2.09L2.18 7.07A11.97 11.97 0 0 0 1 12c0 1.94.46 3.77 1.18 5.07l3.66-2.98z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.68-2.85c-1.02.68-2.32 1.09-3.6 1.09-2.86 0-5.29-1.93-6.16-4.53l-3.66 2.98C3.99 20.53 7.7 23 12 23z" />
  </svg>
);

/**
 * "Sign in with Google" / account chip, driven by Convex Auth's google OAuth
 * method. When signed out it shows a sign-in button; when signed in it shows
 * the Google account name, avatar and a sign-out action.
 */
export const GoogleAuthButton: React.FC = () => {
  const { isLoading, isAuthenticated } = useConvexAuth();
  const { signIn } = useSignInWithGoogle(api.auth);
  const { signOut } = useAuthActions();
  const { flowError } = useOauth();
  const [startError, setStartError] = useState<string | null>(null);
  const user = useQuery(api.auth.currentUser, {});

  if (isLoading) {
    return (
      <span className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-1.5 text-xs text-slate-500">
        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
        <span className="hidden sm:inline">Checking…</span>
      </span>
    );
  }

  if (!isAuthenticated) {
    const errorMessage =
      startError ??
      (() => {
        if (flowError === null || flowError === undefined) return null;
        switch (flowError.error) {
          case 'ACCESS_DENIED':
            return 'Sign-in was cancelled.';
          case 'EXPIRED':
            return 'That sign-in took too long. Please try again.';
          case 'INVALID_FLOW':
            return "This sign-in can't be completed here. Please try again.";
          case 'OTHER_ERROR':
            return 'Something went wrong during sign-in. Please try again.';
          default:
            return `Sign-in error: ${JSON.stringify(flowError)}`;
        }
      })();

    return (
      <button
        type="button"
        onClick={async () => {
          setStartError(null);
          const result = await signIn({ redirectTo: window.location.href });
          if (result.status === 'redirect') return;
          setStartError('Could not start Google sign-in. Please try again.');
        }}
        className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-900"
        aria-label="Sign in with Google"
        title={errorMessage ?? 'Sign in with Google'}
      >
        <GoogleMark />
        <span className="hidden sm:inline">Sign in with Google</span>
        <LogIn className="h-3.5 w-3.5 text-emerald-400 sm:hidden" aria-hidden="true" />
      </button>
    );
  }

  if (user === null || user === undefined) {
    return (
      <span className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-1.5 text-xs text-slate-500">
        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
        <span className="hidden sm:inline">Loading account…</span>
      </span>
    );
  }

  return (
    <span
      className="flex items-center gap-2 rounded-lg border border-emerald-500/25 bg-emerald-500/10 py-1 pl-1 pr-1.5"
      title={user.email ?? ''}
    >
      {user.image ? (
        <img src={user.image} alt="" className="h-6 w-6 rounded-full object-cover" referrerPolicy="no-referrer" />
      ) : (
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-xs font-bold text-emerald-300 border border-emerald-500/30">
          {(user.name ?? 'G').charAt(0).toUpperCase()}
        </span>
      )}
      <span className="hidden max-w-[10rem] truncate text-xs font-medium text-slate-200 sm:inline">
        {user.name ?? user.email ?? 'Signed in'}
      </span>
      <button
        type="button"
        onClick={() => void signOut()}
        className="flex items-center justify-center rounded-md p-1 text-slate-400 transition-colors hover:bg-rose-500/15 hover:text-rose-300"
        aria-label="Sign out"
        title="Sign out"
      >
        <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </span>
  );};

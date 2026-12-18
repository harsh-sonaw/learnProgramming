import React, { useState } from 'react';
import { useConvexAuth } from 'convex/react';
import { useSignInWithGoogle } from '@convex-dev/auth/methods/google/react';
import {
  useSignInWithUsernamePassword,
  useSignUpWithUsernamePassword,
} from '@convex-dev/auth/methods/username-password/react';
import { api } from '../../convex/_generated/api';
import { Loader2, LogIn, Mail, Lock, UserPlus, ShieldCheck } from 'lucide-react';

const PENDING_KEY = 'devpulse.pendingSignup';
const PENDING_USER_KEY = 'devpulse.pendingUsername';

const hasPendingSignup = (): boolean => localStorage.getItem(PENDING_KEY) === '1';
const getPendingUsername = (): string => localStorage.getItem(PENDING_USER_KEY) ?? '';
const clearPending = (): void => {
  localStorage.removeItem(PENDING_KEY);
  localStorage.removeItem(PENDING_USER_KEY);
};

const GoogleMark: React.FC = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.03 9.14 5.38 12 5.38z" />
    <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.68 2.85c2.15-1.99 3.74-4.92 3.74-8.67z" />
    <path fill="#FBBC05" d="M5.84 14.09A7.1 7.1 0 0 1 5.46 12c0-.73.13-1.43.38-2.09L2.18 7.07A11.97 11.97 0 0 0 1 12c0 1.94.46 3.77 1.18 5.07l3.66-2.98z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.68-2.85c-1.02.68-2.32 1.09-3.6 1.09-2.86 0-5.29-1.93-6.16-4.53l-3.66 2.98C3.99 20.53 7.7 23 12 23z" />
  </svg>
);

const Shell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="app-shell flex min-h-screen items-center justify-center px-4 font-sans text-slate-100">
    <div className="glass-panel w-full max-w-sm rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl shadow-black/40">
      <div className="mb-6 text-center">
        <h1 className="text-xl font-bold tracking-tight text-white">Welcome to devpulse</h1>
        <p className="mt-1 text-sm text-slate-400">Sign in to continue your learning.</p>
      </div>
      {children}
    </div>
  </div>
);

const FullScreenLoader: React.FC = () => (
  <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-400">
    <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" />
  </div>
);

const ErrorNote: React.FC<{ message: string | null }> = ({ message }) =>
  message ? (
    <p role="alert" className="rounded-md border border-rose-500/30 bg-rose-950/50 px-3 py-2 text-xs text-rose-200">
      {message}
    </p>
  ) : null;

/** Step 1: choose Sign up or Sign in. */
const ChooseStep: React.FC<{ onSignUp: () => void; onSignIn: () => void }> = ({ onSignUp, onSignIn }) => (
  <Shell>
    <div className="space-y-3">
      <button
        type="button"
        onClick={onSignUp}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-emerald-400"
      >
        <UserPlus className="h-4 w-4" aria-hidden="true" /> Sign up
      </button>
      <button
        type="button"
        onClick={onSignIn}
        className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-800/70 px-4 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-slate-600 hover:bg-slate-800"
      >
        <LogIn className="h-4 w-4" aria-hidden="true" /> Sign in
      </button>
    </div>
  </Shell>
);

/** Step 2 (signup): enter Gmail, then verify with Google. */
const SignUpStep: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { signIn: signInGoogle } = useSignInWithGoogle(api.auth);
  const [username, setUsername] = useState('');
  const [error, setError] = useState<string | null>(null);

  const verify = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    localStorage.setItem(PENDING_KEY, '1');
    localStorage.setItem(PENDING_USER_KEY, username.trim());
    void signInGoogle({ redirectTo: window.location.href });
  };

  return (
    <Shell>
      <form onSubmit={verify} className="space-y-3">
        <label className="block">
          <span className="mb-1 flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" /> Gmail address
          </span>
          <input
            type="text"
            autoComplete="username"
            required
            value={username}
            onChange={e => setUsername(e.target.value)}
            placeholder="you@gmail.com"
            className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-emerald-500"
          />
        </label>
        <ErrorNote message={error} />
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-emerald-400"
        >
          <GoogleMark /> Continue verification on Google
        </button>
      </form>
      <p className="mt-4 text-center text-xs text-slate-500">
        Already have an account?{' '}
        <button type="button" onClick={onBack} className="font-semibold text-emerald-400 hover:text-emerald-300">
          Sign in
        </button>
      </p>
    </Shell>
  );
};

/** Step 3 (after Google): set a password for future logins. */
const SetPasswordStep: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const { signUp, pending } = useSignUpWithUsernamePassword(api.auth);
  const username = getPendingUsername();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password !== confirm) {
      setError('Passwords do not match');
      return;
    }
    const result = await signUp({ username, password });
    if (result.status !== 'complete') {
      setError((result as { userError?: { error?: string } }).userError?.error ?? 'Could not set password');
      return;
    }
    clearPending();
    onDone();
  };

  return (
    <Shell>
      <div className="mb-4 flex items-center justify-center gap-2 text-xs font-medium text-emerald-400">
        <ShieldCheck className="h-4 w-4" aria-hidden="true" /> Google verified
      </div>
      <p className="mb-4 text-center text-xs text-slate-400">Set a password for <span className="font-semibold text-slate-200">{username}</span></p>
      <form onSubmit={submit} className="space-y-3">
        <label className="block">
          <span className="mb-1 flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" /> Password
          </span>
          <input
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-emerald-500"
          />
        </label>
        <label className="block">
          <span className="mb-1 flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" /> Confirm password
          </span>
          <input
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            value={confirm}
            onChange={e => setConfirm(e.target.value)}
            placeholder="••••••••"
            className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-emerald-500"
          />
        </label>
        <ErrorNote message={error} />
        <button
          type="submit"
          disabled={pending}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-emerald-400 disabled:opacity-60"
        >
          {pending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />} Set password &amp; continue
        </button>
      </form>
    </Shell>
  );
};

/** Sign in for existing users: id + password. */
const SignInStep: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { signIn, pending } = useSignInWithUsernamePassword(api.auth);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const result = await signIn({ username, password });
    if (result.status !== 'complete') {
      setError((result as { userError?: { error?: string } }).userError?.error ?? 'Invalid credentials');
    }
  };

  return (
    <Shell>
      <form onSubmit={submit} className="space-y-3">
        <label className="block">
          <span className="mb-1 flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" /> Gmail address
          </span>
          <input
            type="text"
            autoComplete="username"
            required
            value={username}
            onChange={e => setUsername(e.target.value)}
            placeholder="you@gmail.com"
            className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-emerald-500"
          />
        </label>
        <label className="block">
          <span className="mb-1 flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" /> Password
          </span>
          <input
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-emerald-500"
          />
        </label>
        <ErrorNote message={error} />
        <button
          type="submit"
          disabled={pending}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-emerald-400 disabled:opacity-60"
        >
          {pending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />} Sign in
        </button>
      </form>
      <p className="mt-4 text-center text-xs text-slate-500">
        New here?{' '}
        <button type="button" onClick={onBack} className="font-semibold text-emerald-400 hover:text-emerald-300">
          Create an account
        </button>
      </p>
    </Shell>
  );
};

/**
 * Gates the whole app behind authentication.
 * - Loading: spinner.
 * - Authenticated + pending signup: set-password step.
 * - Authenticated: the app.
 * - Otherwise: choose → sign up (Google) / sign in (id + password).
 */
export const AuthGate: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const [passwordSet, setPasswordSet] = useState(false);
  const [step, setStep] = useState<'choose' | 'signUp' | 'signIn'>(hasPendingSignup() ? 'signUp' : 'choose');

  if (isLoading) return <FullScreenLoader />;

  if (isAuthenticated) {
    if (!passwordSet && hasPendingSignup()) {
      return <SetPasswordStep onDone={() => setPasswordSet(true)} />;
    }
    return <>{children}</>;
  }

  if (step === 'signUp') return <SignUpStep onBack={() => setStep('signIn')} />;
  if (step === 'signIn') return <SignInStep onBack={() => setStep('signUp')} />;
  return <ChooseStep onSignUp={() => setStep('signUp')} onSignIn={() => setStep('signIn')} />;
};
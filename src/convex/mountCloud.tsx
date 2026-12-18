import React, { Component } from 'react';
import { createRoot } from 'react-dom/client';
import { ConvexProvider, ConvexReactClient } from 'convex/react';
import { ConvexAuthProvider } from '@convex-dev/auth/react';
import { oauth as oauthAmbientSignIn } from '@convex-dev/auth/methods/oauth/react';
import { api } from '../../convex/_generated/api';
import App from '../App';
import { ConvexDataProvider } from './ConvexDataProvider';
import { AuthGate } from '../components/AuthGate';

class CloudSyncErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    console.error('Convex cloud sync failed; continuing with browser-only storage.', error);
  }

  render(): React.ReactNode {
    return this.state.hasError
      ? <App cloudWarning="Cloud sync is unavailable. Your data is saved only in this browser." />
      : this.props.children;
  }
}

/**
 * Mounts the app with Convex Auth and per-user cloud sync. All app data is
 * scoped to the signed-in account server-side, so each user has their own
 * isolated progress across devices.
 */
export const mountCloud = (container: HTMLElement, convexUrl: string): void => {
  const client = new ConvexReactClient(convexUrl, { unsavedChangesWarning: false });
  createRoot(container).render(
    <ConvexProvider client={client}>
      <ConvexAuthProvider
        client={client}
        ambientSignIns={[oauthAmbientSignIn()]}
        api={{
          refreshSession: api.auth.refreshSession,
          signOut: api.auth.signOut,
          isAuthenticated: api.auth.isAuthenticated,
        }}
      >
        <CloudSyncErrorBoundary>
          <AuthGate>
            <ConvexDataProvider>
              <App />
            </ConvexDataProvider>
          </AuthGate>
        </CloudSyncErrorBoundary>
      </ConvexAuthProvider>
    </ConvexProvider>
  );
};

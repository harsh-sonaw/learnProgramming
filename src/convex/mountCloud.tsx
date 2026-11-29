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
 * Mounts the app with Convex data scoped to a persistent anonymous browser ID,
 * plus Convex Auth so Google sign-in issues a server-verified identity.
 */
export const mountCloud = (container: HTMLElement, convexUrl: string, browserSyncId: string): void => {
  const client = new ConvexReactClient(convexUrl);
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
            <ConvexDataProvider browserSyncId={browserSyncId}>
              <App />
            </ConvexDataProvider>
          </AuthGate>
        </CloudSyncErrorBoundary>
      </ConvexAuthProvider>
    </ConvexProvider>
  );
};

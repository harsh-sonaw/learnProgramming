import React, { Component } from 'react';
import { createRoot } from 'react-dom/client';
import { ConvexProvider, ConvexReactClient } from 'convex/react';
import App from '../App';
import { ConvexDataProvider } from './ConvexDataProvider';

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

/** Mounts the app with Convex data scoped to a persistent anonymous browser ID. */
export const mountCloud = (container: HTMLElement, convexUrl: string, browserSyncId: string): void => {
  createRoot(container).render(
    <ConvexProvider client={new ConvexReactClient(convexUrl)}>
      <CloudSyncErrorBoundary>
        <ConvexDataProvider browserSyncId={browserSyncId}>
          <App />
        </ConvexDataProvider>
      </CloudSyncErrorBoundary>
    </ConvexProvider>
  );
};

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useAction, useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { CloudData, CloudSync, CloudSyncContext, SandboxCode } from './cloud';
import type { UserProfile, ForumPost, LanguageId } from '../types';

/**
 * Neon-backed app-data sync. Convex remains the authentication provider.
 *
 * All records are scoped to the signed-in user inside the Convex actions, so
 * client-supplied user id or identity is passed to Neon.
 */
export const ConvexDataProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [data, setData] = useState<CloudData>();
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loadRevision, setLoadRevision] = useState(0);
  const identity = useQuery(api.auth.currentUser, {});
  const loadAction = useAction(api.neon.load);
  const initializeAction = useAction(api.neon.initialize);
  const saveProfileAction = useAction(api.neon.saveProfile);
  const saveForumPostsAction = useAction(api.neon.saveForumPosts);
  const saveSandboxCodeAction = useAction(api.neon.saveSandboxCode);
  const saveSandboxLanguageAction = useAction(api.neon.saveSandboxLanguage);

  const loadData = useCallback(async () => {
    if (!identity?._id) return undefined;
    setLoadError(null);
    try {
      const loaded = await loadAction({ userId: identity._id });
      setData(loaded);
      return loaded;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setData(undefined);
      setLoadError(message);
      throw error;
    }
  }, [loadAction, identity?._id]);

  useEffect(() => {
    if (identity === undefined) return;
    if (identity === null) {
      setData({
        profile: null,
        forumPosts: null,
        sandboxCode: null,
        sandboxLanguage: null,
      });
      return;
    }

    let active = true;
    setData(undefined);
    setLoadError(null);

    const performLoad = () => {
      void loadAction({ userId: identity._id }).then(
        loaded => {
          if (active) {
            setData(current => {
              if (JSON.stringify(current) !== JSON.stringify(loaded)) {
                return loaded;
              }
              return current;
            });
          }
        },
        error => {
          if (!active) return;
          const message = error instanceof Error ? error.message : String(error);
          console.error('Unable to load app data from Neon.', error);
          setLoadError(message);
        }
      );
    };

    performLoad();

    // Poll every 3 seconds for real-time multi-browser synchronization
    const interval = setInterval(performLoad, 3000);

    // Refresh instantly when window regains focus or becomes visible
    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        performLoad();
      }
    };
    window.addEventListener('focus', handleVisibilityOrFocus);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);

    return () => {
      active = false;
      clearInterval(interval);
      window.removeEventListener('focus', handleVisibilityOrFocus);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
    };
  }, [identity, loadAction, loadRevision]);

  const value = useMemo<CloudSync>(
    () => ({
      enabled: true,
      data,
      identity,
      loadError,
      reloadData: () => setLoadRevision(revision => revision + 1),
      initialize: async initialData => {
        await initializeAction({ userId: identity?._id, ...initialData });
        await loadData();
        return null;
      },
      saveProfile: (profile: UserProfile) =>
        saveProfileAction({ userId: identity?._id, value: profile }),
      saveForumPosts: (forumPosts: ForumPost[]) =>
        saveForumPostsAction({ userId: identity?._id, value: forumPosts }),
      saveSandboxCode: (sandboxCode: SandboxCode) =>
        saveSandboxCodeAction({ userId: identity?._id, value: sandboxCode }),
      saveSandboxLanguage: (sandboxLanguage: LanguageId) =>
        saveSandboxLanguageAction({ userId: identity?._id, value: sandboxLanguage }),
    }),
    [
      data,
      identity,
      loadError,
      initializeAction,
      loadData,
      saveProfileAction,
      saveForumPostsAction,
      saveSandboxCodeAction,
      saveSandboxLanguageAction,
    ]
  );

  return <CloudSyncContext.Provider value={value}>{children}</CloudSyncContext.Provider>;
};

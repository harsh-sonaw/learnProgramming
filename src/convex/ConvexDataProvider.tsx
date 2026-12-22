import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useAction, useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { CloudData, CloudSync, CloudSyncContext, SandboxCode } from './cloud';
import type { UserProfile, ForumPost, LanguageId } from '../types';

/**
 * Neon-backed app-data sync. Convex remains the authentication provider.
 *
 * All records are scoped to the signed-in user inside the Convex actions, so
 * no client-supplied user id is passed to Neon.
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
    setLoadError(null);
    try {
      const loaded = await loadAction({ userId: identity?._id });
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
    void loadAction({ userId: identity?._id }).then(
      loaded => {
        if (active) setData(loaded);
      },
      error => {
        if (!active) return;
        const message = error instanceof Error ? error.message : String(error);
        console.error('Unable to load app data from Neon.', error);
        setLoadError(message);
      }
    );

    return () => {
      active = false;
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

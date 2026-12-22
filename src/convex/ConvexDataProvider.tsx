import React, { useMemo } from 'react';
import { useMutation, useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { CloudData, CloudSync, CloudSyncContext, SandboxCode } from './cloud';
import type { UserProfile, ForumPost, LanguageId } from '../types';

/**
 * Convex-backed real-time app-data sync.
 *
 * Using Convex queries and mutations enables instantaneous real-time synchronization
 * across multiple browsers and devices for the logged-in user.
 */
export const ConvexDataProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const identity = useQuery(api.auth.currentUser, {});
  const cloudData = useQuery(api.app.load, identity ? {} : 'skip');
  const initializeMutation = useMutation(api.app.initialize);
  const saveProfileMutation = useMutation(api.app.saveProfile);
  const saveForumPostsMutation = useMutation(api.app.saveForumPosts);
  const saveSandboxCodeMutation = useMutation(api.app.saveSandboxCode);
  const saveSandboxLanguageMutation = useMutation(api.app.saveSandboxLanguage);

  const data = useMemo<CloudData | undefined>(() => {
    if (identity === undefined) return undefined;
    if (identity === null) {
      return {
        profile: null,
        forumPosts: null,
        sandboxCode: null,
        sandboxLanguage: null,
      };
    }
    if (cloudData === undefined) return undefined;
    return cloudData;
  }, [identity, cloudData]);

  const value = useMemo<CloudSync>(
    () => ({
      enabled: true,
      data,
      identity,
      loadError: null,
      reloadData: () => {},
      initialize: async initialData => {
        await initializeMutation(initialData);
        return null;
      },
      saveProfile: (profile: UserProfile) => saveProfileMutation({ value: profile }),
      saveForumPosts: (forumPosts: ForumPost[]) =>
        saveForumPostsMutation({ value: forumPosts }),
      saveSandboxCode: (sandboxCode: SandboxCode) =>
        saveSandboxCodeMutation({ value: sandboxCode }),
      saveSandboxLanguage: (sandboxLanguage: LanguageId) =>
        saveSandboxLanguageMutation({ value: sandboxLanguage }),
    }),
    [
      data,
      identity,
      initializeMutation,
      saveProfileMutation,
      saveForumPostsMutation,
      saveSandboxCodeMutation,
      saveSandboxLanguageMutation,
    ]
  );

  return <CloudSyncContext.Provider value={value}>{children}</CloudSyncContext.Provider>;
};

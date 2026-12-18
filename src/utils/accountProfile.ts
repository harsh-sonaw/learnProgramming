import type { UserProfile } from '../types';

export interface AccountIdentity {
  _id: string;
  name?: string;
  email?: string;
}

type ProfileIdentityFields = Pick<
  UserProfile,
  'id' | 'username' | 'displayName' | 'bio' | 'avatarSeed' | 'joinedDate'
>;

const LEGACY_PROFILE_DEFAULTS = {
  id: 'user-current',
  username: 'pritesh_codes',
  displayName: 'Pritesh',
  bio: 'Software Craftsman | Full-stack learner & competitive problem solver',
  avatarSeed: 'pritesh',
  joinedDate: 'October 2026',
} as const;

const DEFAULT_PROFILE_VALUES = {
  id: 'user-current',
  username: 'learner',
  displayName: 'Learner',
  bio: '',
  avatarSeed: 'learner',
  joinedDate: 'October 2026',
} as const;

export const personalizeDefaultProfile = (
  profile: ProfileIdentityFields,
  identity: AccountIdentity
): ProfileIdentityFields => {
  const identitySuffix = identity._id.slice(-6);
  const emailUsername = identity.email
    ?.split('@')[0]
    ?.toLowerCase()
    .replace(/[^a-z0-9_]/g, '_')
    .replace(/^_+|_+$/g, '');
  const defaults: ProfileIdentityFields = {
    id: identity._id,
    username: emailUsername || `user_${identitySuffix}`,
    displayName: identity.name?.trim() || identity.email?.split('@')[0] || 'Learner',
    bio: '',
    avatarSeed: identity.email || identity._id,
    joinedDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
  };
  const isDefault = (value: string, field: keyof ProfileIdentityFields) =>
    value === DEFAULT_PROFILE_VALUES[field] || value === LEGACY_PROFILE_DEFAULTS[field];

  return {
    id: isDefault(profile.id, 'id') ? defaults.id : profile.id,
    username: isDefault(profile.username, 'username') ? defaults.username : profile.username,
    displayName: isDefault(profile.displayName, 'displayName')
      ? defaults.displayName
      : profile.displayName,
    bio: isDefault(profile.bio, 'bio') ? defaults.bio : profile.bio,
    avatarSeed: isDefault(profile.avatarSeed, 'avatarSeed')
      ? defaults.avatarSeed
      : profile.avatarSeed,
    joinedDate: isDefault(profile.joinedDate, 'joinedDate')
      ? defaults.joinedDate
      : profile.joinedDate,
  };
};

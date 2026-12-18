import assert from 'node:assert/strict';
import test from 'node:test';
import { personalizeDefaultProfile } from './accountProfile';

test('personalizes legacy default profile fields from the signed-in account', () => {
  const profile = personalizeDefaultProfile(
    {
      id: 'user-current',
      username: 'pritesh_codes',
      displayName: 'Pritesh',
      bio: 'Software Craftsman | Full-stack learner & competitive problem solver',
      avatarSeed: 'pritesh',
      joinedDate: 'October 2026',
    },
    {
      _id: 'users:abc123',
      name: 'Alex Morgan',
      email: 'alex.morgan@example.com',
    }
  );

  assert.equal(profile.id, 'users:abc123');
  assert.equal(profile.username, 'alex_morgan');
  assert.equal(profile.displayName, 'Alex Morgan');
  assert.equal(profile.avatarSeed, 'alex.morgan@example.com');
  assert.notEqual(profile.joinedDate, 'October 2026');
});

test('preserves profile fields customized by the user', () => {
  const profile = personalizeDefaultProfile(
    {
      id: 'custom-user-id',
      username: 'my_handle',
      displayName: 'My Display Name',
      bio: 'My own bio',
      avatarSeed: 'my-avatar',
      joinedDate: 'January 2025',
    },
    {
      _id: 'users:abc123',
      name: 'Alex Morgan',
      email: 'alex.morgan@example.com',
    }
  );

  assert.deepEqual(profile, {
    id: 'custom-user-id',
    username: 'my_handle',
    displayName: 'My Display Name',
    bio: 'My own bio',
    avatarSeed: 'my-avatar',
    joinedDate: 'January 2025',
  });
});

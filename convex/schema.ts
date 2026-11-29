import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  users: defineTable({
    // Mirrors what Google Identity shares with the app.
    name: v.optional(v.string()),
    email: v.optional(v.string()),
    emailVerificationTime: v.optional(v.number()),
    image: v.optional(v.string()),
    isAnonymous: v.optional(v.boolean()),
    // Keep a per-user copy of the app data key so anonymous browser data can
    // later be claimed by a signed-in Google account if desired.
    browserSyncId: v.optional(v.string()),
  })
    .index('by_email', ['email'])
    .index('by_browser_sync_id', ['browserSyncId']),
  appData: defineTable({
    // Owner of this data: the signed-in user. All appData functions derive
    // this server-side from the authenticated session, so progress is
    // isolated per account.
    userId: v.optional(v.id('users')),
    // Legacy field from the pre-auth per-browser sync. Kept optional so old
    // rows remain schema-valid; new writes always set userId instead.
    browserSyncId: v.optional(v.string()),
    key: v.union(
      v.literal('profile'),
      v.literal('forumPosts'),
      v.literal('sandboxCode'),
      v.literal('sandboxLanguage')
    ),
    value: v.any(),
  })
    .index('by_key', ['key'])
    .index('by_user_key', ['userId', 'key']),
});

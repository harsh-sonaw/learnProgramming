import { mutation, query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";
import { v } from "convex/values";

const appDataValidator = v.object({
  profile: v.union(v.any(), v.null()),
  forumPosts: v.union(v.any(), v.null()),
  sandboxCode: v.union(v.any(), v.null()),
  sandboxLanguage: v.union(v.any(), v.null()),
});

/**
 * All app-data functions derive the owner from the authenticated session.
 * Nothing is keyed by a client-supplied id, so every signed-in user has
 * strictly isolated progress that no other account (or anonymous visitor)
 * can read or write.
 */

export const load = query({
  args: {},
  returns: appDataValidator,
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      return {
        profile: null,
        forumPosts: null,
        sandboxCode: null,
        sandboxLanguage: null,
      };
    }
    const records = await ctx.db
      .query("appData")
      .withIndex("by_user_key", (q) => q.eq("userId", userId))
      .collect();
    const values = Object.fromEntries(
      records.map((record) => [record.key, record.value]),
    );
    return {
      profile: values.profile ?? null,
      forumPosts: values.forumPosts ?? null,
      sandboxCode: values.sandboxCode ?? null,
      sandboxLanguage: values.sandboxLanguage ?? null,
    };
  },
});

export const initialize = mutation({
  args: {
    profile: v.any(),
    forumPosts: v.any(),
    sandboxCode: v.any(),
    sandboxLanguage: v.any(),
  },
  returns: v.null(),
  handler: async (ctx, initialData) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) return null;

    const unassigned = await ctx.db
      .query("appData")
      .filter((q) => q.eq(q.field("userId"), undefined))
      .collect();
    for (const record of unassigned) {
      await ctx.db.patch(record._id, { userId });
    }

    const existing = await ctx.db
      .query("appData")
      .withIndex("by_user_key", (q) => q.eq("userId", userId))
      .collect();
    const existingKeys = new Set(existing.map((record) => record.key));
    const defaults = [
      ["profile", initialData.profile],
      ["forumPosts", initialData.forumPosts],
      ["sandboxCode", initialData.sandboxCode],
      ["sandboxLanguage", initialData.sandboxLanguage],
    ] as const;

    for (const [key, value] of defaults) {
      if (!existingKeys.has(key)) {
        await ctx.db.insert("appData", { userId, key, value });
      }
    }

    return null;
  },
});

export const saveProfile = mutation({
  args: { value: v.any() },
  returns: v.null(),
  handler: async (ctx, { value }) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) return null;

    const unassigned = await ctx.db
      .query("appData")
      .filter((q) => q.eq(q.field("userId"), undefined))
      .collect();
    for (const record of unassigned) {
      await ctx.db.patch(record._id, { userId });
    }

    const existing = await ctx.db
      .query("appData")
      .withIndex("by_user_key", (q) =>
        q.eq("userId", userId).eq("key", "profile"),
      )
      .unique();

    if (existing) {
      await ctx.db.patch(existing._id, { value });
    } else {
      await ctx.db.insert("appData", { userId, key: "profile", value });
    }

    if (value && typeof value === "object") {
      const userDoc = await ctx.db.get("users", userId);
      if (userDoc) {
        const userPatch: Record<string, any> = {};
        if (value.displayName && userDoc.name !== value.displayName) {
          userPatch.name = value.displayName;
        }
        if (value.avatarUrl !== undefined && userDoc.image !== value.avatarUrl) {
          userPatch.image = value.avatarUrl;
        }
        if (Object.keys(userPatch).length > 0) {
          await ctx.db.patch("users", userId, userPatch);
        }
      }
    }

    return null;
  },
});

export const saveForumPosts = mutation({
  args: { value: v.any() },
  returns: v.null(),
  handler: async (ctx, { value }) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) return null;
    const existing = await ctx.db
      .query("appData")
      .withIndex("by_user_key", (q) =>
        q.eq("userId", userId).eq("key", "forumPosts"),
      )
      .unique();

    if (existing) {
      await ctx.db.patch(existing._id, { value });
    } else {
      await ctx.db.insert("appData", { userId, key: "forumPosts", value });
    }

    return null;
  },
});

export const saveSandboxCode = mutation({
  args: { value: v.any() },
  returns: v.null(),
  handler: async (ctx, { value }) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) return null;
    const existing = await ctx.db
      .query("appData")
      .withIndex("by_user_key", (q) =>
        q.eq("userId", userId).eq("key", "sandboxCode"),
      )
      .unique();

    if (existing) {
      await ctx.db.patch(existing._id, { value });
    } else {
      await ctx.db.insert("appData", { userId, key: "sandboxCode", value });
    }

    return null;
  },
});

export const saveSandboxLanguage = mutation({
  args: { value: v.any() },
  returns: v.null(),
  handler: async (ctx, { value }) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) return null;
    const existing = await ctx.db
      .query("appData")
      .withIndex("by_user_key", (q) =>
        q.eq("userId", userId).eq("key", "sandboxLanguage"),
      )
      .unique();

    if (existing) {
      await ctx.db.patch(existing._id, { value });
    } else {
      await ctx.db.insert("appData", { userId, key: "sandboxLanguage", value });
    }

    return null;
  },
});

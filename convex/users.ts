import { getAuthUserId } from "@convex-dev/auth/server";
import { v } from "convex/values";
import { internalMutation, query } from "./_generated/server";
import { vGoogleProfile } from "@convex-dev/auth/methods/google/server";

/**
 * Create the user row for a new Google account and return its id. Called
 * the first time the google method sees an account.
 */
export const createUser = internalMutation({
  args: {
    method: v.object({
      name: v.literal("google"),
      profile: vGoogleProfile,
    }),
  },
  returns: v.id("users"),
  handler: async (ctx, args) => {
    const email = args.method.profile.email;
    if (email) {
      const existing = await ctx.db
        .query("users")
        .withIndex("by_email", (q) => q.eq("email", email))
        .unique();
      if (existing) {
        const { name, picture, emailVerified } = args.method.profile;
        const patch: Record<string, any> = {};
        if (name !== undefined && existing.name !== name) patch.name = name;
        if (picture !== undefined && existing.image !== picture) patch.image = picture;
        if (emailVerified && !existing.emailVerificationTime) {
          patch.emailVerificationTime = Date.now();
        }
        if (Object.keys(patch).length > 0) {
          await ctx.db.patch(existing._id, patch);
        }
        return existing._id;
      }
    }

    return await ctx.db.insert("users", {
      name: args.method.profile.name,
      email: args.method.profile.email,
      emailVerificationTime: args.method.profile.emailVerified
        ? Date.now()
        : undefined,
      image: args.method.profile.picture,
    });
  },
});

/**
 * Create the user row for a new email-as-username + password account. The
 * username itself is owned by the username component, so the profile is empty;
 * the app only needs a users row to attach the session to.
 */
export const createUserPassword = internalMutation({
  args: {
    method: v.object({
      name: v.literal("usernamePassword"),
      profile: v.object({}),
    }),
  },
  returns: v.id("users"),
  handler: async (ctx) => {
    return await ctx.db.insert("users", {});
  },
});

/**
 * Runs on every sign-in, the first one included. Keeps the stored profile
 * fresh with what Google now reports (name/avatar can change over time).
 */
export const onSignIn = internalMutation({
  args: {
    method: v.object({
      name: v.literal("google"),
      profile: vGoogleProfile,
    }),
    userId: v.id("users"),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const { name, picture, email } = args.method.profile;
    const user = await ctx.db.get("users", args.userId);
    if (user === null) return null;
    const patch: Record<string, string | number | undefined> = {};
    if (name !== undefined && user.name !== name) patch.name = name;
    if (picture !== undefined && user.image !== picture) patch.image = picture;
    if (email !== undefined && user.email !== email) patch.email = email;
    if (Object.keys(patch).length > 0) {
      await ctx.db.patch("users", args.userId, patch);
    }
    return null;
  },
});

/**
 * Reads the signed-in user's identity for the UI. Returns null for
 * anonymous visitors.
 */
export const getCurrentUser = query({
  args: {},
  returns: v.union(
    v.object({
      name: v.optional(v.string()),
      email: v.optional(v.string()),
      image: v.optional(v.string()),
    }),
    v.null(),
  ),
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) return null;
    const user = await ctx.db.get("users", userId);
    if (user === null) return null;
    return { name: user.name, email: user.email, image: user.image };
  },
});

import { v } from "convex/values";
import { action, type ActionCtx } from "./_generated/server";
import { api, internal } from "./_generated/api";
import type { Id } from "./_generated/dataModel";
import { getNeonSql } from "./neonDb";

const appDataValidator = v.object({
  profile: v.union(v.any(), v.null()),
  forumPosts: v.union(v.any(), v.null()),
  sandboxCode: v.union(v.any(), v.null()),
  sandboxLanguage: v.union(v.any(), v.null()),
});

const emptyAppData = {
  profile: null,
  forumPosts: null,
  sandboxCode: null,
  sandboxLanguage: null,
};

const serializeValue = (value: unknown): string => {
  const serialized = JSON.stringify(value);
  if (serialized === undefined) {
    throw new Error("App data could not be serialized as JSON.");
  }
  return serialized;
};

const getCurrentUserId = async (
  ctx: ActionCtx,
  explicitUserId?: Id<"users">,
): Promise<Id<"users"> | null> => {
  if (explicitUserId) return explicitUserId;
  const user: {
    _id: Id<"users">;
    name?: string;
    email?: string;
    image?: string;
  } | null = await ctx.runQuery(api.auth.currentUser, {}).catch(() => null);
  return user?._id ?? null;
};

const saveValue = async (
  userId: string,
  key: "profile" | "forumPosts" | "sandboxCode" | "sandboxLanguage",
  value: unknown,
) => {
  const sql = getNeonSql();
  await sql`
    INSERT INTO app_data (user_id, data_key, value)
    VALUES (${userId}, ${key}, ${serializeValue(value)}::jsonb)
    ON CONFLICT (user_id, data_key)
    DO UPDATE SET value = EXCLUDED.value, updated_at = now()
  `;
};

export const load = action({
  args: { userId: v.optional(v.id("users")) },
  returns: appDataValidator,
  handler: async (ctx, { userId: explicitUserId }) => {
    const userId = await getCurrentUserId(ctx, explicitUserId);
    if (userId === null) return emptyAppData;

    const sql = getNeonSql();
    let rows = await sql`
      SELECT data_key, value
      FROM app_data
      WHERE user_id = ${userId}
    `;
    const existingKeys = new Set(rows.map((row) => String(row.data_key)));

    if (existingKeys.size < 4) {
      const legacyRecords = await ctx.runQuery(
        internal.migration.getUserLegacyData,
        { userId },
      );
      const missingRecords = legacyRecords.filter(
        (record) => !existingKeys.has(record.key),
      );
      if (missingRecords.length > 0) {
        await sql.transaction(
          missingRecords.map(
            (record) => sql`
              INSERT INTO app_data (user_id, data_key, value)
              VALUES (${userId}, ${record.key}, ${serializeValue(record.value)}::jsonb)
              ON CONFLICT (user_id, data_key) DO NOTHING
            `,
          ),
        );
        rows = await sql`
          SELECT data_key, value
          FROM app_data
          WHERE user_id = ${userId}
        `;
      }
    }

    const values = new Map(
      rows.map((row) => [String(row.data_key), row.value]),
    );
    return {
      profile: values.get("profile") ?? null,
      forumPosts: values.get("forumPosts") ?? null,
      sandboxCode: values.get("sandboxCode") ?? null,
      sandboxLanguage: values.get("sandboxLanguage") ?? null,
    };
  },
});

export const initialize = action({
  args: {
    userId: v.optional(v.id("users")),
    profile: v.any(),
    forumPosts: v.any(),
    sandboxCode: v.any(),
    sandboxLanguage: v.any(),
  },
  returns: v.null(),
  handler: async (ctx, { userId: explicitUserId, ...initialData }) => {
    const userId = await getCurrentUserId(ctx, explicitUserId);
    if (userId === null) return null;

    const sql = getNeonSql();
    await sql.transaction([
      sql`
        INSERT INTO app_data (user_id, data_key, value)
        VALUES (${userId}, 'profile', ${serializeValue(initialData.profile)}::jsonb)
        ON CONFLICT (user_id, data_key) DO NOTHING
      `,
      sql`
        INSERT INTO app_data (user_id, data_key, value)
        VALUES (${userId}, 'forumPosts', ${serializeValue(initialData.forumPosts)}::jsonb)
        ON CONFLICT (user_id, data_key) DO NOTHING
      `,
      sql`
        INSERT INTO app_data (user_id, data_key, value)
        VALUES (${userId}, 'sandboxCode', ${serializeValue(initialData.sandboxCode)}::jsonb)
        ON CONFLICT (user_id, data_key) DO NOTHING
      `,
      sql`
        INSERT INTO app_data (user_id, data_key, value)
        VALUES (${userId}, 'sandboxLanguage', ${serializeValue(initialData.sandboxLanguage)}::jsonb)
        ON CONFLICT (user_id, data_key) DO NOTHING
      `,
    ]);

    return null;
  },
});

export const saveProfile = action({
  args: { userId: v.optional(v.id("users")), value: v.any() },
  returns: v.null(),
  handler: async (ctx, { userId: explicitUserId, value }) => {
    const userId = await getCurrentUserId(ctx, explicitUserId);
    if (userId !== null) await saveValue(userId, "profile", value);
    return null;
  },
});

export const saveForumPosts = action({
  args: { userId: v.optional(v.id("users")), value: v.any() },
  returns: v.null(),
  handler: async (ctx, { userId: explicitUserId, value }) => {
    const userId = await getCurrentUserId(ctx, explicitUserId);
    if (userId !== null) await saveValue(userId, "forumPosts", value);
    return null;
  },
});

export const saveSandboxCode = action({
  args: { userId: v.optional(v.id("users")), value: v.any() },
  returns: v.null(),
  handler: async (ctx, { userId: explicitUserId, value }) => {
    const userId = await getCurrentUserId(ctx, explicitUserId);
    if (userId !== null) await saveValue(userId, "sandboxCode", value);
    return null;
  },
});

export const saveSandboxLanguage = action({
  args: { userId: v.optional(v.id("users")), value: v.any() },
  returns: v.null(),
  handler: async (ctx, { userId: explicitUserId, value }) => {
    const userId = await getCurrentUserId(ctx, explicitUserId);
    if (userId !== null) await saveValue(userId, "sandboxLanguage", value);
    return null;
  },
});

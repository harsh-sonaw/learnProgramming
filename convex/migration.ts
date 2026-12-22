import { internal } from "./_generated/api";
import { internalAction, internalQuery } from "./_generated/server";
import { paginationOptsValidator, paginationResultValidator } from "convex/server";
import { v } from "convex/values";
import schema from "./schema";
import { getNeonSql } from "./neonDb";
import type { Doc } from "./_generated/dataModel";

export const getLegacyPage = internalQuery({
  args: { paginationOpts: paginationOptsValidator },
  returns: paginationResultValidator(schema.doc("appData")),
  handler: async (ctx, { paginationOpts }) => {
    return await ctx.db
      .query("appData")
      .withIndex("by_key")
      .paginate(paginationOpts);
  },
});

export const getUserLegacyData = internalQuery({
  args: { userId: v.id("users") },
  returns: v.array(schema.doc("appData")),
  handler: async (ctx, { userId }) => {
    return await ctx.db
      .query("appData")
      .withIndex("by_user_key", (q) => q.eq("userId", userId))
      .order("desc")
      .take(20);
  },
});

export const copyAppDataToNeon = internalAction({
  args: {},
  returns: v.object({
    sourceRecords: v.number(),
    archivedRecords: v.number(),
    userOwnedRecords: v.number(),
  }),
  handler: async (ctx) => {
    const sql = getNeonSql();
    let sourceRecords = 0;
    let userOwnedRecords = 0;
    let cursor: string | null = null;
    let isDone = false;

    while (!isDone) {
      const page: {
        page: Doc<"appData">[];
        isDone: boolean;
        continueCursor: string;
      } = await ctx.runQuery(internal.migration.getLegacyPage, {
        paginationOpts: { numItems: 20, cursor },
      });

      if (page.page.length > 0) {
        await sql.transaction(
          page.page.map(
            (record) => sql`
              INSERT INTO convex_app_data_archive (
                convex_id, user_id, browser_sync_id, data_key, value, convex_creation_time
              )
              VALUES (
                ${record._id},
                ${record.userId ?? null},
                ${record.browserSyncId ?? null},
                ${record.key},
                ${JSON.stringify(record.value)}::jsonb,
                ${record._creationTime}
              )
              ON CONFLICT (convex_id)
              DO UPDATE SET
                user_id = EXCLUDED.user_id,
                browser_sync_id = EXCLUDED.browser_sync_id,
                data_key = EXCLUDED.data_key,
                value = EXCLUDED.value,
                convex_creation_time = EXCLUDED.convex_creation_time
            `,
          ),
        );

        const ownedQueries = page.page.flatMap((record) => {
          if (record.userId === undefined) return [];
          return [
            sql`
              INSERT INTO app_data (user_id, data_key, value, updated_at)
                VALUES (
                  ${record.userId},
                  ${record.key},
                ${JSON.stringify(record.value)}::jsonb,
                to_timestamp(${record._creationTime} / 1000.0)
                )
                ON CONFLICT (user_id, data_key)
                DO UPDATE SET value = EXCLUDED.value, updated_at = EXCLUDED.updated_at
                WHERE app_data.updated_at < EXCLUDED.updated_at
              `,
          ];
        });
        if (ownedQueries.length > 0) {
          await sql.transaction(ownedQueries);
          userOwnedRecords += ownedQueries.length;
        }
        sourceRecords += page.page.length;
      }

      cursor = page.continueCursor;
      isDone = page.isDone;
    }

    const counts = await sql`
      SELECT count(*)::int AS count
      FROM convex_app_data_archive
    `;
    const archivedRecords = Number(counts[0]?.count ?? 0);
    if (archivedRecords !== sourceRecords) {
      throw new Error(
        `Neon archive verification failed: read ${sourceRecords} Convex records but found ${archivedRecords} archived records.`,
      );
    }

    return { sourceRecords, archivedRecords, userOwnedRecords };
  },
});

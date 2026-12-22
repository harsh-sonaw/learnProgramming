import { neon } from "@neondatabase/serverless";
import { env } from "./_generated/server";

export const getNeonSql = () => {
  if (!env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured for this Convex deployment.");
  }
  return neon(env.DATABASE_URL);
};

import { defineApp } from "convex/server";
import { v } from "convex/values";
import auth from "@convex-dev/auth/convex.config.js";
import authGoogle from "@convex-dev/auth/components/google/convex.config.js";

const app = defineApp({
  env: {
    AUTH_GOOGLE_CLIENT_ID: v.string(),
    AUTH_GOOGLE_CLIENT_SECRET: v.string(),
    // Defaults in auth.ts.
    SITE_URL: v.optional(v.string()),
  },
});
app.use(auth);
// The `httpPrefix` controls where the component's `callback` route is mounted.
// Combined with CONVEX_SITE_URL it forms the redirect URI that must be
// registered in the Google Cloud console:
//   https://keen-tapir-681.convex.site/oauth/google/callback
app.use(authGoogle, {
  httpPrefix: "/oauth/google",
  env: {
    CLIENT_ID: app.env.AUTH_GOOGLE_CLIENT_ID,
    CLIENT_SECRET: app.env.AUTH_GOOGLE_CLIENT_SECRET,
  },
});

export default app;

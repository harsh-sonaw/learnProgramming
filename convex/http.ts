import { httpRouter } from "convex/server";

const http = httpRouter();

// The Google OAuth component mounts its own authorization-code callback at
// /oauth/google/callback via the httpPrefix in convex.config.ts; no manual
// HTTP routes are needed here.

export default http;

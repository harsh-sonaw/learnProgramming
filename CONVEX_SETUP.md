# Neon app-data setup

The app's profile/progress, forum posts, and playground data are stored in Neon
Postgres. Convex remains the authentication provider for Google and
username/password sign-in until authentication is migrated separately.

## Configure Neon

1. Add `DATABASE_URL` to `.env.local` using the connection string from Neon.
   Never expose it through a `VITE_` variable or commit it.
2. Create the tables in the Neon database:

   ```sh
   npm run db:migrate
   ```

3. Configure `DATABASE_URL` as a Convex deployment environment variable. Set it
   separately on each deployment that should use Neon. The value is a secret;
   do not put it in frontend build settings.
4. Deploy the Convex functions after setting the variable.

## Copy existing Convex app data

After the Neon schema and Convex environment variable are ready, run the
internal migration action against the intended deployment:

```sh
npx convex run migration:copyAppDataToNeon --prod
```

The migration is idempotent. It copies user-owned records to `app_data` and
preserves every original `appData` document in `convex_app_data_archive`,
including records without an owner. The original Convex `appData` table is
left intact as a rollback source.

The Neon-backed app loader also restores any missing records for a signed-in
user from Convex, which protects accounts not included in an earlier bulk
backfill. The client never supplies the owner ID; Convex Auth derives it from
the authenticated session.

## Production

Before deploying the frontend that uses Neon, ensure the production Convex
deployment has `DATABASE_URL`, the Neon schema migration has completed, and
the Convex-to-Neon copy has been verified. Convex still stores authentication
sessions and identity records; the app's learning and profile data is stored
in Neon.

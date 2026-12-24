# Testing

No test framework is configured. CI runs `pnpm check`.

To test auth, access or upload changes, run a production build against a throwaway database:

1. Start a disposable Postgres container on a spare localhost port.
2. Export `DATABASE_URL` for it, dummy values for `PAYLOAD_SECRET`, `PREVIEW_SECRET` and the `BUNNY_*` keys, and blank `SENTRY_DSN`, `NEXT_PUBLIC_SENTRY_DSN` and `SENTRY_AUTH_TOKEN`. Exported values override `.env`.
3. Set `VERCEL_ENV=preview`, which turns on secure cookies and the origin check.
4. Run `pnpm payload migrate`, `pnpm build`, then `pnpm start`.
5. Create the first user with a POST to `/api/users/first-register`.
6. Stop the server and remove the container.

# Environment

Env validation:
- Use `src/env.js` with T3 Env
- All env vars must be typed
- Runtime validation on app start

## Local development

- Use `.env.schema` for the variable list and the `Dev/balayoga` item in 1Password for stored development secrets.
- Keep the Docker Postgres `DATABASE_URL` and local settings in the ignored `.env`. Local file values take precedence over the vault.
- Add `OP_TOKEN=varlock(prompt)` to the ignored `.env.development.local` for first-time setup. Run `pnpm exec varlock load --agent` and enter the read-only service account token when prompted. macOS may ask for Touch ID.
- Use the package scripts for development, database tooling and local Payload commands so they receive the resolved environment.

## Hosted environments

Vercel builds and the manually dispatched GitHub migration workflow use their configured platform environment variables. Keep their commands independent of the local vault so they can run without an operator or a service account token.

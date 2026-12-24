# Database

- Payload owns the schema and migrations. Define fields in `src/payload/collections/`.
- Create migrations with `pnpm payload:migrate`.
- `src/server/db/schema.ts` holds legacy tables that no code queries. They stay registered in `src/payload.config.ts` so Payload does not generate a migration that drops them.

# Fincheck API

Back-end do Fincheck: controle de finanças com NestJS 10, Prisma 4 e PostgreSQL.

## Requirements

- Node.js 22 (see `engines.node` in `package.json` and the `.nvmrc` at the repo root)
- PostgreSQL running locally
- Yarn

## Environment variables

Copy `api/.env.example` to `api/.env` and fill in the values. All of them are required and validated at boot in `src/shared/config/env.ts`:

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection URL (used by Prisma) |
| `JWT_SECRET` | Secret used to sign JWTs (must not be `unsecure_jwt_secret`) |
| `FRONT_END_DEV_URL` | Dev front-end URL allowed by CORS (e.g. `http://localhost:5173`) |
| `FRONT_END_PROD_URL` | Production front-end URL allowed by CORS (must not be `unsecure_prod_url`) |

## Database

```bash
# development
npx prisma migrate dev

# production
npx prisma migrate deploy
```

## Running the app

```bash
# install dependencies
yarn

# development (watch mode)
yarn start:dev

# production
yarn build:render && yarn start:prod
```

The API listens on `PORT` (default `3333`). `build:render` runs `nest build && prisma migrate deploy`; it is the build step used by the Render start command (`yarn build:render && yarn start:prod`).

## Notes on the current code

- On signup, every user is seeded with 13 default categories (see `src/modules/auth/default-categories.ts`).
- Ownership checks for bank accounts, categories and transactions share one helper (`src/shared/ownership/validate-ownership.ts`).
- `src/main.ts` wires Prisma shutdown hooks, a global `ValidationPipe` with `whitelist: true, transform: true`, and exits with code 1 if bootstrap fails.
- There are no create/update category endpoints — only `GET /categories` — so the category DTOs were removed.

## Test

```bash
# unit tests
yarn test

# e2e tests
yarn test:e2e

# test coverage
yarn test:cov
```

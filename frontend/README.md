# Fincheck frontend

Front-end do Fincheck: controle de finanças com Vite 4, React 18 e TypeScript.

## Requirements

- Node.js 22 (see `engines.node` in `package.json` and the `.nvmrc` at the repo root)
- Yarn

## Environment variables

Copy `frontend/.env.example` to `frontend/.env` and fill in the value:

| Variable | Description |
| --- | --- |
| `VITE_API_URL` | Base URL of the API (locally, `http://localhost:3333`) |

## Running the app

```bash
# install dependencies
yarn

# development
yarn dev

# production build
yarn build

# preview the production build
yarn preview
```

`yarn dev` starts Vite on its default port (`5173`) and opens the browser automatically.

## Notes on the current code

- API requests go through `src/app/services/httpClient.ts`, which uses `VITE_API_URL` as base URL and sends the stored access token as `Authorization: Bearer`.
- The front-end is deployed on Vercel with Node.js 22 — check **Settings > Build and Deployment > Node.js Version > 22.x** in the Vercel project settings.

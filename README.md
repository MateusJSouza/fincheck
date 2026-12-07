<h1 align="center">
  <img alt="fincheck" title="fincheck" src="./.github/thumbnail.png">
</h1>

---

O **Fincheck** é uma aplicação voltada para o controle de finanças. Nele você pode gerenciar os seus gastos através do controle de suas contas bancárias, categorias de gastos e transações.

## Stack utilizada

**Back-end (`api/`):**
- Node.js 22
- NestJS 10
- Prisma 4 (PostgreSQL)
- TypeScript
- BCryptjs
- Docker (para o PostgreSQL local)

**Front-end (`frontend/`):**
- Vite 4
- React 18
- TypeScript
- TailwindCSS
- React Hook Form (com Zod)
- React Query
- Radix UI (componentes e ícones)
- React Hot Toast
- Swiper

> Em ambos foram utilizados EditorConfig e ESLint para o desenvolvimento.

## Pré-requisitos

- Node.js v22
- Yarn (o projeto foi desenvolvido com Yarn)
- PostgreSQL rodando localmente (via Docker, com a imagem `postgres`, ou instalado na máquina)

## Instalação

Clone o repositório e instale as dependências de cada parte separadamente:

```bash
git clone https://github.com/MateusJSouza/fincheck.git
cd fincheck

cd api && yarn
cd ../frontend && yarn
```

## Variáveis de ambiente

### API (`api/.env`)

Copie o arquivo de exemplo e preencha com os seus valores:

```bash
cd api && cp .env.example .env
```

| Variável | Obrigatória | Descrição |
| --- | --- | --- |
| `DATABASE_URL` | Sim | URL de conexão com o PostgreSQL (usada pelo Prisma) |
| `JWT_SECRET` | Sim | Segredo usado para assinar o JWT (não pode ser `unsecure_jwt_secret`) |
| `FRONT_END_DEV_URL` | Sim | URL do front-end em desenvolvimento, liberada no CORS (ex.: `http://localhost:5173`) |
| `FRONT_END_PROD_URL` | Sim | URL do front-end em produção, liberada no CORS (não pode ser `unsecure_prod_url`) |

Sem essas variáveis a API nem sobe: o `env.ts` valida todas na inicialização e lança um erro se alguma estiver faltando ou inválida.

### Front-end (`frontend/.env`)

```bash
cd frontend && cp .env.example .env
```

| Variável | Obrigatória | Descrição |
| --- | --- | --- |
| `VITE_API_URL` | Sim | URL base da API (localmente, `http://localhost:3333`) |

## Banco de dados

Com o PostgreSQL rodando e o `.env` da API preenchido, aplique as migrations:

```bash
cd api
npx prisma migrate dev
```

Em produção, use `npx prisma migrate deploy` (é o que o script `build:render` já faz — veja [Deploy](#deploy)).

## Rodando o projeto localmente

**API** (em `api/`):

```bash
yarn start:dev
```

A API sobe na porta da variável `PORT`, ou na porta `3333` por padrão.

**Front-end** (em `frontend/`):

```bash
yarn dev
```

O Vite sobe na porta padrão dele (`5173`), com o navegador abrindo automaticamente.

> Não edite o `main.ts` para trocar a porta ou o CORS: a porta vem da variável `PORT` e as origens liberadas vêm de `FRONT_END_DEV_URL` e `FRONT_END_PROD_URL`.

## Categorias padrão

Ao criar uma conta (`signup`), o usuário já nasce com **13 categorias padrão** (3 de receita e 10 de despesa), definidas em `api/src/modules/auth/default-categories.ts`:

- **Receita:** Salário, Freelance, Outro
- **Despesa:** Casa, Alimentação, Educação, Lazer, Mercado, Roupas, Transporte, Viagem, Outro

Não é preciso criar categorias manualmente para começar a usar.

## Testando a API com o Insomnia

Por padrão, o banco de dados vem sem usuários. Para facilitar, há uma _collection_ do Insomnia com o gerenciamento completo da aplicação (criar, listar e deletar usuários, contas bancárias, categorias e transações):

[Clique aqui para fazer o download](https://github.com/MateusJSouza/fincheck/blob/master/Insomnia_fincheck_collection.zip)

> Exemplo: dentro do Insomnia, basta importar a _collection_ do Fincheck e começar a usar.

A autenticação usa token JWT. As variáveis de ambiente foram exportadas junto com a _collection_: basta fazer o _signup_ de uma nova conta, copiar o token gerado para a variável de ambiente, como *accessTokens.User1*, e no Insomnia, na aba de _Auth_, selecionar _Bearer_ e apertar _Ctrl + Space_ para selecionar o *User1*. Por padrão, todos os tokens têm **validade de 7 dias**.

## Deploy

**API (Render):** o comando de inicialização no Render é `yarn build:render && yarn start:prod`. O script `build:render` (`nest build && prisma migrate deploy`, em `api/package.json`) compila a API e aplica as migrations antes de subir.

**Front-end (Vercel):** o projeto usa Node.js 22 (`engines.node: "22.x"` no `frontend/package.json`). Confira também a versão do Node no painel do projeto em **Settings > Build and Deployment > Node.js Version > 22.x** — o Node 18 foi descontinuado no Vercel.

## Contatos

<div align="center">
  <p align="center">Made with 💜 by Mateus Jesus</p>
  <div align="center">
    <a href="https://www.linkedin.com/in/mateus-jesus/" target="_blank"><img src="https://img.shields.io/badge/-LinkedIn-%230077B5?style=for-the-badge&logo=linkedin&logoColor=white" target="_blank"></a>
  </div>
</div>

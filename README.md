# Library API

A NestJS + TypeScript REST API for a library, using **Prisma 7** with a **MySQL** driver adapter and **auto-generated Swagger** docs.

## Stack

- **NestJS 11** — API framework (TypeScript-first)
- **Prisma 7** — ORM, via the `@prisma/adapter-mariadb` driver adapter (required in v7)
- **MySQL** — database
- **@nestjs/swagger** — OpenAPI docs auto-generated from controllers/DTOs
- **ESLint (flat config) + Prettier** — lint + format, surfaced inline in VSCode
- **pnpm** — package manager

## Models

`Book` → `books`, `BookCategory` → `book_category`, `Student` → `students`, `Librarian` → `librarian`
(Model names are PascalCase per Prisma convention; `@@map` points each at the table name above.)

## Getting started

1. **Configure the database** — copy `.env.example` to `.env` and set `DATABASE_URL`:

   ```
   DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/library"
   ```

2. **Generate the Prisma client** (also runs automatically on `pnpm install`):

   ```bash
   pnpm prisma:generate
   ```

3. **Create the database schema** (needs a running MySQL):

   ```bash
   pnpm prisma:migrate          # creates tables from prisma/schema.prisma
   ```

4. **Run the API:**

   ```bash
   pnpm start:dev               # watch mode
   ```

- API root: <http://localhost:3000>
- Swagger UI: <http://localhost:3000/docs>

## Useful scripts

| Script | Description |
| --- | --- |
| `pnpm start:dev` | Run in watch mode |
| `pnpm build` | Compile to `dist/` |
| `pnpm lint` | ESLint + Prettier (auto-fix) |
| `pnpm format` | Prettier only |
| `pnpm prisma:generate` | Regenerate the Prisma client |
| `pnpm prisma:migrate` | Create/apply a migration |
| `pnpm prisma:studio` | Open Prisma Studio (DB GUI) |

## Project layout

```
prisma/schema.prisma     # data models
prisma.config.ts         # Prisma CLI config (connection URL for migrations)
generated/prisma         # generated client (gitignored)
src/
  main.ts                # bootstrap: Swagger + global ValidationPipe
  app.module.ts          # root module (Config + Prisma + feature modules)
  prisma/                # PrismaService + global PrismaModule
  books/                 # example CRUD resource (template for the others)
```

The `books/` module is a complete reference implementation (controller + service + DTOs).
The other models (`book_category`, `students`, `librarian`) follow the same pattern —
generate one with `pnpm exec nest g resource <name>`.

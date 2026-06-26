import 'dotenv/config';
import { defineConfig, env } from 'prisma/config';

export default defineConfig({
  // Multi-file schema: base block in src/prisma, models beside their modules.
  schema: 'src',
  migrations: {
    path: 'prisma/migrations',
    seed: 'tsx prisma/seed.ts',
  },
  // Connection string used by the Prisma CLI for migrations.
  // The application itself connects via the MariaDB driver adapter
  // (see src/prisma/prisma.service.ts).
  datasource: {
    url: env('DATABASE_URL'),
  },
});

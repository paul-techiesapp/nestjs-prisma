import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../../generated/prisma/client';

/**
 * Translate a `mysql://user:pass@host:port/db` URL into the config object the
 * MariaDB driver expects. We parse it ourselves because the driver does not
 * understand the `mysql://` scheme that Prisma uses.
 */
function buildAdapter(): PrismaMariaDb {
  const url = new URL(process.env.DATABASE_URL as string);
  return new PrismaMariaDb({
    host: url.hostname,
    port: url.port ? Number(url.port) : 3306,
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: decodeURIComponent(url.pathname.replace(/^\//, '')),
  });
}

/**
 * Wraps the generated Prisma Client so it can be injected anywhere via Nest's
 * dependency injection. Prisma 7 requires a driver adapter for the connection.
 */
@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    super({ adapter: buildAdapter() });
  }

  async onModuleInit(): Promise<void> {
    await this.$connect();
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }
}

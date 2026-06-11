import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { env } from '../config/env.js';

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function getConnectionString(): string {
  const url = env.databaseUrl;
  
  const [base = '', query = ''] = url.split('?');
  const params = new URLSearchParams(query);
  if (!params.has('pgbouncer')) params.set('pgbouncer', 'true');
  if (!params.has('connection_limit')) params.set('connection_limit', '1');
  return `${base}?${params.toString()}`;
}

function createClient(): PrismaClient {
  const adapter = new PrismaPg({ connectionString: getConnectionString() });
  return new PrismaClient({ adapter });
}

export const prisma: PrismaClient =
  globalForPrisma.prisma ?? createClient();

if (env.nodeEnv !== 'production') {
  globalForPrisma.prisma = prisma;
}
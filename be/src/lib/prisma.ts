import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function getConnectionString(): string {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('Missing DATABASE_URL in be/.env');
  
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

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
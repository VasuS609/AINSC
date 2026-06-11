import { defineConfig } from 'prisma/config';
import { env } from './src/config/env.js';

export default defineConfig({
  schema: 'src/lib/prisma/schema.prisma',
  migrations: {
    path: 'src/lib/prisma/migrations',
  },
  datasource: {
    url: env.directUrl || env.databaseUrl,
  },
});
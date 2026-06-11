import 'dotenv/config';
import { defineConfig } from 'prisma/config';

const datasourceUrl =
  process.env.DIRECT_URL ||
  process.env.DATABASE_URL ||
  'postgresql://localhost:5432/postgres';

export default defineConfig({
  schema: 'src/lib/prisma/schema.prisma',
  migrations: {
    path: 'src/lib/prisma/migrations',
  },
  datasource: {
    url: datasourceUrl,
  },
});
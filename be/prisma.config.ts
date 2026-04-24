import 'dotenv/config'

import { defineConfig } from 'prisma/config'

const prismaDatasourceUrl =
  process.env.DIRECT_URL ||
  process.env.DATABASE_URL ||
  // Build environments (like Docker image build) often do not provide DB vars yet.
  // Prisma generate only needs a syntactically valid URL at this stage.
  'postgresql://postgres:postgres@localhost:5432/postgres'

export default defineConfig({
  schema: 'src/lib/prisma/schema.prisma',
  migrations: {
    path: 'src/lib/prisma/migrations',
  },
  datasource: {
    url: prismaDatasourceUrl, // Prefer DIRECT_URL, then DATABASE_URL
  },
})

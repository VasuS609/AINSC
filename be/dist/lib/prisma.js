import 'dotenv/config';
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
const datasourceUrl = process.env.DATABASE_URL ?? "postgresql://postgres:postgres@localhost:5432/postgres";
const pool = new Pool({ connectionString: datasourceUrl });
const adapter = new PrismaPg(pool);
export const prisma = new PrismaClient({
    adapter,
});
//# sourceMappingURL=prisma.js.map
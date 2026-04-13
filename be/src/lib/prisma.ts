import { PrismaClient } from "@prisma/client";

const datasourceUrl =
	process.env.DATABASE_URL ?? "postgresql://postgres:postgres@localhost:5432/postgres";

export const prisma = new PrismaClient({
	datasourceUrl,
});
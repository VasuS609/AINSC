const required = [
    "DATABASE_URL",
    "DIRECT_URL",
    "DOMAIN"
];
for (const key of required) {
    if (!process.env[key]) {
        throw new Error(`Missing required environment variable: ${key}`);
    }
}
export const env = {
    port: Number(process.env.PORT ?? 3000),
    domain: process.env.DOMAIN,
    nodeEnv: process.env.NODE_ENV ?? "development",
    databaseUrl: process.env.DATABASE_URL,
};
//# sourceMappingURL=env.js.map
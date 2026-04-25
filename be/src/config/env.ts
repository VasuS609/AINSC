const required = [
  'DATABASE_URL',
] as const;

for(const key of required){
  if(!process.env[key]){
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function wildcardToRegex(pattern: string): RegExp {
  const escaped = escapeRegex(pattern).replace(/\\\*/g, '.*');
  return new RegExp(`^${escaped}$`, 'i');
}

const frontendOrigins = (process.env.FRONTEND_ORIGINS ?? process.env.DOMAIN ?? 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const frontendOriginPatterns = frontendOrigins.map(wildcardToRegex);

export const env = {
  port: Number(process.env.PORT ?? 3000),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  databaseUrl: process.env.DATABASE_URL!,
  directUrl: process.env.DIRECT_URL ?? process.env.DATABASE_URL!,
  frontendOrigins,
  frontendOriginPatterns,
} as const;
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

function normalizeOrigin(value: string): string {
  return value.trim().replace(/\/+$/, '');
}

function wildcardToRegex(pattern: string): RegExp {
  const normalizedPattern = normalizeOrigin(pattern);
  const escaped = escapeRegex(normalizedPattern).replace(/\\\*/g, '.*');
  return new RegExp(`^${escaped}$`, 'i');
}

const defaultFrontendOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  'http://127.0.0.1:4173',
  'https://*.vercel.app',
];

const configuredOrigins = (process.env.FRONTEND_ORIGINS ?? '')
  .split(',')
  .map(normalizeOrigin)
  .filter(Boolean);

const legacyDomainOrigin = process.env.DOMAIN ? normalizeOrigin(process.env.DOMAIN) : '';

const frontendOrigins = Array.from(
  new Set([
    ...defaultFrontendOrigins,
    ...(legacyDomainOrigin ? [legacyDomainOrigin] : []),
    ...configuredOrigins,
  ])
);

const frontendOriginPatterns = frontendOrigins.map(wildcardToRegex);

export const env = {
  port: Number(process.env.PORT ?? 3000),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  databaseUrl: process.env.DATABASE_URL!,
  directUrl: process.env.DIRECT_URL ?? process.env.DATABASE_URL!,
  frontendOrigins,
  frontendOriginPatterns,
} as const;
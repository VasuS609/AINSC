import { config as loadEnv } from 'dotenv';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const currentDir = dirname(fileURLToPath(import.meta.url));
const rootEnvPath = resolve(currentDir, '../../../.env');
const packageEnvPath = resolve(currentDir, '../../.env');

loadEnv({ path: rootEnvPath });
loadEnv({ path: packageEnvPath, override: true });

const required = ['DATABASE_URL'] as const;

for (const key of required) {
  if (!process.env[key]) {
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

const frontendOrigins = Array.from(
  new Set([
    ...defaultFrontendOrigins,
    ...configuredOrigins,
  ])
);

const frontendOriginPatterns = frontendOrigins.map(wildcardToRegex);

function matchesFrontendOrigin(origin: string): boolean {
  return frontendOriginPatterns.some((pattern) => pattern.test(origin));
}

function resolveCorsOrigin(requestOrigin?: string): string {
  const normalizedRequestOrigin = requestOrigin ? normalizeOrigin(requestOrigin) : '';

  if (normalizedRequestOrigin && matchesFrontendOrigin(normalizedRequestOrigin)) {
    return normalizedRequestOrigin;
  }

  return '*';
}

export const env = {
  port: Number(process.env.PORT ?? 3000),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  databaseUrl: process.env.DATABASE_URL!,
  directUrl: process.env.DIRECT_URL ?? process.env.DATABASE_URL!,
  supabaseUrl: process.env.SUPABASE_URL!,
  supabaseAnonKey: process.env.SUPABASE_ANON_KEY,
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY!,
  frontendOrigins,
  frontendOriginPatterns,
  resolveCorsOrigin,
} as const;
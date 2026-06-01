/**
 * Infrastructure-only configuration.
 * Environment variables are read here and nowhere else.
 */
export const env = {
  databaseUrl: process.env.DATABASE_URL ?? "",
  nodeEnv: process.env.NODE_ENV ?? "development",
} as const;

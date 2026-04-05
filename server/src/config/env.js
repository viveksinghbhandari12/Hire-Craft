import dotenv from 'dotenv';

dotenv.config();

/**
 * JWT must be set in production. In development, a loud default avoids
 * "user saved but signup/login shows error" when .env is missing.
 */
export function getJwtSecret() {
  const s = process.env.JWT_SECRET?.trim();
  if (s) return s;
  if (process.env.NODE_ENV === 'production') {
    throw new Error('JWT_SECRET is required in production');
  }
  console.warn(
    '[ai-resume] JWT_SECRET is not set — using a development-only default. Add JWT_SECRET to server/.env to match a real deployment.'
  );
  return 'dev-insecure-jwt-secret-change-me';
}

import dotenv from 'dotenv';

dotenv.config();

interface JwtConfig {
  secret: string;
  accessExpiresIn: string | number;
  refreshExpiresIn: string | number;
}

export const jwtConfig: JwtConfig = {
  secret: process.env.JWT_SECRET || 'your_default_secret_here',
  accessExpiresIn: process.env.JWT_ACCESS_EXPIRES || '15m',
  refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES || '7d',
};

if (!process.env.JWT_SECRET) {
  console.warn('JWT_SECRET is not set in environment variables. Using default secret.');
}
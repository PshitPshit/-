// backend/src/middleware/authMiddleware.ts
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { jwtConfig } from '../config/auth';
import { UserModel } from '../models/User';

export interface AuthenticatedRequest extends Request {
  user?: {
    userId: number;
    email: string;
    role: string;
  };
}

export const authenticateToken = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      const refreshToken = req.cookies.refreshToken;
      if (refreshToken) {
        jwt.verify(refreshToken, jwtConfig.secret, async (err: any, decoded: any) => {
          if (err) {
            res.status(403).json({ message: 'Invalid or expired refresh token' });
            return;
          }

          const user = await UserModel.findById(decoded.userId);
          if (!user) {
            res.status(403).json({ message: 'User not found' });
            return;
          }

          // @ts-ignore - Обход ошибки типизации jwt.sign
          const newAccessToken = jwt.sign(
            { userId: user.id, email: user.email, role: user.role },
            jwtConfig.secret,
            { expiresIn: jwtConfig.accessExpiresIn }
          );

          req.user = { userId: user.id, email: user.email, role: user.role };
          res.set('Authorization', `Bearer ${newAccessToken}`);
          next();
        });
        return;
      }

      res.status(401).json({ message: 'Access token required' });
      return;
    }

    jwt.verify(token, jwtConfig.secret, async (err: any, decoded: any) => {
      if (err) {
        res.status(403).json({ message: 'Invalid or expired access token' });
        return;
      }

      const user = await UserModel.findById(decoded.userId);
      if (!user) {
        res.status(403).json({ message: 'User not found' });
        return;
      }

      req.user = { userId: user.id, email: user.email, role: user.role };
      next();
    });
  } catch (error: any) { // Явно указываем тип ошибки
    console.error('Authentication error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
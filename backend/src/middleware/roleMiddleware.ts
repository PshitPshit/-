import { Request, Response, NextFunction } from 'express';
import { AuthenticatedRequest } from './authMiddleware';

export const authorizeRoles = (roles: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ message: 'Authentication required' });
      return;
    }

    if (!roles.includes(req.user.role)) {
      res.status(403).json({ message: 'Insufficient permissions' });
      return;
    }

    next();
  };
};

export const authorizeSelfOrAdmin = (userIdField: string) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ message: 'Authentication required' });
      return;
    }

    // Admins can access anything
    if (req.user.role === 'admin') {
      next();
      return;
    }

    // For other users, check if they're accessing their own data
    const targetUserId = req.params[userIdField] || (req.body as any)[userIdField];
    if (req.user.userId === parseInt(targetUserId)) {
      next();
      return;
    }

    res.status(403).json({ message: 'Access denied: insufficient permissions' });
  };
};
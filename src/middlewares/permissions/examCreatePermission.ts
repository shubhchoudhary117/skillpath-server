import { Request, Response, NextFunction } from 'express';
import { AuthRequest } from '../auth.middleware';
import { UserRole } from '@src/core/Roles';

export const examCreatePermission = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const user = req.user;

  if (!user) {
    return res.status(401).json({
      message: 'Unauthorized',
    });
  }

  if (
    user.role !== UserRole.ADMIN &&
    user.role !== UserRole.SUPER_ADMIN
  ) {
    return res.status(403).json({
      message: 'You are not allowed to create exams',
    });
  }

  next();
};

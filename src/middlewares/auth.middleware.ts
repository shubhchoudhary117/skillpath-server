// src/middlewares/auth.middleware.ts
import ENV from '@src/common/constants/ENV';
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthRequest extends Request {
    user?: {
        id: string;
        mobile: string;
        role:string;
    };
}

export const authMiddleware = (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        console.log(token)
        if (!token) {
            return res.status(401).json({ message: 'Token missing' });
        }

        const decoded = jwt.verify(token, ENV.JWT_ACCESS_SECRET) as any;
        req.user = decoded;

        next();
    } catch (err) {
        console.log(err)
        return res.status(401).json({ message: 'Invalid token' });
    }
};

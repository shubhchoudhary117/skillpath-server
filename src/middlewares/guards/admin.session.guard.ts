import { RedisKeys } from "@src/common/redis/redis.keys";
import { RedisService } from "@src/common/redis/redis.service";
import { Request, Response, NextFunction } from "express";

export interface AdminRequest extends Request {
  user?: { id: string; iat: number; role: string };
}

export const adminSessionGuard = async (req: AdminRequest, res: Response, next: NextFunction) => {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });

  const adminId = req.user.id;
  const tokenIat = req.user.iat * 1000;

  const cachedLogout = await RedisService.get(RedisKeys.adminLogout(adminId));
  const globalLogout = await RedisService.get(RedisKeys.adminLogout());

  if ((cachedLogout && tokenIat < Number(cachedLogout)) ||
      (globalLogout && tokenIat < Number(globalLogout))) {
    return res.status(401).json({ message: "Session expired" });
  }

  // Optional: check role
  if (!["super_admin", "admin", "sub_admin"].includes(req.user.role)) {
    return res.status(403).json({ message: "Forbidden" });
  }

  next();
};

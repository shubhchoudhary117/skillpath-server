import { RedisKeys } from "@src/common/redis/redis.keys";
import { RedisService } from "@src/common/redis/redis.service";
import { Request, Response, NextFunction } from "express";

export interface ClientRequest extends Request {
  user?: { id: string; iat: number };
}

export const clientSessionGuard = async (req: ClientRequest, res: Response, next: NextFunction) => {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });

  const userId = req.user.id;
  const tokenIat = req.user.iat * 1000;

  const cachedLogout = await RedisService.get(RedisKeys.clientLogout(userId));
  const globalLogout = await RedisService.get(RedisKeys.clientLogout());

  if ((cachedLogout && tokenIat < Number(cachedLogout)) ||
      (globalLogout && tokenIat < Number(globalLogout))) {
    return res.status(401).json({ message: "Session expired" });
  }

  next();
};

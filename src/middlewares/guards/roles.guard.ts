import { RedisKeys } from "@src/common/redis/redis.keys";
import { RedisService } from "@src/common/redis/redis.service";
import { AppDataSource } from "@src/configuration/database";
import { AdminRepository } from "@src/modules/admin/repositories/admin.repository";
import { Request, Response, NextFunction } from "express";

export const roleGuard =
    (allowedRoles: string[]) =>
        async (req: any, res: Response, next: NextFunction) => {
            const adminRepo = new AdminRepository(AppDataSource);
            const adminId = req.user.id;
          
            const cacheKey = RedisKeys.roleGuard(adminId);
            let session = await RedisService.get(cacheKey);

            if (!session) {
                const admin = await adminRepo.findOne({ where: { id: adminId } });
                if (!admin) {
                    return res.status(401).json({ message: "Invalid admin" });
                }
                session = JSON.stringify({
                    role: admin.role,
                    forceLogoutAt: admin.forceLogoutAt?.getTime() || 0,
                });

                await RedisService.set(cacheKey, session, 3600);
            }

            const parsed = JSON.parse(session);

            // check role for give permission 
            if (!allowedRoles.includes(parsed.role)) {
                return res.status(403).json({ message: "Forbidden" });
            }

            next();
        };

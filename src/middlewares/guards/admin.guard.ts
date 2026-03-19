// user.guard.ts
import { RedisService } from "@src/common/redis/redis.service";
import { Response, NextFunction } from "express";
import { AuthRequest } from "../auth.middleware";
import { RedisKeys } from "@src/common/redis/redis.keys";
import HTTP_STATUS_CODES from "@src/common/constants/HTTP_STATUS_CODES";
import { User_Status_Enums } from "@src/modules/user/enums/user.enums";
import adminService from "@src/modules/admin/services/admin.service";
import { AdminStatus } from "@src/modules/admin/admin.enums";
import { Admin } from "@src/modules/admin/entities/admin.entity";
import { HttpStatusCode } from "axios";

export const adminGuard = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        const adminId = req.user?.id;
        // token missing or invalid
        if (!adminId) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        const key = RedisKeys.adminGuardKey(adminId);
        let admin: Admin;
        const cachedAdmin = await RedisService.get(key);

        // if user is exist in user then check is blocked or not
        if (cachedAdmin) {
            admin = JSON.parse(cachedAdmin) as Admin;
            if (admin.status == AdminStatus.BLOCKED) {
                return res.status(HTTP_STATUS_CODES.Unauthorized).json({ msg: "UNAUTHORIZE" })
            }
            if (admin.status == AdminStatus.SUSPENDED) {
                return res.status(HTTP_STATUS_CODES.Unauthorized).json({ msg: "SUSPENDED" })
            }
            return next();
        }


        // if user not in redis then check it in db
        const dbUser = await adminService.getAdminById(adminId);
        if (!dbUser || dbUser.status === AdminStatus.BLOCKED) {
            return res.status(HTTP_STATUS_CODES.Unauthorized).json({ message: "Unauthorized" });
        }
        if (!dbUser || dbUser.status === AdminStatus.SUSPENDED) {
            return res.status(HttpStatusCode.Unauthorized).json({ message: "SUSPENDED" });
        }
        await RedisService.set(key, JSON.stringify(dbUser), 3600);
        admin = dbUser;
        next();
    } catch (error) {
        console.error("UserGuard Error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

// user.guard.ts
import { RedisService } from "@src/common/redis/redis.service";
import userService from "@src/modules/user/services/user.service";
import { Response, NextFunction } from "express";
import { AuthRequest } from "../auth.middleware";
import { RedisKeys } from "@src/common/redis/redis.keys";
import User from "@src/modules/user/entities/user.entity";
import HTTP_STATUS_CODES from "@src/common/constants/HTTP_STATUS_CODES";
import { User_Status_Enums } from "@src/modules/user/enums/user.enums";

export const userGuard = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        const userId = req.user?.id;
        // token missing or invalid
        if (!userId) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const key = RedisKeys.userGuardKey(userId);
        let user: User;
        const cachedUser = await RedisService.get(key);

        // if user is exist in user then check is blocked or not
        if (cachedUser) {
            user = JSON.parse(cachedUser) as User;
            if (user.status == User_Status_Enums.BLOCKED) {
                return res.status(HTTP_STATUS_CODES.Unauthorized).json({ msg: "UNAUTHORIZE" })
            }
            return next();
        }


        // if user not in redis then check it in db
        const dbUser = await userService.getUserById(userId);
        if (!dbUser || dbUser.status === User_Status_Enums.BLOCKED) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        await RedisService.set(key, JSON.stringify(dbUser), 3600);
        user = dbUser;
        next();
    } catch (error) {
        console.error("UserGuard Error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

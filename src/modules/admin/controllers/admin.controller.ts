import { AuthRequest } from "@src/middlewares/auth.middleware";
import adminService from "../services/admin.service";
import { HttpStatusCode } from "@src/utils/codes/httpStatusCode";
import { Request, Response } from "express";

class AdminController {

    public async getMe(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const adminId = req.user?.id;
            const role = req.user?.role;
            if (!adminId) {
                return res.status(HttpStatusCode.UNAUTHORIZED)
                    .json({ success: false, msg: "Unauthorize access" })
            }
            const admin = await adminService.getAdmin(adminId)
            return res.status(HttpStatusCode.OK)
                .json({
                    success: true,
                    data: admin
                })
        } catch (error) {
            return res.status(HttpStatusCode.BAD_REQUEST)
                .json({ success: false, msg: error.message || 'something went wrong' })
        }
    }
}

export default new AdminController();
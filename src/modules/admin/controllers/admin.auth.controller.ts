import { HttpStatusCode } from "axios";
import { Response,Request } from "express";
import adminAuthService from "../services/admin.auth.service";

class AdminAuthController {

    public async sendOtp(req: Request, res: Response): Promise<Response> {
        try {
            const result=await adminAuthService.sendOtp(req.body);
            return res.status(HttpStatusCode.Ok)
                .json({
                    success: true,
                    msg: "Otp Sent Successfully",
                    data: {}
                })
        } catch (error) {
            return res.status(HttpStatusCode.BadRequest)
                .json({ success: false, msg: error.message || 'Something went wrong' })
        }
    }

     public async verifyOtp(req: Request, res: Response): Promise<Response> {
            const { accessToken, refreshToken, admin } = await adminAuthService.verifyOtp(req.body);
            res.cookie('refreshToken', refreshToken, {
                httpOnly: true,
                secure: true,
                sameSite: 'strict',
                maxAge: 7 * 24 * 60 * 60 * 1000,
            });
    
            return res.status(200).json({
                success:true,
                msg:"OTP Verify Successfull",
                data: {
                    accessToken,
                    admin,
                }
            });
        }
}

export default new AdminAuthController();
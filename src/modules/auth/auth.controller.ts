import { Request, Response } from "express";
import { mobileScheama, mobileWithOtpSchema } from "@src/modules/auth/auth.schema";
import { payloadChecker } from "@src/utils/checkers/payloadChecker";
import HTTP_STATUS_CODES from "@src/common/constants/HTTP_STATUS_CODES";
import authService from "./auth.service";

class AuthController {

    public async sendOtp(req: Request, res: Response): Promise<Response> {
        try {
            const body = req.body;
            await payloadChecker(mobileScheama, body);
            await authService.sendOtp(body.mobile);

            return res.status(200).json({
                success: true,
                message: "OTP sent successfully",
                data: {}
            });
        } catch (error: any) {
            return res.status(error.statusCode || 500).json({
                status: "error",
                message: error.message || "Something went wrong",
            });
        }
    }

    public async verifyOtp(req: Request, res: Response): Promise<Response> {
        const { mobile, otp } = req.body;
        await payloadChecker(mobileWithOtpSchema, req.body);
        const { accessToken, refreshToken, userState } = await authService.verifyOtp(mobile, otp);

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        return res.status(200).json({
            success: true,
            msg: "Otp Verify Successfully",
            data: {
                accessToken,
                userState
            }
        });
    }

}

export default new AuthController();


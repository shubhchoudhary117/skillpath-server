
import { HttpStatusCode } from "axios";
import jwt from "jsonwebtoken";
import ENV from "@src/common/constants/ENV";
import { LoginMobileDto, VerifyOtpDto } from "../dtos/request/auth.login.dto";
import { CustomError } from "@src/Errors/CustomError";
import { RedisService } from "@src/common/redis/redis.service";
import twiloService from "@src/common/twilo/twilo.service";
import { AdminRepository } from "../repositories/admin.repository";
import { AppDataSource } from "@src/configuration/database";
import jwtService from "@src/services/jwtServices/jwt.service";
import { Admin } from "../entities/admin.entity";
import { getOtpClient } from "@src/common/twilo/getOtpClient";
import logger from "@src/utils/logs/logger";

export class AdminAuthService {
    private readonly adminRepo: AdminRepository;
    private verifyServiceSid = ENV.TwilioVerifySid;
    private readonly client;

    constructor() {
        this.adminRepo = new AdminRepository(AppDataSource);
        this.client = getOtpClient();
    }

    public async sendOtp(payload: LoginMobileDto): Promise<void> {
        const admin = await this.adminRepo.findOne({ where: { mobile: payload.mobile } });
        if (!admin) throw new CustomError(HttpStatusCode.Unauthorized, "Mobile not registered");

        const otpCountKey = `otpCount:admin:${payload.mobile}`;
        const count = Number(await RedisService.get(otpCountKey)) || 0;
        if (count >= 3) throw new CustomError(429, "Too many OTP requests");

        if (!this.verifyServiceSid) throw new CustomError(500, "TWILIO_VERIFY_SID missing in environment");
        const toNumber = `+91${payload.mobile}`;
        try {
            const verification = await this.client.verify.v2.services(this.verifyServiceSid)
                .verifications
                .create({ to: toNumber, channel: 'sms' });
            logger.info("OTP sent", { mobile: toNumber, status: verification.status });
        } catch (err) {
            console.log(err)
            logger.info(err.message);
            throw new CustomError(500, "Failed to send OTP");
        }
    }

    public async verifyOtp(payload: VerifyOtpDto): Promise<{ accessToken: string; refreshToken: string; admin: Admin }> {
        try {
            const admin = await this.adminRepo.findOne({ where: { mobile: payload.mobile } });
            if (!admin) throw new CustomError(401, "Mobile not registered");
            console.log(payload)
            const verificationCheck =
                await this.client.verify.v2.services(this.verifyServiceSid)
                    .verificationChecks
                    .create({ to: `+91${payload.mobile}`, code: payload.otp });
            console.log(payload)
            if (verificationCheck.status !== "approved") {
                throw new CustomError(HttpStatusCode.BadRequest, "Otp is invalid or expire")
            }
            const tokenPayload = { id: admin.id, role: admin.role, iat: Math.floor(Date.now() / 1000) }
            const accessToken = jwtService.getAccessToken(tokenPayload);
            const refreshToken = jwtService.getRefreshToken(tokenPayload);
            admin.forceLogoutAt = new Date();
            await this.adminRepo.save(admin);
            return { accessToken, refreshToken, admin };
        } catch (error) {
            const twilioCode = error?.code;

            logger.error('Twilio OTP verify failed', {
                mobile: payload.mobile,
                twilioCode,
                message: error.message,
            });

            if (
                twilioCode === 20404 ||
                twilioCode === 60202 ||
                twilioCode === 60203
            ) {
                throw new CustomError(401, 'OTP expired or invalid');
            }
            if (twilioCode === 60205) {
                throw new CustomError(429, 'Too many attempts. Try later');
            }

            throw new CustomError(500, error.message || 'OTP verification failed');
        }
    }
}


export default new AdminAuthService()
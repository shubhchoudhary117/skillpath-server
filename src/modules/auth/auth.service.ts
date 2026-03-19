import ENV from "@src/common/constants/ENV";
import { CustomError } from "@src/Errors/CustomError";
import jwtService from "@src/services/jwtServices/jwt.service";
import logger from "@src/utils/logs/logger";
import { AppDataSource } from "@src/configuration/database";
import { UserRepository } from "../user/repositories/user.repository";
import { getOtpClient } from "@src/common/twilo/getOtpClient";


class AuthService {
    private verifyServiceSid = ENV.TwilioVerifySid;
    private readonly userRepo: UserRepository;
    
    constructor() {
        this.userRepo = new UserRepository(AppDataSource);
    }

    public async sendOtp(mobile: string): Promise<void> {
        if (!this.verifyServiceSid) throw new CustomError(500, "TWILIO_VERIFY_SID missing in environment");
        const toNumber = `+91${mobile}`;
        const client = getOtpClient();

        
        try {
            const verification = await client.verify.v2.services(this.verifyServiceSid)
                .verifications
                .create({ to: toNumber, channel: 'sms' });

            logger.info("OTP sent", { mobile: toNumber, status: verification.status });
        } catch (error: any) {
            logger.error(error, true);
            throw new CustomError(500, "Failed to send OTP");
        }
    }


    public async verifyOtp(mobile: string, otp: string) {
        const client = getOtpClient();

        try {
            const verificationCheck =
                await client.verify.v2.services(this.verifyServiceSid)
                    .verificationChecks
                    .create({ to: `+91${mobile}`, code: otp });

            if (verificationCheck.status !== 'approved') {
                throw new CustomError(401, 'Invalid or expired OTP');
            }

            let user = await this.userRepo.findByMobile(mobile);

            if (!user) {
                user = await this.userRepo.createUser({
                    mobile,
                    country: "india",
                    is_profile_completed: false,
                    is_exam_selected: false,
                });
            }

            const payload = {
                id: user.id,
                mobile: user.mobile,
            };

            return {
                accessToken: jwtService.getAccessToken(payload),
                refreshToken: jwtService.getRefreshToken(payload),
                userState: payload,
            };
        } catch (error: any) {
            const twilioCode = error?.code;

            logger.error('Twilio OTP verify failed', {
                mobile,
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

            throw new CustomError(500, 'OTP verification failed');
        }
    }

}

export default new AuthService();

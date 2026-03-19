import bcrypt from "bcrypt"

export function generateOtp(length = 6): string {
    let otp = '';
    for (let i = 0; i < length; i++) {
        otp += Math.floor(Math.random() * 10); 
    }
    return otp;
}


export async function  hashOtp(otp: string): Promise<string> {
        const salt = await bcrypt.genSalt(10);
        return bcrypt.hash(otp, salt);
    }
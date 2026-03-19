import twilio from "twilio";

export const getOtpClient = () => {
    return twilio(
        process.env.TWILIO_ACCOUNT_SID!,
        process.env.TWILIO_AUTH_TOKEN!
    );
};

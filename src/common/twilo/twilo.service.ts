import twilio from "twilio";
import { getOtpClient } from "./getOtpClient";
import ENV from "../constants/ENV";


class TwiloService {
    private readonly client;

    constructor() {
        this.client = getOtpClient();
    }

    public async sendSms(to: string, body: string) {
        try {
            console.log(ENV.TwilioPhoneNumber)
            const message = await this.client.messages.create({
                body,
                from: ENV.TwilioPhoneNumber,
                to,
            });
            console.log("SMS sent:", message.sid);
        } catch (err) {
            console.error("Failed to send SMS", err);
            throw err;
        }
    }

}

export default new TwiloService();
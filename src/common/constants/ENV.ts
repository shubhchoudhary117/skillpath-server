// src/configuration/env.ts
import dotenv from 'dotenv';
import { string } from 'joi';
import path from 'path';

const envFile = process.env.NODE_ENV === 'production'
  ? '.env.production'
  : '.env.development';

// Load the correct env file
dotenv.config({ path: path.resolve(__dirname, `../../../config/${envFile}`) });



interface IEnv {
  NodeEnv: string;
  PORT: string | number;
  JWT_SECRET: string;
  DB_URL: string;
  TwilioAccountSid: string;
  TwilioAuthToken: string;
  TwilioPhoneNumber: string;
  TwilioVerifySid: string;
  DB_USER: string;
  DB_HOST: string;
  DB_NAME: string;
  DB_PASSWORD: string;
  DB_PORT: string | number;
  JWT_ACCESS_SECRET: string;
  JWT_REFRESH_SECRET: string;
  JWT_ACCESS_EXPIRE: string;
  JWT_REFRESH_EXPIRE: string;
  CLOUDINARY_CLOUD_NAME: string;
  CLOUDINARY_API_KEY: string;
  CLOUDINARY_API_SECRET: string;
  REDIS_HOST: string
  REDIS_PORT: string
  REDIS_PASSWORD: string
  REDIS_DB: number | string
  REDIS_TLS: boolean | string,
  OPEN_AI_KEY:string;
  GEMINI_API_KAY:string;
  HUGGINGFACE_API_KEY:string;
  GROK_API_KEY:string;
}

const ENV: IEnv = {
  NodeEnv: process.env.NODE_ENV || 'development',
  PORT: process.env.PORT || 8080,
  JWT_SECRET: process.env.JWT_SECRET || '',
  DB_URL: process.env.DB_URL || '',
  TwilioAccountSid: process.env.TWILIO_ACCOUNT_SID || '',
  TwilioAuthToken: process.env.TWILIO_AUTH_TOKEN || '',
  TwilioPhoneNumber: process.env.TWILIO_PHONE_NUMBER || '',
  TwilioVerifySid: process.env.TWILIO_VERIFY_SID || '',
  DB_USER: process.env.DB_USER || '',
  DB_HOST: process.env.DB_HOST || '',
  DB_NAME: process.env.DB_NAME || '',
  DB_PASSWORD: process.env.DB_PASSWORD || '',
  DB_PORT: process.env.DB_PORT || '',
  JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET || '',
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || '',
  JWT_ACCESS_EXPIRE: process.env.JWT_ACCESS_EXPIRE || '',
  JWT_REFRESH_EXPIRE: process.env.JWT_REFRESH_EXPIRE || '',
  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || '',
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY || '',
  CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET || '',
  REDIS_HOST: process.env.REDIS_HOST || '',
  REDIS_PORT: process.env.REDIS_PORT || '',
  REDIS_PASSWORD: process.env.REDIS_PASSWORD || '',
  REDIS_DB: process.env.REDIS_DB || 0,
  REDIS_TLS: process.env.REDIS_TLS || false,
  OPEN_AI_KEY:process.env.OPEN_AI_KEY || '',
  GEMINI_API_KAY:process.env.GEMINI_API_KAY || '',
  HUGGINGFACE_API_KEY:process.env.HUGGINGFACE_API_KEY || '',
  GROK_API_KEY:process.env.GROK_API_KEY || ''
};

export default ENV;

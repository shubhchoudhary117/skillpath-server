import Joi from 'joi';
import { Language } from 'twilio/lib/twiml/VoiceResponse';


export const updateSingleDataUserSchema = Joi.object({
    name: Joi.string()
        .min(2)
        .max(20)
        .pattern(/^(?=.*[A-Za-z])[A-Za-z0-9]+$/)
        .trim(),

    email: Joi.string().email().trim(),

    city: Joi.string().min(2).max(50).trim(),

    language: Joi.string().valid(...Object.values(Language)),

}).min(1);


export const updateUserNameSchema = Joi.object({
    name: Joi.string()
        .min(2)
        .max(20)
        .pattern(/^(?=.*[A-Za-z])[A-Za-z0-9]+$/)
        .required()
        .trim()
        .messages({
            "string.pattern.base": "Name must contain at least one letter and can include numbers"
        })
})


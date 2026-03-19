import { mobileReg } from "@src/utils/regex/mobileRegex"
import joi, { string } from "joi"

export const mobileScheama = joi.object({
    mobile: joi.string().length(10).required().pattern(mobileReg).messages({
        "string.length": "Length must be 10.",
        "string.empty": "Mobile should not be empty.",
        "string.pattern.base": "Mobile not valid.",
    })
})


export const mobileWithOtpSchema = joi.object({
    mobile: joi.string().length(10).required().pattern(mobileReg).messages({
        "string.length": "Length must be 10",
        "string.empty": "Mobile should not b empty",
        "string.pattern.base": "Mobile not valid"
    }),
    otp: joi.string().required()
})

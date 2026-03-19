import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { Request, Response, NextFunction } from "express";

export const validateDTO =
  (DtoClass: any) =>
  async (req: Request, res: Response, next: NextFunction) => {

    if (!req.body) {
      req.body = {};
    }

    if (typeof req.body.includes === "string") {
      try {
        req.body.includes = JSON.parse(req.body.includes);
      } catch {
        return res.status(400).json({ message: "Invalid includes format" });
      }
    }

    if (typeof req.body.faqs === "string") {
      try {
        req.body.faqs = JSON.parse(req.body.faqs);
      } catch {
        return res.status(400).json({ message: "Invalid faqs format" });
      }
    }

    const dto = plainToInstance(DtoClass, req.body, {
      enableImplicitConversion: true,
    });

    const errors = await validate(dto, {
      whitelist: true,
      forbidNonWhitelisted: true,
    });

    if (errors.length > 0) {
      return res.status(400).json({
        message: "Validation failed",
        errors,
      });
    }

    req.body = dto;
    next();
  };


// export const validateDTO = (DtoClass: any) => {
//     return async (req: Request, res: Response, next: NextFunction) => {
//         try {
//             const dto = plainToInstance(DtoClass, req.body, {
//                 enableImplicitConversion: true,
//             });

//             const errors = await validate(dto, {
//                 whitelist: true,
//                 forbidNonWhitelisted: true,
//             });

//             console.log(errors)

//             if (errors.length > 0) {
//                 const formattedErrors = errors.map((err) => ({
//                     field: err.property,
//                     errors: Object.values(err.constraints || {}),
//                 }));

//                 return res.status(400).json({
//                     success: false,
//                     message: "Validation failed",
//                     errors: formattedErrors,
//                 });
//             }
//             req.body = dto;
//             next();
//         } catch (err) {
//             console.log(err)
//             return res.status(500).json({
//                 success: false,
//                 message: "DTO validation error",
//             });
//         }
//     };
// };



import { NextFunction, Request, Response } from "express";
const parseValue = (value: any) => {
    if (value !== null && typeof value === "object") return value;

    if (value === "true") return true;
    if (value === "false") return false;
    if (value === "null") return null;
    if (value === "undefined") return undefined;

    
    if (typeof value === "string" && value.trim() !== "" && !isNaN(Number(value))) {
        return Number(value);
    }

    
    if (typeof value === "string") {
        try {
            if (value.startsWith("{") || value.startsWith("[")) {
                return JSON.parse(value);
            }
        } catch (_) { }
    }

    return value;
};


export const normalizeFormData = (req: Request, _res: Response, next: NextFunction) => {
    if (!req.body) return next();

    Object.keys(req.body).forEach((key) => {
        req.body[key] = parseValue(req.body[key]);
    });

    next();
};
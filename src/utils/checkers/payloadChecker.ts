
import { CustomError } from "@src/Errors/CustomError";
import { HttpStatusCode } from "../codes/httpStatusCode";

export const payloadChecker = async (schema: any, payload: any) => {
  try {
    await schema.validateAsync(payload, {
      abortEarly: false,
      allowUnknown: false,
    });
  } catch (error: any) {
    throw new CustomError(
      HttpStatusCode.BAD_REQUEST,
      error.details?.map((e: any) => e.message).join(", ") || error.message
    );
  }
};

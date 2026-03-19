import jwt, { SignOptions, VerifyOptions } from "jsonwebtoken";
import ENV from "@src/common/constants/ENV";

class JwtService {
  getAccessToken(payload: object) {
    return jwt.sign(payload, ENV.JWT_ACCESS_SECRET, {
      expiresIn: ENV.JWT_ACCESS_EXPIRE,
      algorithm: "HS256",
    } as SignOptions);
  }

  getRefreshToken(payload: object) {
    return jwt.sign(payload, ENV.JWT_REFRESH_SECRET, {
      expiresIn: ENV.JWT_REFRESH_EXPIRE,
      algorithm: "HS256",
    } as SignOptions);
  }

  verifyAccessToken(token: string) {
    return jwt.verify(token, ENV.JWT_ACCESS_SECRET, {
      algorithms: ["HS256"], // ✅ whitelist
    } as VerifyOptions);
  }

  verifyRefreshToken(token: string) {
    return jwt.verify(token, ENV.JWT_REFRESH_SECRET, {
      algorithms: ["HS256"],
    } as VerifyOptions);
  }
}

export default new JwtService();

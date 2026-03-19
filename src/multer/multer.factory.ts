import multer from "multer";
import { Request } from "express";

/* ------------------ CONSTANTS ------------------ */

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/svg"
];

/* ------------------ MULTER CONFIG ------------------ */

export const imageUpload = multer({
  storage: multer.memoryStorage(), // Cloudinary / S3 friendly

  limits: {
    fileSize: MAX_FILE_SIZE,
    files: 1, // 🔐 only one image allowed
  },

  fileFilter: (
    _req: Request,
    file: Express.Multer.File,
    cb
  ) => {
    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      console.log("multer--------------------------",file)
      return cb(
        new multer.MulterError(
          "LIMIT_UNEXPECTED_FILE",
          "Only image files (jpeg, jpg, png, webp) are allowed"
        )
      );
    }

    cb(null, true);
  },
});

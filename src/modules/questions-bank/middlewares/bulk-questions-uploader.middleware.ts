import multer from "multer";

export const bulkFileUpload = multer({
  storage: multer.memoryStorage(), 
  limits: {
    fileSize: 5 * 1024 * 1024, 
  },
  fileFilter: (_req, file, cb) => {
    const allowedMimeTypes = [
      "text/csv",
      "application/json",
      "application/vnd.ms-excel",
    ];

    if (!allowedMimeTypes.includes(file.mimetype)) {
      cb(new Error("Only CSV or JSON files are allowed"));
    } else {
      cb(null, true);
    }
  },
});
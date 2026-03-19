import cloudinary from "@src/configuration/cloud/cloudnary.config";

interface UploadOptions {
  folder: string;
  publicId?: string;
}

export const uploadImageToCloudinary = (
  file: Express.Multer.File,
  options: UploadOptions
): Promise<{ url: string; publicId: string }> => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream(
      {
        folder: options.folder,
        public_id: options.publicId,
        resource_type: "image",
      },
      (error, result) => {
        if (error || !result) {
          return reject(error);
        }

        resolve({
          url: result.secure_url,
          publicId: result.public_id,
        });
      }
    ).end(file.buffer);
  });
};

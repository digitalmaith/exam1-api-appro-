import cloudinary from "../config/cloudinary.js";

class MediaUploader {
  constructor() {
    this.uploadResults = new Map();
  }

  /**
   * Upload un fichier multer (buffer + mimetype) vers Cloudinary
   */
  async upload(file, folder = "appro/produits", prefix = "produit") {
    if (!file || !file.buffer) return null;

    try {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder,
            public_id: `${prefix}_${Date.now()}`,
            resource_type: "auto",
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(file.buffer);
      });

      return {
        url: result.secure_url,
        public_id: result.public_id,
      };
    } catch (error) {
      console.error("Upload failed:", error.message);
      throw error;
    }
  }

  async deleteByPublicId(publicId) {
    if (!publicId) return;
    try {
      await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
    } catch (error) {
      console.error("Delete by public_id failed:", error.message);
    }
  }
}

export default MediaUploader;

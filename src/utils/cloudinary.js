import { v2 as cloudinary } from "cloudinary";

import fs from "node:fs/promises";

const uploadOnCloudinary = async (localFilePath) => {
  if (!localFilePath) return null;

  try {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });

    const res = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto",
    });

    console.log("File uploaded ", res.url);
    return res;
  } catch (error) {
    console.error("Cloudinary upload failed:", error);
    return null;
  } finally {
    // Remove the temporary file whether the upload succeeds or fails.
    await fs.unlink(localFilePath).catch((error) => {
      if (error.code !== "ENOENT") {
        console.error("Could not remove temporary upload:", error);
      }
    });
  }
};

export { uploadOnCloudinary };

import { v2 as cloudinary } from "cloudinary";

import fs from "fs";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath) return null;

    const res = cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto",
    });

    //file has been uploaded

    console.log("File uploaded ", res.url);
    return res;
  } catch (error) {
    fs.unlink(localFilePath); //Removes local file path
  }
};

export { uploadOnCloudinary };

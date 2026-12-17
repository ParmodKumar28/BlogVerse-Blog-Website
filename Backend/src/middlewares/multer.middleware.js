import fs from "fs";
import multer from "multer";
import path from "path";

import { UPLOADS_DIR } from "../config/uploads.js";
import AppError from "../utils/AppError.js";

const ALLOWED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".gif"];
const ALLOWED_MIME = /^image\/(jpeg|png|webp|gif)$/;

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    fs.mkdir(UPLOADS_DIR, { recursive: true }, (error) => cb(error, UPLOADS_DIR));
  },
  filename: (req, file, cb) => {
    cb(null, `${req.user._id}_${Date.now()}${path.extname(file.originalname).toLowerCase()}`);
  },
});

const fileFilter = (req, file, cb) => {
  const extension = path.extname(file.originalname).toLowerCase();
  if (ALLOWED_MIME.test(file.mimetype) && ALLOWED_EXTENSIONS.includes(extension)) {
    return cb(null, true);
  }
  cb(new AppError(400, "Only JPG, PNG, WEBP or GIF images are allowed"));
};

const upload = multer({ storage, fileFilter, limits: { fileSize: 5 * 1024 * 1024 } });

export default upload;

import fs from "fs/promises";
import path from "path";

export const UPLOADS_DIR = path.join(process.cwd(), "uploads");

export const removeUpload = async (publicPath) => {
  if (!publicPath) return;
  await fs.rm(path.join(UPLOADS_DIR, path.basename(publicPath)), { force: true });
};

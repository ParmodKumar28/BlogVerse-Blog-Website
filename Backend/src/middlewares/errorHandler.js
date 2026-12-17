import multer from "multer";

const describe = (err) => {
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || "value";
    return [409, `That ${field} is already taken`];
  }
  if (err.name === "CastError") return [404, "Not found"];
  if (err.name === "ValidationError") return [400, Object.values(err.errors)[0].message];
  if (err instanceof multer.MulterError) {
    return [400, err.code === "LIMIT_FILE_SIZE" ? "Image must be 5 MB or smaller" : err.message];
  }
  if (err.type === "entity.too.large") return [413, "This article is too large to save"];

  const status = err.statusCode || err.status || 500;
  return [status, status < 500 ? err.message : "Something went wrong. Please try again."];
};

export const notFound = (req, res) => {
  res.status(404).json({ success: false, error: "Route not found" });
};

export const errorHandler = (err, req, res, next) => {
  const [status, message] = describe(err);
  if (status >= 500) console.error(err);
  res.status(status).json({ success: false, error: message });
};

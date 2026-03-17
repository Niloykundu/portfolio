const config = {
  port: Number(process.env.PORT || 5000),
  jwtSecret: process.env.JWT_SECRET || "",
  adminEmail: process.env.ADMIN_EMAIL || "",
  adminPassword: process.env.ADMIN_PASSWORD || "",
  uploadMaxMb: Number(process.env.UPLOAD_MAX_MB || 200),
  mongoUri: process.env.MONGO_URI || "",
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || "",
    apiKey: process.env.CLOUDINARY_API_KEY || "",
    apiSecret: process.env.CLOUDINARY_API_SECRET || ""
  },
  smtp: {
    host: process.env.SMTP_HOST || "",
    port: Number(process.env.SMTP_PORT || 587),
    user: process.env.SMTP_USER || "",
    pass: process.env.SMTP_PASS || ""
  },
  contactTo: process.env.CONTACT_TO || "",
  corsOrigins: (process.env.CORS_ORIGINS || "").split(",").map(s => s.trim()).filter(Boolean),
  authRateLimit: Number(process.env.AUTH_RATE_LIMIT || 20),
  contactRateLimit: Number(process.env.CONTACT_RATE_LIMIT || 10),
  assertRequired: () => {
    const missing = [];
    if (!process.env.JWT_SECRET) missing.push("JWT_SECRET");
    if (!process.env.ADMIN_EMAIL) missing.push("ADMIN_EMAIL");
    if (!process.env.ADMIN_PASSWORD) missing.push("ADMIN_PASSWORD");
    if (!process.env.MONGO_URI) missing.push("MONGO_URI");
    if (!process.env.CLOUDINARY_CLOUD_NAME) missing.push("CLOUDINARY_CLOUD_NAME");
    if (!process.env.CLOUDINARY_API_KEY) missing.push("CLOUDINARY_API_KEY");
    if (!process.env.CLOUDINARY_API_SECRET) missing.push("CLOUDINARY_API_SECRET");
    if (missing.length > 0) {
      throw new Error(`Missing required env vars: ${missing.join(", ")}`);
    }
    if (process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.length < 10) {
      throw new Error("ADMIN_PASSWORD must be at least 10 characters");
    }
    if (!process.env.CORS_ORIGINS) {
      throw new Error("CORS_ORIGINS must be set (comma-separated)");
    }
  }
};

module.exports = config;

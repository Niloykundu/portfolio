const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const config = require("./config");
const Admin = require("./models/Admin");

async function connectDb() {
  if (!config.mongoUri) {
    throw new Error("MONGO_URI is required");
  }
  await mongoose.connect(config.mongoUri, { autoIndex: true });
}

async function ensureAdmin() {
  const existing = await Admin.findOne({ email: config.adminEmail });
  if (existing) {
    return existing;
  }
  const passwordHash = await bcrypt.hash(config.adminPassword, 10);
  const admin = await Admin.create({
    email: config.adminEmail,
    passwordHash,
    profile: {
      name: "Video Editor",
      title: "Freelance Video Editor",
      bio: "",
      location: "",
      avatarUrl: "",
      socials: { instagram: "", youtube: "", behance: "", website: "" }
    }
  });
  return admin;
}

module.exports = {
  connectDb,
  ensureAdmin
};

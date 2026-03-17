const mongoose = require("mongoose");

const SocialsSchema = new mongoose.Schema({
  instagram: { type: String, default: "" },
  youtube: { type: String, default: "" },
  behance: { type: String, default: "" },
  website: { type: String, default: "" }
}, { _id: false });

const ProfileSchema = new mongoose.Schema({
  name: { type: String, default: "Video Editor" },
  title: { type: String, default: "Freelance Video Editor" },
  bio: { type: String, default: "" },
  location: { type: String, default: "" },
  avatarUrl: { type: String, default: "" },
  socials: { type: SocialsSchema, default: () => ({}) }
}, { _id: false });

const AdminSchema = new mongoose.Schema({
  email: { type: String, unique: true, required: true, index: true },
  passwordHash: { type: String, required: true },
  profile: { type: ProfileSchema, default: () => ({}) }
}, { timestamps: true });

module.exports = mongoose.model("Admin", AdminSchema);

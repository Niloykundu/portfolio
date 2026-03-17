const Admin = require("../models/Admin");
const { cleanString } = require("../utils/sanitize");

async function getProfile(req, res) {
  const admin = await Admin.findById(req.user.sub).select("email profile");
  if (!admin) {
    return res.status(404).json({ message: "Admin not found" });
  }
  return res.json({ profile: admin.profile, email: admin.email });
}

async function updateProfile(req, res) {
  const allowed = ["name", "title", "bio", "location", "avatarUrl", "socials"];
  const updates = {};

  for (const key of allowed) {
    if (req.body && Object.prototype.hasOwnProperty.call(req.body, key)) {
      updates[key] = req.body[key];
    }
  }

  const admin = await Admin.findById(req.user.sub);
  if (!admin) {
    return res.status(404).json({ message: "Admin not found" });
  }

  const sanitizedSocials = {
    instagram: cleanString(updates.socials?.instagram, 300),
    youtube: cleanString(updates.socials?.youtube, 300),
    behance: cleanString(updates.socials?.behance, 300),
    website: cleanString(updates.socials?.website, 300)
  };

  admin.profile = {
    ...admin.profile.toObject(),
    name: updates.name !== undefined ? cleanString(updates.name, 120) : admin.profile.name,
    title: updates.title !== undefined ? cleanString(updates.title, 120) : admin.profile.title,
    bio: updates.bio !== undefined ? cleanString(updates.bio, 2000) : admin.profile.bio,
    location: updates.location !== undefined ? cleanString(updates.location, 120) : admin.profile.location,
    avatarUrl: updates.avatarUrl !== undefined ? cleanString(updates.avatarUrl, 500) : admin.profile.avatarUrl,
    socials: {
      ...admin.profile.socials.toObject(),
      ...(updates.socials ? sanitizedSocials : {})
    }
  };

  await admin.save();
  return res.json({ profile: admin.profile, email: admin.email });
}

async function getPublicProfile(req, res) {
  const admin = await Admin.findOne().select("profile");
  if (!admin) {
    return res.status(404).json({ message: "Profile not found" });
  }
  return res.json({ profile: admin.profile });
}

module.exports = {
  getProfile,
  updateProfile,
  getPublicProfile
};

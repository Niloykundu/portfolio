const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const config = require("../config");
const Admin = require("../models/Admin");

async function login(req, res) {
  const { email, password } = req.body || {};
  const admin = await Admin.findOne({ email });
  if (!admin) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const ok = await bcrypt.compare(password, admin.passwordHash);
  if (!ok) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign({ sub: admin._id.toString(), role: "admin" }, config.jwtSecret, { expiresIn: "7d" });
  return res.json({ token, profile: admin.profile, email: admin.email });
}

function logout(req, res) {
  return res.json({ message: "Logged out" });
}

async function me(req, res) {
  const admin = await Admin.findById(req.user.sub).select("email profile");
  if (!admin) {
    return res.status(404).json({ message: "Admin not found" });
  }
  return res.json({ profile: admin.profile, email: admin.email });
}

module.exports = {
  login,
  logout,
  me
};

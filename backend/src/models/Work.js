const mongoose = require("mongoose");

const WorkSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: "" },
  tags: [{ type: String }],
  type: { type: String, enum: ["video", "image"], required: true },
  mediaUrl: { type: String, required: true },
  mediaPublicId: { type: String, default: "" },
  originalName: { type: String, default: "" }
}, { timestamps: true });

module.exports = mongoose.model("Work", WorkSchema);

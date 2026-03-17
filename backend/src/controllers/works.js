const cloudinary = require("../cloudinary");
const mongoose = require("mongoose");
const Work = require("../models/Work");
const { cleanString } = require("../utils/sanitize");
const { schemas } = require("../middleware/validate");

async function cleanupUpload(file) {
  if (!file || !file.filename) return;
  const resourceType = file.mimetype && file.mimetype.startsWith("video/") ? "video" : "image";
  await cloudinary.uploader.destroy(file.filename, { resource_type: resourceType });
}

async function listWorks(req, res) {
  const works = await Work.find().sort({ createdAt: -1 }).lean();
  return res.json({ works });
}

async function createWork(req, res) {
  if (!req.file) {
    return res.status(400).json({ message: "Media file is required" });
  }

  const parsed = schemas.workCreate.safeParse({ body: req.body });
  if (!parsed.success) {
    await cleanupUpload(req.file);
    return res.status(400).json({ message: "Invalid request", errors: parsed.error.flatten() });
  }

  const { title, description, tags, type } = parsed.data.body;

  const record = await Work.create({
    title: cleanString(title, 200),
    description: cleanString(description || "", 3000),
    tags: typeof tags === "string" ? tags.split(",").map(t => cleanString(t, 60)).filter(Boolean) : [],
    type: type || (req.file.mimetype && req.file.mimetype.startsWith("video/") ? "video" : "image"),
    mediaUrl: req.file.path,
    mediaPublicId: req.file.filename,
    originalName: cleanString(req.file.originalname || "", 200)
  });

  return res.status(201).json({ work: record });
}

async function updateWork(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    await cleanupUpload(req.file);
    return res.status(400).json({ message: "Invalid work id" });
  }

  const parsed = schemas.workUpdate.safeParse({ body: req.body, params: req.params });
  if (!parsed.success) {
    await cleanupUpload(req.file);
    return res.status(400).json({ message: "Invalid request", errors: parsed.error.flatten() });
  }

  const { title, description, tags, type } = parsed.data.body || {};

  const work = await Work.findById(req.params.id);
  if (!work) {
    await cleanupUpload(req.file);
    return res.status(404).json({ message: "Work not found" });
  }

  if (typeof title === "string") work.title = cleanString(title, 200);
  if (typeof description === "string") work.description = cleanString(description, 3000);
  if (typeof tags === "string") {
    work.tags = tags.split(",").map(t => cleanString(t, 60)).filter(Boolean);
  }
  const previousType = work.type;
  if (typeof type === "string") work.type = type;

  if (req.file) {
    if (work.mediaPublicId) {
      const resourceType = previousType === "video" ? "video" : "image";
      await cloudinary.uploader.destroy(work.mediaPublicId, { resource_type: resourceType });
    }
    work.mediaUrl = req.file.path;
    work.mediaPublicId = req.file.filename;
    work.originalName = cleanString(req.file.originalname || "", 200);
  }

  await work.save();
  return res.json({ work });
}

async function deleteWork(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid work id" });
  }

  const work = await Work.findById(req.params.id);
  if (!work) {
    return res.status(404).json({ message: "Work not found" });
  }

  if (work.mediaPublicId) {
    const resourceType = work.type === "video" ? "video" : "image";
    await cloudinary.uploader.destroy(work.mediaPublicId, { resource_type: resourceType });
  }

  await work.deleteOne();
  return res.json({ message: "Deleted" });
}

module.exports = {
  listWorks,
  createWork,
  updateWork,
  deleteWork
};

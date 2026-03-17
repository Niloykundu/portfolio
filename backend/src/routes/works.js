const express = require("express");
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../cloudinary");
const config = require("../config");
const { listWorks, createWork, updateWork, deleteWork } = require("../controllers/works");
const { authRequired } = require("../middleware/auth");

const router = express.Router();

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "portfolio-works",
    resource_type: "auto",
    public_id: (req, file) => {
      const ext = (file.originalname || "").split(".").pop() || "";
      const base = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
      return ext ? `${base}.${ext}` : base;
    }
  }
});

function fileFilter(req, file, cb) {
  if (file.mimetype.startsWith("image/") || file.mimetype.startsWith("video/")) {
    return cb(null, true);
  }
  return cb(new Error("Only image or video files are allowed"));
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: config.uploadMaxMb * 1024 * 1024 }
});

router.get("/", listWorks);
router.post("/", authRequired, upload.single("media"), createWork);
router.put("/:id", authRequired, upload.single("media"), updateWork);
router.delete("/:id", authRequired, deleteWork);

module.exports = router;

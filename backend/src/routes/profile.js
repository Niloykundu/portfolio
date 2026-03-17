const express = require("express");
const { getProfile, updateProfile } = require("../controllers/profile");
const { authRequired } = require("../middleware/auth");
const { validate, schemas } = require("../middleware/validate");

const router = express.Router();

router.get("/", authRequired, getProfile);
router.put("/", authRequired, validate(schemas.profileUpdate), updateProfile);

module.exports = router;

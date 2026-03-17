const express = require("express");
const { login, logout, me } = require("../controllers/auth");
const { authRequired } = require("../middleware/auth");
const { validate, schemas } = require("../middleware/validate");

const router = express.Router();

router.post("/login", validate(schemas.login), login);
router.post("/logout", logout);
router.get("/me", authRequired, me);

module.exports = router;

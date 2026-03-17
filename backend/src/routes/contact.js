const express = require("express");
const { sendContact } = require("../controllers/contact");
const { validate, schemas } = require("../middleware/validate");

const router = express.Router();

router.post("/", validate(schemas.contact), sendContact);

module.exports = router;

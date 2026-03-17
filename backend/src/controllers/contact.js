const nodemailer = require("nodemailer");
const config = require("../config");
const { cleanString } = require("../utils/sanitize");

async function sendContact(req, res) {
  const { name, email, subject, message } = req.body || {};

  if (!config.smtp.host || !config.smtp.user || !config.smtp.pass) {
    return res.status(500).json({ message: "Email service is not configured" });
  }

  const transporter = nodemailer.createTransport({
    host: config.smtp.host,
    port: config.smtp.port,
    secure: config.smtp.port === 465,
    auth: {
      user: config.smtp.user,
      pass: config.smtp.pass
    }
  });

  const to = config.contactTo || config.adminEmail;
  const safeSubject = cleanString(subject || "New portfolio inquiry", 200);
  const safeName = cleanString(name, 120);
  const safeMessage = cleanString(message, 3000);

  await transporter.sendMail({
    from: `Portfolio Contact <${config.smtp.user}>`,
    to,
    replyTo: email,
    subject: safeSubject,
    text: `From: ${safeName} <${email}>\n\n${safeMessage}`
  });

  return res.json({ message: "Message sent" });
}

module.exports = { sendContact };

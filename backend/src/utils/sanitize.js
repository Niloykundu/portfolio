const xss = require("xss");

function cleanString(value, max = 500) {
  if (typeof value !== "string") return "";
  const trimmed = value.trim().slice(0, max);
  return xss(trimmed, { whiteList: {}, stripIgnoreTag: true, stripIgnoreTagBody: ["script"] });
}

module.exports = {
  cleanString
};

const log = (type, message, data = null) => {
  console.log(`[${type}] ${message}`);
  if (data) console.log(data);
};

module.exports = {
  info: (msg, data) => log("INFO", msg, data),
  error: (msg, data) => log("ERROR", msg, data),
};
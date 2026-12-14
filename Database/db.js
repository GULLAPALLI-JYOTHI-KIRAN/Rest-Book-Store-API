const mongoose = require("mongoose");

const ConnectDB = async function (url) {
  try {
    await mongoose.connect(url);
    console.log("DB Connected successfully.");
  } catch (e) {
    console.log("Failed to connect to DB ", e);
    process.exit(1);
  }
};

module.exports = ConnectDB;

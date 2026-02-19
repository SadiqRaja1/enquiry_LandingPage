const mongoose = require("../configurations/dbConfig");

const adminSchema = new mongoose.Schema({
  email: String,
  password: String,
});

module.exports = mongoose.model("Admin", adminSchema);

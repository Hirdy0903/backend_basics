const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
  first_name: { type: String, required: true },
  last_name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  job_title: String,
  gender: { type: String, required: true },
  ip_address: { type: String, required: true }
}, { timestamps: true });

const userModel = mongoose.model("User", userSchema);


module.exports = { userModel };
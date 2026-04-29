const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
  userId: String,
  balance: { type: Number, default: 100 },
  xp: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  lastDaily: Date,
  ref: String,
  referredBy: String,
  referralCount: { type: Number, default: 0 },
  wins: { type: Number, default: 0 },
  losses: { type: Number, default: 0 }
})

module.exports = mongoose.model("User", userSchema);

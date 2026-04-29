const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
  userId: String,
  balance: { type: Number, default: 100 },
  xp: { type: Number, default: 0 },
  level: { type: Number, default: 1 },

  ref: String,
  referredBy: String,

  referralCount: { type: Number, default: 0 },

  wins: { type: Number, default: 0 },
  losses: { type: Number, default: 0 },

  lastDaily: Date
})

module.exports = mongoose.model("User", userSchema)

app.post("/admin/users", async (req,res)=>{
  if(req.body.key !== "ADMIN123") return res.json({error:"No access"})

  const users = await User.find().sort({balance:-1})

  res.json(users)
})
require("dotenv").config()
const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const path = require("path")

const User = require("./models/User")
const { spinResult, xpGain } = require("./services/economy")

const app = express()

app.use(cors()) 
app.use(express.json())
app.use(express.static(path.join(__dirname, "public")))

// Mongo
mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log(err))

/* ---------------- USER ---------------- */
async function getUser(id){
  let u = await User.findOne({ userId:id })
  if(!u) u = await User.create({ userId:id })
  return u
}

/* ---------------- BALANCE ---------------- */
app.get("/balance/:id", async (req,res)=>{
  const u = await getUser(req.params.id)

  res.json({
    balance:u.balance,
    level:u.level,
    xp:u.xp
  })
})

/* ---------------- SPIN ---------------- */
app.post("/spin", async (req,res)=>{
  const { id, bet } = req.body
  const u = await getUser(id)

  if(u.balance < bet){
    return res.json({error:"No balance"})
  }

  const win = spinResult(bet)

  u.balance = u.balance - bet + win
  xpGain(u, win)

  await u.save()

  res.json({ win, balance:u.balance })
})

/* ---------------- JACKPOT ---------------- */
app.post("/jackpot", async (req,res)=>{
  const u = await getUser(req.body.id)

  if(u.balance < 100){
    return res.json({error:"Need 100"})
  }

  u.balance -= 100
  const reward = Math.floor(Math.random()*5000)

  u.balance += reward
  xpGain(u, true)

  await u.save()

  res.json({ win:reward })
})

/* ---------------- DAILY ---------------- */
app.post("/daily", async (req,res)=>{
  const u = await getUser(req.body.id)

  const now = Date.now()

  if(u.lastDaily && now - u.lastDaily < 86400000){
    return res.json({error:"Already claimed"})
  }

  u.balance += 200
  u.lastDaily = now

  await u.save()

  res.json({bonus:200})
})

/* ---------------- TOP ---------------- */
app.get("/top", async (req,res)=>{
  const top = await User.find().sort({balance:-1}).limit(10)
  res.json(top)
})

/* ---------------- ADMIN ---------------- */
app.post("/admin", async (req,res)=>{
  if(req.body.key !== "ADMIN123"){
    return res.json({error:"No access"})
  }

  const users = await User.find()
  res.json(users)
})

app.post("/admin/stats", async (req,res)=>{
  if(req.body.key !== "ADMIN123"){
    return res.json({error:"No access"})
  }

  const users = await User.find()

  res.json({
    users: users.length,
    totalBalance: users.reduce((a,b)=>a + b.balance,0)
  })
})

app.post("/admin/set-balance", async (req,res)=>{
  const { key, userId, amount } = req.body

  if(key !== "ADMIN123"){
    return res.json({error:"No access"})
  }

  const user = await User.findOne({ userId })

  if(!user){
    return res.json({error:"User not found"})
  }

  user.balance = amount
  await user.save()

  res.json({ok:true, balance:user.balance})
})

/* ---------------- START ---------------- */
const PORT = process.env.PORT || 3000

app.listen(PORT, ()=>{
  console.log("👑 FINAL BOSS ACTIVE ON PORT", PORT)
})
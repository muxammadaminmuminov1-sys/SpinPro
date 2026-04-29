const express = require("express")
const cors = require("cors")
const path = require("path")

const app = express()
app.use(cors())
app.use(express.json())

app.use(express.static(path.join(__dirname, "public")))

// USERS DB
let users = {}

// ADMIN KEY
const ADMIN_KEY = "12345ADMIN"

// GET USER
function getUser(id){
  if(!users[id]){
    users[id] = {
      balance: 100,
      ref: null
    }
  }
  return users[id]
}

// BALANCE
app.get("/balance/:id",(req,res)=>{
  let user = getUser(req.params.id)
  res.json({ coin: user.balance })
})

// SPIN GAME (min 50)
app.post("/spin",(req,res)=>{
  let { id, bet } = req.body
  let user = getUser(id)

  if(bet < 50){
    return res.json({ error:"Min bet 50" })
  }

  let win = Math.random() > 0.5 ? bet * 2 : 0
  user.balance += win - bet

  res.json({ win, balance: user.balance })
})

// REF LINK
app.get("/ref/:id",(req,res)=>{
  res.json({
    link: `https://t.me/YOUR_BOT?start=${req.params.id}`
  })
})

// WITHDRAW
app.post("/withdraw",(req,res)=>{
  let { id, amount } = req.body
  let user = getUser(id)

  if(amount < 100) return res.json({error:"Min 100"})
  if(user.balance < amount) return res.json({error:"No balance"})

  user.balance -= amount

  res.json({
    ok:true,
    ton: amount / 1000
  })
})

// ADMIN PANEL API
app.post("/admin",(req,res)=>{
  let { key } = req.body

  if(key !== ADMIN_KEY){
    return res.json({ error:"No access" })
  }

  res.json(users)
})

const PORT = process.env.PORT || 3000
app.listen(PORT,()=>console.log("Server running",PORT))
const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

let balance = {}

function getBalance(id){
  if(!balance[id]) balance[id] = 100
  return balance[id]
}

app.get("/balance/:id", (req,res)=>{
  res.json({ coin: getBalance(req.params.id) })
})

app.post("/spin", (req,res)=>{
  let id = req.body.id

  let rewards = [10, 20, 50, 100, 0]
  let win = rewards[Math.floor(Math.random() * rewards.length)]

  balance[id] = getBalance(id) + win

  res.json({
    win,
    balance: balance[id]
  })
})

// ✅ MUHIM QISM (Render FIX)
const PORT = process.env.PORT || 3000

app.listen(PORT, ()=>{
  console.log("🚀 Server ishladi", PORT)
})
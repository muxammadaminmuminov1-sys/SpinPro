console.log("FINAL BOSS BOT ACTIVE")

require("dotenv").config()

const TelegramBot = require("node-telegram-bot-api")

const TOKEN = process.env.BOT_TOKEN

if(!TOKEN){
  console.log("❌ BOT_TOKEN topilmadi!")
  process.exit(1)
}

const bot = new TelegramBot(TOKEN, { polling: true })

const URL = "https://YOUR-RENDER.onrender.com"

require("dotenv").config()
bot.onText(/\/start/, (msg)=>{
  bot.sendMessage(msg.chat.id,"👑 FINAL BOSS CASINO",{
    reply_markup:{
      inline_keyboard:[
        [{
          text:"🚀 Enter FINAL BOSS",
          web_app: {
  url: "https://your-app.onrender.com/"
}
        }]
      ]
    }
  })
})

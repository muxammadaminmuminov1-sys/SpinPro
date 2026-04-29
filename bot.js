console.log("FINAL BOSS BOT ACTIVE")

require("dotenv").config()

const TelegramBot = require("node-telegram-bot-api")

const TOKEN = process.env.BOT_TOKEN

if(!TOKEN){
  console.log("❌ BOT_TOKEN topilmadi!")
  process.exit(1)
}

const bot = new TelegramBot(TOKEN, { polling: true })

const URL = "https://spinpro.onrender.com"

require("dotenv").config()
bot.onText(/\/start/, (msg)=>{
  bot.sendMessage(msg.chat.id,"👑 SpinPro o'yinga xush kelibsiz!",{
    reply_markup:{
      inline_keyboard:[
        [{
          text:"🚀 O'yinga kirish.",
          web_app: {
  url: "https://spinpro.onrender.com"
}
        }]
      ]
    }
  })
})

const TelegramBot = require("node-telegram-bot-api")

const TOKEN = "8627919571:AAEb6tP0gbSFPlXGOKs9kGP1QOoTTI0Si6k"

const bot = new TelegramBot(TOKEN, { polling: true })

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "🎮 O‘yinga xush kelibsiz!", {
    reply_markup: {
      inline_keyboard: [[
        {
          text: "🎡 Game ochish",
web_app: {
  url: "https://coin-game-umqa.onrender.com"
}
        }
      ]]
    }
  })
})


console.log("🤖 Bot ishlayapti...")
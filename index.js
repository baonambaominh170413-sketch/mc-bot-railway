const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
  host: 'khoaitaysmp.progamer.me',     // ← Đổi thành IP/subdomain server mày (Quvo hay PowerupStack)
  port: 23445,              // ← Port dashboard
  username: 'BotRailwayVN', // ← Tên bot tùy thích
  version: '1.21.11'         // ← Version MC server mày
})

bot.on('login', () => {
  console.log('✅ Bot Railway.app join thành công!')
  bot.chat('Bot Railway AFK online 24/7 đây anh em! 👻')
})

// Anti-AFK: move + jump ngẫu nhiên mỗi 5s
setInterval(() => {
  const dirs = ['forward', 'back', 'left', 'right']
  const dir = dirs[Math.floor(Math.random() * dirs.length)]
  bot.setControlState(dir, true)
  setTimeout(() => bot.setControlState(dir, false), 800)
  bot.setControlState('jump', true)
  setTimeout(() => bot.setControlState('jump', false), 200)
}, 5000)

// Auto reconnect nếu disconnect
bot.on('end', () => {
  console.log('🔄 Disconnect, reconnect sau 5s...')
  setTimeout(() => bot.end(), 5000)
})

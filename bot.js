const mineflayer = require('mineflayer')
const http = require('http')

http.createServer((req, res) => {
  res.write('Bot is running!')
  res.end()
}).listen(process.env.PORT || 3000)

const options = {
  host: 'thetokensmp.mcsh.gg',
  port: 25565, // Agar MCServerHost par port alag hai (jaise 25565 ke alawa kuch aur), toh yahan badal dena
  username: 'AFK_Bot_01',
  version: false
}

function createBot() {
  const bot = mineflayer.createBot(options)

  bot.on('login', () => console.log('Bot server mein aa gaya!'))

  bot.on('spawn', () => {
    setInterval(() => {
      const actions = ['forward', 'back', 'left', 'right', 'jump']
      const act = actions[Math.floor(Math.random() * actions.length)]
      bot.setControlState(act, true)
      setTimeout(() => bot.setControlState(act, false), 500)
    }, 30000)
  })

  bot.on('end', () => {
    console.log('Disconnect hua, 10 sec mein wapas judega...')
    setTimeout(createBot, 10000)
  })

  bot.on('error', (err) => console.log('Error:', err.message))
}

createBot()

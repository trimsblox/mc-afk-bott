const dns = require('dns')
dns.setDefaultResultOrder('ipv4first')

const mineflayer = require('mineflayer')
const http = require('http')
const net = require('net')

http.createServer((req, res) => {
  res.write('Bot is running!')
  res.end()
}).listen(process.env.PORT || 3000)

const options = {
  host: '148.113.1.60',
  port: 13561,
  username: 'AFK_Bot_01',
  version: false,
  connect: (client) => {
    client.setSocket(net.connect({
      host: '148.113.1.60',
      port: 13561,
      family: 4
    }))
  }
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

  bot.on('kicked', (reason) => console.log('KICKED:', reason))

  bot.on('end', (reason) => {
    console.log('Disconnect hua, reason:', reason, '| 10 sec mein wapas judega...')
    setTimeout(createBot, 10000)
  })

  bot.on('error', (err) => console.log('Error:', err.message))
}

createBot()

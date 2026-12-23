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
  username: 'owner',
  version: false,
  checkTimeoutInterval: 60000, // 60 sec tak ping spike jhel lega
  connect: (client) => {
    client.setSocket(net.connect({
      host: '148.113.1.60',
      port: 13561,
      family: 4
    }))
  }
}

let bot = null
let antiAfkInterval = null
let reconnectTimeout = null

function cleanup() {
  if (antiAfkInterval) {
    clearInterval(antiAfkInterval)
    antiAfkInterval = null
  }
  if (bot) {
    bot.removeAllListeners()
    try { bot.end() } catch (e) {}
    bot = null
  }
}

function scheduleReconnect(delayMs = 35000) {
  if (reconnectTimeout) return
  console.log(`Reconnect ${delayMs / 1000} sec baad hoga...`)
  reconnectTimeout = setTimeout(() => {
    reconnectTimeout = null
    createBot()
  }, delayMs)
}

function createBot() {
  cleanup()
  bot = mineflayer.createBot(options)

  bot.on('login', () => console.log('Bot server mein aa gaya!'))

  bot.on('spawn', () => {
    if (antiAfkInterval) clearInterval(antiAfkInterval)
    antiAfkInterval = setInterval(() => {
      if (!bot) return
      // Halka sa head ghumayega aur jump karega (AFK kick se bachne ke liye)
      const yaw = Math.random() * Math.PI * 2
      bot.look(yaw, 0, true).catch(() => {})
      bot.setControlState('jump', true)
      setTimeout(() => {
        if (bot) bot.setControlState('jump', false)
      }, 400)
    }, 15000)
  })

  bot.on('kicked', (reason) => console.log('KICKED:', reason))

  bot.on('end', (reason) => {
    console.log('Disconnect hua, reason:', reason)
    cleanup()
    scheduleReconnect(35000)
  })

  bot.on('error', (err) => {
    console.log('Error:', err.message)
  })
}

createBot()

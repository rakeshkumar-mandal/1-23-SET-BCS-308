require('dotenv').config({ path: __dirname + '/.env' })
const axios = require('axios')
const { Log } = require('../logging_middleware/index')

const TOKEN = process.env.ACCESS_TOKEN

async function fetchNotifications() {
  await Log("backend", "info", "api", "Fetching notifications from server")
  
  const res = await axios.get(
    'http://20.207.122.201/evaluation-service/notifications',
    {
      headers: { Authorization: `Bearer ${TOKEN}` }
    }
  )
  return res.data.notifications
}

function getTypeWeight(type) {
  if (type === "Placement") return 3
  if (type === "Result") return 2
  return 1
}

function getPriorityScore(notification) {
  const typeScore = getTypeWeight(notification.Type) * 1000000000
  const timeScore = new Date(notification.Timestamp).getTime()
  return typeScore + timeScore
}

async function getTopNotifications(n = 10) {
  const notifications = await fetchNotifications()
  
  await Log("backend", "info", "service", `Total notifications fetched: ${notifications.length}`)
  
  const sorted = notifications.sort((a, b) =>
    getPriorityScore(b) - getPriorityScore(a)
  )
  
  const top = sorted.slice(0, n)
  
  await Log("backend", "info", "service", `Top ${n} notifications selected`)
  
  return top
}

getTopNotifications(10).then(top => {
  console.log(`\n===== TOP 10 PRIORITY NOTIFICATIONS =====\n`)
  top.forEach((n, i) => {
    console.log(`${i + 1}. [${n.Type}] ${n.Message} — ${n.Timestamp}`)
  })
})
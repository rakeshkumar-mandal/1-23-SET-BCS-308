require('dotenv').config({ path: __dirname + '/.env' })
const axios = require('axios')

async function Log(stack, level, pkg, message) {
  try {
    await axios.post(
      'http://20.207.122.201/evaluation-service/logs',
      {
        stack: stack,
        level: level,
        package: pkg,
        message: message
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.ACCESS_TOKEN}`,
          'Content-Type': 'application/json'
        }
      }
    )
    console.log(`[${level.toUpperCase()}] ${stack}/${pkg}: ${message}`)
  } catch (error) {
    console.error('Logging failed:', error.message)
  }
}

module.exports = { Log }
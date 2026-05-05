require('dotenv').config({ path: __dirname + '/.env' })
const express = require('express')
const cors = require('cors')
const axios = require('axios')
const { Log } = require('../logging_middleware/index')

const app = express()
app.use(cors())

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJyYWtlc2hfbWFuZGFsMjNAbWFuYXZyYWNobmEubmV0IiwiZXhwIjoxNzc3OTc1MDcxLCJpYXQiOjE3Nzc5NzQxNzEsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiIxNjAyOGVhOC04OGY4LTRiMzUtOGI4Mi1jNTdhYTgwNmU2MDAiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJyYWtlc2gga3VtYXIgbWFuZGFsIiwic3ViIjoiZmI3YmQzZDMtNTQ0Mi00Mjk0LWE0ODYtYjFiOTNmMWIwNTA1In0sImVtYWlsIjoicmFrZXNoX21hbmRhbDIzQG1hbmF2cmFjaG5hLm5ldCIsIm5hbWUiOiJyYWtlc2gga3VtYXIgbWFuZGFsIiwicm9sbE5vIjoiMS0yMy1zZXQtYmNzLTMwOCIsImFjY2Vzc0NvZGUiOiJYanZUWngiLCJjbGllbnRJRCI6ImZiN2JkM2QzLTU0NDItNDI5NC1hNDg2LWIxYjkzZjFiMDUwNSIsImNsaWVudFNlY3JldCI6IllQS1FTUE5yd0paalZOSE0ifQ.RXgwykA4L55q66x8zc18QpUAt6sQb--oNjpisedY64g"



app.get('/api/notifications', async (req, res) => {
  try {
    await Log("backend", "info", "api", "Fetching notifications")
    
    const response = await axios.get(
      'http://20.207.122.201/evaluation-service/notifications',
      {
        headers: { Authorization: `Bearer ${TOKEN}` },
        params: req.query
      }
    )
    
    await Log("backend", "info", "api", `Fetched ${response.data.notifications.length} notifications`)
    res.json(response.data)
    
  } catch (error) {
    await Log("backend", "error", "api", `Failed: ${error.message}`)
    res.status(500).json({ error: error.message })
  }
})

app.listen(5000, () => {
  console.log('Backend running on http://localhost:5000')
})
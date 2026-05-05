import axios from 'axios'

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJyYWtlc2hfbWFuZGFsMjNAbWFuYXZyYWNobmEubmV0IiwiZXhwIjoxNzc3OTczOTEwLCJpYXQiOjE3Nzc5NzMwMTAsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI1N2NkZDUzZi03YTNlLTQ5NGUtYTlkZi1hNjk1OTUzODUwYjciLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJyYWtlc2gga3VtYXIgbWFuZGFsIiwic3ViIjoiZmI3YmQzZDMtNTQ0Mi00Mjk0LWE0ODYtYjFiOTNmMWIwNTA1In0sImVtYWlsIjoicmFrZXNoX21hbmRhbDIzQG1hbmF2cmFjaG5hLm5ldCIsIm5hbWUiOiJyYWtlc2gga3VtYXIgbWFuZGFsIiwicm9sbE5vIjoiMS0yMy1zZXQtYmNzLTMwOCIsImFjY2Vzc0NvZGUiOiJYanZUWngiLCJjbGllbnRJRCI6ImZiN2JkM2QzLTU0NDItNDI5NC1hNDg2LWIxYjkzZjFiMDUwNSIsImNsaWVudFNlY3JldCI6IllQS1FTUE5yd0paalZOSE0ifQ.rWDMUkx13qanR9iuxpVwmU_2J9TnT0gb2zwYqKgMehU"
const BASE_URL = "http://localhost:5000/api"

export async function fetchNotifications(limit, page, notification_type) {
  const params = {}
  if (limit) params.limit = limit
  if (page) params.page = page
  if (notification_type) params.notification_type = notification_type

  const res = await axios.get(`${BASE_URL}/notifications`, {
    headers: { Authorization: `Bearer ${TOKEN}` },
    params
  })
  return res.data.notifications
}

export function getTypeWeight(type) {
  if (type === "Placement") return 3
  if (type === "Result") return 2
  return 1
}

export function getPriorityScore(notification) {
  const typeScore = getTypeWeight(notification.Type) * 1000000000
  const timeScore = new Date(notification.Timestamp).getTime()
  return typeScore + timeScore
}

export function getTopNotifications(notifications, n = 10) {
  return [...notifications]
    .sort((a, b) => getPriorityScore(b) - getPriorityScore(a))
    .slice(0, n)
}
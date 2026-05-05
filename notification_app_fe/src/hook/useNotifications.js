import { useState, useEffect } from 'react'
import { fetchNotifications } from '../api/notifications'

export function useNotifications(notification_type) {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    fetchNotifications(null, null, notification_type)
      .then(data => {
        setNotifications(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [notification_type])

  return { notifications, loading, error }
}
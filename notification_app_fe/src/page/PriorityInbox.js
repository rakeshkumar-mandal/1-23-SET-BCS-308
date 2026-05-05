import React, { useState } from 'react'
import {
  Container, Typography, Box,
  CircularProgress, TextField
} from '@mui/material'
import { useNotifications } from '../hook/useNotifications'
import { getTopNotifications } from '../api/notifications'
import NotificationCard from '../components/NotificationCard'

export default function PriorityInbox() {
  const [topN, setTopN] = useState(10)
  const [viewed, setViewed] = useState(() => {
    const saved = localStorage.getItem('viewedNotifications')
    return saved ? JSON.parse(saved) : []
  })

  const { notifications, loading, error } = useNotifications(null)
  const topNotifications = getTopNotifications(notifications, topN)

  const markViewed = (id) => {
    const updated = [...new Set([...viewed, id])]
    setViewed(updated)
    localStorage.setItem('viewedNotifications', JSON.stringify(updated))
  }

  if (loading) return (
    <Box display="flex" justifyContent="center" mt={4}>
      <CircularProgress />
    </Box>
  )

  if (error) return (
    <Typography color="error" mt={4} textAlign="center">
      Error: {error}
    </Typography>
  )

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h5" fontWeight="bold" mb={2}>
        Priority Inbox
      </Typography>
      <Box mb={2}>
        <TextField
          label="Show top N notifications"
          type="number"
          size="small"
          value={topN}
          onChange={e => setTopN(Number(e.target.value))}
          inputProps={{ min: 1, max: 50 }}
        />
      </Box>
      <Typography variant="body2" color="text.secondary" mb={2}>
        Showing top {topN} — Placement &gt; Result &gt; Event
      </Typography>
      {topNotifications.map((n, i) => (
        <Box key={n.ID} onClick={() => markViewed(n.ID)}>
          <Box display="flex" alignItems="center" gap={1}>
            <Typography variant="body2" color="text.secondary" minWidth={24}>
              #{i + 1}
            </Typography>
            <Box flex={1}>
              <NotificationCard
                notification={n}
                isViewed={viewed.includes(n.ID)}
              />
            </Box>
          </Box>
        </Box>
      ))}
    </Container>
  )
}
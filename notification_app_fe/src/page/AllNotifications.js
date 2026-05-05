import React, { useState } from 'react'
import { Container, Typography, Box, CircularProgress } from '@mui/material'
import { useNotifications } from '../hook/useNotifications'
import NotificationCard from '../components/NotificationCard'
import FilterBar from '../components/FilterBar'

export default function AllNotifications() {
  const [filter, setFilter] = useState('All')
  const [viewed, setViewed] = useState(() => {
    const saved = localStorage.getItem('viewedNotifications')
    return saved ? JSON.parse(saved) : []
  })

  const type = filter === 'All' ? null : filter
  const { notifications, loading, error } = useNotifications(type)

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
        All Notifications
      </Typography>
      <FilterBar selected={filter} onSelect={setFilter} />
      <Typography variant="body2" color="text.secondary" mb={2}>
        {notifications.length} notifications
      </Typography>
      {notifications.map(n => (
        <Box key={n.ID} onClick={() => markViewed(n.ID)}>
          <NotificationCard
            notification={n}
            isViewed={viewed.includes(n.ID)}
          />
        </Box>
      ))}
    </Container>
  )
}
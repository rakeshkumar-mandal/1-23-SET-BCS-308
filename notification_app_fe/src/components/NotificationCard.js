import React from 'react'
import { Card, CardContent, Typography, Chip, Box } from '@mui/material'

export default function NotificationCard({ notification, isViewed }) {
  const colors = {
    Placement: 'success',
    Result: 'warning',
    Event: 'info'
  }

  return (
    <Card sx={{
      mb: 1.5,
      opacity: isViewed ? 0.6 : 1,
      borderLeft: isViewed ? '4px solid gray' : '4px solid #1976d2',
      backgroundColor: isViewed ? '#f5f5f5' : '#fff'
    }}>
      <CardContent sx={{ py: 1.5, '&:last-child': { pb: 1.5 } }}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography
            variant="body1"
            fontWeight={isViewed ? 'normal' : 'bold'}
          >
            {notification.Message}
          </Typography>
          <Chip
            label={notification.Type}
            color={colors[notification.Type]}
            size="small"
          />
        </Box>
        <Typography variant="caption" color="text.secondary">
          {new Date(notification.Timestamp).toLocaleString()}
        </Typography>
      </CardContent>
    </Card>
  )
}
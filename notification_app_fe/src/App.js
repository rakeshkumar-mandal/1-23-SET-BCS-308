import React, { useState } from 'react'
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material'
import AllNotifications from './page/AllNotifications'
import PriorityInbox from './page/PriorityInbox'

export default function App() {
  const [page, setPage] = useState('all')

  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Campus Notifications
          </Typography>
          <Button
            color="inherit"
            variant={page === 'all' ? 'outlined' : 'text'}
            onClick={() => setPage('all')}
            sx={{ mr: 1 }}
          >
            All Notifications
          </Button>
          <Button
            color="inherit"
            variant={page === 'priority' ? 'outlined' : 'text'}
            onClick={() => setPage('priority')}
          >
            Priority Inbox
          </Button>
        </Toolbar>
      </AppBar>

      {page === 'all' ? <AllNotifications /> : <PriorityInbox />}
    </Box>
  )
}
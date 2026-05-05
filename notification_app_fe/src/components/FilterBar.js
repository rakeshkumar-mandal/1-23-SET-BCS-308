import React from 'react'
import { Box, Button } from '@mui/material'

const filters = ['All', 'Placement', 'Result', 'Event']

export default function FilterBar({ selected, onSelect }) {
  return (
    <Box display="flex" gap={1} mb={2} flexWrap="wrap">
      {filters.map(f => (
        <Button
          key={f}
          variant={selected === f ? 'contained' : 'outlined'}
          size="small"
          onClick={() => onSelect(f)}
        >
          {f}
        </Button>
      ))}
    </Box>
  )
}
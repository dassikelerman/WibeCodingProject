import React from 'react'
import { Box, Typography, Stack } from '@mui/material'
import { BookOpen, CheckCircle, Shuffle, Trophy } from 'lucide-react'
import { observer } from 'mobx-react-lite'
import store from '../stores/TehillimStore'

function hexToRgba(hex: string, alpha: number): string {
  let c = hex.replace('#', '')
  if (c.length === 3) c = c.split('').map((x) => x + x).join('')
  const num = parseInt(c, 16)
  const r = (num >> 16) & 255
  const g = (num >> 8) & 255
  const b = num & 255
  return `rgba(${r},${g},${b},${alpha})`
}

const cardData = [
  {
    label: 'פרקים בקריאה',
    value: () => store.readingChapters.length,
    color: '#2196f3',
    icon: <BookOpen size={20} color="#2196f3" style={{ marginTop: -2 }} />,
  },
  {
    label: 'פרקים שנקראו',
    value: () => `${store.completedCount} מתוך 150`,
    color: '#22c55e',
    icon: <CheckCircle size={24} color="#22c55e" />,
  },
  {
    label: 'נשארו להגרלה',
    value: () => store.availableChapters.length,
    color: '#fb923c',
    icon: <Shuffle size={24} color="#fb923c" />,
  },
  {
    label: 'ספרים שהושלמו',
    value: () => store.booksCompleted,
    color: '#a259e6',
    icon: <Trophy size={24} color="#a259e6" />,
  },
]


function StatusDashboard() {
  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        gap: 2,
        direction: 'rtl',
        py: 1,
        overflowX: 'hidden',
      }}
    >
      {cardData.map((card) => (
        <Box
          key={card.label}
          sx={{
            bgcolor: '#fff',
            border: `3px solid ${hexToRgba(card.color, 0.12)}`,
            boxShadow: `0 1px 6px 0 ${hexToRgba(card.color, 0.08)}`,
            borderRadius: 3.5,
            py: 1.7,
            px: 1.5,
            minHeight: '97px',
            minWidth: 0,
            maxWidth: 260,
            width: '100%',
            flex: 1.1,
            mx: 0,
            transition: 'box-shadow 0.3s ease',
            overflow: 'hidden',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            '&:hover': {
              boxShadow: '0px 3px 5px -2px rgba(0, 0, 0, 0.2)',
            },
          }}
        >
          {card.label === 'פרקים שנקראו' ? (
            <Box sx={{
              position: 'absolute',
              right: 24,
              top: 18,
              width: 36,
              height: 36,
              borderRadius: '10px',
              background: hexToRgba(card.color, 0.12),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}>{card.icon}</Box>
          ) : (
            <Box sx={{
              position: 'absolute',
              right: 16,
              top: 18,
              width: 36,
              height: 36,
              borderRadius: '10px',
              background: hexToRgba(card.color, 0.12),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}>{card.icon}</Box>
          )}
          <Box sx={{ display: 'flex', flex: 1, justifyContent: 'center', zIndex: 1 }}>
            {card.label === 'פרקים שנקראו' && (
              <Box sx={{ width: 24, mr: 1.5, display: 'inline-block' }} />
            )}
            <Stack direction="column" alignItems="flex-start" justifyContent="center" spacing={0.5} sx={{ minWidth: 0 }}>
              <Typography variant="subtitle2" sx={{ color: '#888', fontWeight: 500, fontSize: 16, textAlign: 'right', minWidth: 0, px: 0, pt: 0 }}>
                {card.label}
              </Typography>
              <Typography variant="h4" sx={{ color: '#222', fontWeight: 600, fontSize: 25, textAlign: 'right', lineHeight: 1.1, mt: 0, px: 0 }}>
                {card.value()}
              </Typography>
            </Stack>
          </Box>
        </Box>
      ))}
    </Box>
  )
}

export default observer(StatusDashboard)



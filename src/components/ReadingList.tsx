import React from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import { BookOpen, Eye, CheckCircle } from 'lucide-react'
import { numberToHebrew, numberToHebrewWithGeresh } from '../utils/gematria'

type ChapterEntry = { id: number }

type Props = {
  chapters: ChapterEntry[]
  onView: (id: number) => void
  onComplete: (id: number) => void
  viewingChapterId?: number | null
}

export default function ReadingList({ chapters, onView, onComplete, viewingChapterId }: Props) {
  return (
    <Box sx={{ direction: 'rtl' }}>
      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2.5, justifyContent: 'flex-start' }}>
        <BookOpen size={24} color="#0EA5E9" style={{ marginLeft: '8px' }} />
        <Typography 
          variant="h6" 
          sx={{ 
            fontSize: '1.3rem',
            fontWeight: 500,
            color: '#000000'
          }}
        >
          פרקים בקריאה
        </Typography>
        <Box
          sx={{
            bgcolor: '#E0F2FE',
            borderRadius: '50%',
            width: 32,
            height: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Typography 
            sx={{ 
              fontSize: '0.95rem',
              fontWeight: 500,
              color: '#0EA5E9'
            }}
          >
            {chapters.length}
          </Typography>
        </Box>
      </Stack>

      <Stack spacing={1.5} sx={{ direction: 'rtl' }}>
        {chapters.length === 0 && (
          <Typography 
            color="text.secondary" 
            sx={{ 
              textAlign: 'center',
              py: 2
            }}
          >
            רשימת הקריאה ריקה
          </Typography>
        )}
        {chapters.map((c) => {
          const isViewing = viewingChapterId === c.id
          return (
            <Card 
              key={c.id} 
              sx={{ 
                border: isViewing ? '2px solid #7DD3FC' : '2px solid #F3F4F6',
                borderRadius: 2,
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
                bgcolor: isViewing ? '#E0F2FE' : '#FFFFFF',
                transition: 'all 0.2s ease'
              }}
            >
              <CardContent sx={{ py: 1.5, px: 0, '&:last-child': { pb: 1.5 } }}>
                <Stack direction="row" alignItems="center">
                  <Box
                    sx={{
                      bgcolor: isViewing ? '#0EA5E9' : '#F3F4F6',
                      width: 48,
                      height: 48,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: '8px',
                      ml: 1,
                      mr: 1.5,
                      transition: 'background-color 0.2s ease'
                    }}
                  >
                    <Typography 
                      sx={{ 
                        fontSize: '1.05rem',
                        fontWeight: 600,
                        color: isViewing ? '#FFFFFF' : '#4B5563'
                      }}
                    >
                      {numberToHebrew(c.id)}
                    </Typography>
                  </Box>
                  <Typography 
                    sx={{ 
                      fontSize: '1.05rem',
                      fontWeight: 500,
                      color: '#1F2937',
                      flex: 1
                    }}
                  >
                    פרק {numberToHebrewWithGeresh(c.id)}
                  </Typography>
                  <Stack direction="row" spacing={2} sx={{ px: 2 }}>
                    <Button
                      size="small"
                      onClick={() => onView(c.id)}
                      startIcon={<Eye size={15} />}
                      disableRipple
                      sx={{
                        fontSize: '0.85rem',
                        color: '#0EA5E9',
                        bgcolor: 'transparent',
                        textTransform: 'none',
                        minWidth: 'auto',
                        px: 1,
                        gap: 0.5,
                        '&:hover': {
                          bgcolor: '#E0F2FE'
                        },
                        '&:active': {
                          bgcolor: '#E0F2FE !important'
                        }
                      }}
                    >
                      צפייה
                    </Button>
                    <Button
                      size="small"
                      onClick={() => onComplete(c.id)}
                      startIcon={<CheckCircle size={15} />}
                      disableRipple
                      sx={{
                        fontSize: '0.85rem',
                        color: '#22C55E',
                        bgcolor: 'transparent',
                        textTransform: 'none',
                        minWidth: 'auto',
                        px: 1,
                        gap: 0.5,
                        '&:hover': {
                          bgcolor: '#DCFCE7'
                        },
                        '&:active': {
                          bgcolor: '#DCFCE7 !important'
                        }
                      }}
                    >
                      סיימתי
                    </Button>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          )
        })}
      </Stack>
    </Box>
  )
}

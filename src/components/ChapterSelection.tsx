import React, { useState, useRef } from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Stack from '@mui/material/Stack'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import { Sparkles, Shuffle, List, ChevronUp, ChevronDown, Check, RefreshCw } from 'lucide-react'
import { numberToHebrew } from '../utils/gematria'
import store from '../stores/TehillimStore'

type Props = {
  onRoll: () => number | null
  onConfirmPick: (id: number) => void
}

export default function ChapterSelection({ onRoll, onConfirmPick }: Props) {
  const [rolled, setRolled] = useState<number | null>(null)
  const [showInput, setShowInput] = useState(false)
  const [selectOpen, setSelectOpen] = useState(false)
  const [openUpward, setOpenUpward] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const scrollIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const inputBoxRef = useRef<HTMLDivElement>(null)

  const roll = () => {
    const id = onRoll()
    setRolled(id)
  }

  const confirmRolled = () => {
    if (rolled !== null) {
      onConfirmPick(rolled)
      setRolled(null)
    }
  }

  const handleManualSelection = (id: number) => {
    onConfirmPick(id)
    setShowInput(false)
    setSelectOpen(false)
    setIsAnimating(false)
  }

  const toggleShowInput = () => {
    if (!showInput) {
      setShowInput(true)
      setIsAnimating(true)
    } else {
      setIsAnimating(false)
      setTimeout(() => setShowInput(false), 300)
    }
    setSelectOpen(false)
  }

  const toggleSelectOpen = () => {
    if (!selectOpen && inputBoxRef.current) {
      const rect = inputBoxRef.current.getBoundingClientRect()
      const spaceBelow = window.innerHeight - rect.bottom
      const spaceAbove = rect.top
      const dropdownHeight = 300
      
      setOpenUpward(spaceBelow < dropdownHeight && spaceAbove > spaceBelow)
    }
    setSelectOpen(!selectOpen)
  }

  const startScroll = (direction: 'up' | 'down') => {
    if (!scrollContainerRef.current) return

    scrollIntervalRef.current = setInterval(() => {
      if (scrollContainerRef.current) {
        if (direction === 'up') {
          scrollContainerRef.current.scrollTop -= 5
        } else {
          scrollContainerRef.current.scrollTop += 5
        }
      }
    }, 20)
  }

  const stopScroll = () => {
    if (scrollIntervalRef.current) {
      clearInterval(scrollIntervalRef.current)
      scrollIntervalRef.current = null
    }
  }

  if (rolled !== null) {
    return (
      <Card 
        sx={{ 
          background: 'linear-gradient(to bottom right, #FFFAEB 0%, #FFFFFD 40%, #FFFFFF 70%)',
          border: '2px solid rgba(253, 230, 138, 0.3)',
          borderRadius: 3.5,
          boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
          overflow: 'visible'
        }}
      >
        <CardContent sx={{ py: 1.75, px: 3, overflow: 'visible' }}>
          <Stack spacing={1.2} direction="column" alignItems="center" sx={{ overflow: 'visible' }}>
            <Box sx={{ pt: '2px' }} />
            <Box
              sx={{
                bgcolor: '#FFF4DC',
                borderRadius: 8,
                px: 2.5,
                py: 0.75,
                display: 'flex',
                alignItems: 'center',
                gap: 1
              }}
            >
              <Typography
                sx={{
                  fontSize: '1rem',
                  fontWeight: 500,
                  color: '#92400E'
                }}
              >
                הגרלת פרקים
              </Typography>
              <Sparkles size={18} color="#F59E0B" />
            </Box>

            <Box sx={{ height: '20px' }} />

            <Typography
              sx={{
                fontSize: '0.95rem',
                color: '#6B7280',
                textAlign: 'center',
                direction: 'rtl',
                mb: 0.5,
                mt: 0.5
              }}
            >
              הפרק שהוגרל:
            </Typography>

            <Box
              sx={{
                border: '2px solid #FCD34D',
                borderRadius: 3,
                px: 4,
                py: 0.5,
                bgcolor: '#FFFFFF',
                minWidth: 240,
                mt: 0
              }}
            >
              <Typography
                sx={{
                  fontSize: '3.2rem',
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #FBBF24 0%, #F59E0B 50%, #F97316 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  textAlign: 'center',
                  direction: 'rtl',
                  letterSpacing: '0.05em'
                }}
              > {(() => {
                  const hebrewNum = numberToHebrew(rolled)
                  if (hebrewNum.length === 2) {
                    return `פרק ${hebrewNum[0]}"${hebrewNum[1]}`
                  } else if (hebrewNum.length === 3) {
                    return `פרק ${hebrewNum[0]}${hebrewNum[1]}"${hebrewNum[2]}`
                  } else {
                    return `פרק ${hebrewNum}'`
                  }
                })()}
              </Typography>
            </Box>

            <Stack direction="row" spacing={1.5} sx={{ justifyContent: 'center', width: '100%', pt: 3.5 }}>
              <Button 
                variant="outlined" 
                onClick={roll}
                endIcon={<RefreshCw size={18} color="#000000" />}
                disableRipple
                sx={{ 
                  border: '2px solid #E5E7EB',
                  color: '#000000',
                  fontSize: '1rem',
                  fontWeight: 500,
                  bgcolor: '#FFFFFF',
                  minWidth: 175,
                  px: 3,
                  py: 0.6,
                  borderRadius: 2,
                  transition: 'all 0.3s ease',
                  '&:hover': { 
                    border: '2px solid #E5E7EB',
                    bgcolor: '#F9FAFB'
                  }
                }}
              >
                הגרילו פרק אחר
              </Button>
              <Button 
                variant="contained" 
                onClick={confirmRolled}
                endIcon={<Check size={18} />}
                disableRipple
                sx={{ 
                  background: 'linear-gradient(135deg, #059669 0%, #10B981 100%)',
                  fontSize: '1rem',
                  fontWeight: 500,
                  color: '#FFFFFF',
                  minWidth: 175,
                  px: 3,
                  py: 0.6,
                  borderRadius: 2,
                  boxShadow: 'none',
                  transition: 'all 0.3s ease',
                  '&:hover': { 
                    background: 'linear-gradient(135deg, #047857 0%, #059669 100%)',
                    boxShadow: '0 2px 4px 0 rgba(5, 150, 105, 0.3)'
                  }
                }}
              >
                אני לוקח את הפרק
              </Button>
            </Stack>
            <Box sx={{ pb: '0px' }} />
          </Stack>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card 
      sx={{ 
        background: 'linear-gradient(to bottom right, #FFFAEB 0%, #FFFFFD 40%, #FFFFFF 70%)',
        border: '2px solid rgba(253, 230, 138, 0.3)',
        borderRadius: 3.5,
        boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        overflow: 'visible'
      }}
    >
      <CardContent sx={{ py: 1.75, px: 3, overflow: 'visible' }}>
        <Stack spacing={2.5} direction="column" alignItems="center" sx={{ overflow: 'visible' }}>
          <Box sx={{ pt: '2px' }} />
          <Box
            sx={{
              bgcolor: '#FFF4DC',
              borderRadius: 8,
              px: 2.5,
              py: 0.75,
              display: 'flex',
              alignItems: 'center',
              gap: 1
            }}
          >
            <Typography
              sx={{
                fontSize: '1rem',
                fontWeight: 500,
                color: '#92400E'
              }}
            >
              הגרלת פרקים
            </Typography>
            <Sparkles size={18} color="#F59E0B" />
          </Box>

          <Typography
            sx={{
              fontSize: '1.05rem',
              color: '#6B7280',
              textAlign: 'center',
              px: 1
            }}
          >
            לחצו להגרלת פרק תהילים אקראי או בחרו פרק מסוים
          </Typography>

          <Stack direction="row" spacing={1.5} sx={{ justifyContent: 'center', width: '100%' }}>
            <Button 
              variant="outlined" 
              onClick={toggleShowInput}
              endIcon={<List size={20} />}
              disableRipple
              disableFocusRipple
              sx={{ 
                border: '2px solid rgba(59, 130, 246, 0.15)',
                color: '#1E40AF',
                fontSize: '1.2rem',
                fontWeight: 500,
                bgcolor: '#FFFFFF',
                minWidth: 195,
                px: 3.2,
                py: 0.9,
                borderRadius: 3,
                transition: 'background-color 0.3s ease, border-color 0.3s ease',
                '&:hover': { 
                  border: '2px solid rgba(59, 130, 246, 0.15)',
                  bgcolor: '#EFF6FF !important'
                },
                '&:active': {
                  bgcolor: '#EFF6FF !important',
                  border: '2px solid rgba(59, 130, 246, 0.15)'
                }
              }}
            >
              בחרו פרק מסוים
            </Button>
            <Button 
              variant="contained" 
              onClick={roll}
              endIcon={<Shuffle size={20} />}
              sx={{ 
                background: 'linear-gradient(135deg, #FBBF24 0%, #F59E0B 50%, #F97316 100%)',
                fontSize: '1.2rem',
                fontWeight: 500,
                color: '#FFFFFF',
                minWidth: 195,
                px: 3.2,
                py: 0.9,
                borderRadius: 3,
                boxShadow: '0 2px 4px 0 rgba(251, 146, 60, 0.3)',
                '&:hover': { 
                  background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 50%, #EA580C 100%)',
                  boxShadow: '0 4px 8px 0 rgba(249, 115, 22, 0.5)'
                }
              }}
            >
              הגרילו פרק
            </Button>
          </Stack>
          <Box sx={{ pb: '0px' }} />

          <Box
            sx={{
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
              maxHeight: isAnimating ? '500px' : '0px',
              opacity: isAnimating ? 1 : 0,
              overflow: isAnimating ? 'visible' : 'hidden',
              transition: 'max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.35s cubic-bezier(0.4, 0, 0.2, 1), margin-top 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
              mt: isAnimating ? 2 : 0
            }}
          >
            {showInput && (
              <Box
                sx={{
                  width: '100%',
                  maxWidth: 320,
                  position: 'relative'
                }}
              >
              <Box
                ref={inputBoxRef}
                onClick={toggleSelectOpen}
                sx={{
                  bgcolor: '#FFFFFF',
                  border: selectOpen ? '2px solid #000000' : '2px solid rgba(59, 130, 246, 0.15)',
                  borderRadius: 2,
                  px: 2,
                  py: 1.1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  '&:hover': {
                    borderColor: selectOpen ? '#000000' : 'rgba(59, 130, 246, 0.25)',
                    bgcolor: '#F9FAFB'
                  }
                }}
              >
                <Typography
                  sx={{
                    fontSize: '1.05rem',
                    color: '#9CA3AF',
                    textAlign: 'right',
                    direction: 'rtl'
                  }}
                >
                  ...בחרו פרק מהרשימה
                </Typography>
                <ChevronDown size={16} color="#6B7280" />
              </Box>

              {selectOpen && (
                <Box
                  sx={{
                    position: 'absolute',
                    width: '100%',
                    ...(openUpward ? { bottom: '100%', mb: 1 } : { top: '100%', mt: 1 }),
                    zIndex: 10
                  }}
                >
                  <Box
                    sx={{
                      bgcolor: '#FFFFFF',
                      border: '1.5px solid #E5E7EB',
                      borderRadius: 2,
                      overflow: 'hidden',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  >
                    <Box
                      onMouseEnter={() => startScroll('up')}
                      onMouseLeave={stopScroll}
                      sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        py: 0.75,
                        cursor: 'pointer',
                        transition: 'background-color 0.2s',
                        '&:hover': {
                          bgcolor: '#F9FAFB'
                        }
                      }}
                    >
                      <ChevronUp size={18} color="#9CA3AF" />
                    </Box>

                    <Box
                      ref={scrollContainerRef}
                      sx={{
                        maxHeight: 200,
                        overflowY: 'auto',
                        '&::-webkit-scrollbar': {
                          display: 'none'
                        },
                        msOverflowStyle: 'none',
                        scrollbarWidth: 'none'
                      }}
                    >
                      {store.availableChapters.map((id) => (
                        <Box
                          key={id}
                          onClick={() => handleManualSelection(id)}
                          sx={{
                            px: 3,
                            py: 1.25,
                            cursor: 'pointer',
                            fontSize: '1rem',
                            textAlign: 'center',
                            color: '#374151',
                            direction: 'rtl',
                            transition: 'all 0.15s ease',
                            '&:hover': {
                              bgcolor: '#F3F4F6'
                            }
                          }}
                        >
                          פרק {numberToHebrew(id)}'
                        </Box>
                      ))}
                    </Box>

                    <Box
                      onMouseEnter={() => startScroll('down')}
                      onMouseLeave={stopScroll}
                      sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        py: 0.75,
                        cursor: 'pointer',
                        transition: 'background-color 0.2s',
                        '&:hover': {
                          bgcolor: '#F9FAFB'
                        }
                      }}
                    >
                      <ChevronDown size={18} color="#9CA3AF" />
                    </Box>
                  </Box>
                </Box>
              )}
            </Box>
            )}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  )
}

import React from 'react'
import Stack from '@mui/material/Stack'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { BookOpen, Sparkles } from 'lucide-react'

const Header: React.FC = () => {
  return (
    <Box sx={{
      bgcolor: 'rgba(255, 255, 255, 0.75)',
      backdropFilter: 'blur(8px)',
      width: '100%',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1100,
      px: 0,
      pt: 1.25,
      pb: 0,
      m: 0,
      boxSizing: 'border-box',
    }}>
  <Stack direction="row" justifyContent="center" alignItems="flex-start" sx={{ width: '100%', pt: 1.5, pb: 1.5, m: 0, minHeight: 54 }}>
        <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mx: 'auto', justifyContent: 'center', alignItems: 'center' }}>
          <Stack spacing={0.2} sx={{ textAlign: 'center', direction: 'rtl', alignItems: 'center', justifyContent: 'center', pt: 0, pb: 1.1 }}>
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: '2.1rem',
                lineHeight: 1.1,
                background: 'linear-gradient(90deg, #FF7300 0%, #FF9800 30%, #FFC76A 50%, #FF9800 70%, #FF7300 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textFillColor: 'transparent',
                letterSpacing: 0.5,
                mb: 0,
                mt: 0,
                p: 0,
              }}
            >
              תהילים ביחד
            </Typography>
            <Stack direction="row" alignItems="center" spacing={1.1} sx={{ justifyContent: 'center' }}>
                <Sparkles size={15} style={{ color: '#A0A0A0', marginLeft: 6 }} />
              <Typography
                sx={{
                  color: '#44474f',
                  fontSize: '1.08rem',
                  fontWeight: 400,
                  textAlign: 'center',
                  lineHeight: 1.2,
                  letterSpacing: 0.1,
                  mb: 0,
                  mt: 0,
                  p: 0,
                }}
              >
                הגרלת פרקי תהילים
              </Typography>
            </Stack>
          </Stack>
            <Box sx={{
              bgcolor: '#FFB300',
              width: 42,
              height: 42,
              borderRadius: '10px',
              display: 'grid',
              placeItems: 'center',
              boxShadow: '0px 4px 10px rgba(241,143,19,0.13)',
              mt: -8
            }}>
              <BookOpen color="#fff" size={25} strokeWidth={2.1} />
            </Box>
        </Stack>
      </Stack>
      <Box sx={{
        width: '100vw',
        height: '0.5px',
        bgcolor: '#FFEFCF',
        position: 'absolute',
        left: '50%',
        transform: 'translateX(-50%)',
        bottom: 0,
        m: 0,
        p: 0,
        zIndex: 1,
      }} />
    </Box>
  )
}

export default Header

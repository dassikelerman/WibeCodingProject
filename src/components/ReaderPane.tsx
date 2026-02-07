import React from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import { numberToHebrewWithGeresh } from '../utils/gematria'

type Props = {
  text: string | null
  error?: boolean
  chapterId?: number | null
}

export default function ReaderPane({ text, error, chapterId }: Props) {
  if (error) {
    return (
      <Card>
        <CardContent sx={{ bgcolor: '#ffecec' }}>
          <Typography color="error">שגיאה בטעינת הפרק</Typography>
        </CardContent>
      </Card>
    )
  }

  const title = chapterId 
    ? `אזור צפייה בתוכן פרק ${numberToHebrewWithGeresh(chapterId)}` 
    : 'אזור צפייה בתוכן הפרק'

  return (
    <Card>
      <CardContent>
        <Typography 
          variant="h6" 
          sx={{ 
            textAlign: 'center'
          }}
        >
          {title}
        </Typography>
        <Typography sx={{ mt: 2, textAlign: 'center', fontSize: '1.25rem' }} color={text ? 'text.primary' : 'text.secondary'}>
          {text ?? 'בחרו פרק להצגה'}
        </Typography>
      </CardContent>
    </Card>
  )
}

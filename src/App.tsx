import React, { useState } from 'react'
import './App.css'
import { observer } from 'mobx-react-lite'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Box from '@mui/material/Box'
import store from './stores/TehillimStore'
import StatusDashboard from './components/StatusDashboard'
import ChapterSelection from './components/ChapterSelection'
import ReadingList from './components/ReadingList'
import ReaderPane from './components/ReaderPane'
import Header from './components/Header'


const App: React.FC = observer(() => {
  const [selectedText, setSelectedText] = useState<string | null>(null)
  const [viewerError, setViewerError] = useState(false)
  const [viewingChapterId, setViewingChapterId] = useState<number | null>(null)

  const pickRandom = () => {
  const id = store.peekRandomAvailable()
  if (id === null) return
    const ok = store.pickSpecificChapter(id)
    if (ok) {
      const text = store.getChapterText(id)
      if (text == null) {
        setViewerError(true)
        setSelectedText(null)
        setViewingChapterId(null)
      } else {
        setViewerError(false)
        setSelectedText(text)
        setViewingChapterId(id)
      }
    }
  }

  const pickSpecific = (id: number) => {
    const ok = store.pickSpecificChapter(id)
    if (ok) {
      const text = store.getChapterText(id)
      if (text == null) {
        setViewerError(true)
        setSelectedText(null)
        setViewingChapterId(null)
      } else {
        setViewerError(false)
        setSelectedText(text)
        setViewingChapterId(id)
      }
    }
  }

  const viewChapter = (id: number) => {
    const text = store.getChapterText(id)
    if (text == null) {
      setViewerError(true)
      setSelectedText(null)
      setViewingChapterId(null)
    } else {
      setViewerError(false)
      setSelectedText(text)
      setViewingChapterId(id)
    }
  }

  const completeChapter = (id: number) => {
    store.markAsCompleted(id)
    if (selectedText && store.getChapterText(id) === selectedText) {
      setSelectedText(null)
      setViewingChapterId(null)
    }
  }

  return (
    <>
      <Header />
      <Box
        sx={{
          background: 'linear-gradient(to bottom, #FFFDF5 0%, #FFFFFE 45%, #FFFFFF 75%)',
          minHeight: '100vh',
          pb: 3
        }}
      >
        <Container 
          disableGutters 
          sx={{ 
            width: '100%', 
            maxWidth: '1000px !important', 
            mx: 'auto', 
            pt: 16
          }}
        >
          <Stack spacing={3}>
            <StatusDashboard />

            <ChapterSelection onRoll={() => store.peekRandomAvailable()} onConfirmPick={pickSpecific} />

            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
              <Stack sx={{ flex: 1 }}>
                <ReaderPane text={selectedText} error={viewerError} chapterId={viewingChapterId} />
              </Stack>
              <Stack sx={{ flex: 1 }}>
                <ReadingList chapters={store.readingChapters} onView={viewChapter} onComplete={completeChapter} viewingChapterId={viewingChapterId} />
              </Stack>
            </Stack>
          </Stack>
        </Container>
      </Box>
    </>
  )
})

export default App

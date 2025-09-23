import { useState, useEffect } from 'react'
import { Navigation } from '@/components/Navigation'
import { Header } from '@/components/Header'
import { NoteList } from '@/components/NoteList'
import { Editor } from '@/components/Editor'
import { Settings } from '@/components/Settings'
import { TodoPage } from '@/components/todo/TodoPage'
import { ChatPage } from '@/components/chat/ChatPage'
import { PomodoroPage } from '@/components/pomodoro/PomodoroPage'
import { ProjectManagementPage } from '@/components/project/ProjectManagementPage'
import type { Note } from '@/types/note'
import type { PageType } from '@/types/chat'
import { 
  getNotesFromStorage, 
  saveNotesToStorage, 
  createNote, 
  updateNote, 
  deleteNote 
} from '@/services/noteService'
import { polishContent, generateTitle, generateTags } from '@/services/aiService'

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('chat')
  const [notes, setNotes] = useState<Note[]>([])
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null)
  const [showSettings, setShowSettings] = useState(false)

  useEffect(() => {
    const loadNotes = () => {
      const storedNotes = getNotesFromStorage()
      setNotes(storedNotes)
      if (storedNotes.length > 0) {
        setSelectedNoteId(storedNotes[0].id)
      }
    }
    loadNotes()
  }, [])

  const handleSaveNotes = (updatedNotes: Note[]) => {
    setNotes(updatedNotes)
    saveNotesToStorage(updatedNotes)
  }

  const handleNewNote = () => {
    const newNote = createNote()
    const updatedNotes = [...notes, newNote]
    handleSaveNotes(updatedNotes)
    setSelectedNoteId(newNote.id)
  }

  const handleSelectNote = (id: string) => {
    setSelectedNoteId(id)
  }

  const handleUpdateNote = (id: string, updates: Partial<Note>) => {
    const updatedNotes = updateNote(notes, id, updates)
    handleSaveNotes(updatedNotes)
  }

  const handleDeleteNote = (id: string) => {
    const updatedNotes = deleteNote(notes, id)
    handleSaveNotes(updatedNotes)
    
    if (updatedNotes.length > 0) {
      setSelectedNoteId(updatedNotes[0].id)
    } else {
      setSelectedNoteId(null)
    }
  }

  const selectedNote = notes.find(note => note.id === selectedNoteId) || null

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      
      <div className="flex-1 overflow-hidden">
        {currentPage === 'notes' ? (
          <div className="h-full flex">
            <div className="w-full flex">
              <div className="w-80 border-r bg-white">
                <Header />
                <NoteList
                  notes={notes}
                  selectedNoteId={selectedNoteId}
                  onSelectNote={handleSelectNote}
                  onNewNote={handleNewNote}
                />
              </div>
              <div className="flex-1">
                <Editor
                  note={selectedNote}
                  onUpdateNote={handleUpdateNote}
                  onDeleteNote={handleDeleteNote}
                  onPolishContent={polishContent}
                  onGenerateTitle={generateTitle}
                  onGenerateTags={generateTags}
                />
              </div>
            </div>
          </div>
        ) : currentPage === 'todos' ? (
          <TodoPage />
        ) : currentPage === 'pomodoro' ? (
          <PomodoroPage />
        ) : currentPage === 'projects' ? (
          <ProjectManagementPage />
        ) : (
          <ChatPage />
        )}
      </div>
      
      <Settings
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
      />
    </div>
  )
}

export default App
import React from 'react'
import type { Note } from '@/types/note'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

interface NoteListProps {
  notes: Note[]
  selectedNoteId: string | null
  onSelectNote: (id: string) => void
  onNewNote: () => void
}

export const NoteList: React.FC<NoteListProps> = ({
  notes,
  selectedNoteId,
  onSelectNote,
  onNewNote
}) => {
  return (
    <div className="w-64 border-r bg-gray-50 flex flex-col">
      <div className="p-4 border-b">
        <Button onClick={onNewNote} className="w-full">
          新建笔记
        </Button>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {notes.length === 0 ? (
          <div className="p-4 text-center text-sm text-gray-500">
            还没有笔记。创建您的第一个笔记吧！
          </div>
        ) : (
          <div className="p-2 space-y-1">
            {notes.map((note) => (
              <Card
                key={note.id}
                className={`p-3 cursor-pointer transition-all border-0 ${
                  selectedNoteId === note.id
                    ? 'bg-blue-50 border-blue-200 shadow-sm'
                    : 'hover:bg-gray-50 hover:shadow-sm'
                }`}
                onClick={() => onSelectNote(note.id)}
              >
                <div className="font-medium text-sm truncate text-gray-900">{note.title || '无标题'}</div>
                <div className="text-xs text-gray-500 truncate mt-1">
                  {note.content.slice(0, 60) || '无内容'}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
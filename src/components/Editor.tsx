import React, { useState, useEffect } from 'react'
import type { Note } from '@/types/note'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface EditorProps {
  note: Note | null
  onUpdateNote: (id: string, updates: Partial<Note>) => void
  onDeleteNote: (id: string) => void
  onPolishContent: (content: string) => Promise<string>
  onGenerateTitle: (content: string) => Promise<string>
  onGenerateTags: (content: string) => Promise<string[]>
}

export const Editor: React.FC<EditorProps> = ({
  note,
  onUpdateNote,
  onDeleteNote,
  onPolishContent,
  onGenerateTitle,
  onGenerateTags,
}) => {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (note) {
      setTitle(note.title)
      setContent(note.content)
    } else {
      setTitle('')
      setContent('')
    }
  }, [note])

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTitle = e.target.value
    setTitle(newTitle)
    if (note) {
      onUpdateNote(note.id, { title: newTitle })
    }
  }

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value
    setContent(newContent)
    if (note) {
      onUpdateNote(note.id, { content: newContent })
    }
  }

  const handlePolish = async () => {
    if (!note || !content.trim()) return
    setIsLoading(true)
    try {
      const polishedContent = await onPolishContent(content)
      setContent(polishedContent)
      onUpdateNote(note.id, { content: polishedContent })
    } catch (error) {
      console.error('Error polishing content:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleGenerateTitle = async () => {
    if (!note || !content.trim()) return
    setIsLoading(true)
    try {
      const newTitle = await onGenerateTitle(content)
      setTitle(newTitle)
      onUpdateNote(note.id, { title: newTitle })
    } catch (error) {
      console.error('Error generating title:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleGenerateTags = async () => {
    if (!note || !content.trim()) return
    setIsLoading(true)
    try {
      const newTags = await onGenerateTags(content)
      onUpdateNote(note.id, { tags: newTags })
    } catch (error) {
      console.error('Error generating tags:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (!note) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-gray-500">选择一个笔记进行编辑</p>
          <p className="text-sm text-gray-400 mt-2">或者创建一个新笔记</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 p-4 bg-white">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <CardTitle>编辑器</CardTitle>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => onDeleteNote(note.id)}
            >
              删除
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">标题</label>
            <input
              type="text"
              value={title}
              onChange={handleTitleChange}
              placeholder="笔记标题..."
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label className="text-sm font-medium mb-2 block">内容</label>
            <textarea
              value={content}
              onChange={handleContentChange}
              placeholder="开始写您的笔记..."
              className="w-full h-64 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          <div className="flex gap-2">
            <Button
              onClick={handlePolish}
              disabled={isLoading || !content.trim()}
              size="sm"
            >
              {isLoading ? '润色中...' : '润色'}
            </Button>
            <Button
              onClick={handleGenerateTitle}
              disabled={isLoading || !content.trim()}
              size="sm"
            >
              {isLoading ? '生成中...' : '生成标题'}
            </Button>
            <Button
              onClick={handleGenerateTags}
              disabled={isLoading || !content.trim()}
              size="sm"
            >
              {isLoading ? '生成中...' : '生成标签'}
            </Button>
          </div>

          {note.tags.length > 0 && (
            <div>
              <label className="text-sm font-medium mb-2 block">标签</label>
              <div className="flex flex-wrap gap-1">
                {note.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
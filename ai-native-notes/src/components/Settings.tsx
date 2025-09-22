import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface SettingsProps {
  isOpen: boolean
  onClose: () => void
}

export const Settings: React.FC<SettingsProps> = ({ isOpen, onClose }) => {
  const [apiKey, setApiKey] = useState('')
  const [isSaved, setIsSaved] = useState(false)

  useEffect(() => {
    if (isOpen) {
      const savedKey = localStorage.getItem('openrouter-api-key') || ''
      setApiKey(savedKey)
      setIsSaved(false)
    }
  }, [isOpen])

  const handleSave = () => {
    localStorage.setItem('openrouter-api-key', apiKey)
    setIsSaved(true)
    setTimeout(() => {
      onClose()
    }, 1000)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <Card>
          <CardHeader>
            <CardTitle>API 密钥设置</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">
                OpenRouter API 密钥
              </label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="输入您的 OpenRouter API 密钥..."
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-500 mt-1">
                您的API密钥将安全地存储在浏览器本地存储中
              </p>
            </div>
            
            <div className="flex gap-2">
              <Button 
                onClick={handleSave}
                className="flex-1"
              >
                {isSaved ? '已保存！' : '保存'}
              </Button>
              <Button 
                variant="outline" 
                onClick={onClose}
                className="flex-1"
              >
                取消
              </Button>
            </div>
            
            <div className="text-xs text-gray-500 text-center">
              <p>获取API密钥：</p>
              <a 
                href="https://openrouter.ai/keys" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                https://openrouter.ai/keys
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
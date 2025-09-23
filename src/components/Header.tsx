import React from 'react'

export const Header: React.FC = () => {
  return (
    <header className="border-b bg-white shadow-sm">
      <div className="flex h-16 items-center px-6">
        <h1 className="text-xl font-medium text-gray-900">AI 记事本</h1>
      </div>
    </header>
  )
}
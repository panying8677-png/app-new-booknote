import React, { useState, useEffect } from 'react';
import { ChatList } from './ChatList';
import { ChatMessages } from './ChatMessages';
import { ChatInput } from './ChatInput';
import { ChatSettings } from './ChatSettings';
import type { AIModel, ChatSession, PromptTemplate } from '@/types/chat';
import { Brain, Settings, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

const DEFAULT_MODELS: AIModel[] = [
  {
    id: 'openai/gpt-4o-mini',
    name: 'GPT-4o Mini',
    provider: 'OpenAI',
    maxTokens: 128000,
    supportsStreaming: true,
    description: '快速且经济的GPT-4模型'
  },
  {
    id: 'anthropic/claude-3.5-sonnet',
    name: 'Claude 3.5 Sonnet',
    provider: 'Anthropic',
    maxTokens: 200000,
    supportsStreaming: true,
    description: 'Anthropic最强大的模型'
  },
  {
    id: 'google/gemini-pro',
    name: 'Gemini Pro',
    provider: 'Google',
    maxTokens: 30720,
    supportsStreaming: true,
    description: 'Google的先进AI模型'
  }
];

const DEFAULT_PROMPTS: PromptTemplate[] = [
  {
    id: '1',
    name: '代码助手',
    content: '作为专业的编程助手，请帮助解决以下编程问题：\n\n{{question}}',
    category: '开发',
    variables: ['question'],
    isUserDefined: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '2',
    name: '写作助手',
    content: '请帮助改进以下文本，使其更加清晰、专业和有说服力：\n\n{{text}}',
    category: '写作',
    variables: ['text'],
    isUserDefined: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '3',
    name: '翻译助手',
    content: '请将以下文本翻译成{{target_language}}，保持原意并确保自然流畅：\n\n{{text}}',
    category: '翻译',
    variables: ['text', 'target_language'],
    isUserDefined: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

export const ChatPage: React.FC = () => {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [models] = useState<AIModel[]>(DEFAULT_MODELS);
  const [currentModel, setCurrentModel] = useState<string>(DEFAULT_MODELS[0].id);
  const [prompts, setPrompts] = useState<PromptTemplate[]>(DEFAULT_PROMPTS);
  const [selectedPrompt, setSelectedPrompt] = useState<PromptTemplate | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [apiKey, setApiKey] = useState('');

  useEffect(() => {
    // 从localStorage加载数据
    const loadChatData = () => {
      const savedSessions = localStorage.getItem('chat_sessions');
      const savedApiKey = localStorage.getItem('openrouter_api_key');
      
      if (savedSessions) {
        const parsedSessions = JSON.parse(savedSessions);
        setSessions(parsedSessions);
        if (parsedSessions.length > 0) {
          setCurrentSessionId(parsedSessions[0].id);
        }
      }
      
      if (savedApiKey) {
        setApiKey(savedApiKey);
      }
    };
    
    loadChatData();
  }, []);

  const saveToStorage = (updatedSessions: ChatSession[]) => {
    setSessions(updatedSessions);
    localStorage.setItem('chat_sessions', JSON.stringify(updatedSessions));
  };

  const createNewSession = () => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title: '新对话',
      messages: [],
      model: currentModel,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    const updatedSessions = [newSession, ...sessions];
    saveToStorage(updatedSessions);
    setCurrentSessionId(newSession.id);
  };

  const deleteSession = (sessionId: string) => {
    const updatedSessions = sessions.filter(s => s.id !== sessionId);
    saveToStorage(updatedSessions);
    
    if (currentSessionId === sessionId) {
      setCurrentSessionId(updatedSessions.length > 0 ? updatedSessions[0].id : null);
    }
  };

  const selectSession = (sessionId: string) => {
    setCurrentSessionId(sessionId);
  };


  const addMessage = async (content: string) => {
    if (!currentSessionId) return;
    
    // 添加用户消息
    const userMessage = {
      id: Date.now().toString(),
      role: 'user' as const,
      content,
      timestamp: new Date().toISOString(),
      model: currentModel
    };
    
    let updatedSessions = sessions.map(session => {
      if (session.id === currentSessionId) {
        const updatedMessages = [...session.messages, userMessage];
        return {
          ...session,
          messages: updatedMessages,
          updatedAt: new Date().toISOString()
        };
      }
      return session;
    });
    
    saveToStorage(updatedSessions);
    
    // 检查API密钥
    if (!apiKey) {
      const assistantMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant' as const,
        content: '请先设置OpenRouter API密钥才能使用AI对话功能。点击右上角的设置按钮进行配置。',
        timestamp: new Date().toISOString(),
        model: currentModel
      };
      
      updatedSessions = updatedSessions.map(session => {
        if (session.id === currentSessionId) {
          return {
            ...session,
            messages: [...session.messages, assistantMessage],
            updatedAt: new Date().toISOString()
          };
        }
        return session;
      });
      
      saveToStorage(updatedSessions);
      return;
    }
    
    // 调用OpenRouter API
    try {
      const { getOpenRouterService } = await import('@/services/openrouter');
      const service = getOpenRouterService(apiKey);
      
      const currentSession = updatedSessions.find(s => s.id === currentSessionId);
      if (!currentSession) return;
      
      // 创建AI响应消息（占位符）
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant' as const,
        content: '',
        timestamp: new Date().toISOString(),
        model: currentModel
      };
      
      updatedSessions = updatedSessions.map(session => {
        if (session.id === currentSessionId) {
          return {
            ...session,
            messages: [...session.messages, aiMessage],
            updatedAt: new Date().toISOString()
          };
        }
        return session;
      });
      
      saveToStorage(updatedSessions);
      
      // 调用API获取响应
      const messages = currentSession.messages.map(msg => ({
        id: msg.id,
        role: msg.role,
        content: msg.content,
        timestamp: msg.timestamp,
        model: msg.model
      }));
      
      const response = await service.chatCompletion(currentModel, messages, {
        maxTokens: 2000,
        temperature: 0.7,
        stream: false
      });
      
      // 更新AI响应
      updatedSessions = updatedSessions.map(session => {
        if (session.id === currentSessionId) {
          const updatedMessages = session.messages.map(msg => 
            msg.id === aiMessage.id 
              ? { ...msg, content: response as string }
              : msg
          );
          return {
            ...session,
            messages: updatedMessages,
            updatedAt: new Date().toISOString()
          };
        }
        return session;
      });
      
      saveToStorage(updatedSessions);
      
    } catch (error) {
      console.error('AI调用失败:', error);
      
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant' as const,
        content: `抱歉，AI调用失败: ${error instanceof Error ? error.message : '未知错误'}`,
        timestamp: new Date().toISOString(),
        model: currentModel
      };
      
      updatedSessions = updatedSessions.map(session => {
        if (session.id === currentSessionId) {
          const messages = session.messages.filter(msg => msg.content !== '');
          return {
            ...session,
            messages: [...messages, errorMessage],
            updatedAt: new Date().toISOString()
          };
        }
        return session;
      });
      
      saveToStorage(updatedSessions);
    }
  };

  const currentSession = sessions.find(s => s.id === currentSessionId);

  return (
    <div className="h-full flex bg-gray-50">
      {/* 左侧会话列表 */}
      <div className="w-80 bg-white border-r flex flex-col">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-semibold">AI对话</h2>
            </div>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setIsSettingsOpen(true)}
            >
              <Settings className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="space-y-2">
            <Button 
              onClick={createNewSession}
              className="w-full flex items-center gap-2"
              size="sm"
            >
              <Plus className="w-4 h-4" />
              新对话
            </Button>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          <ChatList
            sessions={sessions}
            currentSessionId={currentSessionId}
            onSelectSession={selectSession}
            onDeleteSession={deleteSession}
          />
        </div>
      </div>

      {/* 右侧对话区域 */}
      <div className="flex-1 flex flex-col">
        {currentSession ? (
          <>
            <ChatMessages
              messages={currentSession.messages}
              model={models.find(m => m.id === currentSession.model)}
            />
            <ChatInput
              onSendMessage={addMessage}
              prompts={prompts}
              selectedPrompt={selectedPrompt}
              onSelectPrompt={setSelectedPrompt}
              currentModel={currentModel}
              onChangeModel={setCurrentModel}
              models={models}
            />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <Brain className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">开始新的AI对话</h3>
              <p className="text-gray-500">点击左侧"新对话"按钮开始聊天</p>
            </div>
          </div>
        )}
      </div>

      {/* 设置面板 */}
      <ChatSettings
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        apiKey={apiKey}
        onApiKeyChange={setApiKey}
        prompts={prompts}
        onPromptsChange={setPrompts}
      />
    </div>
  );
};
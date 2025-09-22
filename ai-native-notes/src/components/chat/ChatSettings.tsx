import React, { useState } from 'react';
import type { PromptTemplate } from '@/types/chat';
import { Plus, Trash2, Edit3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';

interface ChatSettingsProps {
  isOpen: boolean;
  onClose: () => void;
  apiKey: string;
  onApiKeyChange: (key: string) => void;
  prompts: PromptTemplate[];
  onPromptsChange: (prompts: PromptTemplate[]) => void;
}

export const ChatSettings: React.FC<ChatSettingsProps> = ({
  isOpen,
  onClose,
  apiKey,
  onApiKeyChange,
  prompts,
  onPromptsChange
}) => {
  const [newPrompt, setNewPrompt] = useState<Partial<PromptTemplate>>({
    name: '',
    content: '',
    category: '自定义',
    variables: []
  });
  const [editingPrompt, setEditingPrompt] = useState<PromptTemplate | null>(null);

  const handleSaveApiKey = () => {
    localStorage.setItem('openrouter_api_key', apiKey);
    alert('API密钥已保存');
  };

  const handleAddPrompt = () => {
    if (!newPrompt.name || !newPrompt.content) return;

    const prompt: PromptTemplate = {
      id: Date.now().toString(),
      name: newPrompt.name,
      content: newPrompt.content,
      category: newPrompt.category || '自定义',
      variables: extractVariables(newPrompt.content),
      isUserDefined: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onPromptsChange([...prompts, prompt]);
    setNewPrompt({ name: '', content: '', category: '自定义', variables: [] });
  };

  const handleUpdatePrompt = () => {
    if (!editingPrompt) return;

    const updatedPrompts = prompts.map(p => 
      p.id === editingPrompt.id 
        ? { ...editingPrompt, variables: extractVariables(editingPrompt.content), updatedAt: new Date().toISOString() }
        : p
    );

    onPromptsChange(updatedPrompts);
    setEditingPrompt(null);
  };

  const handleDeletePrompt = (id: string) => {
    const updatedPrompts = prompts.filter(p => p.id !== id);
    onPromptsChange(updatedPrompts);
  };

  const extractVariables = (content: string): string[] => {
    const matches = content.match(/\{\{(\w+)\}\}/g);
    return matches ? [...new Set(matches.map(m => m.slice(2, -2)))] : [];
  };

  const userPrompts = prompts.filter(p => p.isUserDefined);
  const systemPrompts = prompts.filter(p => !p.isUserDefined);

  return (
    <div>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-2xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>AI对话设置</DialogTitle>
          </DialogHeader>
          
          <Tabs defaultValue="api" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="api">API设置</TabsTrigger>
              <TabsTrigger value="prompts">提示词模板</TabsTrigger>
            </TabsList>
            
            <TabsContent value="api" className="space-y-4">
              <div>
                <label className="text-sm font-medium">OpenRouter API密钥</label>
                <Input
                  type="password"
                  value={apiKey}
                  onChange={(e) => onApiKeyChange(e.target.value)}
                  placeholder="sk-or-v1-..."
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 mt-1">
                  您的API密钥将保存在浏览器本地存储中，不会上传到服务器。
                </p>
                <Button onClick={handleSaveApiKey} className="mt-2" size="sm">
                  保存密钥
                </Button>
              </div>
              
              <div className="text-sm text-gray-600">
                <strong>如何获取API密钥：</strong>
                <ol className="list-decimal list-inside mt-2 space-y-1">
                  <li>访问 <a href="https://openrouter.ai" target="_blank" className="text-blue-600">OpenRouter官网</a></li>
                  <li>注册账号并登录</li>
                  <li>进入API Keys页面创建新的密钥</li>
                  <li>将密钥复制粘贴到上方输入框</li>
                </ol>
              </div>
            </TabsContent>
            
            <TabsContent value="prompts">
              <div className="space-y-4">
                {/* 添加新提示词 */}
                <div className="border rounded-lg p-4">
                  <h4 className="font-medium mb-3">添加新提示词模板</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm">名称</label>
                      <Input
                        value={newPrompt.name || ''}
                        onChange={(e) => setNewPrompt({ ...newPrompt, name: e.target.value })}
                        placeholder="例如：代码审查助手"
                      />
                    </div>
                    <div>
                      <label className="text-sm">内容</label>
                      <Textarea
                        value={newPrompt.content || ''}
                        onChange={(e) => setNewPrompt({ ...newPrompt, content: e.target.value })}
                        placeholder="使用 {{变量名}} 来定义变量"
                        rows={4}
                      />
                    </div>
                    <div>
                      <label className="text-sm">分类</label>
                      <Input
                        value={newPrompt.category || ''}
                        onChange={(e) => setNewPrompt({ ...newPrompt, category: e.target.value })}
                        placeholder="例如：开发、写作、翻译"
                      />
                    </div>
                    <Button onClick={handleAddPrompt} size="sm">
                      <Plus className="w-4 h-4 mr-1" />
                      添加
                    </Button>
                  </div>
                </div>

                {/* 现有提示词列表 */}
                <div className="space-y-2">
                  <h4 className="font-medium">现有提示词</h4>
                  
                  {systemPrompts.length > 0 && (
                    <div>
                      <h5 className="text-sm font-medium text-gray-600 mb-2">系统提示词</h5>
                      {systemPrompts.map((prompt) => (
                        <div key={prompt.id} className="border rounded p-3">
                          <div className="flex justify-between items-start">
                            <div>
                              <div className="font-medium">{prompt.name}</div>
                              <div className="text-sm text-gray-600">{prompt.content}</div>
                              <div className="text-xs text-gray-500 mt-1">{prompt.category}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {userPrompts.length > 0 && (
                    <div>
                      <h5 className="text-sm font-medium text-gray-600 mb-2 mt-4">自定义提示词</h5>
                      {userPrompts.map((prompt) => (
                        <div key={prompt.id} className="border rounded p-3">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <div className="font-medium">{prompt.name}</div>
                              <div className="text-sm text-gray-600">{prompt.content}</div>
                              <div className="text-xs text-gray-500 mt-1">{prompt.category}</div>
                            </div>
                            <div className="flex gap-1">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => setEditingPrompt(prompt)}
                              >
                                <Edit3 className="w-3 h-3" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-red-600"
                                onClick={() => handleDeletePrompt(prompt.id)}
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      {/* 编辑提示词对话框 */}
      {editingPrompt && (
        <Dialog open={!!editingPrompt} onOpenChange={() => setEditingPrompt(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>编辑提示词</DialogTitle>
            </DialogHeader>
            <div className="space-y-3">
              <div>
                <label>名称</label>
                <Input
                  value={editingPrompt.name}
                  onChange={(e) => setEditingPrompt({ ...editingPrompt, name: e.target.value })}
                />
              </div>
              <div>
                <label>内容</label>
                <Textarea
                  value={editingPrompt.content}
                  onChange={(e) => setEditingPrompt({ ...editingPrompt, content: e.target.value })}
                  rows={4}
                />
              </div>
              <div>
                <label>分类</label>
                <Input
                  value={editingPrompt.category}
                  onChange={(e) => setEditingPrompt({ ...editingPrompt, category: e.target.value })}
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleUpdatePrompt}>保存</Button>
                <Button variant="outline" onClick={() => setEditingPrompt(null)}>
                  取消
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};
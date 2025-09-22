import React, { useState, useRef, useEffect } from 'react';
import type { AIModel, PromptTemplate } from '@/types/chat';
import { Send, ChevronDown, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

interface ChatInputProps {
  onSendMessage: (content: string) => void;
  prompts: PromptTemplate[];
  selectedPrompt: PromptTemplate | null;
  onSelectPrompt: (prompt: PromptTemplate | null) => void;
  currentModel: string;
  onChangeModel: (model: string) => void;
  models: AIModel[];
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  prompts,
  selectedPrompt,
  onSelectPrompt,
  currentModel,
  onChangeModel,
  models
}) => {
  const [inputValue, setInputValue] = useState('');
  const [isComposing, setIsComposing] = useState(false);
  const [promptVariables, setPromptVariables] = useState<Record<string, string>>({});
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (selectedPrompt?.variables) {
      const variables: Record<string, string> = {};
      selectedPrompt.variables.forEach(varName => {
        variables[varName] = '';
      });
      setPromptVariables(variables);
    }
  }, [selectedPrompt]);

  const handleSend = () => {
    if (!inputValue.trim() || isComposing) return;

    let finalContent = inputValue;
    
    // 如果有选中的提示词模板，应用变量替换
    if (selectedPrompt) {
      finalContent = selectedPrompt.content;
      Object.entries(promptVariables).forEach(([key, value]) => {
        finalContent = finalContent.replace(new RegExp(`{{${key}}}`, 'g'), value);
      });
      
      // 如果没有变量，添加用户输入作为主要内容
      if (Object.keys(promptVariables).length === 0) {
        finalContent = finalContent.replace('{{input}}', inputValue);
      }
    }

    onSendMessage(finalContent);
    setInputValue('');
    setPromptVariables({});
    
    // 保持提示词模板，不清除
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey && !isComposing) {
      e.preventDefault();
      handleSend();
    }
  };

  const handlePromptSelect = (prompt: PromptTemplate) => {
    onSelectPrompt(prompt);
    
    // 如果有变量，自动聚焦到第一个变量输入框
    if (prompt.variables && prompt.variables.length > 0) {
      setTimeout(() => {
        const firstInput = document.querySelector('[data-variable-input]') as HTMLInputElement;
        firstInput?.focus();
      }, 100);
    }
  };

  const handleVariableChange = (variable: string, value: string) => {
    setPromptVariables(prev => ({ ...prev, [variable]: value }));
  };

  const getPromptPreview = () => {
    if (!selectedPrompt) return '';
    
    let preview = selectedPrompt.content;
    Object.entries(promptVariables).forEach(([key, value]) => {
      preview = preview.replace(new RegExp(`{{${key}}}`, 'g'), value || `[${key}]`);
    });
    
    return preview;
  };

  return (
    <div className="border-t bg-white p-4">
      {/* 模型选择 */}
      <div className="mb-3 flex items-center gap-2">
        <Select value={currentModel} onValueChange={onChangeModel}>
          <SelectTrigger className="w-48 h-8 text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {models.map((model) => (
              <SelectItem key={model.id} value={model.id}>
                {model.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* 提示词模板选择 */}
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-1"
            >
              <Sparkles className="w-4 h-4" />
              {selectedPrompt ? selectedPrompt.name : '提示词'}
              <ChevronDown className="w-3 h-3" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-0" align="start">
            <div className="p-2 border-b">
              <h4 className="text-sm font-medium">提示词模板</h4>
            </div>
            <div className="p-2 space-y-1 max-h-64 overflow-y-auto">
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-left"
                onClick={() => onSelectPrompt(null)}
              >
                无模板
              </Button>
              {prompts.map((prompt) => (
                <Button
                  key={prompt.id}
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start text-left"
                  onClick={() => handlePromptSelect(prompt)}
                >
                  <div>
                    <div className="font-medium text-sm">{prompt.name}</div>
                    <div className="text-xs text-gray-500">{prompt.category}</div>
                  </div>
                </Button>
              ))}
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {/* 提示词变量输入 */}
      {selectedPrompt?.variables && selectedPrompt.variables.length > 0 && (
        <div className="mb-3 p-3 bg-gray-50 rounded-lg">
          <div className="text-sm font-medium mb-2">{selectedPrompt.name} 变量</div>
          <div className="space-y-2">
            {selectedPrompt.variables.map((variable) => (
              <div key={variable}>
                <label className="text-xs text-gray-600">{variable}:</label>
                <input
                  type="text"
                  value={promptVariables[variable] || ''}
                  onChange={(e) => handleVariableChange(variable, e.target.value)}
                  placeholder={`输入 ${variable}`}
                  className="w-full px-2 py-1 text-sm border rounded"
                  data-variable-input
                />
              </div>
            ))}
          </div>
          <div className="mt-2 p-2 bg-white rounded text-xs text-gray-600 border">
            <strong>预览:</strong> {getPromptPreview()}
          </div>
        </div>
      )}

      {/* 消息输入区 */}
      <div className="flex gap-2">
        <Textarea
          ref={textareaRef}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onCompositionStart={() => setIsComposing(true)}
          onCompositionEnd={() => setIsComposing(false)}
          placeholder={selectedPrompt ? '输入内容...' : '输入消息...'}
          className="flex-1 resize-none min-h-[40px] max-h-[120px]"
          rows={1}
        />
        <Button
          onClick={handleSend}
          disabled={!inputValue.trim()}
          className="self-end"
          size="sm"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
      
      <div className="text-xs text-gray-500 mt-2">
        Shift+Enter 换行，Enter 发送
      </div>
    </div>
  );
};
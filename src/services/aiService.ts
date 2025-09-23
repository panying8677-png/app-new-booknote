interface AIResponse {
  choices: Array<{
    message: {
      content: string
    }
  }>
}

const DEFAULT_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY
const API_URL = 'https://openrouter.ai/api/v1/chat/completions'

const getApiKey = (): string => {
  return localStorage.getItem('openrouter-api-key') || DEFAULT_API_KEY || ''
}

const makeAIRequest = async (messages: Array<{ role: string; content: string }>): Promise<string> => {
  const apiKey = getApiKey()
  if (!apiKey) {
    throw new Error('未找到OpenRouter API密钥。请在设置中配置API密钥。')
  }

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'deepseek/deepseek-chat-v3.1',
      messages,
    }),
  })

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${response.statusText}`)
  }

  const data: AIResponse = await response.json()
  return data.choices[0]?.message?.content.trim() || ''
}

export const polishContent = async (content: string): Promise<string> => {
  const messages = [
    {
      role: 'system',
      content: 'You are a writing assistant. Your task is to improve the provided text by fixing grammar, improving clarity, and enhancing the writing style while preserving the original meaning. Return only the polished text without any additional explanations or markdown formatting.'
    },
    {
      role: 'user',
      content: content
    }
  ]

  return makeAIRequest(messages)
}

export const generateTitle = async (content: string): Promise<string> => {
  const messages = [
    {
      role: 'system',
      content: 'You are a text analysis expert. Your task is to generate a concise and accurate title for the provided text. The title should be no more than 10 Chinese characters or 15 English characters. Return only the title text, without any additional explanations or punctuation.'
    },
    {
      role: 'user',
      content: content
    }
  ]

  return makeAIRequest(messages)
}

export const generateTags = async (content: string): Promise<string[]> => {
  const messages = [
    {
      role: 'system',
      content: 'You are a text analysis expert. Your task is to extract 3-5 relevant keywords from the provided text. Return the keywords as a comma-separated list, with each keyword being 1-3 Chinese characters or 1-2 English words. Do not include any additional text or explanations.'
    },
    {
      role: 'user',
      content: content
    }
  ]

  const response = await makeAIRequest(messages)
  return response.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0)
}
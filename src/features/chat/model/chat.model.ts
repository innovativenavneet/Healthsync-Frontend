import { CHAT_TEXT } from '../../../constants'

export interface ChatMessage {
  id: string
  sender: 'aide' | 'user'
  text: string
  timestamp: string
}

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-welcome',
    sender: 'aide',
    text: CHAT_TEXT.aideGreeting,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  },
]

export function createChatMessage(sender: 'aide' | 'user', text: string): ChatMessage {
  return {
    id: `${sender}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    sender,
    text,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  }
}

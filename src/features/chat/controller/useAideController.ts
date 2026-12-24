import { useEffect, useState, type FormEvent } from 'react'
import { CHAT_TEXT } from '../../../constants'
import {
  INITIAL_CHAT_MESSAGES,
  createChatMessage,
  type ChatMessage,
} from '../model/chat.model'

export function useAideBubbleController() {
  const [showBubble, setShowBubble] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setShowBubble(false), 2000)
    return () => window.clearTimeout(timer)
  }, [])

  const toggleBubble = () => setShowBubble((prev) => !prev)
  const openBubble = () => setShowBubble(true)

  return { showBubble, toggleBubble, openBubble }
}

export function useChatController() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES)
  const [draft, setDraft] = useState('')

  const handleSend = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = draft.trim()
    if (!trimmed) return
    const userMsg = createChatMessage('user', trimmed)
    const replyMsg = createChatMessage('aide', CHAT_TEXT.aideDefaultReply)
    setMessages((prev) => [...prev, userMsg, replyMsg])
    setDraft('')
  }

  return { messages, draft, setDraft, handleSend }
}

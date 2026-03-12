import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, Trash2, AlertCircle } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import MessageBubble from '../components/MessageBubble'
import TypingIndicator from '../components/TypingIndicator'
import ChatInput from '../components/ChatInput'
import WelcomeScreen from '../components/WelcomeScreen'
import { useChat } from '../context/ChatContext'
import { streamChatMessage } from '../utils/api'

export default function ChatPage() {
  const {
    messages, setMessages, loading, setLoading,
    addMessage, clearActiveChat, activeChatId
  } = useChat()

  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 768)
  const [isStreaming, setIsStreaming] = useState(false)
  const [streamingMsg, setStreamingMsg] = useState('')
  const [error, setError] = useState('')
  const messagesEndRef = useRef(null)
  const abortRef = useRef(null)

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, streamingMsg])

  // Build history for context
  const buildHistory = useCallback(() => {
    return messages.slice(-10).map(m => ({
      role: m.role,
      content: m.content
    }))
  }, [messages])

  const handleSend = useCallback(async (text) => {
    if (isStreaming) return
    setError('')

    // Add user message immediately
    const userMsg = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date().toISOString()
    }
    setMessages(prev => [...prev, userMsg])
    setIsStreaming(true)
    setStreamingMsg('')
    setLoading(true)

    let fullReply = ''

    abortRef.current = streamChatMessage(
      text,
      buildHistory(),
      {
        onChunk: (chunk, accumulated) => {
          fullReply = accumulated
          setStreamingMsg(accumulated)
        },
        onDone: async (reply) => {
          fullReply = reply || fullReply
          setIsStreaming(false)
          setStreamingMsg('')
          setLoading(false)

          if (fullReply) {
            await addMessage(text, fullReply)
          }
        },
        onError: (err) => {
          console.error('Stream error:', err)
          setIsStreaming(false)
          setStreamingMsg('')
          setLoading(false)
          setError(err.message || 'Failed to get response. Please try again.')
          // Remove the user message if failed
          setMessages(prev => prev.filter(m => m.id !== userMsg.id))
        }
      }
    )
  }, [isStreaming, buildHistory, addMessage, setMessages, setLoading])

  const handleRegenerate = useCallback(async () => {
    if (messages.length < 1) return
    const lastUserMsg = [...messages].reverse().find(m => m.role === 'user')
    if (!lastUserMsg) return

    // Remove last AI response
    setMessages(prev => {
      const idx = [...prev].reverse().findIndex(m => m.role === 'assistant')
      if (idx === -1) return prev
      const newMsgs = [...prev]
      newMsgs.splice(prev.length - 1 - idx, 1)
      return newMsgs
    })

    await handleSend(lastUserMsg.content)
  }, [messages, handleSend, setMessages])

  const handleClear = () => {
    clearActiveChat()
    setError('')
  }

  return (
    <div className="flex h-full bg-bg-primary overflow-hidden">
      {/* Sidebar */}
      <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(o => !o)} />

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border-default bg-bg-secondary/50 backdrop-blur-sm flex-shrink-0">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setSidebarOpen(o => !o)}
            className="p-2 rounded-xl hover:bg-bg-hover text-text-secondary hover:text-text-primary transition-colors"
          >
            <Menu size={18} />
          </motion.button>

          <div className="flex-1">
            <h2 className="text-sm font-semibold text-text-primary">SagitariusAI</h2>
            <p className="text-xs text-text-muted flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block animate-pulse" />
              Online
            </p>
          </div>

          {messages.length > 0 && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleClear}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-text-muted hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
            >
              <Trash2 size={13} />
              Clear
            </motion.button>
          )}
        </div>

        {/* Messages area */}
        <div className="flex-1 overflow-y-auto">
          {messages.length === 0 && !isStreaming ? (
            <WelcomeScreen onSuggestion={handleSend} />
          ) : (
            <div className="max-w-3xl mx-auto px-4 py-6">
              <AnimatePresence mode="popLayout">
                {messages.map((msg, i) => (
                  <MessageBubble
                    key={msg.id}
                    message={msg}
                    isStreaming={false}
                    onRegenerate={
                      msg.role === 'assistant' && i === messages.length - 1
                        ? handleRegenerate
                        : null
                    }
                  />
                ))}
              </AnimatePresence>

              {/* Streaming message */}
              {isStreaming && streamingMsg && (
                <MessageBubble
                  message={{
                    id: 'streaming',
                    role: 'assistant',
                    content: streamingMsg,
                    timestamp: new Date().toISOString()
                  }}
                  isStreaming={true}
                />
              )}

              {/* Typing indicator (before first chunk) */}
              {isStreaming && !streamingMsg && <TypingIndicator />}

              {/* Error */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="flex items-start gap-2 bg-red-500/10 border border-red-500/20 rounded-xl p-3 mb-4 text-sm text-red-400"
                  >
                    <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Error</p>
                      <p className="text-red-400/80 text-xs mt-0.5">{error}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input */}
        <ChatInput
          onSend={handleSend}
          disabled={false}
          isStreaming={isStreaming}
        />
      </div>
    </div>
  )
}

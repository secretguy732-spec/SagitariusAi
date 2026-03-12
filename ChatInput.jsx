import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Send, Square, Sparkles } from 'lucide-react'

export default function ChatInput({ onSend, disabled, isStreaming }) {
  const [input, setInput] = useState('')
  const textareaRef = useRef(null)

  const adjustHeight = () => {
    const ta = textareaRef.current
    if (!ta) return
    ta.style.height = 'auto'
    ta.style.height = Math.min(ta.scrollHeight, 200) + 'px'
  }

  useEffect(() => { adjustHeight() }, [input])

  const handleSubmit = () => {
    const msg = input.trim()
    if (!msg || disabled) return
    setInput('')
    onSend(msg)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <div className="border-t border-border-default bg-bg-primary/80 backdrop-blur-sm px-4 py-4">
      <div className="max-w-3xl mx-auto">
        <div className="relative flex items-end gap-2 bg-bg-secondary border border-border-strong rounded-2xl p-3 focus-within:border-accent-primary/50 focus-within:shadow-lg focus-within:shadow-accent-glow/20 transition-all duration-200">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message SagitariusAI..."
            rows={1}
            disabled={disabled}
            className="flex-1 bg-transparent text-text-primary placeholder-text-muted text-sm resize-none outline-none leading-relaxed max-h-[200px] overflow-y-auto"
            style={{ minHeight: '24px' }}
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSubmit}
            disabled={(!input.trim() && !isStreaming) || disabled}
            className={`flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 ${
              input.trim() || isStreaming
                ? 'bg-accent-primary text-white glow-purple-sm hover:bg-accent-primary/90'
                : 'bg-bg-tertiary text-text-muted cursor-not-allowed'
            }`}
          >
            {isStreaming ? <Square size={14} fill="currentColor" /> : <Send size={14} />}
          </motion.button>
        </div>
        <p className="text-xs text-text-muted text-center mt-2 flex items-center justify-center gap-1">
          <Sparkles size={10} />
          SagitariusAI can make mistakes. Press Enter to send, Shift+Enter for new line.
        </p>
      </div>
    </div>
  )
}

import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const SUGGESTIONS = [
  { icon: '💡', text: 'Explain quantum computing in simple terms' },
  { icon: '✍️', text: 'Write a short story about a time traveler' },
  { icon: '🐛', text: 'Help me debug my JavaScript code' },
  { icon: '📊', text: 'What are the best practices for REST APIs?' },
]

export default function WelcomeScreen({ onSuggestion }) {
  const { user } = useAuth()
  const firstName = user?.displayName?.split(' ')[0] || 'there'

  return (
    <div className="flex-1 flex items-center justify-center p-8 overflow-y-auto">
      <div className="max-w-lg w-full text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', duration: 0.6 }}
          className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-accent-primary to-purple-600 flex items-center justify-center glow-purple"
        >
          <Sparkles size={28} className="text-white" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-bold mb-2"
        >
          Hello, <span className="gradient-text">{firstName}</span> 👋
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-text-secondary mb-8"
        >
          I'm SagitariusAI. How can I help you today?
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {SUGGESTIONS.map((s, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.02, borderColor: 'rgba(108,99,255,0.4)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSuggestion(s.text)}
              className="text-left px-4 py-3 bg-bg-card border border-border-default rounded-xl hover:bg-bg-hover transition-all duration-200 group"
            >
              <span className="text-lg block mb-1">{s.icon}</span>
              <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">{s.text}</span>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

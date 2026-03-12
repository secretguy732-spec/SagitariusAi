import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export default function TypingIndicator() {
  return (
    <div className="flex gap-3 mb-4">
      <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-gradient-to-br from-accent-primary to-purple-600 flex items-center justify-center glow-purple-sm">
        <Sparkles size={14} className="text-white" />
      </div>
      <div className="bg-bg-card border border-border-default rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1">
        {[0, 0.15, 0.3].map((delay, i) => (
          <motion.div
            key={i}
            animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 0.8, repeat: Infinity, delay }}
            className="w-2 h-2 rounded-full bg-accent-secondary"
          />
        ))}
      </div>
    </div>
  )
}

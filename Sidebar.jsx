import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Plus, MessageSquare, Trash2, Settings,
  LogOut, ChevronLeft, Menu, Sparkles, X
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useChat } from '../context/ChatContext'

export default function Sidebar({ open, onToggle }) {
  const { user, logout } = useAuth()
  const { chats, activeChatId, chatsLoading, loadChats, selectChat, startNewChat, deleteChat } = useChat()
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const [showSettings, setShowSettings] = useState(false)

  useEffect(() => {
    loadChats()
  }, [loadChats])

  const handleNewChat = () => {
    startNewChat()
    if (window.innerWidth < 768) onToggle()
  }

  const handleSelectChat = (id) => {
    selectChat(id)
    if (window.innerWidth < 768) onToggle()
  }

  const handleDelete = async (e, id) => {
    e.stopPropagation()
    if (deleteConfirm === id) {
      await deleteChat(id)
      setDeleteConfirm(null)
    } else {
      setDeleteConfirm(id)
      setTimeout(() => setDeleteConfirm(null), 3000)
    }
  }

  const groupChats = () => {
    const now = new Date()
    const today = [], yesterday = [], older = []
    chats.forEach(c => {
      const d = c.updatedAt?.toDate?.() || new Date(c.updatedAt)
      const diff = Math.floor((now - d) / (1000 * 60 * 60 * 24))
      if (diff === 0) today.push(c)
      else if (diff === 1) yesterday.push(c)
      else older.push(c)
    })
    return { today, yesterday, older }
  }

  const { today, yesterday, older } = groupChats()

  const ChatGroup = ({ label, items }) => {
    if (!items.length) return null
    return (
      <div className="mb-3">
        <p className="text-xs text-text-muted font-medium px-3 mb-1 uppercase tracking-wider">{label}</p>
        {items.map(chat => (
          <motion.div
            key={chat.id}
            layout
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className={`group relative flex items-center gap-2 px-3 py-2 rounded-xl cursor-pointer transition-all duration-150 mx-1 ${
              activeChatId === chat.id
                ? 'bg-accent-subtle border border-accent-primary/30 text-text-primary'
                : 'hover:bg-bg-hover text-text-secondary hover:text-text-primary'
            }`}
            onClick={() => handleSelectChat(chat.id)}
          >
            <MessageSquare size={14} className="flex-shrink-0 opacity-60" />
            <span className="text-sm truncate flex-1">{chat.title || 'New Chat'}</span>
            <button
              onClick={(e) => handleDelete(e, chat.id)}
              className={`flex-shrink-0 p-1 rounded-lg transition-all duration-150 ${
                deleteConfirm === chat.id
                  ? 'text-red-400 bg-red-400/10 opacity-100'
                  : 'opacity-0 group-hover:opacity-100 hover:text-red-400 hover:bg-red-400/10'
              }`}
            >
              <Trash2 size={12} />
            </button>
          </motion.div>
        ))}
      </div>
    )
  }

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-20 md:hidden"
            onClick={onToggle}
          />
        )}
      </AnimatePresence>

      <motion.aside
        animate={{ width: open ? 260 : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
        className={`relative flex-shrink-0 overflow-hidden ${open ? 'md:relative' : ''} fixed left-0 top-0 bottom-0 z-30 md:relative md:z-auto`}
      >
        <div className="w-[260px] h-full flex flex-col bg-bg-secondary border-r border-border-default">
          {/* Header */}
          <div className="flex items-center gap-2 p-4 border-b border-border-default">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent-primary to-purple-600 flex items-center justify-center flex-shrink-0">
              <Sparkles size={14} className="text-white" />
            </div>
            <span className="font-bold text-sm gradient-text flex-1">SagitariusAI</span>
            <button
              onClick={onToggle}
              className="p-1 rounded-lg hover:bg-bg-hover text-text-muted hover:text-text-primary transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
          </div>

          {/* New Chat */}
          <div className="p-3">
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={handleNewChat}
              className="w-full flex items-center gap-2 px-3 py-2.5 bg-accent-primary hover:bg-accent-primary/90 text-white rounded-xl font-medium text-sm transition-all duration-200 glow-purple-sm"
            >
              <Plus size={16} />
              New Chat
            </motion.button>
          </div>

          {/* Chat list */}
          <div className="flex-1 overflow-y-auto py-2 px-1">
            {chatsLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="w-5 h-5 border-2 border-accent-primary/30 border-t-accent-primary rounded-full animate-spin" />
              </div>
            ) : chats.length === 0 ? (
              <div className="text-center py-8 px-4">
                <MessageSquare size={32} className="text-text-muted mx-auto mb-2" />
                <p className="text-text-muted text-xs">No conversations yet.<br />Start a new chat!</p>
              </div>
            ) : (
              <>
                <ChatGroup label="Today" items={today} />
                <ChatGroup label="Yesterday" items={yesterday} />
                <ChatGroup label="Earlier" items={older} />
              </>
            )}
          </div>

          {/* User profile */}
          <div className="p-3 border-t border-border-default">
            <div className="flex items-center gap-2 px-2 py-2 rounded-xl hover:bg-bg-hover transition-colors">
              <img
                src={user?.photoURL}
                alt={user?.displayName}
                className="w-8 h-8 rounded-full flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-text-primary truncate">{user?.displayName}</p>
                <p className="text-xs text-text-muted truncate">{user?.email}</p>
              </div>
              <button
                onClick={logout}
                className="p-1.5 rounded-lg hover:bg-red-500/10 text-text-muted hover:text-red-400 transition-colors"
                title="Logout"
              >
                <LogOut size={14} />
              </button>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  )
}

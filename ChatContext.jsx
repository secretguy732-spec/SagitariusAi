import { createContext, useContext, useState, useCallback } from "react";
import { useAuth } from "./AuthContext";
import {
  createChat, getUserChats, getChat,
  updateChatMessages, deleteChat as deleteChatDB
} from "../utils/firestore";

const ChatContext = createContext(null);

export function ChatProvider({ children }) {
  const { user } = useAuth();
  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [chatsLoading, setChatsLoading] = useState(false);

  const loadChats = useCallback(async () => {
    if (!user) return;
    setChatsLoading(true);
    try {
      const data = await getUserChats(user.uid);
      setChats(data);
    } catch (e) {
      console.error("Load chats error:", e);
    } finally {
      setChatsLoading(false);
    }
  }, [user]);

  const selectChat = useCallback(async (chatId) => {
    setActiveChatId(chatId);
    const chat = await getChat(chatId);
    if (chat) {
      setMessages(chat.messages || []);
    }
  }, []);

  const startNewChat = useCallback(() => {
    setActiveChatId(null);
    setMessages([]);
  }, []);

  const addMessage = useCallback(async (userMsg, aiReply) => {
    if (!user) return;

    const userMessage = {
      id: Date.now().toString(),
      role: "user",
      content: userMsg,
      timestamp: new Date().toISOString()
    };

    const aiMessage = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: aiReply,
      timestamp: new Date().toISOString()
    };

    const newMessages = [...messages, userMessage, aiMessage];
    setMessages(newMessages);

    try {
      let chatId = activeChatId;
      if (!chatId) {
        chatId = await createChat(user.uid, userMsg);
        setActiveChatId(chatId);
      }
      await updateChatMessages(chatId, newMessages);
      await loadChats();
    } catch (e) {
      console.error("Save chat error:", e);
    }
  }, [user, messages, activeChatId, loadChats]);

  const deleteChat = useCallback(async (chatId) => {
    await deleteChatDB(chatId);
    if (activeChatId === chatId) {
      setActiveChatId(null);
      setMessages([]);
    }
    setChats(prev => prev.filter(c => c.id !== chatId));
  }, [activeChatId]);

  const clearActiveChat = useCallback(() => {
    setMessages([]);
  }, []);

  return (
    <ChatContext.Provider value={{
      chats, activeChatId, messages, loading, chatsLoading,
      setMessages, setLoading,
      loadChats, selectChat, startNewChat,
      addMessage, deleteChat, clearActiveChat
    }}>
      {children}
    </ChatContext.Provider>
  );
}

export const useChat = () => {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChat must be inside ChatProvider");
  return ctx;
};

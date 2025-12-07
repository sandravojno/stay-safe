import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import { ArrowLeft, Send } from 'lucide-react'

function Chat() {
  const { userId } = useParams()
  const navigate = useNavigate()
  const { user, users } = useUser()
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [chatUser, setChatUser] = useState(null)
  const [chatList, setChatList] = useState([])
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (userId) {
      const found = users.find(u => u.id === parseInt(userId))
      setChatUser(found)
      loadMessages(parseInt(userId))
      setChatList([])
    } else {
      // Load all chats
      loadAllChats()
      setChatUser(null)
      setMessages([])
    }
  }, [userId, users])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const loadMessages = (targetUserId) => {
    const chatKey = `chat_${Math.min(user?.id, targetUserId)}_${Math.max(user?.id, targetUserId)}`
    const stored = localStorage.getItem(chatKey)
    if (stored) {
      setMessages(JSON.parse(stored))
    } else {
      setMessages([])
    }
  }

  const loadAllChats = () => {
    if (!user) return
    
    // Load all chat conversations
    const allChats = []
    const keys = Object.keys(localStorage).filter(key => key.startsWith('chat_'))
    keys.forEach(key => {
      const chatData = JSON.parse(localStorage.getItem(key))
      if (chatData && chatData.length > 0) {
        const userIds = key.replace('chat_', '').split('_').map(Number)
        const otherUserId = userIds.find(id => id !== user.id)
        if (otherUserId) {
          const otherUser = users.find(u => u.id === otherUserId)
          if (otherUser) {
            allChats.push({
              user: otherUser,
              lastMessage: chatData[chatData.length - 1],
              unread: 0
            })
          }
        }
      }
    })
    setChatList(allChats)
  }

  const sendMessage = () => {
    if (!newMessage.trim() || !chatUser) return

    const message = {
      id: Date.now(),
      from: user.id,
      to: chatUser.id,
      text: newMessage,
      timestamp: new Date().toISOString()
    }

    const chatKey = `chat_${Math.min(user.id, chatUser.id)}_${Math.max(user.id, chatUser.id)}`
    const existing = JSON.parse(localStorage.getItem(chatKey) || '[]')
    const updated = [...existing, message]
    localStorage.setItem(chatKey, JSON.stringify(updated))

    setMessages(updated)
    setNewMessage('')
  }

  if (!userId) {
    // Chat list view - WhatsApp style
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white relative overflow-hidden">
        {/* Animated background elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-6 relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2 hover:bg-blue-500/10 rounded-full transition-colors hover:text-blue-300"
            >
              <ArrowLeft className="w-6 h-6 text-blue-400" />
            </button>
            <h1 className="text-2xl font-bold">Chat</h1>
          </div>

          <div className="space-y-1">
            {chatList.map((chat) => (
              <button
                key={chat.user.id}
                onClick={() => navigate(`/chat/${chat.user.id}`)}
                className="w-full p-3 bg-slate-800/50 hover:bg-slate-700/50 rounded-lg transition-colors text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-semibold text-sm">
                      {chat.user.name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-semibold text-white truncate">{chat.user.name}</p>
                      <p className="text-xs text-gray-400 flex-shrink-0 ml-2">
                        {new Date(chat.lastMessage?.timestamp).toLocaleTimeString('hr-HR', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                    <p className="text-sm text-gray-400 truncate">
                      {chat.lastMessage?.text}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {chatList.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400">Nemate poruka</p>
            </div>
          )}
        </div>
      </div>
    )
  }

  if (!chatUser) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-gray-400">Učitavanje...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex flex-col relative overflow-hidden">
      {/* WhatsApp-like background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      {/* Chat Header - WhatsApp style */}
      <div className="sticky top-0 z-10 bg-slate-800/95 backdrop-blur-md border-b border-slate-700">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-4">
          <button
            onClick={() => navigate('/chat')}
            className="p-2 hover:bg-slate-700 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white font-semibold text-sm">{chatUser.name.charAt(0)}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-white truncate">{chatUser.name}</p>
            <p className="text-xs text-gray-400 truncate">{chatUser.city}</p>
          </div>
        </div>
      </div>

      {/* Messages - WhatsApp style */}
      <div className="flex-1 overflow-y-auto px-2 py-4 relative z-10">
        <div className="max-w-4xl mx-auto space-y-1">
          {messages.map((msg, index) => {
            const isOwn = msg.from === user?.id
            const showTime = index === messages.length - 1 || 
              new Date(msg.timestamp).getTime() - new Date(messages[index + 1]?.timestamp || msg.timestamp).getTime() > 300000 // 5 minutes
            
            return (
              <div
                key={msg.id}
                className={`flex ${isOwn ? 'justify-end' : 'justify-start'} mb-1`}
              >
                <div className={`flex items-end gap-1 max-w-[75%] ${isOwn ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div
                    className={`px-3 py-2 rounded-lg shadow-sm ${
                      isOwn
                        ? 'bg-[#DCF8C6] text-gray-900 rounded-tr-none'
                        : 'bg-white text-gray-900 rounded-tl-none'
                    }`}
                  >
                    <p className="text-sm break-words">{msg.text}</p>
                    <div className={`flex items-center gap-1 mt-1 ${isOwn ? 'justify-end' : 'justify-start'}`}>
                      <span className="text-[10px] text-gray-500">
                        {new Date(msg.timestamp).toLocaleTimeString('hr-HR', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                      {isOwn && (
                        <svg className="w-3 h-3 text-gray-500" viewBox="0 0 16 15" fill="none">
                          <path d="M15.01 3.316l-.478-.372a.365.365 0 0 0-.51.063L8.666 9.879a.32.32 0 0 1-.484.033l-.358-.325a.319.319 0 0 0-.484.032l-.378.483a.418.418 0 0 0 .036.541l1.32 1.266c.143.14.361.125.484-.033l6.272-8.048a.366.366 0 0 0-.063-.512zm-4.1 0l-.478-.372a.365.365 0 0 0-.51.063L4.566 9.879a.32.32 0 0 1-.484.033L1.891 7.769a.366.366 0 0 0-.515.006l-.423.433a.364.364 0 0 0 .006.514l3.258 3.185c.143.14.361.125.484-.033l6.272-8.048a.365.365 0 0 0-.063-.512z" fill="currentColor"/>
                        </svg>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Message Input - WhatsApp style */}
      <div className="sticky bottom-0 bg-slate-800/95 backdrop-blur-md border-t border-slate-700 py-2 relative z-10">
        <div className="max-w-4xl mx-auto px-2">
          <div className="flex items-end gap-2 bg-white rounded-full px-2 py-1">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Napišite poruku..."
              className="flex-1 px-4 py-2 bg-transparent text-gray-900 placeholder-gray-500 focus:outline-none text-sm"
            />
            <button
              onClick={sendMessage}
              disabled={!newMessage.trim()}
              className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Chat


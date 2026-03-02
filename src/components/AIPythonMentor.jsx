import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { XMarkIcon, PaperAirplaneIcon } from '@heroicons/react/24/solid'
import { useRealAI } from '../hooks/useRealAI'

const AIPythonMentor = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { 
      id: 'welcome', 
      text: 'Привет, путник! Я твой проводник в мире Python. Задавай вопросы — я помогу разобраться с любой темой.', 
      type: 'mentor',
      timestamp: Date.now()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef(null)
  const { askAIStreaming, isLoading } = useRealAI()
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }
  
  useEffect(() => {
    scrollToBottom()
  }, [messages])
  
  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return
    
    const userMessage = { 
      id: Date.now(), 
      text: inputValue, 
      type: 'user',
      timestamp: Date.now()
    }
    
    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    
    // Добавляем временное сообщение с индикатором загрузки
    const loadingId = Date.now() + 1
    setMessages(prev => [...prev, { 
      id: loadingId, 
      text: '🤔 Думаю...', 
      type: 'mentor',
      isLoading: true,
      timestamp: Date.now()
    }])
    
    // Подготавливаем историю для контекста
    const history = messages
      .filter(m => !m.isLoading)
      .slice(-10)
      .map(m => ({ role: m.type === 'user' ? 'user' : 'assistant', content: m.text }))
    
    let fullResponse = ''
    
    await askAIStreaming(
      inputValue,
      (token) => {
        fullResponse += token
        // Обновляем сообщение с накопленным ответом
        setMessages(prev => 
          prev.map(m => 
            m.id === loadingId 
              ? { ...m, text: fullResponse, isLoading: false }
              : m
          )
        )
      },
      history
    )
  }
  
  return (
    <>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-24 right-4 z-50 w-14 h-14 rounded-full bg-gradient-to-r from-green-500 to-green-500 flex items-center justify-center shadow-lg shadow-green-500/50"
      >
        <span className="text-2xl">🧠</span>
        {messages.filter(m => m.type === 'mentor' && !m.isLoading).length > 1 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full text-xs flex items-center justify-center text-white">
            {messages.filter(m => m.type === 'mentor' && !m.isLoading).length - 1}
          </span>
        )}
      </motion.button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-40 right-4 z-50 w-96 glass-panel border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="p-4 bg-gradient-to-r from-slate-900 to-green-900/20 border-b border-white/10">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-green-300 flex items-center gap-2">
                    <span>🤖</span> Python Mentor AI
                  </h3>
                  <p className="text-xs text-gray-400">На базе GPT-4o • Всегда онлайн</p>
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <XMarkIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="h-96 overflow-y-auto p-4 space-y-3 bg-slate-900/50">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, x: msg.type === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] p-3 rounded-2xl ${
                    msg.type === 'user'
                      ? 'bg-green-500/20 text-white'
                      : msg.isLoading
                        ? 'glass-panel border border-white/5'
                        : 'glass-panel border border-white/5'
                  }`}>
                    {msg.type === 'mentor' && !msg.isLoading && (
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-green-300">Mentor</span>
                      </div>
                    )}
                    <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                    {msg.isLoading && (
                      <div className="flex gap-1 mt-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>
            
            <div className="p-4 border-t border-white/10 bg-slate-900">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder={isLoading ? "ИИ думает..." : "Спроси меня о Python..."}
                  disabled={isLoading}
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 transition-colors disabled:opacity-50"
                />
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSendMessage}
                  disabled={isLoading || !inputValue.trim()}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                    isLoading || !inputValue.trim()
                      ? 'bg-gray-600/20 text-gray-400 cursor-not-allowed'
                      : 'bg-green-500/20 text-green-300 hover:bg-green-500/30'
                  }`}
                >
                  {isLoading ? '⋯' : <PaperAirplaneIcon className="w-4 h-4" />}
                </motion.button>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">
                Модель GPT-4o mini • Бесплатно • Понимает контекст игры
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default AIPythonMentor

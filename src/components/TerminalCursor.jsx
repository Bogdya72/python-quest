import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const hackerMessages = [
  '> Инициализация системы...',
  '> Загрузка нейронных связей...',
  '> Поиск уязвимостей...',
  '> Соединение с сервером...',
  '> Доступ разрешён',
  '> Начинаем взлом...',
  '> Подбор пароля...',
  '> Обход защиты...',
  '> Извлечение данных...',
  '> Система взломана!',
]

const TerminalCursor = () => {
  const [messages, setMessages] = useState([])
  const [currentMessage, setCurrentMessage] = useState('')
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    // Мигание курсора
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev)
    }, 530)
    return () => clearInterval(cursorInterval)
  }, [])

  useEffect(() => {
    // Печать сообщений
    let messageIndex = 0
    let charIndex = 0
    let isDeleting = false

    const typeInterval = setInterval(() => {
      const currentFullMessage = hackerMessages[messageIndex]
      
      if (!isDeleting) {
        // Печатаем символы
        if (charIndex < currentFullMessage.length) {
          setCurrentMessage(prev => currentFullMessage.slice(0, charIndex + 1))
          charIndex++
        } else {
          // Пауза после полного сообщения
          isDeleting = true
          setTimeout(() => {
            charIndex = currentFullMessage.length
          }, 2000)
        }
      } else {
        // Удаляем символы
        if (charIndex > 0) {
          setCurrentMessage(prev => prev.slice(0, -1))
          charIndex--
        } else {
          isDeleting = false
          messageIndex = (messageIndex + 1) % hackerMessages.length
        }
      }
    }, 50)

    return () => clearInterval(typeInterval)
  }, [])

  return (
    <div className="fixed bottom-24 left-4 right-4 md:left-8 md:right-8 lg:left-16 lg:right-16 z-20 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-black/90 border border-green-500/50 rounded-lg p-3 md:p-4 font-mono text-xs md:text-sm overflow-hidden"
        style={{
          boxShadow: '0 0 20px rgba(0, 255, 65, 0.2), inset 0 0 30px rgba(0, 255, 65, 0.05)'
        }}
      >
        <div className="flex items-start gap-2">
          <div className="flex flex-col gap-1">
            <span className="text-green-400">$</span>
            <span className="text-blue-400">$</span>
            <span className="text-red-400">$</span>
          </div>
          <div className="flex-1 text-green-400 break-all">
            {currentMessage}
            <span 
              className={`inline-block w-2 h-4 md:h-5 bg-green-400 ml-1 align-middle ${showCursor ? 'opacity-100' : 'opacity-0'}`}
              style={{ textShadow: '0 0 10px #00FF41' }}
            />
          </div>
        </div>
        
        {/* Декоративные элементы терминала */}
        <div className="absolute top-1 right-2 flex gap-1">
          <div className="w-2 h-2 rounded-full bg-red-500/70" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/70" />
          <div className="w-2 h-2 rounded-full bg-green-500/70" />
        </div>
      </motion.div>
    </div>
  )
}

export default TerminalCursor

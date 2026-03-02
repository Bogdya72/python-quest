import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const messages = [
  'Инициализация системы...',
  'Загрузка нейронной сети...',
  'Поиск уязвимостей...',
  'Перехват пакетов...',
  'Сканирование портов...',
  'Взлом шифрования...',
  'Оптимизация алгоритмов...',
  'Загрузка данных...',
  'Подключение к сети...',
  'Анализ кода...',
]

const ScannerEffect = ({ onComplete }) => {
  const [lines, setLines] = useState([])
  const [currentMessage, setCurrentMessage] = useState('')
  const [progress, setProgress] = useState(0)
  const [scanPosition, setScanPosition] = useState(0)

  useEffect(() => {
    let lineIndex = 0
    let charIndex = 0
    let currentLine = ''
    let timeoutId = null
    
    // Анимация сканирующей линии
    const scanInterval = setInterval(() => {
      setScanPosition(prev => (prev + 2) % 100)
    }, 10)

    // Анимация появления текста
    const textInterval = setInterval(() => {
      if (lineIndex < messages.length) {
        const fullMessage = messages[lineIndex]
        
        if (charIndex < fullMessage.length) {
          currentLine = fullMessage.substring(0, charIndex + 1)
          setCurrentMessage(currentLine)
          charIndex++
        } else {
          // Добавляем завершённую строку
          setLines(prev => [...prev, {
            id: Date.now(),
            text: fullMessage,
            type: 'success'
          }])
          setCurrentMessage('')
          lineIndex++
          charIndex = 0
          
          // Обновляем прогресс
          setProgress(Math.round((lineIndex / messages.length) * 100))
        }
      } else {
        clearInterval(textInterval)
        clearInterval(scanInterval)
        
        // Завершаем сканер через небольшую паузу
        timeoutId = setTimeout(() => {
          if (onComplete) onComplete()
        }, 170)
      }
    }, 17)

    return () => {
      clearInterval(textInterval)
      clearInterval(scanInterval)
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [onComplete])

  return (
    <div className="fixed inset-0 z-50 bg-black overflow-hidden">
      {/* Сканирующая линия */}
      <motion.div
        className="absolute left-0 right-0 h-0.5 bg-green-500 shadow-[0_0_20px_#00ff00,0_0_40px_#00ff00]"
        animate={{ top: `${scanPosition}%` }}
        style={{
          boxShadow: '0 0 15px #00ff00, 0 0 30px #00ff00, 0 0 45px #00ff00'
        }}
      />
      
      {/* След сканирующей линии (градиент) */}
      <div 
        className="absolute left-0 right-0 h-24 pointer-events-none"
        style={{
          top: `${scanPosition}%`,
          background: 'linear-gradient(to bottom, transparent, rgba(0, 255, 65, 0.1), transparent)'
        }}
      />

      {/* Контейнер с терминалом */}
      <div className="h-full flex flex-col justify-center items-center p-8">
        <div className="w-full max-w-lg">
          {/* Заголовок */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-4 h-4 rounded-full bg-green-500 animate-pulse" />
            <span className="text-green-400 font-mono text-lg tracking-wider">
              SYSTEM SCANNER v2.0
            </span>
          </div>

          {/* Прогресс бар */}
          <div className="mb-4">
            <div className="flex justify-between text-xs text-green-500/70 mb-1 font-mono">
              <span>ПРОГРЕСС</span>
              <span>{progress}%</span>
            </div>
            <div className="h-2 bg-green-900/30 rounded-full overflow-hidden border border-green-500/30">
              <motion.div
                className="h-full bg-green-500"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                style={{
                  boxShadow: '0 0 10px #00ff00'
                }}
              />
            </div>
          </div>

          {/* Строки терминала */}
          <div className="bg-black/80 border border-green-500/30 rounded-lg p-4 font-mono text-sm h-48 overflow-hidden">
            {lines.map((line) => (
              <motion.div
                key={line.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-green-400 mb-1"
              >
                <span className="text-green-600">[{new Date(line.id).toLocaleTimeString()}]</span>{' '}
                <span className="text-green-400">{line.text}</span>
                <span className="text-green-500 animate-pulse">_</span>
              </motion.div>
            ))}
            
            {/* Текущая строка с курсором */}
            {currentMessage && (
              <div className="text-green-400">
                <span className="text-green-600">[{new Date().toLocaleTimeString()}]</span>{' '}
                <span className="text-green-300">{currentMessage}</span>
                <motion.span
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="text-green-500"
                >
                  █
                </motion.span>
              </div>
            )}
          </div>

          {/* Нижняя панель */}
          <div className="mt-4 flex justify-between text-xs text-green-500/50 font-mono">
            <span>MEM: 64KB FREE</span>
            <span>CPU: 12%</span>
            <span>NET: CONNECTED</span>
          </div>
        </div>
      </div>

      {/* CRT сетка на фоне */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 65, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 65, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px'
        }}
      />
    </div>
  )
}

export default ScannerEffect

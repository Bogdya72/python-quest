import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '../store/gameStore'

const ConsoleSidebar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [logs, setLogs] = useState([
    { id: 1, type: 'system', message: '> Система инициализирована', time: new Date().toLocaleTimeString() },
    { id: 2, type: 'system', message: '> Загрузка завершена', time: new Date().toLocaleTimeString() },
  ])
  const logsEndRef = useRef(null)
  
  const { currentScreen, level, xp } = useGameStore()

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [logs])

  useEffect(() => {
    if (currentScreen === 'mission') {
      addLog('navigation', `Переход: ${currentScreen}`)
    }
  }, [currentScreen])

  const addLog = (type, message) => {
    const newLog = {
      id: Date.now(),
      type,
      message,
      time: new Date().toLocaleTimeString()
    }
    setLogs(prev => [...prev.slice(-50), newLog])
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'success': return 'text-green-400'
      case 'error': return 'text-red-400'
      case 'warning': return 'text-yellow-400'
      case 'navigation': return 'text-blue-400'
      case 'achievement': return 'text-purple-400'
      default: return 'text-gray-400'
    }
  }

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-24 left-4 z-40 w-10 h-10 bg-black/80 border border-green-500/50 rounded-lg flex items-center justify-center text-green-400 hover:bg-green-500/20 transition-colors"
      >
        <span className="font-mono text-sm">{'>'}_</span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed left-0 top-0 bottom-0 w-72 bg-black/95 border-r border-green-500/30 z-50 flex flex-col"
          >
            <div className="p-3 border-b border-green-500/30 flex items-center justify-between">
              <span className="font-mono text-green-400 text-sm">SYSTEM LOGS</span>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-green-400"
              >
                X
              </button>
            </div>
            
            <div className="p-3 border-b border-green-500/20 grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="text-gray-500">LEVEL: <span className="text-green-400">{level}</span></div>
              <div className="text-gray-500">XP: <span className="text-green-400">{xp}</span></div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-2 space-y-1 font-mono text-xs">
              {logs.map(log => (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex gap-2"
                >
                  <span className="text-gray-600 shrink-0">[{log.time}]</span>
                  <span className={getTypeColor(log.type)}>{log.message}</span>
                </motion.div>
              ))}
              <div ref={logsEndRef} />
            </div>
            
            <div className="p-2 border-t border-green-500/30 flex gap-2">
              <button 
                onClick={() => setLogs([])}
                className="flex-1 py-1 bg-red-500/20 text-red-400 rounded text-xs hover:bg-red-500/30"
              >
                CLEAR
              </button>
              <button 
                onClick={() => addLog('system', '> Тестовый лог')}
                className="flex-1 py-1 bg-green-500/20 text-green-400 rounded text-xs hover:bg-green-500/30"
              >
                TEST
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default ConsoleSidebar

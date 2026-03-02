import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '../store/gameStore'

const XPAnimation = () => {
  const [floatingXP, setFloatingXP] = useState([])
  const { level } = useGameStore()
  
  // Слушаем изменения level чтобы показать "Level Up!"
  useEffect(() => {
    const lastLevel = localStorage.getItem('lastLevel')
    if (lastLevel && parseInt(lastLevel) < level) {
      addFloatingText(`🎉 УРОВЕНЬ ${level}!`, 'levelup')
    }
    localStorage.setItem('lastLevel', level)
  }, [level])
  
  const addFloatingText = (text, type = 'xp', duration = 2000) => {
    const id = Math.random()
    const newFloat = { id, text, type }
    
    setFloatingXP(prev => [...prev, newFloat])
    
    setTimeout(() => {
      setFloatingXP(prev => prev.filter(f => f.id !== id))
    }, duration)
  }
  
  // Экспортируем функцию в window чтобы использовать из других компонентов
  useEffect(() => {
    window.addFloatingXP = addFloatingText
  }, [])
  
  return (
    <div className="fixed top-1/4 left-1/2 transform -translate-x-1/2 pointer-events-none z-40">
      <AnimatePresence>
        {floatingXP.map((float, index) => (
          <motion.div
            key={float.id}
            initial={{ y: 0, opacity: 1, scale: 0.8 }}
            animate={{ y: -80, opacity: 0, scale: 1.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className={`text-center font-bold text-lg mb-4 ${
              float.type === 'levelup' 
                ? 'text-yellow-400 text-2xl' 
                : 'text-green-400'
            }`}
            style={{ marginTop: index * 20 }}
          >
            {float.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export default XPAnimation

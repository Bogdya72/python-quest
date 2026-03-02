import React from 'react'
import { motion } from 'framer-motion'
import { StarIcon } from '@heroicons/react/24/solid'
import { useGameStore } from '../store/gameStore'

const XPBar = () => {
  const { xp, level, xpToNextLevel } = useGameStore()
  
  const currentLevelXP = xp
  const requiredXP = xpToNextLevel(level)
  const progress = (currentLevelXP / requiredXP) * 100
  
  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass-panel p-4"
    >
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <StarIcon className="w-7 h-7 text-yellow-400" />
          <span className="font-bold text-white">Уровень {level}</span>
        </div>
        <span className="text-sm text-gray-400">
          {currentLevelXP} / {requiredXP} XP
        </span>
      </div>
      
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
          className="h-full bg-gradient-to-r from-green-500 to-green-500"
        />
      </div>
    </motion.div>
  )
}

export default XPBar

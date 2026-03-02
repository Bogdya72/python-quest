import React from 'react'
import { motion } from 'framer-motion'
import { MapPinIcon, LockClosedIcon } from '@heroicons/react/24/solid'
import { useGameStore } from '../store/gameStore'
import { locations } from '../data/locations'
import { useAudio } from '../hooks/useAudio'
import XPBar from '../components/XPBar'
import DailyQuestWidget from '../components/DailyQuestWidget'

const WorldMap = () => {
  const { unlockedLocations, setCurrentScreen, setSelectedLocation, xp, level, xpToNextLevel } = useGameStore()
  const { playClick } = useAudio()
  
  const handleLocationClick = (location) => {
    playClick()
    console.log('Выбрана локация:', location.id)
    setSelectedLocation(location.id)
    setCurrentScreen('mission')
  }
  
  const handleCodeFixer = () => {
    playClick()
    setCurrentScreen('codefixer')
  }
  
  const handleSQLDefense = () => {
    playClick()
    setCurrentScreen('sqldefense')
  }
  
  return (
    <div className="space-y-6">
      <DailyQuestWidget />
      <XPBar />
      
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold gradient-text mb-2">Карта Мира</h1>
        <p className="text-gray-400 text-sm">Выбери локацию для начала приключения</p>
      </div>
      
      <div className="space-y-4">
        {locations.map((location, index) => {
          const isUnlocked = unlockedLocations.includes(location.id)
          
          return (
            <motion.div
              key={location.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: isUnlocked ? 1.02 : 1 }}
              whileTap={{ scale: isUnlocked ? 0.98 : 1 }}
              onClick={() => isUnlocked && handleLocationClick(location)}
              className={`glass-panel p-5 cursor-pointer transition-all ${
                isUnlocked 
                  ? 'hover:border-green-500/50 hover:shadow-lg hover:shadow-green-500/5' 
                  : 'opacity-50 cursor-not-allowed filter grayscale'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="text-4xl bg-gradient-to-br from-green-500/20 to-green-500/20 p-3 rounded-xl">
                  {location.icon}
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-white mb-1">{location.name}</h2>
                  <p className="text-sm text-gray-400 mb-2">{location.description}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full">
                      {location.missions.length} миссий
                    </span>
                    <span className="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full">
                      +{location.xpReward} XP
                    </span>
                  </div>
                </div>
                {!isUnlocked && (
                  <LockClosedIcon className="w-8 h-8 text-gray-600" />
                )}
              </div>
            </motion.div>
          )
        })}
      </div>
      
      {/* Мини-игра - Исправь баг */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleCodeFixer}
        className="glass-panel p-5 cursor-pointer transition-all hover:border-yellow-500/50 hover:shadow-lg hover:shadow-yellow-500/5 border-2 border-yellow-500/30"
      >
        <div className="flex items-center gap-4">
          <div className="text-4xl bg-gradient-to-br from-yellow-500/20 to-yellow-500/20 p-3 rounded-xl">
            🐛
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-white mb-1">Исправь Баг</h2>
            <p className="text-sm text-gray-400 mb-2">Найди и исправь ошибки в коде Python</p>
            <div className="flex items-center gap-2">
              <span className="text-xs bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded-full">
                ОБУЧЕНИЕ
              </span>
              <span className="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full">
                +50 XP
              </span>
            </div>
          </div>
        </div>
      </motion.div>
      
      {/* Мини-игра - SQL Defense */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleSQLDefense}
        className="glass-panel p-5 cursor-pointer transition-all hover:border-red-500/50 hover:shadow-lg hover:shadow-red-500/5 border-2 border-red-500/30"
      >
        <div className="flex items-center gap-4">
          <div className="text-4xl bg-gradient-to-br from-red-500/20 to-red-500/20 p-3 rounded-xl">
            🛡️
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-white mb-1">SQL Defense</h2>
            <p className="text-sm text-gray-400 mb-2">Защити БД от SQL Injection</p>
            <div className="flex items-center gap-2">
              <span className="text-xs bg-red-500/20 text-red-300 px-2 py-1 rounded-full">
                БЕЗОПАСНОСТЬ
              </span>
              <span className="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full">
                +60 XP
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default WorldMap

import React from 'react'
import { motion } from 'framer-motion'
import { MapIcon, FireIcon, UserCircleIcon, SpeakerWaveIcon, SpeakerXMarkIcon } from '@heroicons/react/24/solid'
import { useGameStore } from '../store/gameStore'
import { useAudio } from '../hooks/useAudio'

const BottomNavigation = () => {
  const { currentScreen, setCurrentScreen, soundEnabled, toggleSound } = useGameStore()
  const { playClick } = useAudio()
  
  const navItems = [
    { id: 'map', label: 'Карта', icon: MapIcon },
    { id: 'mission', label: 'Миссии', icon: FireIcon },
    { id: 'profile', label: 'Профиль', icon: UserCircleIcon }
  ]
  
  const handleNavClick = (screen) => {
    playClick()
    setCurrentScreen(screen)
  }
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 glass-panel border-t border-white/10 rounded-t-3xl z-50">
      <div className="container mx-auto max-w-lg px-4 py-2">
        <div className="flex justify-around items-center">
          {navItems.map((item) => {
            const IconComponent = item.icon
            return (
            <motion.button
              key={item.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleNavClick(item.id)}
              className={`flex flex-col items-center p-2 tap-target rounded-xl transition-colors ${
                currentScreen === item.id
                  ? 'text-green-400'
                  : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              <IconComponent className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">{item.label}</span>
            </motion.button>
          )
          })}
          
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              playClick()
              toggleSound()
            }}
            className="flex flex-col items-center p-2 tap-target rounded-xl text-gray-400 hover:text-gray-300"
          >
            {soundEnabled ? (
              <SpeakerWaveIcon className="w-6 h-6 mb-1" />
            ) : (
              <SpeakerXMarkIcon className="w-6 h-6 mb-1" />
            )}
            <span className="text-xs font-medium">Звук</span>
          </motion.button>
        </div>
      </div>
    </nav>
  )
}

export default BottomNavigation

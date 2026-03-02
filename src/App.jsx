import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from './store/gameStore'
import { AudioManager } from './audio/AudioManager'
import BottomNavigation from './components/BottomNavigation'
import XPAnimation from './components/XPAnimation'
import WorldMap from './pages/WorldMap'
import Mission from './pages/Mission'
import BossBattle from './pages/BossBattle'
import Profile from './pages/Profile'
import DataCollector from './pages/DataCollector'
import CodeFixer from './pages/CodeFixer'
import SQLDefense from './pages/SQLDefense'
import AIPythonMentor from './components/AIPythonMentor'
import MatrixBackground from './components/MatrixBackground'
import ScannerEffect from './components/ScannerEffect'
import CRTEffect from './components/CRTEffect'
import PacketInterceptor from './components/PacketInterceptor'
import HackFrame from './components/HackFrame'
import DataParticles from './components/DataParticles'

function App() {
  const { currentScreen, loadProgress, setCurrentScreen, theme } = useGameStore()
  const [showScanner, setShowScanner] = useState(true)
  const [showHackFrame, setShowHackFrame] = useState(false)
  
  useEffect(() => {
    loadProgress()
  }, [])
  
  const handleScannerComplete = () => {
    setShowScanner(false)
  }
  
  const renderScreen = () => {
    switch (currentScreen) {
      case 'map':
        return <WorldMap />
      case 'mission':
        return <Mission />
      case 'boss':
        return <BossBattle />
      case 'profile':
        return <Profile />
      case 'datacollector':
        return <DataCollector onBack={() => setCurrentScreen('map')} />
      case 'codefixer':
        return <CodeFixer onBack={() => setCurrentScreen('map')} />
      case 'sqldefense':
        return <SQLDefense onBack={() => setCurrentScreen('map')} />
      default:
        return <WorldMap />
    }
  }
  
  // Фон в зависимости от темы
  const getBgClass = () => {
    if (theme === 'white') return 'bg-gradient-to-br from-blue-50 via-white to-purple-50'
    if (theme === 'black') return 'bg-gradient-to-br from-gray-900 via-gray-950 to-black'
    return 'bg-gradient-to-br from-black via-green-950/20 to-black'
  }
  
  // Получить эффекты для темы
  const getThemeEffects = () => {
    if (theme === 'white') return <DataParticles type="bubbles" />
    if (theme === 'black') return <DataParticles type="stars" />
    return <MatrixBackground />
  }
  
  // Показываем Matrix эффекты только для зеленой темы
  const showMatrix = theme === 'green' || !theme
  const showCRT = theme === 'green' || !theme
  
  return (
    <div className={`min-h-screen ${getBgClass()} relative overflow-hidden`}>
      {/* Эффекты темы */}
      <AnimatePresence mode="wait">
        <motion.div
          key={theme}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          {getThemeEffects()}
        </motion.div>
      </AnimatePresence>
      
      <AudioManager />
      <XPAnimation />
      <AIPythonMentor />
      
      {/* Сканер при загрузке */}
      <AnimatePresence>
        {showScanner && (
          <ScannerEffect onComplete={handleScannerComplete} />
        )}
      </AnimatePresence>
      
      {/* Перехват пакетов */}
      {!showScanner && showMatrix && <PacketInterceptor />}
      
      {/* Рамка взлома */}
      {showMatrix && (
        <HackFrame 
          active={showHackFrame} 
          onComplete={() => setShowHackFrame(false)} 
        />
      )}
      
      <CRTEffect curved={showCRT}>
        <main className="pb-20 md:pb-6 relative z-10 pt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScreen}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="container mx-auto px-2 md:px-4 py-4 md:py-6 max-w-lg"
            >
              {renderScreen()}
            </motion.div>
          </AnimatePresence>
        </main>
      </CRTEffect>
      
      <BottomNavigation />
    </div>
  )
}

export default App

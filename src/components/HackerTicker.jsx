import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  BoltIcon, 
  LockClosedIcon, 
  ExclamationTriangleIcon, 
  CloudArrowUpIcon,
  GlobeAltIcon,
 CpuChipIcon,
  CrosshairIcon,
  SignalIcon,
  ShieldExclamationIcon,
  CheckCircleIcon,
  KeyIcon,
  ChartBarIcon,
  AcademicCapIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/solid'

const tickerMessages = [
  { icon: BoltIcon, text: 'SYSTEM: Neural network connected', color: 'text-yellow-400' },
  { icon: LockClosedIcon, text: 'ENCRYPTION: AES-256 activated', color: 'text-blue-400' },
  { icon: CrosshairIcon, text: 'TARGET: Vulnerability found', color: 'text-red-400' },
  { icon: CloudArrowUpIcon, text: 'UPLOAD: 99% complete', color: 'text-green-400' },
  { icon: GlobeAltIcon, text: 'PROXY: Connection established', color: 'text-cyan-400' },
  { icon: CpuChipIcon, text: 'MEMORY: 16TB extracted', color: 'text-purple-400' },
  { icon: CrosshairIcon, text: 'BRUTE FORCE: 2.4M passwords/sec', color: 'text-orange-400' },
  { icon: SignalIcon, text: 'PACKET: Intercepted successfully', color: 'text-green-400' },
  { icon: ShieldExclamationIcon, text: 'FIREWALL: Bypassed', color: 'text-red-400' },
  { icon: ExclamationTriangleIcon, text: 'ALERT: Intrusion detected', color: 'text-yellow-400' },
  { icon: CheckCircleIcon, text: 'ACCESS: Root privileges granted', color: 'text-green-400' },
  { icon: KeyIcon, text: 'TOKEN: Authentication successful', color: 'text-blue-400' },
  { icon: ChartBarIcon, text: 'MINING: Crypto hash rate optimal', color: 'text-green-400' },
  { icon: AcademicCapIcon, text: 'LEARNING: ML model training', color: 'text-purple-400' },
  { icon: MagnifyingGlassIcon, text: 'SCANNING: Network ports open', color: 'text-cyan-400' },
]

const HackerTicker = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % tickerMessages.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const CurrentIcon = tickerMessages[currentIndex]?.icon

  return (
    <div className="fixed top-0 left-0 right-0 z-50 overflow-hidden bg-black/80 border-b border-green-500/30 h-8 md:h-10">
      {/* Фоновая сетка */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(0,255,65,0.1) 50px, rgba(0,255,65,0.1) 51px)`
        }}
      />
      
      {/* Бегущая строка */}
      <div className="relative h-full flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '-100%', opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="absolute whitespace-nowrap"
          >
            <span className="font-mono text-xs md:text-sm text-green-400 px-4 flex items-center gap-2">
              {CurrentIcon && <CurrentIcon className={`w-4 h-4 ${tickerMessages[currentIndex]?.color}`} />}
              {tickerMessages[currentIndex]?.text}
            </span>
          </motion.div>
        </AnimatePresence>
        
        {/* Индикаторы по краям */}
        <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-black to-transparent flex items-center justify-center">
          <span className="text-green-500 text-xs">◄</span>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-black to-transparent flex items-center justify-center">
          <span className="text-green-500 text-xs">►</span>
        </div>
        
        {/* Прогресс-бар */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-900/30">
          <motion.div 
            className="h-full bg-green-400"
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 3, ease: 'linear' }}
            onAnimationComplete={() => {
              setCurrentIndex(prev => (prev + 1) % tickerMessages.length)
            }}
          />
        </div>
      </div>
    </div>
  )
}

export default HackerTicker

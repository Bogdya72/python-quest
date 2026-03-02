import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const hexChars = '0123456789ABCDEF'

const HackFrame = ({ active = false, onComplete = () => {} }) => {
  const [code, setCode] = useState('0x0000')
  const [attempts, setAttempts] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    if (!active || isComplete) return

    const interval = setInterval(() => {
      let newCode = '0x'
      for (let i = 0; i < 4; i++) {
        newCode += hexChars[Math.floor(Math.random() * 16)]
      }
      setCode(newCode)
      setAttempts(prev => prev + 1)
      
      if (attempts >= 20) {
        setIsComplete(true)
        setCode('0xDEAD')
        onComplete()
      }
    }, 100)

    return () => clearInterval(interval)
  }, [active, attempts, isComplete, onComplete])

  if (!active && !isComplete) return null

  const getRandomHex = () => {
    let hex = '0x'
    for (let i = 0; i < 4; i++) {
      hex += hexChars[Math.floor(Math.random() * 16)]
    }
    return hex
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] pointer-events-none"
    >
      <div className="absolute inset-0 border-4 border-green-500/30">
        <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-green-400" />
        <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-green-400" />
        <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-green-400" />
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-green-400" />
        
        <div className="absolute top-4 left-4 font-mono text-xs text-green-400/70">
          {code}
        </div>
        <div className="absolute top-4 right-4 font-mono text-xs text-green-400/70">
          ATTEMPTS: {attempts.toString().padStart(4, '0')}
        </div>
        <div className="absolute bottom-4 left-4 font-mono text-xs text-green-400/70">
          {isComplete ? 'ACCESS GRANTED' : 'BRUTE FORCING...'}
        </div>
        <div className="absolute bottom-4 right-4 font-mono text-xs text-green-400/70">
          {getRandomHex()}
        </div>
      </div>
      
      {!isComplete && (
        <motion.div
          animate={{ y: [0, window.innerHeight, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="absolute left-0 right-0 h-0.5 bg-green-500/50 shadow-[0_0_20px_#00FF41]"
        />
      )}
      
      {isComplete && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
        >
          <div className="text-6xl mb-4">🔓</div>
          <div className="text-2xl font-mono text-green-400 animate-pulse">
            SYSTEM BYPASSED
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default HackFrame

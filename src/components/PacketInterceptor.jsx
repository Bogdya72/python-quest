import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const packetTypes = [
  { code: '0x1A', name: 'DATA', color: 'text-green-400' },
  { code: '0x2B', name: 'ACK', color: 'text-blue-400' },
  { code: '0x3C', name: 'SYN', color: 'text-yellow-400' },
  { code: '0x4D', name: 'FIN', color: 'text-red-400' },
  { code: '0x5E', name: 'RST', color: 'text-purple-400' },
  { code: '0x6F', name: 'PSH', color: 'text-cyan-400' },
]

const PacketInterceptor = ({ active = true, interval = 2000 }) => {
  const [packets, setPackets] = useState([])
  const [intercepted, setIntercepted] = useState([])

  useEffect(() => {
    if (!active) return

    const createPacket = () => {
      const packet = {
        id: Date.now() + Math.random(),
        type: packetTypes[Math.floor(Math.random() * packetTypes.length)],
        startX: Math.random() > 0.5 ? -10 : 110,
        startY: Math.random() * 80 + 10,
        endX: Math.random() > 0.5 ? 110 : -10,
        endY: Math.random() * 80 + 10,
        timestamp: new Date().toLocaleTimeString(),
      }
      return packet
    }

    const addPacket = () => {
      const newPacket = createPacket()
      setPackets(prev => [...prev, newPacket])

      // Через некоторое время "перехватываем" пакет
      setTimeout(() => {
        setIntercepted(prev => [...prev, {
          ...newPacket,
          interceptTime: new Date().toLocaleTimeString()
        }])
        setPackets(prev => prev.filter(p => p.id !== newPacket.id))
      }, 500 + Math.random() * 500)
    }

    const intervalId = setInterval(addPacket, interval)

    // Удаляем старые перехваченные пакеты
    const cleanup = setInterval(() => {
      setIntercepted(prev => prev.slice(-5))
    }, 3000)

    return () => {
      clearInterval(intervalId)
      clearInterval(cleanup)
    }
  }, [active, interval])

  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
      {/* Летящие пакеты */}
      <AnimatePresence>
        {packets.map((packet) => (
          <motion.div
            key={packet.id}
            initial={{ 
              left: `${packet.startX}%`, 
              top: `${packet.startY}%`,
              opacity: 0 
            }}
            animate={{ 
              left: `${packet.endX}%`, 
              top: `${packet.endY}%`,
              opacity: [0, 1, 1, 0]
            }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: 2 + Math.random(),
              ease: 'linear'
            }}
            className="absolute flex items-center gap-1"
          >
            <span className={`font-mono text-xs ${packet.type.color} bg-black/50 px-1 rounded`}>
              {packet.type.code}
            </span>
            <span className="text-[8px] text-gray-500">{packet.timestamp}</span>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Сетка перехвата */}
      <svg className="absolute inset-0 w-full h-full opacity-10">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0,255,65,0.3)" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  )
}

export default PacketInterceptor

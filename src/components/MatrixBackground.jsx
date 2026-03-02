import React, { useEffect, useState } from 'react'

const MatrixBackground = () => {
  const [particles, setParticles] = useState([])

  useEffect(() => {
    const generateParticles = () => {
      const newParticles = []
      // Только 0 и 1 для Matrix effect
      const symbols = ['0', '1']
      
      for (let i = 0; i < 20; i++) {
        const columnPosition = Math.random() * 100
        
        for (let j = 0; j < 10; j++) {
          newParticles.push({
            id: `${i}-${j}`,
            left: columnPosition,
            delay: Math.random() * 10,
            duration: 10 + Math.random() * 8,
            symbol: symbols[Math.floor(Math.random() * symbols.length)],
            size: 12 + Math.random() * 18,
            opacity: 0.05 + Math.random() * 0.15,
            offset: j * 3
          })
        }
      }
      setParticles(newParticles)
    }

    generateParticles()
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-black" />

      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute font-mono font-bold"
          style={{
            left: `${particle.left}%`,
            top: `-50px`,
            color: `rgba(0, 255, 65, ${particle.opacity * 2})`,
            fontSize: `${particle.size}px`,
            textShadow: `0 0 8px rgba(0, 255, 65, ${particle.opacity * 4})`,
            animation: `matrix-fall ${particle.duration}s linear ${particle.delay}s infinite`,
            opacity: particle.opacity * 2,
            zIndex: 0,
            letterSpacing: '0px',
            lineHeight: '1.2',
            textAlign: 'center',
            whiteSpace: 'pre'
          }}
        >
          {particle.symbol}
        </div>
      ))}

      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-transparent to-black/60 pointer-events-none" />
      
      <div className="absolute top-10 left-10 w-80 h-80 bg-green-600/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-green-500/5 rounded-full blur-3xl" />
    </div>
  )
}

export default MatrixBackground

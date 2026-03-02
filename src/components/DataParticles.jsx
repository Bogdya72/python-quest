import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const hexChars = '0123456789ABCDEF'
const binaryChars = '01'
const bubbleChars = ['○', '●', '◐', '◑', '◇', '◆', '⬡', '⬢']
const starChars = ['✦', '✧', '★', '☆', '✶', '✵', '✴', '✳']

const DataParticles = ({ type = 'data' }) => {
  const [particles, setParticles] = useState([])
  const [autoParticles, setAutoParticles] = useState([])

  const createParticle = useCallback((x, y, particleType) => {
    if (particleType === 'bubbles') {
      return {
        id: Date.now() + Math.random(),
        x,
        y,
        char: bubbleChars[Math.floor(Math.random() * bubbleChars.length)],
        size: 15 + Math.random() * 25,
        vx: (Math.random() - 0.5) * 1,
        vy: -1 - Math.random() * 2,
        opacity: 0.3 + Math.random() * 0.5,
        color: ['#60A5FA', '#A78BFA', '#F472B6', '#34D399', '#FBBF24'][Math.floor(Math.random() * 5)],
        rotation: Math.random() * 360,
        scale: 0.5 + Math.random() * 0.5
      }
    }
    
    if (particleType === 'stars') {
      return {
        id: Date.now() + Math.random(),
        x,
        y,
        char: starChars[Math.floor(Math.random() * starChars.length)],
        size: 8 + Math.random() * 16,
        vx: 0,
        vy: 0.1 + Math.random() * 0.3,
        opacity: 0.5 + Math.random() * 0.5,
        color: ['#FDE047', '#FCA5A5', '#93C5FD', '#C4B5FD', '#FFFFFF'][Math.floor(Math.random() * 5)],
        rotation: Math.random() * 360,
        twinkleSpeed: 0.02 + Math.random() * 0.03
      }
    }
    
    // По умолчанию - hex/binary данные (зеленая тема)
    const isHex = Math.random() > 0.5
    const chars = isHex ? hexChars : binaryChars
    
    return {
      id: Date.now() + Math.random(),
      x,
      y,
      char: chars[Math.floor(Math.random() * chars.length)],
      size: 10 + Math.random() * 14,
      vx: (Math.random() - 0.5) * 8,
      vy: (Math.random() - 0.5) * 8 - 2,
      rotation: Math.random() * 360,
      opacity: 1,
      color: isHex ? '#00FF41' : '#00FFFF'
    }
  }, [])

  const handleClick = useCallback((e) => {
    const newParticles = []
    const x = e.clientX
    const y = e.clientY
    
    for (let i = 0; i < 8 + Math.random() * 7; i++) {
      newParticles.push(createParticle(x, y, type))
    }
    
    setParticles(prev => [...prev, ...newParticles])
    
    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.includes(p)))
    }, 1000)
  }, [createParticle, type])

  // Автоматическое создание частиц
  useEffect(() => {
    if (type === 'bubbles') {
      const interval = setInterval(() => {
        const x = Math.random() * window.innerWidth
        const y = window.innerHeight + 50
        const newParticle = createParticle(x, y, type)
        setAutoParticles(prev => [...prev, newParticle])
      }, 300)
      return () => clearInterval(interval)
    }
    
    if (type === 'stars') {
      const initialStars = []
      for (let i = 0; i < 50; i++) {
        initialStars.push(createParticle(
          Math.random() * window.innerWidth,
          Math.random() * window.innerHeight,
          type
        ))
      }
      setAutoParticles(initialStars)
      return
    }
  }, [type, createParticle])

  // Анимация частиц
  useEffect(() => {
    const interval = setInterval(() => {
      if (type === 'bubbles') {
        setAutoParticles(prev => 
          prev
            .map(p => ({
              ...p,
              y: p.y + p.vy,
              x: p.x + Math.sin(p.y / 100) * 0.5,
              opacity: p.opacity - 0.002,
              rotation: p.rotation + 2
            }))
            .filter(p => p.opacity > 0 && p.y > -50)
        )
      }
      
      if (type === 'stars') {
        setAutoParticles(prev => 
          prev.map(p => ({
            ...p,
            opacity: 0.5 + Math.sin(Date.now() * p.twinkleSpeed) * 0.5,
            y: p.y + p.vy
          })).map(p => {
            if (p.y > window.innerHeight) {
              return { ...p, y: -10 }
            }
            return p
          })
        )
      }
      
      if (type === 'data') {
        setParticles(prev => {
          return prev
            .map(p => ({
              ...p,
              x: p.x + p.vx,
              y: p.y + p.vy,
              vy: p.vy + 0.2,
              opacity: p.opacity - 0.02,
              rotation: p.rotation + 5
            }))
            .filter(p => p.opacity > 0)
        })
      }
    }, 16)
    
    return () => clearInterval(interval)
  }, [type])

  useEffect(() => {
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [handleClick])

  const getParticleStyle = (particle) => {
    if (type === 'bubbles') {
      return {
        color: particle.color,
        fontSize: `${particle.size}px`,
        textShadow: `0 0 15px ${particle.color}, 0 0 30px ${particle.color}40`,
        filter: `blur(${1 - particle.scale}px)`
      }
    }
    
    if (type === 'stars') {
      return {
        color: particle.color,
        fontSize: `${particle.size}px`,
        textShadow: `0 0 10px ${particle.color}, 0 0 20px ${particle.color}, 0 0 40px ${particle.color}`
      }
    }
    
    return {
      color: particle.color,
      fontSize: `${particle.size}px`,
      textShadow: `0 0 10px ${particle.color}, 0 0 20px ${particle.color}`
    }
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      <AnimatePresence>
        {autoParticles.map(particle => (
          <motion.div
            key={particle.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: particle.opacity, 
              scale: particle.scale || 1,
              x: particle.x,
              y: particle.y,
              rotate: particle.rotation
            }}
            exit={{ opacity: 0, scale: 0 }}
            className="absolute font-mono font-bold"
            style={{
              left: 0,
              top: 0,
              ...getParticleStyle(particle)
            }}
          >
            {particle.char}
          </motion.div>
        ))}
      </AnimatePresence>
      
      <AnimatePresence>
        {particles.map(particle => (
          <motion.div
            key={particle.id}
            initial={{ opacity: 1, scale: 0 }}
            animate={{ 
              opacity: particle.opacity, 
              scale: 1,
              x: particle.x,
              y: particle.y,
              rotate: particle.rotation
            }}
            exit={{ opacity: 0, scale: 0 }}
            className="absolute font-mono font-bold"
            style={{
              left: 0,
              top: 0,
              ...getParticleStyle(particle)
            }}
          >
            {particle.char}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export default DataParticles

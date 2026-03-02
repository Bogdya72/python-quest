import React, { useState } from 'react'
import { motion } from 'framer-motion'

const GlitchButton = ({ 
  children, 
  onClick, 
  className = '', 
  variant = 'primary', // primary, secondary, danger
  disabled = false,
  ...props 
}) => {
  const [isGlitching, setIsGlitching] = useState(false)

  const variants = {
    primary: {
      bg: 'bg-green-500/20',
      hoverBg: 'hover:bg-green-500/30',
      border: 'border-green-500/50',
      text: 'text-green-300',
      glow: 'shadow-green-500/20'
    },
    secondary: {
      bg: 'bg-blue-500/20',
      hoverBg: 'hover:bg-blue-500/30',
      border: 'border-blue-500/50',
      text: 'text-blue-300',
      glow: 'shadow-blue-500/20'
    },
    danger: {
      bg: 'bg-red-500/20',
      hoverBg: 'hover:bg-red-500/30',
      border: 'border-red-500/50',
      text: 'text-red-300',
      glow: 'shadow-red-500/20'
    }
  }

  const style = variants[variant] || variants.primary

  const handleMouseEnter = () => {
    if (!disabled) {
      setIsGlitching(true)
      setTimeout(() => setIsGlitching(false), 300)
    }
  }

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={handleMouseEnter}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      className={`
        relative px-6 py-3 rounded-xl font-medium transition-all
        ${style.bg} ${style.hoverBg} ${style.border} ${style.text}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${style.glow} hover:shadow-lg
        ${className}
      `}
      {...props}
    >
      {/* Glitch слои */}
      {isGlitching && (
        <>
          <span 
            className="absolute inset-0 rounded-xl bg-red-500/30 animate-ping"
            style={{ clipPath: 'inset(0 80% 0 0)' }}
          />
          <span 
            className="absolute inset-0 rounded-xl bg-cyan-500/30 animate-ping"
            style={{ clipPath: 'inset(0 0 0 80%)' }}
          />
        </>
      )}
      
      {/* Основной контент */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  )
}

// Glitch заголовок
export const GlitchHeading = ({ children, level = 1, className = '' }) => {
  const sizes = {
    1: 'text-3xl',
    2: 'text-2xl',
    3: 'text-xl'
  }

  return (
    <h1 className={`${sizes[level]} font-bold relative inline-block ${className}`}>
      <span className="relative z-10">{children}</span>
      <span 
        className="absolute inset-0 text-red-500/50 animate-pulse"
        style={{ clipPath: 'inset(0 85% 0 0)', transform: 'translateX(-2px)' }}
      >
        {children}
      </span>
      <span 
        className="absolute inset-0 text-cyan-500/50 animate-pulse"
        style={{ clipPath: 'inset(0 0 0 85%)', transform: 'translateX(2px)' }}
      >
        {children}
      </span>
    </h1>
  )
}

export default GlitchButton

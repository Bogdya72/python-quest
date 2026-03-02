import React, { useState, useEffect } from 'react'

const CRTEffect = ({ children, curved = true }) => {
  const [scanlines, setScanlines] = useState(true)
  const [flicker, setFlicker] = useState(true)

  useEffect(() => {
    // Случайное мерцание
    const flickerInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        setFlicker(true)
        setTimeout(() => setFlicker(false), 50 + Math.random() * 100)
      }
    }, 2000)
    return () => clearInterval(flickerInterval)
  }, [])

  return (
    <div className="relative">
      {/* CRT эффект - основной слой */}
      <div className={`crt-effect ${curved ? 'crt-curved' : ''}`}>
        {children}
      </div>
      
      {/* Слой скан-линий */}
      {scanlines && (
        <div 
          className="fixed inset-0 pointer-events-none z-40 opacity-20"
          style={{
            background: 'repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.3) 0px, rgba(0, 0, 0, 0.3) 1px, transparent 1px, transparent 2px)',
            animation: 'scanline-move 8s linear infinite'
          }}
        />
      )}
      
      {/* CRT виньетка - изогнутые края */}
      {curved && (
        <>
          <div 
            className="fixed inset-0 pointer-events-none z-40"
            style={{
              background: 'radial-gradient(ellipse at center, transparent 0%, transparent 50%, rgba(0, 0, 0, 0.5) 80%, rgba(0, 0, 0, 0.9) 100%)'
            }}
          />
          {/* Изогнутая рамка */}
          <div className="fixed inset-4 md:inset-8 pointer-events-none z-40 rounded-3xl border-4 border-black/30 shadow-[inset_0_0_100px_rgba(0,0,0,0.5)]" />
        </>
      )}
      
      {/* Мерцание */}
      {flicker && (
        <div 
          className="fixed inset-0 pointer-events-none z-40 opacity-[0.03] bg-white"
        />
      )}
      
      {/* Блик экрана (эффект стекла) */}
      <div 
        className="fixed inset-0 pointer-events-none z-30 opacity-5"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%, transparent 100%)'
        }}
      />
    </div>
  )
}

// Компонент для отображения эффекта на конкретном элементе
export const CRTText = ({ children, className = '' }) => {
  return (
    <span className={`crt-text ${className}`}>
      {children}
    </span>
  )
}

// Анимация глитча для текста
export const GlitchText = ({ children, className = '' }) => {
  return (
    <span className={`glitch-text ${className}`} data-text={children}>
      {children}
    </span>
  )
}

export default CRTEffect

import React, { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '../store/gameStore'

// Типы объектов
const TYPES = {
  DATA: { symbol: '◈', color: 'text-green-400', score: 10, name: 'ДАННЫЕ' },
  BIT: { symbol: '▣', color: 'text-cyan-400', score: 25, name: 'БИТ' },
  BYTE: { symbol: '▤', color: 'text-blue-400', score: 50, name: 'БАЙТ' },
  VIRUS: { symbol: '☠', color: 'text-red-500', score: 0, name: 'ВИРУС', damage: 1 },
  FIREWALL: { symbol: '▦', color: 'text-yellow-400', score: 0, name: 'ФАЙРВОЛ', damage: 1 },
}

const DataCollector = ({ onComplete, onBack }) => {
  const { addXP, setCurrentScreen } = useGameStore()
  const [gameState, setGameState] = useState('start') // start, playing, paused, gameover, win
  const [score, setScore] = useState(0)
  const [health, setHealth] = useState(3)
  const [playerPos, setPlayerPos] = useState({ x: 50, y: 80 })
  const [items, setItems] = useState([])
  const [timeLeft, setTimeLeft] = useState(30)
  const [level, setLevel] = useState(1)
  
  const gameLoopRef = useRef(null)
  const containerRef = useRef(null)
  
  // Цель игры
  const targetScore = 500

  // Обработка клавиш
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameState !== 'playing') return
      
      const speed = 5
      setPlayerPos(prev => {
        let newX = prev.x
        let newY = prev.y
        
        switch(e.key) {
          case 'ArrowLeft':
          case 'a':
            newX = Math.max(5, prev.x - speed)
            break
          case 'ArrowRight':
          case 'd':
            newX = Math.min(95, prev.x + speed)
            break
          case 'ArrowUp':
          case 'w':
            newY = Math.max(10, prev.y - speed)
            break
          case 'ArrowDown':
          case 's':
            newY = Math.min(90, prev.y + speed)
            break
        }
        
        return { x: newX, y: newY }
      })
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [gameState])

  // Мышь / тач
  const handleMouseMove = useCallback((e) => {
    if (gameState !== 'playing' || !containerRef.current) return
    
    const rect = containerRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    
    setPlayerPos({
      x: Math.max(5, Math.min(95, x)),
      y: Math.max(10, Math.min(90, y))
    })
  }, [gameState])

  // Игровой цикл
  useEffect(() => {
    if (gameState !== 'playing') {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current)
      return
    }

    // Таймер
    const timerInterval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameState('gameover')
          return 0
        }
        return prev - 1
      })
    }, 1000)

    // Спавн объектов
    const spawnInterval = setInterval(() => {
      setItems(prev => {
        // Ограничиваем количество объектов
        if (prev.length > 20) return prev
        
        const rand = Math.random()
        let type
        
        if (rand < 0.5) type = 'DATA'
        else if (rand < 0.7) type = 'BIT'
        else if (rand < 0.8) type = 'BYTE'
        else if (rand < 0.95) type = 'VIRUS'
        else type = 'FIREWALL'
        
        const newItem = {
          id: Date.now() + Math.random(),
          type,
          x: Math.random() * 90 + 5,
          y: -5,
          speed: 0.3 + Math.random() * 0.4 + (level * 0.1),
          vx: (Math.random() - 0.5) * 0.3,
        }
        
        return [...prev, newItem]
      })
    }, 800 - level * 50)

    // Движение объектов и коллизии
    gameLoopRef.current = setInterval(() => {
      setItems(prev => {
        const updated = prev
          .map(item => ({
            ...item,
            y: item.y + item.speed,
            x: item.x + item.vx,
          }))
          .filter(item => item.y < 110)

        // Проверка коллизий
        updated.forEach(item => {
          const dx = item.x - playerPos.x
          const dy = item.y - playerPos.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          
          if (distance < 5) {
            // Игрок поймал объект
            if (item.type === 'VIRUS' || item.type === 'FIREWALL') {
              setHealth(h => {
                const newHealth = h - 1
                if (newHealth <= 0) setGameState('gameover')
                return newHealth
              })
            } else {
              setScore(s => {
                const newScore = s + TYPES[item.type].score
                if (newScore >= targetScore) setGameState('win')
                return newScore
              })
            }
            // Удаляем предмет
            item.y = 200
          }
        })

        return updated
      })
    }, 50)

    return () => {
      clearInterval(timerInterval)
      clearInterval(spawnInterval)
      if (gameLoopRef.current) clearInterval(gameLoopRef.current)
    }
  }, [gameState, playerPos, level])

  const startGame = () => {
    setGameState('playing')
    setScore(0)
    setHealth(3)
    setTimeLeft(30)
    setItems([])
    setPlayerPos({ x: 50, y: 80 })
    setLevel(1)
  }

  const handleWin = () => {
    const xpReward = 100 + Math.floor(score / 10)
    addXP(xpReward)
    if (onComplete) onComplete(xpReward)
  }
  
  const handleExit = () => {
    if (onBack) onBack()
    else setCurrentScreen('map')
  }

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col">
      {/* Верхняя панель */}
      <div className="flex items-center justify-between px-4 py-2 bg-black/80 border-b border-green-500/30">
        <button 
          onClick={handleExit}
          className="text-green-400 hover:text-green-300 font-mono text-sm z-50"
          style={{ position: 'relative', pointerEvents: 'auto' }}
        >
          ← НАЗАД
        </button>
        
        <div className="flex gap-6 font-mono text-sm">
          <span className="text-green-400">
            СЧЁТ: <span className="text-white">{score}</span>/{targetScore}
          </span>
          <span className="text-cyan-400">
            ВРЕМЯ: <span className="text-white">{timeLeft}s</span>
          </span>
          <span className="text-red-400">
            HP: <span className="text-white">{'♥'.repeat(health)}</span>
          </span>
        </div>
        
        <div className="w-20" />
      </div>

      {/* Игровое поле */}
      <div 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="flex-1 relative overflow-hidden cursor-none"
        style={{
          background: 'linear-gradient(180deg, #000 0%, #0a0a0a 50%, #050505 100%)'
        }}
      >
        {/* Сетка на фоне */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,255,65,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,255,65,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '30px 30px'
          }}
        />

        {/* Игровые объекты */}
        <AnimatePresence>
          {items.map(item => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                x: item.x + '%',
                y: item.y + '%'
              }}
              exit={{ opacity: 0, scale: 0 }}
              className={`absolute text-2xl transform -translate-x-1/2 -translate-y-1/2 ${TYPES[item.type].color}`}
              style={{ textShadow: `0 0 10px currentColor` }}
            >
              {TYPES[item.type].symbol}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Игрок */}
        <motion.div
          animate={{ 
            x: playerPos.x + '%', 
            y: playerPos.y + '%'
          }}
          transition={{ type: 'tween', duration: 0.05 }}
          className="absolute text-3xl transform -translate-x-1/2 -translate-y-1/2"
          style={{ 
            textShadow: '0 0 20px #00ff00, 0 0 40px #00ff00',
            filter: 'drop-shadow(0 0 10px #00ff00)'
          }}
        >
          ➤
        </motion.div>

        {/* Стартовый экран */}
        {gameState === 'start' && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-green-400 mb-4 font-mono">
                ═══ СБОР ДАННЫХ ═══
              </h2>
              <p className="text-gray-400 mb-2 font-mono text-sm">
                Управляй курсором и собирай данные
              </p>
              <p className="text-gray-500 font-mono text-xs mb-6">
                ◈ = +10 | ▣ = +25 | ▤ = +50 | ☠ = -1 HP | ▦ = -1 HP
              </p>
              <button
                onClick={startGame}
                className="px-8 py-3 bg-green-500/20 border border-green-500/50 rounded-xl text-green-400 font-mono hover:bg-green-500/30 transition-colors"
              >
                [ ЗАПУСК ]
              </button>
            </div>
          </div>
        )}

        {/* Game Over */}
        {gameState === 'gameover' && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/90">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-red-500 mb-4 font-mono animate-pulse">
                ═══ СИСТЕМА ПОРАЖЕНА ═══
              </h2>
              <p className="text-gray-400 mb-2 font-mono">
                Счёт: <span className="text-green-400">{score}</span>
              </p>
              <button
                onClick={startGame}
                className="px-8 py-3 bg-green-500/20 border border-green-500/50 rounded-xl text-green-400 font-mono hover:bg-green-500/30 transition-colors mt-4"
              >
                [ ПОВТОРИТЬ ]
              </button>
            </div>
          </div>
        )}

        {/* Победа */}
        {gameState === 'win' && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/90">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-green-400 mb-4 font-mono">
                ═══ ДАННЫЕ СОБРАНЫ ═══
              </h2>
              <p className="text-gray-400 mb-2 font-mono">
                Финальный счёт: <span className="text-green-400">{score}</span>
              </p>
              <p className="text-green-300 font-mono mb-4">
                +{100 + Math.floor(score / 10)} XP
              </p>
              <button
                onClick={handleExit}
                className="px-8 py-3 bg-green-500/20 border border-green-500/50 rounded-xl text-green-400 font-mono hover:bg-green-500/30 transition-colors"
              >
                [ ВЫХОД ]
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Подсказки */}
      <div className="px-4 py-2 bg-black/80 border-t border-green-500/30 font-mono text-xs text-gray-500">
        WASD / Стрелки или мышь для управления
      </div>
    </div>
  )
}

export default DataCollector

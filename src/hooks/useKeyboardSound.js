import { useCallback, useRef } from 'react'

// Хук для воспроизведения звуков клавиатуры
export const useKeyboardSound = (soundEnabled = true) => {
  const audioContextRef = useRef(null)
  
  // Создаём AudioContext только при первом использовании
  const getAudioContext = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)()
    }
    return audioContextRef.current
  }
  
  // Звук нажатия клавиши (короткий щелчок)
  const playKeyPress = useCallback(() => {
    if (!soundEnabled) return
    
    try {
      const ctx = getAudioContext()
      if (ctx.state === 'suspended') {
        ctx.resume()
      }
      
      const oscillator = ctx.createOscillator()
      const gainNode = ctx.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(ctx.destination)
      
      // Частота зависит от случайного фактора для разнообразия
      const freq = 800 + Math.random() * 400
      oscillator.frequency.setValueAtTime(freq, ctx.currentTime)
      oscillator.type = 'square'
      
      // Очень короткий звук
      gainNode.gain.setValueAtTime(0.03, ctx.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05)
      
      oscillator.start(ctx.currentTime)
      oscillator.stop(ctx.currentTime + 0.05)
    } catch (e) {
      // Игнорируем ошибки AudioContext
    }
  }, [soundEnabled])
  
  // Звук ввода ( Enter )
  const playEnter = useCallback(() => {
    if (!soundEnabled) return
    
    try {
      const ctx = getAudioContext()
      if (ctx.state === 'suspended') {
        ctx.resume()
      }
      
      const oscillator = ctx.createOscillator()
      const gainNode = ctx.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(ctx.destination)
      
      oscillator.frequency.setValueAtTime(400, ctx.currentTime)
      oscillator.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.1)
      oscillator.type = 'sawtooth'
      
      gainNode.gain.setValueAtTime(0.05, ctx.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1)
      
      oscillator.start(ctx.currentTime)
      oscillator.stop(ctx.currentTime + 0.1)
    } catch (e) {
      // Игнорируем ошибки
    }
  }, [soundEnabled])
  
  // Звук ошибки
  const playError = useCallback(() => {
    if (!soundEnabled) return
    
    try {
      const ctx = getAudioContext()
      if (ctx.state === 'suspended') {
        ctx.resume()
      }
      
      const oscillator = ctx.createOscillator()
      const gainNode = ctx.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(ctx.destination)
      
      oscillator.frequency.setValueAtTime(150, ctx.currentTime)
      oscillator.type = 'square'
      
      gainNode.gain.setValueAtTime(0.1, ctx.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3)
      
      oscillator.start(ctx.currentTime)
      oscillator.stop(ctx.currentTime + 0.3)
    } catch (e) {
      // Игнорируем ошибки
    }
  }, [soundEnabled])
  
  // Звук успеха
  const playSuccess = useCallback(() => {
    if (!soundEnabled) return
    
    try {
      const ctx = getAudioContext()
      if (ctx.state === 'suspended') {
        ctx.resume()
      }
      
      const oscillator = ctx.createOscillator()
      const gainNode = ctx.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(ctx.destination)
      
      oscillator.frequency.setValueAtTime(600, ctx.currentTime)
      oscillator.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.15)
      oscillator.type = 'sine'
      
      gainNode.gain.setValueAtTime(0.08, ctx.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2)
      
      oscillator.start(ctx.currentTime)
      oscillator.stop(ctx.currentTime + 0.2)
    } catch (e) {
      // Игнорируем ошибки
    }
  }, [soundEnabled])
  
  return {
    playKeyPress,
    playEnter,
    playError,
    playSuccess
  }
}

export default useKeyboardSound

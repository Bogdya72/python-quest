import { useCallback, useRef, useEffect } from 'react'
import { useGameStore } from '../store/gameStore'

export const useAudio = () => {
  const { soundEnabled } = useGameStore()
  const audioContextRef = useRef(null)
  const isInitializedRef = useRef(false)
  
  // Инициализация AudioContext при первом взаимодействии пользователя
  const initAudio = useCallback(() => {
    if (isInitializedRef.current) return audioContextRef.current
    
    try {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)()
      
      // На мобильных нужно возобновить контекст после взаимодействия
      if (audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume()
      }
      
      isInitializedRef.current = true
    } catch (e) {
      console.warn('AudioContext not supported')
    }
    
    return audioContextRef.current
  }, [])
  
  // Обработка блокировки автовоспроизведения на мобильных
  useEffect(() => {
    const handleUserInteraction = () => {
      initAudio()
    }
    
    // Слушаем любые взаимодействия пользователя
    document.addEventListener('click', handleUserInteraction, { once: true })
    document.addEventListener('touchstart', handleUserInteraction, { once: true })
    document.addEventListener('keydown', handleUserInteraction, { once: true })
    
    return () => {
      document.removeEventListener('click', handleUserInteraction)
      document.removeEventListener('touchstart', handleUserInteraction)
      document.removeEventListener('keydown', handleUserInteraction)
    }
  }, [initAudio])
  
  // Очистка при размонтировании
  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close()
        audioContextRef.current = null
        isInitializedRef.current = false
      }
    }
  }, [])
  
  const playSound = useCallback((type) => {
    if (!soundEnabled) return
    
    // Пробуем использовать существующий контекст или создать новый
    let ctx = audioContextRef.current
    if (!ctx) {
      ctx = initAudio()
      if (!ctx) return
    }
    
    // На всякий случай проверяем состояние
    if (ctx.state === 'suspended') {
      ctx.resume()
    }
    
    const playTone = (frequency, duration, waveType = 'sine') => {
      try {
        const oscillator = ctx.createOscillator()
        const gainNode = ctx.createGain()
        
        oscillator.connect(gainNode)
        gainNode.connect(ctx.destination)
        
        oscillator.type = waveType
        oscillator.frequency.value = frequency
        
        // Ограничиваем громкость для мобильных
        const volume = /Mobi|Android/i.test(navigator.userAgent) ? 0.05 : 0.1
        gainNode.gain.setValueAtTime(volume, ctx.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)
        
        oscillator.start()
        oscillator.stop(ctx.currentTime + duration)
      } catch (e) {
        // Игнорируем ошибки воспроизведения
      }
    }
    
    switch (type) {
      case 'click':
        playTone(800, 0.1, 'sine')
        break
      case 'success':
        playTone(600, 0.1, 'sine')
        setTimeout(() => playTone(800, 0.1, 'sine'), 100)
        break
      case 'failure':
        playTone(200, 0.2, 'sawtooth')
        break
      case 'boss':
        playTone(400, 0.3, 'sine')
        setTimeout(() => playTone(300, 0.3, 'sine'), 150)
        setTimeout(() => playTone(200, 0.3, 'sine'), 300)
        break
      default:
        break
    }
  }, [soundEnabled, initAudio])
  
  return {
    playClick: () => playSound('click'),
    playSuccess: () => playSound('success'),
    playFailure: () => playSound('failure'),
    playBossBattle: () => playSound('boss')
  }
}

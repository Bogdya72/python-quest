import { useEffect, useRef } from 'react'
import { useGameStore } from '../store/gameStore'

export const AudioManager = () => {
  const { soundEnabled } = useGameStore()
  const audioContext = useRef(null)
  
  useEffect(() => {
    if (!audioContext.current) {
      audioContext.current = new (window.AudioContext || window.webkitAudioContext)()
    }
    
    return () => {
      if (audioContext.current) {
        audioContext.current.close()
      }
    }
  }, [])
  
  // This component doesn't render anything
  return null
}

// Audio utility functions
export const playSound = (type) => {
  const soundEnabled = useGameStore.getState().soundEnabled
  if (!soundEnabled) return
  
  const audioContext = new (window.AudioContext || window.webkitAudioContext)()
  
  const playTone = (frequency, duration, type = 'sine') => {
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()
    
    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)
    
    oscillator.type = type
    oscillator.frequency.value = frequency
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration)
    
    oscillator.start()
    oscillator.stop(audioContext.currentTime + duration)
  }
  
  switch (type) {
    case 'click':
      playTone(800, 0.1, 'sine')
      break
    case 'success':
      playTone(600, 0.1)
      playTone(800, 0.1)
      break
    case 'failure':
      playTone(200, 0.2, 'sawtooth')
      break
    case 'boss':
      playTone(400, 0.3)
      playTone(300, 0.3)
      playTone(200, 0.3)
      break
    default:
      break
  }
}

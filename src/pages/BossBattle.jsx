import React, { useState, useDebugValue } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeftIcon, CheckCircleIcon } from '@heroicons/react/24/solid'
import { useGameStore } from '../store/gameStore'
import { locations } from '../data/locations'

const BossBattle = () => {
  const { selectedLocation, setCurrentScreen, completeMission } = useGameStore()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  
  // DEBUG
  useDebugValue(`Location: ${selectedLocation}, Screen switching works`)
  
  // Получаем данные локации
  let location = null
  let bossMission = null
  let questions = []
  
  if (selectedLocation) {
    location = locations.find(l => l.id === selectedLocation)
    if (location) {
      bossMission = location.missions.find(m => m.type === 'boss')
      if (bossMission && bossMission.content && bossMission.content.challenges) {
        questions = bossMission.content.challenges
      }
    }
  }
  
  // Fallback вопросы
  const fallbackQuestions = [
    {
      question: "Что такое переменная в Python?",
      options: ["Именованная область памяти", "Математическое уравнение", "Тип данных", "Функция"],
      correct: 0
    },
    {
      question: "Какой тип данных является неизменяемым?",
      options: ["Список", "Словарь", "Кортеж", "Множество"],
      correct: 2
    },
    {
      question: "Что выведет print(2 ** 3)?",
      options: ["6", "8", "9", "5"],
      correct: 1
    }
  ]
  
  if (questions.length === 0) {
    questions = fallbackQuestions
    console.warn('BossBattle using fallback questions because:', {
      selectedLocation,
      locationFound: !!location,
      bossMissionFound: !!bossMission,
      hasContent: !!bossMission?.content,
      hasChallenges: !!bossMission?.content?.challenges,
    })
  } else {
    console.log('BossBattle loaded questions from location:', selectedLocation)
  }
  
  const handleAnswer = (index) => {
    const currentQ = questions[currentQuestion]
    if (!currentQ) return
    
    if (index === currentQ.correct) {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
      } else {
        // Завершение босс-боя
        if (location && bossMission) {
          completeMission(location.id, bossMission.id)
          
          // XP анимация
          const xpGain = bossMission.xpReward || 100
          if (window.addFloatingXP) {
            window.addFloatingXP(`⚔️ БОСС ПОВЕРГНУТ! +${xpGain} XP`, 'levelup')
          }
        }
        alert("🏆 ПОБЕДА! Ты победил босса!")
        setCurrentScreen('map')
      }
    } else {
      alert("❌ Неправильно! Попробуй снова.")
    }
  }
  
  const currentQ = questions[currentQuestion]
  if (!currentQ) return null
  
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass-panel p-8 w-full max-w-lg"
      >
        <h1 className="text-3xl font-bold text-center text-red-400 mb-8">
          ⚔️ БИТВА С БОССОМ ⚔️
        </h1>
        
        {location && <p className="text-center text-gray-400 mb-4 text-sm">Локация: {location.name}</p>}
        
        <div className="mb-8">
          <p className="text-sm text-gray-300 mb-3 font-bold">
            Вопрос {currentQuestion + 1} из {questions.length}
          </p>
          <div className="h-3 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-green-500 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>
        
        <div className="bg-black/70 border-2 border-green-500/50 p-6 mb-6 rounded-xl">
          <p className="text-lg text-white mb-4 font-bold leading-relaxed">
            {currentQ.question}
          </p>
          {currentQ.code && (
            <pre className="bg-black p-3 rounded text-green-400 text-sm mb-4 border border-green-500/30 overflow-x-auto font-mono">
              {currentQ.code}
            </pre>
          )}
        </div>
        
        <div className="grid gap-3 mb-6">
          {currentQ.options && currentQ.options.map((option, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleAnswer(index)}
              className="p-4 text-left rounded-xl border-2 border-green-500/50 bg-slate-900/80 hover:border-green-500 hover:bg-slate-800 transition-all"
            >
              <span className="text-white font-medium text-base">{option}</span>
            </motion.button>
          ))}
        </div>
        
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setCurrentScreen('map')}
          className="w-full py-3 bg-red-500/20 hover:bg-red-500/30 rounded-xl text-red-300 transition-colors font-medium flex items-center justify-center gap-2"
        >
          <ChevronLeftIcon className="w-4 h-4" />
          На карту
        </motion.button>
      </motion.div>
    </div>
  )
}

export default BossBattle

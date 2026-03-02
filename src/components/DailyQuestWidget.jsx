import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { StarIcon, XMarkIcon } from '@heroicons/react/24/solid'
import { useGameStore } from '../store/gameStore'

const DailyQuestWidget = () => {
  const { checkDailyQuest, completeDailyQuest, dailyQuestCompleted } = useGameStore()
  const [showQuest, setShowQuest] = useState(false)
  const [hasNewQuest, setHasNewQuest] = useState(false)
  
  // Случайные ежедневные квесты
  const dailyQuests = [
    {
      title: 'Решить 2 задачи',
      description: 'Выполни любые 2 миссии сегодня',
      xp: 100,
      id: 1
    },
    {
      title: 'Достичь нового уровня',
      description: 'Получи достаточно XP чтобы повысить уровень',
      xp: 150,
      id: 2
    },
    {
      title: 'Победить босса',
      description: 'Отправься в битву и победи одного босса',
      xp: 120,
      id: 3
    },
    {
      title: 'Полная локация',
      description: 'Завершить все миссии в одной локации',
      xp: 200,
      id: 4
    },
    {
      title: 'Написать 50 строк кода',
      description: 'Накодить 50+ строк Python кода',
      xp: 110,
      id: 5
    },
    {
      title: 'Точность 100%',
      description: 'Пройти все задачи локации без ошибок',
      xp: 180,
      id: 6
    }
  ]
  
  // Выбираем случайный квест на основе даты
  const getQuestForToday = () => {
    const today = new Date().getDate()
    const questIndex = today % dailyQuests.length
    return dailyQuests[questIndex]
  }
  
  const currentQuest = getQuestForToday()
  
  useEffect(() => {
    // Проверяем есть ли новый квест
    const hasNewQuest = checkDailyQuest()
    setHasNewQuest(hasNewQuest)
  }, [checkDailyQuest])
  
  const handleCompleteQuest = () => {
    completeDailyQuest(currentQuest.xp)
    setShowQuest(false)
    setHasNewQuest(false)
    
    // Показываем XP анимацию
    if (window.addFloatingXP) {
      window.addFloatingXP(`🎯 КВЕСТ! +${currentQuest.xp} XP`, 'levelup')
    }
  }
  
  return (
    <>
      {/* Кнопка квеста в экране карты */}
      {hasNewQuest && !dailyQuestCompleted && (
        <motion.button
          initial={{ scale: 0, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowQuest(true)}
          className="fixed bottom-32 right-6 w-14 h-14 bg-yellow-500 rounded-full flex items-center justify-center shadow-lg shadow-yellow-500/50 hover:shadow-yellow-500/70 transition-shadow z-40"
        >
          <StarIcon className="w-7 h-7 text-yellow-900" />
        </motion.button>
      )}
      
      {/* Модальное окно квеста */}
      <AnimatePresence>
        {showQuest && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowQuest(false)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              onClick={e => e.stopPropagation()}
              className="glass-panel p-8 w-full max-w-md bg-gradient-to-br from-yellow-900/40 to-orange-900/40 border-2 border-yellow-500/50 rounded-2xl"
            >
              <div className="text-center">
                <StarIcon className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-yellow-300 mb-2">ЕЖЕДНЕВНЫЙ КВЕСТ</h2>
                
                <div className="bg-black/50 p-6 rounded-xl my-6 border border-yellow-500/30">
                  <p className="text-3xl mb-3">{currentQuest.title}</p>
                  <p className="text-gray-300 text-base">{currentQuest.description}</p>
                  
                  <div className="mt-6 pt-6 border-t border-yellow-500/30">
                    <p className="text-yellow-400 font-bold text-lg">
                      Награда: <span className="text-2xl">+{currentQuest.xp} XP</span>
                    </p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCompleteQuest}
                    className="w-full py-3 bg-yellow-500 hover:bg-yellow-600 rounded-xl text-black font-bold text-lg transition-colors"
                  >
                    ✅ Принять квест
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowQuest(false)}
                    className="w-full py-3 bg-white/5 hover:bg-white/10 rounded-xl text-gray-300 font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <XMarkIcon className="w-4 h-4" />
                    Закрыть
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default DailyQuestWidget

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LightBulbIcon } from '@heroicons/react/24/solid'
import { useGameStore } from '../store/gameStore'

// Задачи с багами - каждая содержит buggyCode и правильный ответ
const BUG_TASKS = [
  {
    id: 1,
    title: "Опечатка в имени переменной",
    description: "Найди и исправь ошибку в коде:",
    buggyCode: `# Исправь ошибку
name = "Алиса"
print(nmae)`,
    hint: "Обрати внимание на имя переменной при вызове print()",
    fix: "print(name)",
    wrongPattern: "nmae"
  },
  {
    id: 2,
    title: "Пробелы в имени переменной",
    description: "Python не допускает пробелы в именах переменных:",
    buggyCode: `# Исправь ошибку
my variable = 10
print(my variable)`,
    hint: "Вместо пробела нужно использовать нижнее подчёркивание",
    fix: "my_variable",
    wrongPattern: "my variable"
  },
  {
    id: 3,
    title: "Неправильные кавычки",
    description: "Одинаковые кавычки должны быть парными:",
    buggyCode: `# Исправь ошибку
message = 'Привет"
print(message)`,
    hint: "Кавычки должны быть одинаковыми",
    fix: '"Привет"',
    wrongPattern: "'Привет\""
  },
  {
    id: 4,
    title: "Ошибка в индексе списка",
    description: "Индексы в Python начинаются с 0:",
    buggyCode: `# Исправь ошибку
fruits = ["яблоко", "банан", "вишня"]
print(fruits[3])`,
    hint: "В списке 3 элемента, их индексы: 0, 1, 2",
    fix: "fruits[2]",
    wrongPattern: "fruits[3]"
  },
  {
    id: 5,
    title: "Ошибка в цикле for",
    description: "В Python важны отступы:",
    buggyCode: `# Исправь ошибку
for i in range(3):
print(i)
print("Готово!")`,
    hint: "Весь код внутри цикла должен иметь отступ (4 пробела)",
    fix: "    print(i)",
    wrongPattern: "print(i)\nprint"
  },
  {
    id: 6,
    title: "Незакрытая скобка",
    description: "Скобки должны быть парными:",
    buggyCode: `# Исправь ошибку
numbers = [1, 2, 3, 4, 5
print(sum(numbers))`,
    hint: "После [ должна быть ]",
    fix: "[1, 2, 3, 4, 5]",
    wrongPattern: "[1, 2, 3, 4, 5"
  },
  {
    id: 7,
    title: "Ошибка в условном операторе",
    description: "Python использует elif, а не else if:",
    buggyCode: `# Исправь ошибку
x = 5
if x > 10:
    print("Больше 10")
else if x > 5:
    print("Больше 5")
else:
    print("5 или меньше")`,
    hint: "В Python используется elif, а не else if",
    fix: "elif",
    wrongPattern: "else if"
  }
]

const CodeFixer = ({ onBack }) => {
  const { addXP, setCurrentScreen } = useGameStore()
  const [gameState, setGameState] = useState('start') // start, playing, success
  const [currentTask, setCurrentTask] = useState(0)
  const [userCode, setUserCode] = useState('')
  const [showHint, setShowHint] = useState(false)
  const [completedTasks, setCompletedTasks] = useState(0)
  const [isCorrect, setIsCorrect] = useState(null) // null, true, false

  const task = BUG_TASKS[currentTask]

  const startGame = () => {
    setGameState('playing')
    setCurrentTask(0)
    setUserCode(task.buggyCode)
    setShowHint(false)
    setCompletedTasks(0)
    setIsCorrect(null)
  }

  const checkAnswer = () => {
    const code = userCode.toLowerCase()
    const fix = task.fix.toLowerCase()
    const wrong = task.wrongPattern.toLowerCase()
    
    // Проверяем: код содержит исправление ИЛИ не содержит ошибку
    const hasCorrect = code.includes(fix)
    const hasNoError = !code.includes(wrong)
    
    if (hasCorrect && hasNoError) {
      // Правильно!
      setIsCorrect(true)
      const xpReward = showHint ? 40 : 50
      addXP(xpReward)
      setCompletedTasks(prev => prev + 1)
      
      // Переходим к следующей задаче через 1.5 сек
      setTimeout(() => {
        if (currentTask < BUG_TASKS.length - 1) {
          setCurrentTask(prev => prev + 1)
          setUserCode(BUG_TASKS[currentTask + 1].buggyCode)
          setShowHint(false)
          setIsCorrect(null)
        } else {
          setGameState('success')
        }
      }, 1500)
    } else {
      // Неправильно
      setIsCorrect(false)
      setShowHint(true)
    }
  }

  const goBack = () => {
    setCurrentScreen('map')
  }

  const showAnswer = () => {
    // Показываем исправленный код
    const lines = task.buggyCode.split('\n')
    const fixedLines = lines.map(line => {
      if (line.toLowerCase().includes(task.wrongPattern.toLowerCase())) {
        return line.replace(task.wrongPattern, task.fix)
      }
      return line
    })
    setUserCode(fixedLines.join('\n'))
    setShowHint(true)
  }

  return (
    <div className="fixed inset-0 z-50 bg-black overflow-auto pb-24">
      {/* Верхняя панель */}
      <div className="sticky top-0 flex items-center justify-between px-3 py-3 bg-black/90 border-b border-green-500/30">
        <button 
          type="button"
          onClick={onBack}
          className="text-green-400 font-mono text-sm bg-green-600 px-6 py-3 rounded-lg min-w-[100px] cursor-pointer"
        >
          ← НАЗАД
        </button>
        
        <div className="flex gap-3 font-mono text-xs">
          <span className="text-green-400">
            {currentTask + 1}/{BUG_TASKS.length}
          </span>
          <span className="text-cyan-400">
            {completedTasks}
          </span>
        </div>
      </div>

      <div className="p-3 max-w-2xl mx-auto">
        {/* Стартовый экран */}
        {gameState === 'start' && (
          <div className="text-center py-12">
            <h2 className="text-3xl font-bold text-green-400 mb-4 font-mono">
              ═══ ИСПРАВЬ БАГ ═══
            </h2>
            <p className="text-gray-400 mb-2 font-mono text-sm">
              Найди и исправь ошибки в коде Python
            </p>
            <p className="text-gray-500 font-mono text-xs mb-6">
              {BUG_TASKS.length} задач | +50 XP за каждую
            </p>
            <button
              onClick={startGame}
              className="px-8 py-3 bg-green-500/20 border border-green-500/50 rounded-xl text-green-400 font-mono hover:bg-green-500/30 transition-colors"
            >
              [ СТАРТ ]
            </button>
          </div>
        )}

        {/* Игровой экран */}
        {gameState === 'playing' && (
          <div className="space-y-4">
            {/* Заголовок задачи */}
            <div className="glass-panel p-4 border border-green-500/30">
              <h3 className="text-lg font-bold text-green-400 mb-2">{task.title}</h3>
              <p className="text-gray-300 text-sm">{task.description}</p>
            </div>

            {/* Код с ошибкой */}
            <div className="glass-panel p-4 border border-red-500/30">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-gray-500 text-xs ml-2">buggy_code.py</span>
              </div>
              <textarea
                value={userCode}
                onChange={(e) => {
                  setUserCode(e.target.value)
                  setIsCorrect(null) // Сбрасываем при изменении
                }}
                className="w-full h-48 p-3 bg-slate-900 text-green-400 font-mono text-sm rounded-lg border border-slate-700 focus:border-green-500 focus:outline-none"
                spellCheck={false}
              />
            </div>

            {/* Результат проверки */}
            <AnimatePresence>
              {isCorrect === true && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 bg-green-500/20 border border-green-500 rounded-xl text-center"
                >
                  <p className="text-green-400 font-bold text-lg">✅ Верно!</p>
                  <p className="text-green-300 text-sm">+{showHint ? 40 : 50} XP</p>
                </motion.div>
              )}
              {isCorrect === false && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 border border-yellow-500/30 bg-yellow-500/10 rounded-xl"
                >
                  <p className="text-yellow-400 text-sm font-medium mb-2 flex items-center"><LightBulbIcon className="w-4 h-4 mr-2" /> Подсказка:</p>
                  <p className="text-gray-300 text-sm">{task.hint}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Кнопки */}
            <div className="flex gap-3">
              <button
                onClick={checkAnswer}
                disabled={isCorrect === true}
                className="flex-1 py-3 bg-green-500/20 border border-green-500/50 rounded-xl text-green-400 font-mono hover:bg-green-500/30 transition-colors disabled:opacity-50"
              >
                [ ПРОВЕРИТЬ ]
              </button>
              <button
                onClick={showAnswer}
                disabled={isCorrect === true}
                className="px-4 py-3 bg-yellow-500/20 border border-yellow-500/50 rounded-xl text-yellow-400 font-mono hover:bg-yellow-500/30 transition-colors disabled:opacity-50"
              >
                ?
              </button>
            </div>
          </div>
        )}

        {/* Экран победы */}
        {gameState === 'success' && (
          <div className="text-center py-12">
            <h2 className="text-3xl font-bold text-green-400 mb-4 font-mono">
              ═══ ВСЕ БАГИ ИСПРАВЛЕНЫ ═══
            </h2>
            <p className="text-gray-400 mb-2 font-mono">
              Исправлено задач: <span className="text-green-400">{completedTasks}</span>
            </p>
            <p className="text-green-300 font-mono mb-6">
              +{completedTasks * 50} XP
            </p>
            <button
              onClick={goBack}
              className="px-8 py-3 bg-green-500/20 border border-green-500/50 rounded-xl text-green-400 font-mono hover:bg-green-500/30 transition-colors"
            >
              [ ВЫХОД ]
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default CodeFixer

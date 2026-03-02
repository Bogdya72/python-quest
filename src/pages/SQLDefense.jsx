import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LightBulbIcon } from '@heroicons/react/24/solid'
import { useGameStore } from '../store/gameStore'

// Симуляция базы данных
const DATABASE = {
  users: [
    { id: 1, username: 'admin', password: 'super_secret_123', role: 'admin', email: 'admin@system.com' },
    { id: 2, username: 'user1', password: 'password1', role: 'user', email: 'user1@test.com' },
    { id: 3, username: 'user2', password: 'password2', role: 'user', email: 'user2@test.com' },
    { id: 4, username: 'hacker', password: 'hacked', role: 'user', email: 'evil@test.com' },
  ]
}

const SQL_TASKS = [
  {
    id: 1,
    title: "Уязвимый логин",
    description: "Эта форма логина уязвима к SQL Injection. Защити её!",
    vulnerableCode: `# Уязвимый запрос (НЕБЕЗОПАСНО!)
query = "SELECT * FROM users WHERE username = '" + username + "' AND password = '" + password + "'"
execute(query)`,
    hint: "Используй параметризованные запросы (placeholders) вместо конкатенации строк",
    solution: `# Безопасный запрос (ПАРАМЕТРИЗОВАННЫЙ)
query = "SELECT * FROM users WHERE username = ? AND password = ?"
execute(query, [username, password])`,
    sqlInjection: "admin' --",
    explanation: "Злоумышленник может ввести ' OR '1'='1 для обхода авторизации!",
    pattern: "конкатенация"
  },
  {
    id: 2,
    title: "Поиск по ID",
    description: "Пользователь вводит ID для поиска. Защити запрос!",
    vulnerableCode: `# Уязвимо
user_id = input("Введи ID: ")
query = "SELECT * FROM users WHERE id = " + user_id
execute(query)`,
    hint: "Всегда преобразуй вводимые данные к нужному типу",
    solution: `# Безопасно
user_id = input("Введи ID: ")
query = "SELECT * FROM users WHERE id = ?"
execute(query, [int(user_id)])`,
    sqlInjection: "1 OR 1=1",
    explanation: "Ввод '1 OR 1=1' вернёт ВСЕ записи!",
    pattern: "без преобразования типа"
  },
  {
    id: 3,
    title: "Фильтр по роли",
    description: "Нужно выбрать пользователей по роли. Сделай это безопасно!",
    vulnerableCode: `# Уязвимо
role = input("Роль (admin/user): ")
query = "SELECT * FROM users WHERE role = '" + role + "'"
execute(query)`,
    hint: "Используй белый список допустимых значений",
    solution: `# Безопасно
role = input("Роль (admin/user): ")
allowed_roles = ['admin', 'user']
if role in allowed_roles:
    query = "SELECT * FROM users WHERE role = ?"
    execute(query, [role])
else:
    print("Недопустимая роль!")`,
    sqlInjection: "admin' UNION SELECT * FROM users--",
    explanation: "UNION атака позволяет получить данные из других таблиц!",
    pattern: "без валидации"
  },
  {
    id: 4,
    title: "Сортировка",
    description: "Пользователь выбирает поле для сортировки. Защити!",
    vulnerableCode: `# Уязвимо
sort_by = input("Сортировать по (name/email/role): ")
query = "SELECT * FROM users ORDER BY " + sort_by
execute(query)`,
    hint: "Проверь, что имя столбца существует в таблице",
    solution: `# Безопасно
sort_by = input("Сортировать по (name/email/role): ")
allowed_columns = {'name', 'email', 'role'}
if sort_by in allowed_columns:
    query = "SELECT * FROM users ORDER BY " + sort_by
    execute(query)
else:
    print("Недопустимое поле!")`,
    sqlInjection: "name; DROP TABLE users;--",
    explanation: "SQL инъекция может удалить всю таблицу!",
    pattern: "без whitelist"
  },
  {
    id: 5,
    title: "LIKE поиск",
    description: "Поиск по шаблону. Защити LIKE запрос!",
    vulnerableCode: `# Уязвимо
search = input("Поиск: ")
query = "SELECT * FROM users WHERE username LIKE '%" + search + "%'"
execute(query)`,
    hint: "Экранируй спецсимволы % и _ в шаблоне",
    solution: `# Безопасно
search = input("Поиск: ")
escaped = search.replace('%', '\\%').replace('_', '\\_')
query = "SELECT * FROM users WHERE username LIKE ?"
execute(query, [f'%{escaped}%'])`,
    sqlInjection: "%admin%' UNION--",
    explanation: "Спецсимволы % и _ могут использоваться для атаки!",
    pattern: "без экранирования"
  }
]

const SQLDefense = ({ onBack }) => {
  const { addXP, setCurrentScreen } = useGameStore()
  const [gameState, setGameState] = useState('start')
  const [currentTask, setCurrentTask] = useState(0)
  const [userCode, setUserCode] = useState('')
  const [showHint, setShowHint] = useState(false)
  const [completedTasks, setCompletedTasks] = useState(0)
  const [isCorrect, setIsCorrect] = useState(null)
  const [hacked, setHacked] = useState(false)

  const task = SQL_TASKS[currentTask]

  const startGame = () => {
    setGameState('playing')
    setCurrentTask(0)
    setUserCode(task.vulnerableCode)
    setShowHint(false)
    setCompletedTasks(0)
    setIsCorrect(null)
    setHacked(false)
  }

  const checkAnswer = () => {
    const code = userCode.toLowerCase()
    
    // Проверяем признаки защиты
    const hasPlaceholder = code.includes('?') || code.includes('%s')
    const hasParams = code.includes('[') && code.includes(']')
    const hasValidation = code.includes('if') && code.includes('in')
    const hasWhitelist = code.includes('allowed_') || code.includes('whitelist')
    const hasEscape = code.includes('replace') || code.includes('escape')
    
    const isSecure = (hasPlaceholder && hasParams) || (hasValidation && hasWhitelist) || hasEscape
    
    // Проверяем признаки уязвимости
    const hasConcatenation = code.includes('+') && (code.includes("'") || code.includes('"'))
    const isVulnerable = hasConcatenation && !isSecure
    
    if (isSecure && !isVulnerable) {
      setIsCorrect(true)
      setHacked(false)
      const xpReward = showHint ? 40 : 60
      addXP(xpReward)
      setCompletedTasks(prev => prev + 1)
      
      setTimeout(() => {
        if (currentTask < SQL_TASKS.length - 1) {
          setCurrentTask(prev => prev + 1)
          setUserCode(SQL_TASKS[currentTask + 1].vulnerableCode)
          setShowHint(false)
          setIsCorrect(null)
          setHacked(false)
        } else {
          setGameState('success')
        }
      }, 1500)
    } else {
      setIsCorrect(false)
      setShowHint(true)
      // Показываем анимацию взлома
      setHacked(true)
    }
  }

  const goBack = () => {
    if (onBack) {
      onBack()
    } else {
      setCurrentScreen('map')
    }
  }

  const showSolution = () => {
    setUserCode(task.solution)
    setShowHint(true)
  }

  const simulateHack = () => {
    setHacked(true)
  }

  return (
    <div className="fixed inset-0 z-50 bg-black overflow-auto pb-24">
      {/* Верхняя панель */}
      <div className="sticky top-0 flex items-center justify-between px-4 py-3 bg-black/90 border-b border-red-500/30 z-10">
        <button 
          onClick={onBack}
          className="text-red-400 font-mono text-sm bg-red-600 px-6 py-3 rounded-lg min-w-[100px] cursor-pointer"
          style={{ position: 'relative', pointerEvents: 'auto' }}
        >
          ← НАЗАД
        </button>
        
        <div className="flex gap-4 font-mono text-sm">
          <span className="text-red-400">
            ЗАДАЧА: <span className="text-white">{currentTask + 1}</span>/{SQL_TASKS.length}
          </span>
          <span className="text-cyan-400">
            ЗАЩИЩЕНО: <span className="text-white">{completedTasks}</span>
          </span>
        </div>
      </div>

      {/* Анимация взлома */}
      <AnimatePresence>
        {hacked && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-red-900/30 flex items-center justify-center pointer-events-none"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5, repeat: 3 }}
              className="text-red-500 font-mono text-4xl font-bold"
            >
              ⚠️ ВЗЛОМ! ⚠️
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="p-4 max-w-2xl mx-auto">
        {/* Стартовый экран */}
        {gameState === 'start' && (
          <div className="text-center py-12">
            <h2 className="text-3xl font-bold text-red-400 mb-4 font-mono">
              ═══ SQL DEFENSE ═══
            </h2>
            <p className="text-gray-400 mb-2 font-mono text-sm">
              Защити базу данных от SQL Injection атак
            </p>
            <p className="text-gray-500 font-mono text-xs mb-4">
              Изучи уязвимый код и исправь его
            </p>
            <p className="text-yellow-500 font-mono text-xs mb-6">
              {SQL_TASKS.length} задач | +60 XP за каждую
            </p>
            <button
              onClick={startGame}
              className="px-8 py-3 bg-red-500/20 border border-red-500/50 rounded-xl text-red-400 font-mono hover:bg-red-500/30 transition-colors"
            >
              [ СТАРТ ]
            </button>
          </div>
        )}

        {/* Игровой экран */}
        {gameState === 'playing' && (
          <div className="space-y-4">
            {/* Заголовок задачи */}
            <div className="glass-panel p-4 border border-red-500/30">
              <h3 className="text-lg font-bold text-red-400 mb-2">{task.title}</h3>
              <p className="text-gray-300 text-sm">{task.description}</p>
            </div>

            {/* Код */}
            <div className="glass-panel p-4 border border-red-500/30">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-gray-500 text-xs ml-2">defense.py</span>
              </div>
              <textarea
                value={userCode}
                onChange={(e) => {
                  setUserCode(e.target.value)
                  setIsCorrect(null)
                  setHacked(false)
                }}
                className="w-full h-56 p-3 bg-slate-900 text-green-400 font-mono text-sm rounded-lg border border-slate-700 focus:border-red-500 focus:outline-none"
                spellCheck={false}
              />
            </div>

            {/* Кнопка "Попробовать взлом" */}
            <button
              onClick={simulateHack}
              className="w-full py-2 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 font-mono text-xs hover:bg-red-500/20 transition-colors"
            >
              🔴 Тест на уязвимость
            </button>

            {/* Результат */}
            <AnimatePresence>
              {isCorrect === true && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 bg-green-500/20 border border-green-500 rounded-xl text-center"
                >
                  <p className="text-green-400 font-bold text-lg">✅ ЗАЩИЩЕНО!</p>
                  <p className="text-green-300 text-sm">+{showHint ? 40 : 60} XP</p>
                </motion.div>
              )}
              {isCorrect === false && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 border border-red-500/30 bg-red-500/10 rounded-xl"
                >
                  <p className="text-red-400 text-sm font-medium mb-2 flex items-center"><LightBulbIcon className="w-4 h-4 mr-2" /> Подсказка:</p>
                  <p className="text-gray-300 text-sm">{task.hint}</p>
                  <p className="text-red-400 text-xs mt-2">{task.explanation}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Кнопки */}
            <div className="flex gap-3">
              <button
                onClick={checkAnswer}
                disabled={isCorrect === true}
                className="flex-1 py-3 bg-red-500/20 border border-red-500/50 rounded-xl text-red-400 font-mono hover:bg-red-500/30 transition-colors disabled:opacity-50"
              >
                [ ПРОВЕРИТЬ ]
              </button>
              <button
                onClick={showSolution}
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
              ═══ БД ЗАЩИЩЕНА ═══
            </h2>
            <p className="text-gray-400 mb-2 font-mono">
              Защищено задач: <span className="text-green-400">{completedTasks}</span>
            </p>
            <p className="text-green-300 font-mono mb-6">
              +{completedTasks * 60} XP
            </p>
            <button
              onClick={onBack}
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

export default SQLDefense

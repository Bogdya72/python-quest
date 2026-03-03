import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import { ChevronLeftIcon, ChevronRightIcon, SparklesIcon, LightBulbIcon, CodeBracketIcon } from '@heroicons/react/24/solid'
import { useGameStore } from '../store/gameStore'
import { locations } from '../data/locations'
import { useAudio } from '../hooks/useAudio'
import { runPythonCode } from '../utils/pyodide'
import CodeEditor from '../components/CodeEditor'
import SyntaxHighlighter from 'react-syntax-highlighter'
import { vs2015 } from 'react-syntax-highlighter/dist/esm/styles/hljs'

const Mission = () => {
  const { selectedLocation, setCurrentScreen, completeMission, soundEnabled } = useGameStore()
  const { playSuccess, playFailure } = useAudio()
  const [currentMissionIndex, setCurrentMissionIndex] = useState(0)
  const [userCode, setUserCode] = useState('')
  const [output, setOutput] = useState('')
  const [isCorrect, setIsCorrect] = useState(null)
  const [showCodeEditor, setShowCodeEditor] = useState(false)
  const [showExplanation, setShowExplanation] = useState(true)
  
  // Если нет выбранной локации, показываем сообщение и кнопку возврата
  if (!selectedLocation) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="glass-panel p-8 text-center">
          <p className="text-gray-300 mb-4">Локация не выбрана</p>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentScreen('map')}
            className="px-6 py-2 bg-green-500/20 rounded-xl text-green-300 hover:bg-green-500/30"
          >
            Вернуться на карту
          </motion.button>
        </div>
      </div>
    )
  }
  
  const location = locations.find(l => l.id === selectedLocation)
  
  // Если локация не найдена
  if (!location) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="glass-panel p-8 text-center">
          <p className="text-gray-300 mb-4">Локация не найдена</p>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentScreen('map')}
            className="px-6 py-2 bg-green-500/20 rounded-xl text-green-300 hover:bg-green-500/30"
          >
            Вернуться на карту
          </motion.button>
        </div>
      </div>
    )
  }
  
  const currentMission = location?.missions[currentMissionIndex]
  
  // Если нет миссий
  if (!currentMission) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="glass-panel p-8 text-center">
          <p className="text-gray-300 mb-4">В этой локации пока нет миссий</p>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentScreen('map')}
            className="px-6 py-2 bg-green-500/20 rounded-xl text-green-300 hover:bg-green-500/30"
          >
            Вернуться на карту
          </motion.button>
        </div>
      </div>
    )
  }
  
  useEffect(() => {
    // Для типа practice сразу показываем редактор
    if (currentMission?.type === 'practice') {
      setShowCodeEditor(true)
    } else {
      setShowCodeEditor(false)
    }
    // Инициализируем код
    setUserCode(currentMission?.content.initialCode || '# Напиши свой код здесь\n')
  }, [currentMissionIndex, selectedLocation])
  
  const handleRunCode = async () => {
    try {
      const result = await runPythonCode(userCode)
      setOutput(result)
      
      // Validation logic
      if (currentMission.content.validationType === 'output_contains') {
        const expected = currentMission.content.expectedOutput
        if (result.includes(expected)) {
          setIsCorrect(true)
          playSuccess()
          handleComplete()
        } else {
          setIsCorrect(false)
          playFailure()
        }
      } else if (currentMission.content.validationType === 'exact_output') {
        if (result.trim() === currentMission.content.expectedOutput) {
          setIsCorrect(true)
          playSuccess()
          handleComplete()
        } else {
          setIsCorrect(false)
          playFailure()
        }
      }
    } catch (error) {
      setOutput(`Ошибка: ${error.message}`)
      setIsCorrect(false)
      playFailure()
    }
  }
  
  const handleComplete = () => {
    if (currentMission.type === 'boss') {
      // Перед переходом убеждаемся что selectedLocation сохранён
      console.log('Moving to boss battle for location:', selectedLocation)
      setCurrentScreen('boss')
    } else {
      const xpGain = currentMission.xpReward
      completeMission(location.id, currentMission.id)
      
      // XP анимация
      if (window.addFloatingXP) {
        window.addFloatingXP(`✨ +${xpGain} XP`, 'xp')
      }
      
      if (currentMissionIndex < location.missions.length - 1) {
        setCurrentMissionIndex(prev => prev + 1)
        setShowCodeEditor(false)
        setOutput('')
        setIsCorrect(null)
      } else {
        setCurrentScreen('map')
      }
    }
  }
  
  return (
    <div className="space-y-6 pb-8">
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => setCurrentScreen('map')}
        className="text-green-400 mb-4 flex items-center gap-2 hover:text-green-300"
      >
        <ChevronLeftIcon className="w-4 h-4" />
        Назад к карте
      </motion.button>
      
      <div className="glass-panel p-6 bg-black/60">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold gradient-text">{currentMission.title}</h1>
          <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm">
            +{currentMission.xpReward} XP
          </span>
        </div>
        
        <p className="text-white text-base mb-4">{currentMission.description}</p>
        
        {/* Индикатор прогресса миссий */}
        <div className="mb-4 flex gap-1">
          {location.missions.map((_, index) => (
            <div
              key={index}
              className={`h-1 flex-1 rounded-full ${
                index < currentMissionIndex 
                  ? 'bg-green-500' 
                  : index === currentMissionIndex 
                    ? 'bg-green-500/50' 
                    : 'bg-white/10'
              }`}
            />
          ))}
        </div>
        
        {/* Всегда показываем содержание */}
        {currentMission.content.explanation && (
          <div className="glass-panel p-4 border border-white/5 mb-4 bg-black/60 overflow-hidden">
            <p className="text-green-400 text-sm font-medium mb-2 flex items-center"><LightBulbIcon className="w-4 h-4 mr-2" /> Пояснение:</p>
            <div className="text-gray-300 text-sm overflow-hidden">
              <ReactMarkdown
                components={{
                  p: ({node, ...props}) => <p className="mb-2" {...props} />,
                  h1: ({node, ...props}) => <h1 className="text-lg font-bold text-green-400 mt-3 mb-2" {...props} />,
                  h2: ({node, ...props}) => <h2 className="text-base font-bold text-green-400 mt-3 mb-2" {...props} />,
                  h3: ({node, ...props}) => <h3 className="text-sm font-bold text-green-400 mt-2 mb-1" {...props} />,
                  ul: ({node, ...props}) => <ul className="list-disc list-inside mb-2 space-y-1" {...props} />,
                  ol: ({node, ...props}) => <ol className="list-decimal list-inside mb-2 space-y-1" {...props} />,
                  li: ({node, ...props}) => <li className="ml-2" {...props} />,
                  code: ({node, inline, className, children, ...props}) => {
                    if (inline) {
                      return <code className="bg-green-500/20 px-1.5 py-0.5 rounded text-green-300 text-xs" {...props}>{children}</code>
                    }
                    return <code className="block bg-slate-900 p-2 rounded text-green-300 text-xs overflow-x-auto whitespace-pre" {...props}>{children}</code>
                  },
                  pre: ({node, ...props}) => <pre className="bg-slate-900 p-3 rounded overflow-x-auto text-xs mb-2" {...props} />,
                  strong: ({node, ...props}) => <strong className="text-green-400" {...props} />,
                  a: ({node, ...props}) => <a className="text-green-400 underline" {...props} />,
                  blockquote: ({node, ...props}) => <blockquote className="border-l-2 border-green-500 pl-3 text-green-300 my-2" {...props} />,
                }}
              >
                {currentMission.content.explanation}
              </ReactMarkdown>
            </div>
          </div>
        )}
        
        {currentMission.content.codeLines && (
          <div className="glass-panel p-4 border border-white/5 mb-4 bg-black/60 overflow-x-auto">
            <SyntaxHighlighter
              language="python"
              style={vs2015}
              customStyle={{ 
                background: 'transparent', 
                padding: 0, 
                margin: 0,
                fontSize: '0.8rem',
                maxWidth: '100%'
              }}
            >
              {currentMission.content.codeLines.join('\n')}
            </SyntaxHighlighter>
          </div>
        )}
        
        {/* Кнопки и редактор в зависимости от типа */}
        {currentMission.type === 'explanation' && !showCodeEditor && (
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowCodeEditor(true)}
            className="w-full py-3 bg-green-500/20 hover:bg-green-500/30 rounded-xl text-green-300 font-medium transition-colors"
          >
            Перейти к практике 👉
          </motion.button>
        )}
        
        {currentMission.type === 'boss' && (
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleComplete}
            className="w-full py-3 bg-red-500/30 hover:bg-red-500/40 rounded-xl text-red-300 font-bold text-lg transition-colors"
          >
            ⚔️ НАЧАТЬ БИТВУ С БОССОМ ⚔️
          </motion.button>
        )}
        
        {(currentMission.type === 'interactive' || currentMission.type === 'build') && !showCodeEditor && (
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowCodeEditor(true)}
            className="w-full py-3 bg-green-500/20 hover:bg-green-500/30 rounded-xl text-green-300 font-medium transition-colors"
          >
            Начать практику <CodeBracketIcon className="w-4 h-4 inline ml-1" />
          </motion.button>
        )}
        
        {showCodeEditor && (
          <div className="space-y-4">
            <div className="glass-panel p-4 border border-white/5 bg-black/60">
              <p className="text-sm text-green-400 mb-2">📝 Задание:</p>
              <p className="text-white text-base break-all whitespace-pre-wrap">{currentMission.content.task || 'Напиши код и запусти его, чтобы увидеть результат'}</p>
            </div>
            
            <CodeEditor
              value={userCode}
              onChange={setUserCode}
              onRun={handleRunCode}
            />
            
            {output && (
              <div className={`glass-panel p-4 border bg-black/60 ${
                isCorrect === true ? 'border-green-500' : isCorrect === false ? 'border-red-500' : 'border-white/5'
              }`}>
                <p className="text-sm text-green-400 mb-2">Вывод:</p>
                <pre className="text-white font-mono text-sm whitespace-pre-wrap">{output}</pre>
              </div>
            )}
            
            {isCorrect === true && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-center p-4 bg-green-500/20 rounded-xl"
              >
                <p className="text-green-300 font-bold mb-2">✅ Верно!</p>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={handleComplete}
                  className="px-6 py-2 bg-green-500 hover:bg-green-600 rounded-xl text-white font-medium"
                >
                  {currentMissionIndex < location.missions.length - 1 ? 'Следующая миссия' : 'Завершить локацию'}
                </motion.button>
              </motion.div>
            )}
            
            {isCorrect === false && (
              <div className="text-center p-4 bg-red-500/20 rounded-xl">
                <p className="text-red-400 font-bold">❌ Попробуй снова</p>
              </div>
            )}
            
            {/* Для объяснений - кнопка без валидации */}
            {currentMission.type === 'explanation' && !isCorrect && (
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleComplete}
                className="w-full py-3 bg-green-500/20 hover:bg-green-500/30 rounded-xl text-green-300 font-medium transition-colors"
              >
                {currentMissionIndex < location.missions.length - 1 ? 'Следующая миссия ✅' : 'Завершить локацию ✅'}
              </motion.button>
            )}
            
            {/* Для build/interactive - кнопка пропуска */}
            {(currentMission.type === 'build' || currentMission.type === 'interactive') && !isCorrect && (
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const xpGain = currentMission.xpReward
                  completeMission(location.id, currentMission.id)
                  
                  // XP анимация
                  if (window.addFloatingXP) {
                    window.addFloatingXP(`✨ +${xpGain} XP`, 'xp')
                  }
                  
                  if (currentMissionIndex < location.missions.length - 1) {
                    setCurrentMissionIndex(prev => prev + 1)
                    setShowCodeEditor(false)
                    setOutput('')
                    setIsCorrect(null)
                  } else {
                    setCurrentScreen('map')
                  }
                }}
                className="w-full py-3 bg-green-500/20 hover:bg-green-500/30 rounded-xl text-green-300 font-medium transition-colors"
              >
                {currentMissionIndex < location.missions.length - 1 ? 'Пропустить →' : 'Завершить ✅'}
              </motion.button>
            )}
          </div>
        )}
      </div>
      
      <div className="flex gap-3 pt-4">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            if (currentMissionIndex > 0) {
              setCurrentMissionIndex(prev => prev - 1)
              setShowCodeEditor(false)
              setOutput('')
              setIsCorrect(null)
            }
          }}
          disabled={currentMissionIndex === 0}
          className={`flex-1 py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 ${
            currentMissionIndex === 0
              ? 'bg-gray-600/20 text-gray-500 cursor-not-allowed'
              : 'bg-green-500/20 hover:bg-green-500/30 text-green-300'
          }`}
        >
          <ChevronLeftIcon className="w-4 h-4" />
          Предыдущий
        </motion.button>
        
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            if (currentMissionIndex < location.missions.length - 1) {
              setCurrentMissionIndex(prev => prev + 1)
              setShowCodeEditor(false)
              setOutput('')
              setIsCorrect(null)
            } else {
              setCurrentScreen('map')
            }
          }}
          className="flex-1 py-3 bg-green-500/20 hover:bg-green-500/30 rounded-xl text-green-300 font-medium transition-colors flex items-center justify-center gap-2"
        >
          {currentMissionIndex < location.missions.length - 1 ? 'Следующий' : 'На карту'}
          <ChevronRightIcon className="w-4 h-4" />
        </motion.button>
      </div>
    </div>
  )
}

export default Mission

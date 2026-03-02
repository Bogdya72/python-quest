import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import { 
  ChevronLeftIcon, 
  ClockIcon, 
  CodeBracketIcon, 
  CheckCircleIcon, 
  GlobeAltIcon, 
  SpeakerWaveIcon, 
  SpeakerXMarkIcon,
  FireIcon,
  BoltIcon,
  SparklesIcon,
  CubeIcon,
  TrophyIcon
} from '@heroicons/react/24/solid'
import { useGameStore } from '../store/gameStore'
import { locations } from '../data/locations'

const Profile = () => {
  const { 
    level, 
    xp, 
    xpToNextLevel, 
    completedMissions, 
    setCurrentScreen,
    getGameStats,
    soundEnabled,
    toggleSound,
    theme,
    setTheme
  } = useGameStore()
  
  const stats = useMemo(() => getGameStats(), [getGameStats])
  
  const topLocation = useMemo(() => {
    if (!stats.locationStats || Object.keys(stats.locationStats).length === 0) {
      return null
    }
    
    const entries = Object.entries(stats.locationStats)
    const topEntry = entries.reduce((prev, current) => 
      current[1].completedMissions > prev[1].completedMissions ? current : prev
    )
    
    const location = locations.find(l => l.id === topEntry[0])
    return { location, completed: topEntry[1].completedMissions }
  }, [stats])
  
  const nextLevelXp = xpToNextLevel(level)
  const progressPercent = Math.min((xp / nextLevelXp) * 100, 100)
  
  const levelBadges = {
    1: { icon: SparklesIcon, color: 'text-green-400' },
    5: { icon: FireIcon, color: 'text-orange-400' },
    10: { icon: BoltIcon, color: 'text-yellow-400' },
    15: { icon: TrophyIcon, color: 'text-amber-400' },
    20: { icon: CubeIcon, color: 'text-purple-400' },
    25: { icon: SparklesIcon, color: 'text-pink-400' },
  }
  
  const getLevelBadge = () => {
    for (let lvl of [25, 20, 15, 10, 5, 1]) {
      if (level >= lvl) {
        const Badge = levelBadges[lvl]
        return <Badge.icon className={`w-8 h-8 ${Badge.color}`} />
      }
    }
    return <SparklesIcon className="w-8 h-8 text-green-400" />
  }

  // Hex-дерево навыков
  const skills = [
    { name: 'VARIABLES', hex: '0x01', unlocked: level >= 1 },
    { name: 'LOOPS', hex: '0x02', unlocked: level >= 3 },
    { name: 'FUNCTIONS', hex: '0x03', unlocked: level >= 5 },
    { name: 'LISTS', hex: '0x04', unlocked: level >= 7 },
    { name: 'DICTS', hex: '0x05', unlocked: level >= 10 },
    { name: 'OOP', hex: '0x06', unlocked: level >= 15 },
    { name: 'FILES', hex: '0x07', unlocked: level >= 20 },
    { name: 'DATABASES', hex: '0x08', unlocked: level >= 25 },
  ]
  
  return (
    <div className="space-y-6 pb-8">
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => setCurrentScreen('map')}
        className="text-green-400 flex items-center gap-2 hover:text-green-300"
      >
        <ChevronLeftIcon className="w-4 h-4" />
        Назад
      </motion.button>
      
      {/* Карточка профиля */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-panel p-8 bg-black/60 border-2 border-green-500/30 rounded-2xl"
      >
        <div className="text-center">
          <div className="text-6xl mb-4">{getLevelBadge()}</div>
          <h1 className="text-3xl font-bold gradient-text mb-2">Уровень {level}</h1>
          <p className="text-gray-400 text-sm mb-6">Опытный кодер</p>
          
          {/* XP полоска */}
          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-300 mb-2">
              <span>Опыт</span>
              <span>{xp} / {nextLevelXp} XP</span>
            </div>
            <div className="h-4 bg-white/10 rounded-full overflow-hidden border border-green-500/30">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-green-500 to-green-500 rounded-full"
              />
            </div>
          </div>
          
          <p className="text-green-400 text-sm font-bold">
            {nextLevelXp - xp} XP до уровня {level + 1}
          </p>
        </div>
      </motion.div>
      
      {/* Переключатель звука */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.05 }}
        className="glass-panel p-4 border border-green-500/30 rounded-xl flex items-center justify-between"
      >
        <span className="text-green-400 font-mono text-sm">ЗВУК:</span>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => {
            toggleSound()
          }}
          className={`p-2 rounded-lg ${soundEnabled ? 'bg-green-500/30 text-green-400' : 'bg-red-500/20 text-red-400'}`}
        >
          {soundEnabled ? (
            <SpeakerWaveIcon className="w-5 h-5" />
          ) : (
            <SpeakerXMarkIcon className="w-5 h-5" />
          )}
        </motion.button>
      </motion.div>

      {/* Переключатель темы */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.06 }}
        className="glass-panel p-4 border border-green-500/30 rounded-xl flex items-center justify-between"
      >
        <span className="text-green-400 font-mono text-sm">ТЕМА:</span>
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setTheme('green')}
            className={`p-2 rounded-lg ${theme === 'green' ? 'bg-green-500/30' : 'bg-white/5'} ${theme === 'green' ? 'text-green-400' : 'text-gray-500'}`}
            title="Зеленая"
          >
            <div className="w-5 h-5 rounded-full bg-green-500" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setTheme('white')}
            className={`p-2 rounded-lg ${theme === 'white' ? 'bg-green-500/30' : 'bg-white/5'} ${theme === 'white' ? 'text-green-400' : 'text-gray-500'}`}
            title="Белая"
          >
            <div className="w-5 h-5 rounded-full bg-white border border-gray-300" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setTheme('black')}
            className={`p-2 rounded-lg ${theme === 'black' ? 'bg-green-500/30' : 'bg-white/5'} ${theme === 'black' ? 'text-green-400' : 'text-gray-500'}`}
            title="Черная"
          >
            <div className="w-5 h-5 rounded-full bg-gray-900 border border-gray-700" />
          </motion.button>
        </div>
      </motion.div>
      
      {/* Hex-дерево навыков */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="glass-panel p-6 border border-green-500/30 rounded-xl"
      >
        <h3 className="text-lg font-bold text-green-400 mb-4 font-mono">HEX SKILL TREE</h3>
        <div className="grid grid-cols-4 gap-3">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.hex}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-3 rounded-lg border text-center ${
                skill.unlocked 
                  ? 'border-green-500/50 bg-green-500/10' 
                  : 'border-gray-700 bg-gray-900/50 opacity-50'
              }`}
            >
              <div className={`font-mono text-xs mb-1 ${skill.unlocked ? 'text-green-400' : 'text-gray-600'}`}>
                {skill.hex}
              </div>
              <div className={`text-xs ${skill.unlocked ? 'text-green-300' : 'text-gray-500'}`}>
                {skill.name}
              </div>
              {skill.unlocked && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
      
      {/* Статистика */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-6 bg-black/40 border border-green-500/20 rounded-xl text-center"
        >
          <ClockIcon className="w-6 h-6 text-blue-400 mx-auto mb-2" />
          <p className="text-gray-400 text-sm mb-2">Часов проведено</p>
          <p className="text-2xl font-bold text-green-300">{stats.hoursPlayed}</p>
        </motion.div>
        
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="glass-panel p-6 bg-black/40 border border-green-500/20 rounded-xl text-center"
        >
          <CodeBracketIcon className="w-6 h-6 text-green-400 mx-auto mb-2" />
          <p className="text-gray-400 text-sm mb-2">Строк кода</p>
          <p className="text-2xl font-bold text-green-400">{stats.totalCodeLinesWritten}</p>
        </motion.div>
        
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="glass-panel p-6 bg-black/40 border border-green-500/20 rounded-xl text-center"
        >
          <CheckCircleIcon className="w-6 h-6 text-blue-400 mx-auto mb-2" />
          <p className="text-gray-400 text-sm mb-2">Задач выполнено</p>
          <p className="text-2xl font-bold text-blue-400">{stats.completedMissionsCount}</p>
        </motion.div>
        
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="glass-panel p-6 bg-black/40 border border-green-500/20 rounded-xl text-center"
        >
          <GlobeAltIcon className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
          <p className="text-gray-400 text-sm mb-2">Локаций</p>
          <p className="text-2xl font-bold text-yellow-400">
            {Object.keys(stats.locationStats).length}
          </p>
        </motion.div>
      </div>
      
      {/* Топовая локация */}
      {topLocation && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="glass-panel p-6 bg-gradient-to-r from-green-500/20 to-green-500/20 border-2 border-green-500/40 rounded-xl"
        >
          <p className="text-gray-300 text-sm mb-2">Любимая локация</p>
          <div className="flex items-center gap-3">
            <span className="text-4xl">{topLocation.location.icon}</span>
            <div>
              <p className="text-xl font-bold text-white">{topLocation.location.name}</p>
              <p className="text-gray-400 text-sm">
                Завершено {topLocation.completed} / {topLocation.location.missions.length} миссий
              </p>
            </div>
          </div>
        </motion.div>
      )}
      
      {/* Достижения / Заголовок */}
      <div className="glass-panel p-6 bg-black/40 border border-green-500/20 rounded-xl">
        <h3 className="text-xl font-bold text-white mb-4">Прогресс по локациям</h3>
        <div className="space-y-3">
          {locations.map((location, index) => {
            const completed = stats.locationStats[location.id]?.completedMissions || 0
            const total = location.missions.length
            const percent = Math.round((completed / total) * 100)
            
            return (
              <motion.div
                key={location.id}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{location.icon}</span>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="text-white text-sm font-bold">{location.name}</span>
                      <span className="text-green-400 text-sm">{percent}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${percent}%` }}
                        transition={{ duration: 0.8, delay: index * 0.05 }}
                        className="h-full bg-gradient-to-r from-green-500 to-green-500"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Profile

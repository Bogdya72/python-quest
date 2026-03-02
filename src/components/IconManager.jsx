// Icon Manager - Маппинг смайликов на красивые Heroicons
import React from 'react'
import {
  MapIcon,
  SparklesIcon,
  UserCircleIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
  StarIcon,
  FireIcon,
  AcademicCapIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationCircleIcon,
  LightningBoltIcon,
  CubeIcon,
  BookOpenIcon,
  CodeBracketIcon,
  CogIcon,
} from '@heroicons/react/24/solid'

// Маппинг emoji на React компоненты иконок
const iconMap = {
  // Основные иконки
  '🗺️': (props) => <MapIcon {...props} />,
  '⚔️': (props) => <FireIcon {...props} />,
  '👤': (props) => <UserCircleIcon {...props} />,
  '🔊': (props) => <SpeakerWaveIcon {...props} />,
  '🔇': (props) => <SpeakerXMarkIcon {...props} />,
  '⭐': (props) => <StarIcon {...props} />,
  '✨': (props) => <SparklesIcon {...props} />,
  '✅': (props) => <CheckCircleIcon {...props} />,
  '❌': (props) => <XCircleIcon {...props} />,
  '⚡': (props) => <LightningBoltIcon {...props} />,
  '🧩': (props) => <CubeIcon {...props} />,
  '📚': (props) => <BookOpenIcon {...props} />,
  '💻': (props) => <CodeBracketIcon {...props} />,
  '⚙️': (props) => <CogIcon {...props} />,
  '←': (props) => <ChevronLeftIcon {...props} />,
  '→': (props) => <ChevronRightIcon {...props} />,
  '⚠️': (props) => <ExclamationCircleIcon {...props} />,

  // Локации - при нужде можно заменить более подходящими иконками
  '🌄': (props) => <AcademicCapIcon {...props} className="text-amber-400" />,
  '🌳': (props) => <AcademicCapIcon {...props} className="text-green-500" />,
  '🏰': (props) => <AcademicCapIcon {...props} className="text-blue-500" />,
  '🧪': (props) => <AcademicCapIcon {...props} className="text-green-500" />,
  '🏙️': (props) => <AcademicCapIcon {...props} className="text-cyan-500" />,
  '🏛️': (props) => <AcademicCapIcon {...props} className="text-indigo-500" />,
  '🔮': (props) => <AcademicCapIcon {...props} className="text-pink-500" />,
  '⚡': (props) => <LightningBoltIcon {...props} className="text-yellow-400" />,
  '🛕': (props) => <AcademicCapIcon {...props} className="text-orange-500" />,
}

export const Icon = ({ emoji, size = 'md', className = '' }) => {
  const sizeClasses = {
    xs: 'w-4 h-4',
    sm: 'w-5 h-5',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-10 h-10',
    '2xl': 'w-12 h-12',
    '3xl': 'w-16 h-16',
  }

  const IconComponent = iconMap[emoji]
  
  if (!IconComponent) {
    // Fallback на emoji если иконки нет
    return <span className={className}>{emoji}</span>
  }

  return (
    <IconComponent 
      className={`${sizeClasses[size]} ${className} inline-block`}
    />
  )
}

export default Icon

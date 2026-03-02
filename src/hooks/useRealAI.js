import { useState, useCallback } from 'react'
import { useGameStore } from '../store/gameStore'

export const useRealAI = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const { completedMissions, level, xp } = useGameStore()
  
  // Контекст о прогрессе пользователя для более умных ответов
  const getUserContext = () => {
    const completedCount = completedMissions.length
    return {
      level,
      xp,
      completedMissions: completedCount,
      topics: completedMissions.map(m => {
        const [location] = m.split('-')
        const topics = {
          valley: 'переменные',
          forest: 'условия',
          tower: 'циклы',
          lab: 'функции',
          city: 'структуры данных',
          temple: 'ООП',
          architect: 'паттерны'
        }
        return topics[location] || 'Python'
      })
    }
  }
  
  const askAI = useCallback(async (userMessage, messageHistory = []) => {
    setIsLoading(true)
    setError(null)
    
    try {
      const context = getUserContext()
      
      // Создаем системный промпт с контекстом игры
      const systemPrompt = `Ты — AI-ментор в игре по обучению Python "Python Quest". 
Твой стиль общения: дружелюбный, мотивирующий, но профессиональный.
Отвечай на русском языке.

Информация о студенте:
- Уровень: ${context.level}
- Пройдено миссий: ${context.completedMissions}
- Изученные темы: ${context.topics.join(', ') || 'только начало'}

Твоя задача: помогать с пониманием Python, объяснять ошибки, давать подсказки.
Если вопрос не по Python, мягко направляй к теме обучения.
Отвечай кратко (2-3 предложения), но информативно.`
      
      // Формируем историю диалога
      const messages = [
        { role: 'system', content: systemPrompt },
        ...messageHistory.slice(-6), // Последние 6 сообщений для контекста
        { role: 'user', content: userMessage }
      ]
      
      // Отправляем запрос через Puter.js
      const response = await puter.ai.chat(messages, {
        model: 'gpt-4o-mini',
        stream: false
      })
      
      setIsLoading(false)
      return response
      
    } catch (err) {
      console.error('AI Error:', err)
      setError(err.message)
      setIsLoading(false)
      
      // Запасной вариант на случай ошибки
      return getFallbackResponse(userMessage)
    }
  }, [completedMissions, level, xp])
  
  // Потоковый режим для более живого общения
  const askAIStreaming = useCallback(async (userMessage, onToken, messageHistory = []) => {
    setIsLoading(true)
    
    try {
      const context = getUserContext()
      
      const systemPrompt = `Ты — AI-ментор в игре по обучению Python.
Студент уровня ${context.level} изучил: ${context.topics.join(', ') || 'начало'}.
Отвечай на русском кратко и по делу.`
      
      const messages = [
        { role: 'system', content: systemPrompt },
        ...messageHistory.slice(-4),
        { role: 'user', content: userMessage }
      ]
      
      const stream = await puter.ai.chat(messages, {
        model: 'gpt-4o-mini',
        stream: true
      })
      
      let fullResponse = ''
      for await (const part of stream) {
        const token = part?.text || ''
        fullResponse += token
        onToken(token)
      }
      
      setIsLoading(false)
      return fullResponse
      
    } catch (err) {
      console.error('Streaming Error:', err)
      setIsLoading(false)
      onToken(getFallbackResponse(userMessage))
    }
  }, [completedMissions, level, xp])
  
  return {
    askAI,
    askAIStreaming,
    isLoading,
    error
  }
}

// Запасные ответы на случай ошибки
const getFallbackResponse = (question) => {
  const lowerQ = question.toLowerCase()
  
  if (lowerQ.includes('переменн') || lowerQ.includes('variable')) {
    return "Переменные в Python — это ссылки на объекты в памяти. Они создаются в момент присваивания значения. Например: `x = 5`"
  }
  if (lowerQ.includes('цикл') || lowerQ.includes('loop')) {
    return "Циклы for и while помогают повторять действия. For отлично подходит для перебора коллекций, while — когда нужно повторять до выполнения условия."
  }
  if (lowerQ.includes('функц') || lowerQ.includes('function')) {
    return "Функции определяются через def. Они могут принимать аргументы и возвращать значения. Это основные строительные блоки программы."
  }
  if (lowerQ.includes('ошибк') || lowerQ.includes('error')) {
    return "Ошибки — это нормально! Внимательно читай сообщение об ошибке — Python подробно объясняет, что пошло не так."
  }
  if (lowerQ.includes('список') || lowerQ.includes('list')) {
    return "Списки — упорядоченные коллекции. Они изменяемы и могут содержать элементы разных типов. Создаются через [] или list()."
  }
  
  return "Отличный вопрос! Попробуй разобраться в текущей миссии или уточни, что именно тебе непонятно."
}

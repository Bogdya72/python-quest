import React from 'react'
import { motion } from 'framer-motion'
import { useKeyboardSound } from '../hooks/useKeyboardSound'

const CodeEditor = ({ value, onChange, onRun }) => {
  const { playKeyPress, playEnter } = useKeyboardSound()
  
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      playEnter()
    } else {
      playKeyPress()
    }
  }
  return (
    <div className="glass-panel overflow-hidden border border-white/10">
      <div className="flex items-center justify-between px-4 py-2 bg-gradient-to-r from-slate-900 to-green-900 border-b border-white/10">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <span className="text-xs text-gray-400">Python 3.11</span>
      </div>
      
      <div className="p-4 bg-slate-950">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full h-80 p-4 bg-slate-900 text-green-400 font-mono text-base resize-none focus:outline-none border border-slate-700 rounded-lg"
          spellCheck={false}
          style={{
            lineHeight: '1.6',
            fontFamily: 'Monaco, Menlo, monospace'
          }}
        />
      </div>
      
      <div className="p-4 border-t border-white/10">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onRun}
          className="w-full py-3 bg-green-500/20 rounded-xl text-green-300 font-medium hover:bg-green-500/30 transition-colors"
        >
          ▶ Запустить код
        </motion.button>
      </div>
    </div>
  )
}

export default CodeEditor

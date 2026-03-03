import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { locations } from '../data/locations'

export const useGameStore = create(
  persist(
    (set, get) => ({
      // Progress state
      xp: 0,
      level: 1,
      unlockedLocations: ['valley'],
      completedMissions: [],
      currentScreen: 'map',
      selectedLocation: null,
      selectedMission: null,
      soundEnabled: true,
      theme: 'green',
      
      // Statistics
      startTime: Date.now(),
      totalCodeLinesWritten: 0,
      sessionStartTime: Date.now(),
      locationStats: {},
      lastDailyQuestDate: null,
      dailyQuestCompleted: false,
      totalPlayTime: 0,
      
      // XP calculation
      xpToNextLevel: (level) => Math.floor(100 * Math.pow(1.5, level - 1)),
      
      // Actions
      addXP: (amount) => {
        const { xp, level, xpToNextLevel } = get()
        const newXP = xp + amount
        let newLevel = level
        let remainingXP = newXP
        
        while (remainingXP >= xpToNextLevel(newLevel)) {
          remainingXP -= xpToNextLevel(newLevel)
          newLevel++
        }
        
        set({ xp: remainingXP, level: newLevel })
        console.log('XP added:', amount, 'Total XP:', remainingXP, 'Level:', newLevel)
      },
      
      addCodeLines: (lines) => {
        set((state) => ({ totalCodeLinesWritten: state.totalCodeLinesWritten + lines }))
      },
      
      updateLocationStats: (locationId, missionId) => {
        set((state) => {
          const stats = { ...state.locationStats }
          if (!stats[locationId]) {
            stats[locationId] = { completedMissions: 0, lastVisit: Date.now() }
          }
          stats[locationId].completedMissions++
          stats[locationId].lastVisit = Date.now()
          return { locationStats: stats }
        })
      },
      
      getGameStats: () => {
        const { startTime, totalCodeLinesWritten, locationStats, level, completedMissions } = get()
        const hoursPlayed = Math.floor((Date.now() - startTime) / 3600000)
        
        return {
          hoursPlayed,
          totalCodeLinesWritten,
          level,
          completedMissionsCount: completedMissions.length,
          locationStats,
        }
      },
      
      checkDailyQuest: () => {
        const { lastDailyQuestDate, dailyQuestCompleted } = get()
        const today = new Date().toDateString()
        
        if (lastDailyQuestDate !== today) {
          set({ 
            lastDailyQuestDate: today,
            dailyQuestCompleted: false
          })
          return true
        }
        
        return !dailyQuestCompleted
      },
      
      completeDailyQuest: (xpReward = 100) => {
        set((state) => ({
          dailyQuestCompleted: true
        }))
        get().addXP(xpReward)
      },
      
      completeMission: (locationId, missionId) => {
        const { completedMissions, addXP, unlockedLocations, updateLocationStats } = get()
        const missionKey = `${locationId}-${missionId}`
        console.log('Completing mission:', missionKey)
        
        if (!completedMissions.includes(missionKey)) {
          const location = locations.find(l => l.id === locationId)
          const mission = location?.missions.find(m => m.id === missionId)
          
          if (mission) {
            addXP(mission.xpReward)
            updateLocationStats(locationId, missionId)
            const newCompletedMissions = [...completedMissions, missionKey]
            set({ completedMissions: newCompletedMissions })
            console.log('Mission completed! New completed:', newCompletedMissions)
            
            const locationMissions = location.missions
            const completedInLocation = newCompletedMissions.filter(m => 
              m.startsWith(locationId)
            ).length
            
            if (completedInLocation >= locationMissions.length) {
              const currentIndex = locations.findIndex(l => l.id === locationId)
              if (currentIndex < locations.length - 1) {
                const nextLocation = locations[currentIndex + 1].id
                if (!unlockedLocations.includes(nextLocation)) {
                  set({ unlockedLocations: [...unlockedLocations, nextLocation] })
                  console.log('New location unlocked:', nextLocation)
                }
              }
            }
          }
        }
      },
      
      setCurrentScreen: (screen) => {
        console.log('setCurrentScreen:', screen)
        set({ currentScreen: screen })
      },
      setSelectedLocation: (locationId) => {
        console.log('setSelectedLocation:', locationId)
        set({ selectedLocation: locationId })
      },
      setSelectedMission: (mission) => set({ selectedMission: mission }),
      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
      setTheme: (theme) => {
        console.log('setTheme:', theme)
        set({ theme })
      },
      loadProgress: () => {
        console.log('Loading from localStorage...')
        const saved = localStorage.getItem('python-quest-storage')
        console.log('Saved data exists:', !!saved)
      },
    }),
    {
      name: 'python-quest-storage',
      getStorage: () => localStorage,
    }
  )
)

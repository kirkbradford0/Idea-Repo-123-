import { createContext, useContext, useState } from 'react'

const OnboardingContext = createContext(null)

export function OnboardingProvider({ children }) {
  const [selections, setSelections] = useState({
    gender:   null, // 'male' | 'female' | 'tbd'
    ageRange: null, // '18-24' | '25-34' | '35-44' | '45-54' | '55-64' | '65+'
  })

  const updateSelection = (key, value) => {
    setSelections(prev => ({ ...prev, [key]: value }))
  }

  return (
    <OnboardingContext.Provider value={{ selections, updateSelection }}>
      {children}
    </OnboardingContext.Provider>
  )
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext)
  if (!ctx) throw new Error('useOnboarding must be used inside OnboardingProvider')
  return ctx
}

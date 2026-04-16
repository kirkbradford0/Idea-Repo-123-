import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { OnboardingProvider } from './context/OnboardingContext.jsx'
import TeslaIntro from './pages/TeslaIntro.jsx'
import GenderSelection from './pages/GenderSelection.jsx'
import StepPlaceholder from './pages/StepPlaceholder.jsx'

export default function App() {
  const location = useLocation()

  return (
    <OnboardingProvider>
      <div className="w-full h-full bg-fm-bg overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/"        element={<TeslaIntro />} />
            <Route path="/gender"  element={<GenderSelection />} />
            <Route path="/age"     element={<StepPlaceholder step="Age Selection" />} />
            <Route path="/history" element={<StepPlaceholder step="Your History" />} />
          </Routes>
        </AnimatePresence>
      </div>
    </OnboardingProvider>
  )
}

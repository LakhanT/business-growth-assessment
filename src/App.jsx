import { useState, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import WelcomeScreen from './components/WelcomeScreen'
import QuestionFlow from './components/QuestionFlow'
import ProcessingScreen from './components/ProcessingScreen'
import Dashboard from './components/Dashboard'
import Background from './components/Background'
import { analyzeWithGrok } from './services/analyzeApi'
import './App.css'

const SCREENS = {
  WELCOME: 'welcome',
  QUESTIONS: 'questions',
  PROCESSING: 'processing',
  DASHBOARD: 'dashboard',
}

const initialFormData = {
  companyName: '',
  industry: '',
  goals: [],
  challenges: [],
  digitalReadiness: '',
  description: '',
}

export default function App() {
  const [screen, setScreen] = useState(SCREENS.WELCOME)
  const [formData, setFormData] = useState(initialFormData)
  const [results, setResults] = useState(null)

  const handleStart = useCallback(() => setScreen(SCREENS.QUESTIONS), [])

  const handleSubmit = useCallback(async (data) => {
    setFormData(data)
    setScreen(SCREENS.PROCESSING)

    const minDelay = new Promise((resolve) => setTimeout(resolve, 6500))
    const [results] = await Promise.all([analyzeWithGrok(data), minDelay])

    setResults(results)
    setScreen(SCREENS.DASHBOARD)
  }, [])

  const handleRestart = useCallback(() => {
    setFormData(initialFormData)
    setResults(null)
    setScreen(SCREENS.WELCOME)
  }, [])

  return (
    <div className="app">
      <Background />
      <AnimatePresence mode="wait">
        {screen === SCREENS.WELCOME && (
          <WelcomeScreen key="welcome" onStart={handleStart} />
        )}
        {screen === SCREENS.QUESTIONS && (
          <QuestionFlow key="questions" onSubmit={handleSubmit} />
        )}
        {screen === SCREENS.PROCESSING && (
          <ProcessingScreen key="processing" />
        )}
        {screen === SCREENS.DASHBOARD && results && (
          <Dashboard
            key="dashboard"
            formData={formData}
            results={results}
            onRestart={handleRestart}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

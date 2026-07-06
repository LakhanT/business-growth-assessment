import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  INDUSTRIES,
  BUSINESS_GOALS,
  CHALLENGES,
  DIGITAL_READINESS,
} from '../data/constants'

const STEPS = [
  {
    id: 'companyName',
    title: "What's your company name?",
    subtitle: 'Enter your registered business or trade name',
    type: 'text',
    placeholder: 'e.g. Sharma Textiles Pvt. Ltd.',
  },
  {
    id: 'industry',
    title: 'Which industry are you in?',
    subtitle: 'Select the sector that best describes your business',
    type: 'single',
    options: INDUSTRIES.map((i) => ({ id: i, label: i })),
  },
  {
    id: 'goals',
    title: 'What are your business goals?',
    subtitle: 'Select all that apply (tap to choose)',
    type: 'multi',
    options: BUSINESS_GOALS,
    max: 4,
  },
  {
    id: 'challenges',
    title: 'What are your biggest challenges?',
    subtitle: 'Select your top challenges (tap to choose)',
    type: 'multi',
    options: CHALLENGES,
    max: 3,
  },
  {
    id: 'digitalReadiness',
    title: 'How digitally ready is your business?',
    subtitle: 'Rate your current level of digital adoption',
    type: 'single-desc',
    options: DIGITAL_READINESS,
  },
  {
    id: 'description',
    title: 'Describe your business briefly',
    subtitle: 'What products/services do you offer? Who are your customers?',
    type: 'textarea',
    placeholder: 'We manufacture cotton fabrics and supply to retail chains across North India...',
  },
]

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
}

export default function QuestionFlow({ onSubmit }) {
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const [data, setData] = useState({
    companyName: '',
    industry: '',
    goals: [],
    challenges: [],
    digitalReadiness: '',
    description: '',
  })

  const current = STEPS[step]
  const progress = ((step + 1) / STEPS.length) * 100

  const canProceed = () => {
    const val = data[current.id]
    if (current.type === 'text' || current.type === 'textarea') {
      return val.trim().length >= (current.type === 'textarea' ? 10 : 2)
    }
    if (current.type === 'multi') return val.length > 0
    return !!val
  }

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setDirection(1)
      setStep(step + 1)
    } else {
      onSubmit(data)
    }
  }

  const handleBack = () => {
    if (step > 0) {
      setDirection(-1)
      setStep(step - 1)
    }
  }

  const updateValue = (value) => {
    setData((prev) => ({ ...prev, [current.id]: value }))
  }

  const toggleMulti = (id) => {
    const current_vals = data[current.id]
    const max = current.max || 99
    if (current_vals.includes(id)) {
      updateValue(current_vals.filter((v) => v !== id))
    } else if (current_vals.length < max) {
      updateValue([...current_vals, id])
    }
  }

  const renderInput = () => {
    switch (current.type) {
      case 'text':
        return (
          <input
            className="input-field"
            type="text"
            value={data[current.id]}
            onChange={(e) => updateValue(e.target.value)}
            placeholder={current.placeholder}
            autoFocus
          />
        )

      case 'textarea':
        return (
          <textarea
            className="input-field"
            value={data[current.id]}
            onChange={(e) => updateValue(e.target.value)}
            placeholder={current.placeholder}
            maxLength={300}
          />
        )

      case 'single':
        return (
          <div className="option-grid">
            {current.options.map((opt) => (
              <motion.button
                key={opt.id}
                className={`option-btn ${data[current.id] === opt.id ? 'selected' : ''}`}
                onClick={() => updateValue(opt.id)}
                whileTap={{ scale: 0.98 }}
              >
                <span className="option-label">{opt.label}</span>
              </motion.button>
            ))}
          </div>
        )

      case 'single-desc':
        return (
          <div className="option-grid digital-grid">
            {current.options.map((opt) => (
              <motion.button
                key={opt.id}
                className={`option-btn ${data[current.id] === opt.id ? 'selected' : ''}`}
                onClick={() => updateValue(opt.id)}
                whileTap={{ scale: 0.98 }}
              >
                <div>
                  <div className="option-label">{opt.label}</div>
                  <div className="option-desc">{opt.desc}</div>
                </div>
              </motion.button>
            ))}
          </div>
        )

      case 'multi':
        return (
          <div className="option-grid">
            {current.options.map((opt) => (
              <motion.button
                key={opt.id}
                className={`option-btn ${data[current.id].includes(opt.id) ? 'selected' : ''}`}
                onClick={() => toggleMulti(opt.id)}
                whileTap={{ scale: 0.98 }}
              >
                <span className="option-label">{opt.label}</span>
              </motion.button>
            ))}
          </div>
        )

      default:
        return null
    }
  }

  return (
    <motion.div
      className="screen question-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="question-top">
        <div className="step-indicator">
          Question {step + 1} of {STEPS.length}
        </div>
        <div className="progress-bar">
          <motion.div
            className="progress-fill"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      <div className="screen-content question-content">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            className="question-panel"
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="screen-header question-header">
              <h1>{current.title}</h1>
              <p>{current.subtitle}</p>
            </div>

            <div className="question-input">{renderInput()}</div>
          </motion.div>
        </AnimatePresence>

        <div className="nav-buttons">
          {step > 0 && (
            <button className="btn-secondary" onClick={handleBack}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M19 12H5M11 18l-6-6 6-6" />
              </svg>
              Back
            </button>
          )}
          <button
            className="btn-primary"
            onClick={handleNext}
            disabled={!canProceed()}
            style={{ flex: step === 0 ? 1 : undefined }}
          >
            {step === STEPS.length - 1 ? 'Analyze My Business' : 'Continue'}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        .question-screen {
          justify-content: flex-start;
        }
        .question-top {
          width: 100%;
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
        }
        .question-content {
          justify-content: flex-start;
          padding-top: clamp(12px, 2vh, 24px);
        }
        .question-panel {
          width: 100%;
          max-width: 900px;
        }
        .question-header {
          margin-bottom: clamp(20px, 3vh, 36px);
        }
        .question-header h1 {
          font-size: clamp(1.6rem, 3vw, 2.5rem);
        }
        .question-input {
          width: 100%;
        }
        .digital-grid {
          grid-template-columns: repeat(2, 1fr);
        }
        @media (max-width: 768px) {
          .digital-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </motion.div>
  )
}

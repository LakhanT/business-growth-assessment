import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { PROCESSING_STEPS } from '../data/constants'

export default function ProcessingScreen() {
  const [stepIndex, setStepIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const stepDuration = 1200
    const totalDuration = 8000

    const stepInterval = setInterval(() => {
      setStepIndex((prev) => (prev < PROCESSING_STEPS.length - 1 ? prev + 1 : prev))
    }, stepDuration)

    const progressInterval = setInterval(() => {
      setProgress((prev) => Math.min(prev + 1.2, 95))
    }, totalDuration / 80)

    return () => {
      clearInterval(stepInterval)
      clearInterval(progressInterval)
    }
  }, [])

  return (
    <motion.div
      className="screen processing-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="screen-content">
        <div className="processing-spinner" />

        <h2 className="processing-title">Preparing your results</h2>
        <p className="processing-subtitle">This will only take a moment</p>

        <div className="processing-steps">
          {PROCESSING_STEPS.map((step, i) => (
            <div
              key={i}
              className={`processing-step ${i <= stepIndex ? 'active' : ''} ${i < stepIndex ? 'done' : ''}`}
            >
              <span className="step-marker">
                {i < stepIndex ? '✓' : i === stepIndex ? '•' : ''}
              </span>
              <span>{step}</span>
            </div>
          ))}
        </div>

        <div className="processing-progress">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <span className="progress-text">{Math.round(progress)}%</span>
        </div>
      </div>

      <style>{`
        .processing-screen .screen-content { gap: clamp(16px, 2.5vh, 28px); }
        .processing-spinner {
          width: 56px;
          height: 56px;
          border: 4px solid var(--border);
          border-top-color: var(--accent-primary);
          border-radius: 50%;
          animation: spin 0.9s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .processing-title {
          font-family: var(--font-display);
          font-size: clamp(1.5rem, 2.5vw, 1.9rem);
          font-weight: 700;
          color: var(--text-primary);
        }
        .processing-subtitle {
          font-size: 1rem;
          color: var(--text-muted);
          margin-top: -8px;
        }
        .processing-steps {
          display: flex;
          flex-direction: column;
          gap: 10px;
          width: 100%;
          max-width: 420px;
        }
        .processing-step {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 12px 18px;
          border-radius: var(--radius-sm);
          font-size: 1rem;
          color: var(--text-muted);
          background: var(--bg-card);
          border: 1px solid var(--border);
        }
        .processing-step.active { color: var(--text-primary); border-color: var(--accent-primary); }
        .processing-step.done { color: var(--text-secondary); }
        .step-marker {
          width: 20px;
          font-weight: 700;
          color: var(--accent-primary);
          text-align: center;
        }
        .processing-progress {
          display: flex;
          align-items: center;
          gap: 14px;
          width: 100%;
          max-width: 420px;
        }
        .processing-progress .progress-bar { flex: 1; margin-bottom: 0; }
        .progress-text {
          font-weight: 700;
          color: var(--text-secondary);
          min-width: 44px;
        }
      `}</style>
    </motion.div>
  )
}

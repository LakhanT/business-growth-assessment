import { motion } from 'framer-motion'

export default function WelcomeScreen({ onStart }) {
  return (
    <motion.div
      className="screen welcome-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="screen-content">
        <motion.div
          className="welcome-icon"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
            <rect width="72" height="72" rx="18" fill="#E8A0BF" />
            <path d="M24 44 L36 24 L48 44 H42 L36 34 L30 44 Z" fill="white" />
          </svg>
        </motion.div>

        <motion.div
          className="screen-header"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1>Business Growth Assessment</h1>
          <p>
            Answer a few quick questions and get a clear snapshot of your business
            with practical growth insights.
          </p>
        </motion.div>

        <motion.div
          className="welcome-features"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {['Takes 2–3 minutes', 'Simple questions', 'Clear results'].map((text) => (
            <span key={text} className="feature-tag">{text}</span>
          ))}
        </motion.div>

        <motion.button
          className="btn-primary welcome-cta"
          onClick={onStart}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          whileTap={{ scale: 0.98 }}
        >
          Start Assessment
        </motion.button>
      </div>

      <style>{`
        .welcome-screen .screen-content { gap: clamp(20px, 3vh, 32px); }
        .welcome-icon { margin-bottom: 4px; }
        .welcome-features {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          justify-content: center;
        }
        .feature-tag {
          padding: 10px 20px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 100px;
          font-size: 0.95rem;
          color: var(--text-secondary);
          font-weight: 500;
        }
        .welcome-cta {
          margin-top: 8px;
          padding: 20px 52px;
        }
      `}</style>
    </motion.div>
  )
}

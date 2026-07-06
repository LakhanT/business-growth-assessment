import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const SCORE_COLORS = ['#f5b8cc', '#eea0bc', '#e8a0bf', '#d4899f', '#c27890']

function ScoreRing({ score, grade }) {
  const [animatedScore, setAnimatedScore] = useState(0)
  const circumference = 2 * Math.PI * 90
  const offset = circumference - (animatedScore / 100) * circumference
  const colorIndex = Math.min(Math.floor(score / 20), 4)
  const scoreColor = SCORE_COLORS[colorIndex]

  useEffect(() => {
    const timer = setTimeout(() => {
      let current = 0
      const interval = setInterval(() => {
        current += 1
        if (current >= score) {
          setAnimatedScore(score)
          clearInterval(interval)
        } else {
          setAnimatedScore(current)
        }
      }, 18)
      return () => clearInterval(interval)
    }, 400)
    return () => clearTimeout(timer)
  }, [score])

  return (
    <div className="score-ring-container">
      <svg viewBox="0 0 200 200" className="score-ring-svg">
        <circle cx="100" cy="100" r="90" fill="none" stroke="#554a51" strokeWidth="12" />
        <motion.circle
          cx="100"
          cy="100"
          r="90"
          fill="none"
          stroke={scoreColor}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 100 100)"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
      </svg>
      <div className="score-ring-content">
        <span className="score-number">{animatedScore}</span>
        <span className="score-label">Health Score</span>
        <span className="score-grade" style={{ color: scoreColor }}>{grade}</span>
      </div>
    </div>
  )
}

export default function Dashboard({ formData, results, onRestart }) {
  const takeaways = results.keyTakeaways || results.recommendations || []
  const highlights = results.highlights || results.strengths || []

  return (
    <motion.div
      className="screen dashboard-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="dashboard-scroll">
        <div className="dashboard-header">
          <p className="dashboard-label">Your Results</p>
          <h1>{formData.companyName}</h1>
          <p>{formData.industry} · Growth outlook: <strong>{results.growthPotential}</strong></p>
        </div>

        <div className="dashboard-grid">
          <div className="card score-card">
            <h3>Business Health</h3>
            <ScoreRing score={results.healthScore} grade={results.grade} />
            <div className="score-meta">
              <div className="meta-item">
                <span className="meta-label">Digital readiness</span>
                <span className="meta-value">{results.digitalMaturity}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Growth outlook</span>
                <span className="meta-value">{results.growthPotential}</span>
              </div>
            </div>
          </div>

          <div className="card highlights-card">
            <h3>What's working well</h3>
            <ul className="highlight-list">
              {highlights.map((item, i) => (
                <li key={i}>
                  <span className="dot" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="takeaways-section card">
          <h2>Key Takeaways</h2>
          <p className="takeaways-sub">Focused, positive actions to move your business forward</p>
          <div className="takeaway-list">
            {takeaways.map((item, i) => (
              <div key={i} className="takeaway-item">
                <span className="takeaway-num">{i + 1}</span>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.point || item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-footer">
          <button className="btn-primary" onClick={onRestart}>
            Start New Assessment
          </button>
        </div>
      </div>

      <style>{`
        .dashboard-screen { overflow-y: auto; justify-content: flex-start; }
        .dashboard-scroll {
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
          padding-bottom: 40px;
        }
        .dashboard-header { text-align: center; margin-bottom: 32px; }
        .dashboard-label {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--accent-primary);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          margin-bottom: 8px;
        }
        .dashboard-header h1 {
          font-family: var(--font-display);
          font-size: clamp(1.8rem, 3vw, 2.4rem);
          font-weight: 700;
        }
        .dashboard-header p {
          color: var(--text-secondary);
          margin-top: 6px;
          font-size: 1.05rem;
        }
        .dashboard-header strong { color: var(--accent-secondary); }
        .dashboard-grid {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 20px;
          margin-bottom: 20px;
        }
        .card h3, .takeaways-section h2 {
          font-family: var(--font-display);
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 16px;
        }
        .score-card { text-align: center; }
        .score-ring-container {
          position: relative;
          width: 200px;
          height: 200px;
          margin: 8px auto 20px;
        }
        .score-ring-svg { width: 100%; height: 100%; }
        .score-ring-content {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .score-number {
          font-family: var(--font-display);
          font-size: 3rem;
          font-weight: 700;
          line-height: 1;
        }
        .score-label { font-size: 0.85rem; color: var(--text-muted); margin-top: 4px; }
        .score-grade { font-weight: 700; font-size: 1rem; margin-top: 4px; }
        .score-meta {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          text-align: left;
        }
        .meta-item {
          padding: 14px;
          background: var(--bg-primary);
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
        }
        .meta-label { display: block; font-size: 0.8rem; color: var(--text-muted); margin-bottom: 4px; }
        .meta-value { font-weight: 600; font-size: 0.95rem; }
        .highlight-list { list-style: none; display: flex; flex-direction: column; gap: 12px; }
        .highlight-list li {
          display: flex;
          gap: 12px;
          align-items: flex-start;
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }
        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--accent-secondary);
          margin-top: 8px;
          flex-shrink: 0;
        }
        .takeaways-section { margin-bottom: 28px; }
        .takeaways-section h2 { font-size: 1.25rem; margin-bottom: 4px; }
        .takeaways-sub { color: var(--text-muted); margin-bottom: 20px; font-size: 0.95rem; }
        .takeaway-list { display: flex; flex-direction: column; gap: 14px; }
        .takeaway-item {
          display: flex;
          gap: 16px;
          padding: 18px;
          background: var(--bg-primary);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
        }
        .takeaway-num {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--accent-primary);
          color: #2e282c;
          border-radius: 8px;
          font-weight: 700;
          font-size: 0.9rem;
          flex-shrink: 0;
        }
        .takeaway-item h4 {
          font-weight: 600;
          font-size: 1rem;
          margin-bottom: 4px;
        }
        .takeaway-item p {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }
        .dashboard-footer { text-align: center; padding-top: 8px; }
        @media (max-width: 800px) {
          .dashboard-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </motion.div>
  )
}

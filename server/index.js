import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import { runAnalysis, getHealthInfo } from '../lib/analyze.js'

dotenv.config()

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

app.post('/api/analyze', async (req, res) => {
  try {
    const results = await runAnalysis(req.body)
    res.json(results)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

app.get('/api/health', (_req, res) => {
  res.json(getHealthInfo())
})

const distPath = path.join(__dirname, '../dist')
app.use(express.static(distPath))
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next()
  res.sendFile(path.join(distPath, 'index.html'), (err) => { if (err) next() })
})

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`)
  console.log(`Groq: ${process.env.GROQ_API_KEY ? 'enabled' : 'not configured'}`)
})

import { runAnalysis } from '../lib/analyze.js'

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') return res.status(200).end()
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  try {
    const results = await runAnalysis(req.body)
    return res.status(200).json(results)
  } catch (error) {
    return res.status(400).json({ error: error.message })
  }
}

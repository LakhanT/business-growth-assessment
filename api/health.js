import { getHealthInfo } from '../lib/analyze.js'

export default function handler(_req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  return res.status(200).json(getHealthInfo())
}

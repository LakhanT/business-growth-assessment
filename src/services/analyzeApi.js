import { analyzeBusiness } from '../data/constants'

const API_BASE = import.meta.env.VITE_API_URL || ''

export async function analyzeWithGrok(formData) {
  try {
    const response = await fetch(`${API_BASE}/api/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`)
    }

    const results = await response.json()
    return results
  } catch (error) {
    console.warn('Groq API unavailable, using local fallback:', error.message)
    return { ...analyzeBusiness(formData), poweredBy: 'rules' }
  }
}

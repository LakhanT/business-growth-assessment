const GOAL_LABELS = {
  revenue: 'Increase Revenue',
  digital: 'Go Digital',
  export: 'Expand to New Markets',
  efficiency: 'Improve Operations',
  funding: 'Secure Funding',
  brand: 'Build Brand Presence',
}

const CHALLENGE_LABELS = {
  capital: 'Limited Capital',
  skilled: 'Skilled Workforce',
  technology: 'Technology Adoption',
  competition: 'Market Competition',
  compliance: 'Regulatory Compliance',
  supply: 'Supply Chain Issues',
}

const DIGITAL_LABELS = {
  basic: 'Basic — mostly offline',
  emerging: 'Emerging — some digital tools',
  moderate: 'Moderate — digital in key areas',
  advanced: 'Advanced — integrated digital setup',
}

const SYSTEM_PROMPT = `You are a friendly, practical business growth advisor for small and medium businesses in India.

Analyze the business profile and respond with ONLY valid JSON (no markdown, no code fences).

Rules:
- Be POSITIVE and encouraging only. Never mention weaknesses, risks, problems, or negative framing.
- Keep language simple, clear, and actionable.
- Do NOT use the term "MSME" anywhere.
- Key takeaways must be short — one crisp sentence each.
- Do not use emojis.

JSON schema:
{
  "healthScore": <number 55-92>,
  "grade": "<Excellent|Good|Promising>",
  "highlights": [<3-4 short positive observations about what is going well>],
  "keyTakeaways": [
    {
      "title": "<short label, max 6 words>",
      "point": "<one positive, actionable sentence — the key takeaway>"
    }
  ],
  "digitalMaturity": "<Basic|Emerging|Moderate|Advanced>",
  "growthPotential": "<High|Moderate|Growing>"
}

Provide exactly 4 key takeaways. Each takeaway should feel specific to this business, not generic.`

function buildUserPrompt(data) {
  const goals = (data.goals || []).map((g) => GOAL_LABELS[g] || g).join(', ') || 'Not specified'
  const challenges = (data.challenges || []).map((c) => CHALLENGE_LABELS[c] || c).join(', ') || 'Not specified'
  const digital = DIGITAL_LABELS[data.digitalReadiness] || data.digitalReadiness || 'Not specified'

  return `Business profile:

Company: ${data.companyName}
Industry: ${data.industry}
Goals: ${goals}
Current challenges: ${challenges}
Digital readiness: ${digital}
Description: ${data.description}

Return the JSON assessment. Remember: positive tone only, 4 key takeaways, no MSME term, no emojis.`
}

function extractJson(text) {
  const trimmed = text.trim()
  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/)
  const candidate = fenceMatch ? fenceMatch[1].trim() : trimmed
  const start = candidate.indexOf('{')
  const end = candidate.lastIndexOf('}')
  if (start === -1 || end === -1) throw new Error('No JSON object in response')
  return JSON.parse(candidate.slice(start, end + 1))
}

function validateResults(raw) {
  const healthScore = Math.max(55, Math.min(92, Math.round(Number(raw.healthScore) || 72)))
  const grades = ['Excellent', 'Good', 'Promising']
  const grade = grades.includes(raw.grade)
    ? raw.grade
    : healthScore >= 80 ? 'Excellent' : healthScore >= 68 ? 'Good' : 'Promising'

  const highlights = Array.isArray(raw.highlights)
    ? raw.highlights.filter(Boolean).slice(0, 4)
    : Array.isArray(raw.strengths)
      ? raw.strengths.filter(Boolean).slice(0, 4)
      : []

  const rawTakeaways = raw.keyTakeaways || raw.recommendations || []
  const keyTakeaways = Array.isArray(rawTakeaways)
    ? rawTakeaways.slice(0, 4).map((r) => ({
        title: r.title || 'Growth step',
        point: r.point || r.desc || r.description || '',
      }))
    : []

  const maturityLevels = ['Basic', 'Emerging', 'Moderate', 'Advanced']
  const digitalMaturity = maturityLevels.includes(raw.digitalMaturity) ? raw.digitalMaturity : 'Emerging'

  const growthLevels = ['High', 'Moderate', 'Growing']
  const growthPotential = growthLevels.includes(raw.growthPotential) ? raw.growthPotential : 'Moderate'

  if (highlights.length < 2 || keyTakeaways.length < 3) {
    throw new Error('Incomplete AI response')
  }

  return { healthScore, grade, highlights, keyTakeaways, digitalMaturity, growthPotential }
}

export function analyzeBusinessFallback(data) {
  const digitalLabels = {
    basic: 'Basic',
    emerging: 'Emerging',
    moderate: 'Moderate',
    advanced: 'Advanced',
  }

  const digitalScore = { basic: 25, emerging: 50, moderate: 75, advanced: 95 }[data.digitalReadiness] ?? 50
  const goalBonus = Math.min(data.goals.length * 4, 16)
  const descBonus = data.description.length > 50 ? 6 : 2

  let healthScore = Math.round(55 + digitalScore * 0.25 + goalBonus + descBonus)
  healthScore = Math.max(55, Math.min(92, healthScore))

  const highlights = []
  if (digitalScore >= 50) highlights.push('Growing comfort with digital tools')
  if (data.goals.includes('revenue')) highlights.push('Clear focus on growing revenue')
  if (data.goals.includes('digital')) highlights.push('Openness to modernising operations')
  if (data.goals.includes('export')) highlights.push('Ambition to reach new markets')
  if (highlights.length < 3) highlights.push('Strong entrepreneurial drive and adaptability')

  const keyTakeaways = [
    {
      title: 'Start with one clear step',
      point: 'Choose a single improvement area this month and track progress weekly.',
    },
    {
      title: 'Reach more customers',
      point: 'Make it easy for people to find and contact your business online.',
    },
    {
      title: 'Review what is working',
      point: 'Keep doing what brings results and build on your existing strengths.',
    },
    {
      title: 'Plan the next quarter',
      point: 'Set one revenue or efficiency goal and break it into small milestones.',
    },
  ]

  return {
    healthScore,
    grade: healthScore >= 80 ? 'Excellent' : healthScore >= 68 ? 'Good' : 'Promising',
    highlights: highlights.slice(0, 4),
    keyTakeaways,
    digitalMaturity: digitalLabels[data.digitalReadiness] ?? 'Emerging',
    growthPotential: healthScore >= 75 ? 'High' : healthScore >= 62 ? 'Moderate' : 'Growing',
  }
}

async function analyzeWithGroq(data) {
  const GROQ_API_KEY = process.env.GROQ_API_KEY
  const GROQ_MODEL = process.env.GROQ_MODEL || 'openai/gpt-oss-120b'

  if (!GROQ_API_KEY) throw new Error('GROQ_API_KEY not configured')

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: buildUserPrompt(data) },
      ],
      temperature: 0.5,
      max_tokens: 1200,
    }),
  })

  if (!response.ok) {
    const errText = await response.text()
    throw new Error(`Groq API error ${response.status}: ${errText}`)
  }

  const completion = await response.json()
  const content = completion.choices?.[0]?.message?.content
  if (!content) throw new Error('Empty Groq response')

  const parsed = extractJson(content)
  return { ...validateResults(parsed), poweredBy: 'Groq' }
}

export async function runAnalysis(data) {
  if (!data?.companyName || !data?.industry) {
    throw new Error('Missing required business data')
  }

  try {
    return await analyzeWithGroq(data)
  } catch (error) {
    return { ...analyzeBusinessFallback(data), poweredBy: 'rules', aiError: error.message }
  }
}

export function getHealthInfo() {
  return {
    status: 'ok',
    groqConfigured: Boolean(process.env.GROQ_API_KEY),
    model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
  }
}

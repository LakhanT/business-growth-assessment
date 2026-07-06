export const INDUSTRIES = [
  'Manufacturing',
  'Retail & E-Commerce',
  'Food & Beverage',
  'Textiles & Apparel',
  'Healthcare & Pharma',
  'IT & Software Services',
  'Agriculture & Agri-Tech',
  'Construction & Real Estate',
  'Education & Training',
  'Logistics & Transport',
  'Hospitality & Tourism',
  'Other',
]

export const BUSINESS_GOALS = [
  { id: 'revenue', label: 'Increase Revenue' },
  { id: 'digital', label: 'Go Digital' },
  { id: 'export', label: 'Expand to New Markets' },
  { id: 'efficiency', label: 'Improve Operations' },
  { id: 'funding', label: 'Secure Funding' },
  { id: 'brand', label: 'Build Brand Presence' },
]

export const CHALLENGES = [
  { id: 'capital', label: 'Limited Capital' },
  { id: 'skilled', label: 'Skilled Workforce' },
  { id: 'technology', label: 'Technology Adoption' },
  { id: 'competition', label: 'Market Competition' },
  { id: 'compliance', label: 'Regulatory Compliance' },
  { id: 'supply', label: 'Supply Chain Issues' },
]

export const DIGITAL_READINESS = [
  { id: 'basic', label: 'Basic', desc: 'Mostly offline operations' },
  { id: 'emerging', label: 'Emerging', desc: 'Some digital tools in use' },
  { id: 'moderate', label: 'Moderate', desc: 'Digital across key functions' },
  { id: 'advanced', label: 'Advanced', desc: 'Fully integrated digital stack' },
]

export const PROCESSING_STEPS = [
  'Reviewing your business profile',
  'Checking digital readiness',
  'Identifying growth opportunities',
  'Building your summary',
]

export function analyzeBusiness(data) {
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
  if (data.goals.includes('efficiency')) highlights.push('Mindset geared toward smoother operations')
  if (data.goals.includes('brand')) highlights.push('Awareness of the value of brand building')
  if (highlights.length < 3) highlights.push('Strong entrepreneurial drive and adaptability')
  if (highlights.length < 4) highlights.push('Solid foundation to build on with the right next steps')

  const keyTakeaways = []

  if (data.goals.includes('digital') || digitalScore < 60) {
    keyTakeaways.push({
      title: 'Start with one digital upgrade',
      point: 'Pick a single area — billing, inventory, or customer follow-ups — and digitise it first for quick wins.',
    })
  }
  if (data.goals.includes('revenue')) {
    keyTakeaways.push({
      title: 'Expand how customers find you',
      point: 'List products online and make ordering easy via WhatsApp or a simple storefront.',
    })
  }
  if (data.challenges.includes('capital') || data.goals.includes('funding')) {
    keyTakeaways.push({
      title: 'Explore available finance options',
      point: 'Look into collateral-free business loans and local subsidy programmes that match your sector.',
    })
  }
  if (data.goals.includes('export')) {
    keyTakeaways.push({
      title: 'Prepare for new markets step by step',
      point: 'Register for export basics and research one target region before expanding further.',
    })
  }

  keyTakeaways.push({
    title: 'Review progress every month',
    point: 'Set one measurable goal per month and track sales, costs, and customer feedback regularly.',
  })

  return {
    healthScore,
    grade: healthScore >= 80 ? 'Excellent' : healthScore >= 68 ? 'Good' : 'Promising',
    highlights: highlights.slice(0, 4),
    keyTakeaways: keyTakeaways.slice(0, 4),
    digitalMaturity: digitalLabels[data.digitalReadiness] ?? 'Emerging',
    growthPotential: healthScore >= 75 ? 'High' : healthScore >= 62 ? 'Moderate' : 'Growing',
  }
}

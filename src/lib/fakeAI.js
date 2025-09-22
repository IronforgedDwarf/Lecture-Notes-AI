export function seedTranscript() {
  return "Professor introduces today's topic: learning from data while maintaining attention on core concepts."
}

export function fakeAIChunker(existing) {
  const topics = [
    'Definition & intuition',
    'Why focus on listening',
    'Tradeoff: typing vs. attention',
    'Key terms: tokens, gradient, loss',
    'Case study: note quality vs. recall',
    'Workflow: record → draft → highlight → refine'
  ]
  const t = topics[Math.floor(Math.random() * topics.length)]
  const text = `• ${t} — AI drafts while student listens.\n• Highlights capture emphasis without breaking focus.\n• Edits happen after class for depth.`
  return [{ id: crypto.randomUUID(), meta: 'AI Draft • live', text, flagged: false }, ...existing]
}
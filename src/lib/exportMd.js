// src/lib/exportMd.js
export function exportMarkdown({ chunks, comments, onlySelected = false }) {
  const lines = []
  lines.push('# LectureNotes AI – Draft Notes\n')

  const list = Array.isArray(chunks) ? chunks.slice().reverse() : []
  const filtered = onlySelected ? list.filter(c => c.flagged) : list

  if (filtered.length === 0) {
    lines.push('## AI Notes\n_No AI notes yet._\n')
  } else {
    lines.push('## AI Notes\n')
    filtered.forEach(c => {
      const meta = c.meta ? `**${c.meta}**` : '**AI Note**'
      const sel = c.flagged ? ' ✅' : ''
      lines.push(`${meta}${sel}\n\n${c.text}\n`)
    })
  }

  lines.push('\n## Comments\n')
  const comm = Array.isArray(comments) ? comments.slice().reverse() : []
  if (comm.length === 0) {
    lines.push('_No comments yet._\n')
  } else {
    comm.forEach(c => {
      const when = new Date(c.ts).toLocaleString()
      lines.push(`- ${when}`)
      if (c.quote) lines.push(`  > ${c.quote}`)
      if (c.text) lines.push(`  ${c.text}`)
      lines.push('') // blank line between comments
    })
  }

  const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `LectureNotesAI-${new Date().toISOString().slice(0,10)}.md`
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

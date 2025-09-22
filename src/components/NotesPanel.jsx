import { useEffect, useRef } from 'react'
import { applyHighlight, removeHighlight } from '../lib/highlight.js'

export default function NotesPanel({ chunks, setChunks, onQuoteChange, onToggleChunk }) {
  const ref = useRef(null)

  useEffect(() => {
  const handler = (e) => {
    const k = e.key.toLowerCase()
    if (k === 'h' && !e.shiftKey) { e.preventDefault(); applyHighlight() }
    if (k === 'h' && e.shiftKey) { e.preventDefault(); removeHighlight() } // Shift+H to unhighlight
    if (k === 'c') {
      const sel = window.getSelection?.();
      const quote = sel && sel.toString() ? sel.toString() : ''
      onQuoteChange(quote)
      alert('Selection captured for comment panel.')
    }
  }
  window.addEventListener('keydown', handler)
  return () => window.removeEventListener('keydown', handler)
}, [onQuoteChange])

  return (
    <div ref={ref} className="notes__canvas" contentEditable suppressContentEditableWarning>
      {chunks.length === 0 ? (
        <p style={{ color:'var(--muted)'}}>
          AI will stream draft notes here. Use <span className="kbd">H</span> to highlight and <span className="kbd">C</span> to capture a quote.
        </p>
      ) : null}
      {chunks.map(c => (
        <section
          key={c.id}
          className={`ai-chunk ${c.flagged ? 'ai-chunk--selected' : ''}`}
        >
          <button
            className="chunk-toggle"
            aria-pressed={!!c.flagged}
            aria-label={c.flagged ? 'Unselect' : 'Select'}
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); onToggleChunk(c.id) }}
            title={c.flagged ? 'Unselect (✓)' : 'Select'}
          />
          <div className="meta" style={{ paddingLeft: 30 }}>
            {c.meta ?? 'AI Note'}
          </div>
          <div style={{ whiteSpace:'pre-wrap', paddingLeft: 30 }}>{c.text}</div>
        </section>
      ))}
    </div>
  )
}

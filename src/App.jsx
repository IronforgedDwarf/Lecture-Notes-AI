import { useEffect, useRef, useState } from 'react'
import LectureRecorder from './components/LectureRecorder.jsx'
import NotesPanel from './components/NotesPanel.jsx'
import CommentSidebar from './components/CommentSidebar.jsx'
import { seedTranscript, fakeAIChunker } from './lib/fakeAI.js'
import { applyHighlight, removeHighlight } from './lib/highlight.js'
import { exportMarkdown } from './lib/exportMd.js'



export default function App() {
  const [recording, setRecording] = useState(false)
  const [level, setLevel] = useState(0.1)
  const [transcript, setTranscript] = useState(seedTranscript())
  const [chunks, setChunks] = useState([])
  const [comments, setComments] = useState([])
  const [selectionQuote, setSelectionQuote] = useState('')
  const tickRef = useRef()
  const onToggleChunk = (id) => {
  setChunks(prev =>
    prev.map(c => (c.id === id ? { ...c, flagged: !c.flagged } : c))
  )
}

  useEffect(() => {
    if (!recording) return
    tickRef.current = setInterval(() => {
      setLevel(prev => Math.max(0.07, Math.min(1, prev + (Math.random() - 0.5) * 0.3)))
      setTranscript(t => t + ' ' + fakeLorem())
      setChunks(c => fakeAIChunker(c))
    }, 1200)
    return () => clearInterval(tickRef.current)
  }, [recording])

  const onAddComment = (text) => {
    if (!text.trim()) return
    setComments(prev => [{ id: crypto.randomUUID(), text, quote: selectionQuote, ts: Date.now() }, ...prev])
    setSelectionQuote('')
  }

  const onClear = () => {
    setTranscript('')
    setChunks([])
    setComments([])
  }

  return (
    <div className="app">
      <div className="app__topbar">
        <div className="brand">LectureNotes AI</div>
        <span className="badge">Prototype</span>
        <div className="topbar__right">
          <button className="btn" onClick={onClear}>New Session</button>
          <button className="btn" onClick={() => exportMarkdown({ chunks, comments })}>Export .md</button>
          <button className="btn" onClick={() => exportMarkdown({ chunks, comments, onlySelected: true })}>Export Selected</button>
          <a className="btn btn--primary" href="https://github.com/new" target="_blank" rel="noreferrer">Create GitHub Repo</a>
        </div>
      </div>

      <div className="leftbar">
        <div className="panel">
          <LectureRecorder recording={recording} setRecording={setRecording} level={level} />
        </div>
      </div>

      <div className="center">
        <div className="panel notes__toolbar">
          <Toolbar selectionQuote={selectionQuote} setSelectionQuote={setSelectionQuote} setChunks={setChunks} />
        </div>
        <div className="panel" style={{overflow:'hidden'}}>
          <NotesPanel
            chunks={chunks}
            setChunks={setChunks}
            onQuoteChange={setSelectionQuote}
            onToggleChunk={onToggleChunk}
          />
        </div>
      </div>

      <div className="rightbar">
        <div className="panel">
          <CommentSidebar
            selectionQuote={selectionQuote}
            onAddComment={onAddComment}
            comments={comments}
          />
        </div>
      </div>

      <div className="footer">
        <span className="kbd">iPad mode</span> Demo layout for video walkthrough.
      </div>
    </div>
  )
}

function Toolbar({ selectionQuote, setSelectionQuote, setChunks }) {
  return (
    <>
      <button className="btn btn--primary" onClick={() => setChunks(c => fakeAIOutline(c))}>AI → Outline</button>
      <button className="btn" onClick={() => setChunks(c => fakeAISummary(c))}>AI → Summarize</button>
      <button className="btn btn--accent" onClick={applyHighlight}>Highlight</button>
      <button className="btn" onClick={removeHighlight}>Remove Highlight</button>
      <button className="btn" onClick={() => {
        const sel = window.getSelection?.();
        setSelectionQuote(sel && sel.toString() ? sel.toString() : '')
        alert('Selection captured for comment panel.')
      }}>Capture Selection</button>
      <span className="badge" style={{marginLeft:8}}>{selectionQuote ? 'Selection saved' : 'No selection'}</span>
    </>
  )
}

function fakeLorem() {
  return 'The system differentiates key terms such as gradient descent, overfitting, and tokenization while referencing case studies.'
}

function fakeAIOutline(chunks) {
  return [
    { id: crypto.randomUUID(), meta: 'AI Outline • Week 5 – Supervised Learning', text: '1) Problem framing\n2) Data prep\n3) Model choice\n4) Training signals\n5) Evaluation & error analysis', flagged: false },
    ...chunks
  ]
}

function fakeAISummary(chunks) {
  return [
    { id: crypto.randomUUID(), meta: 'AI Summary • 2 min ago', text: 'Lecture emphasized focusing on listening while AI drafts comprehensive notes. Key topics: attention tradeoffs, real-time highlights, and iterative refinement after class.', flagged: false  },
    ...chunks
  ]
}
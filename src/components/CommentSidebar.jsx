import { useState } from 'react'

export default function CommentSidebar({ selectionQuote, onAddComment, comments }) {
  const [text, setText] = useState('')

  return (
    <div style={{display:'grid', gridTemplateRows:'auto 1fr', height:'100%'}}>
      <div style={{padding:12, borderBottom:'1px solid #1d2431'}}>
        <label style={{fontSize:12, color:'var(--muted)'}}>Quoted selection</label>
        <div className="card" style={{padding:10, marginTop:6, minHeight:48}}>
          {selectionQuote || <span style={{color:'var(--muted)'}}>None captured yet</span>}
        </div>
        <textarea
          className="card"
          style={{width:'100%', marginTop:8, minHeight:80, padding:10}}
          placeholder="Add a comment…"
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <div style={{display:'flex', gap:8, marginTop:8}}>
          <button className="btn btn--accent" onClick={() => { onAddComment(text); setText('') }}>Add</button>
          <button className="btn" onClick={() => setText('')}>Clear</button>
        </div>
      </div>
      <div className="comment-list">
        {comments.length === 0 ? (
          <div className="comment" style={{color:'var(--muted)'}}>No comments yet.</div>
        ) : comments.map(c => (
          <div key={c.id} className="comment">
            <small>{new Date(c.ts).toLocaleString()}</small>
            {c.quote ? (<blockquote style={{margin:'0 0 6px 0'}}>&ldquo;{c.quote}&rdquo;</blockquote>) : null}
            <div>{c.text}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function LectureRecorder({ recording, setRecording, level }) {
  return (
    <div className="recorder">
      <h3>Lecture Recorder</h3>
      <p style={{color:'var(--muted)'}}>Simulated for demo (no mic needed).</p>
      <div className="meter"><div style={{ width: `${10 + level*85}%` }} /></div>
      <div style={{ display:'flex', gap:8 }}>
        <button className={`btn ${recording ? 'btn--danger' : 'btn--primary'}`} aria-pressed={recording}
                onClick={() => setRecording(r => !r)}>
          {recording ? 'Stop Recording' : 'Start Recording'}
        </button>
      </div>
    </div>
  )
}
// AI Exam Coach — Share Progress / Parent & Teacher View (#11)
function ShareProgress({ onBack }) {
  const [copied, setCopied] = React.useState(false);
  const courses = window.COURSES;
  const weekSessions = (window.WEEK||[]).reduce((a,d)=>a+d.completed,0);

  const copy = () => {
    try { navigator.clipboard.writeText(window.location.href); } catch {}
    setCopied(true); setTimeout(()=>setCopied(false),2200);
  };

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'var(--space-5)', fontFamily:'var(--font-sans)' }}>
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <button onClick={onBack} style={{ border:'none', background:'transparent', cursor:'pointer', color:'var(--text-muted)', fontSize:'var(--text-sm)', padding:0 }}>← Back</button>
        <div>
          <h1 style={{ margin:0, fontSize:'var(--text-xl)', fontWeight:700, color:'var(--text-strong)' }}>Share Progress</h1>
          <p style={{ margin:0, fontSize:11, color:'var(--text-muted)' }}>For parents and teachers · always optional</p>
        </div>
      </div>

      {/* Shareable card preview */}
      <div style={{ background:'linear-gradient(135deg,#4f46e5,#7c3aed)', borderRadius:'var(--radius-2xl)', padding:24, color:'#fff' }}>
        <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:20 }}>
          <div style={{ width:36, height:36, borderRadius:'50%', background:'rgba(255,255,255,0.2)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18 }}>🤖</div>
          <div>
            <p style={{ margin:'0 0 1px', fontWeight:700, fontSize:'var(--text-base)' }}>Alex Johnson</p>
            <p style={{ margin:0, fontSize:11, opacity:0.7 }}>AI Exam Coach · Progress report · June 25, 2026</p>
          </div>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10, marginBottom:20 }}>
          {[['🔥 12','Day streak'],[weekSessions+' ✓','Sessions/week'],['61%','Exam readiness']].map(([v,l])=>(
            <div key={l} style={{ background:'rgba(255,255,255,0.15)', borderRadius:12, padding:'12px', textAlign:'center' }}>
              <p style={{ margin:'0 0 3px', fontWeight:800, fontSize:'var(--text-lg)' }}>{v}</p>
              <p style={{ margin:0, fontSize:10, opacity:0.75 }}>{l}</p>
            </div>
          ))}
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
          {courses.map(c=>(
            <div key={c.id} style={{ display:'flex', alignItems:'center', gap:10 }}>
              <span style={{ width:7, height:7, borderRadius:'50%', background:'rgba(255,255,255,0.7)', flexShrink:0 }} />
              <span style={{ flex:1, fontSize:'var(--text-sm)', opacity:0.9 }}>{c.subject}</span>
              <span style={{ fontFamily:'var(--font-mono)', fontSize:'var(--text-xs)', opacity:0.65 }}>{c.predictedGrade} →</span>
              <span style={{ fontFamily:'var(--font-mono)', fontSize:'var(--text-sm)', fontWeight:700 }}>{c.targetGrade}</span>
              <div style={{ width:56, height:4, background:'rgba(255,255,255,0.2)', borderRadius:999, overflow:'hidden' }}>
                <div style={{ height:'100%', width:c.gradeProbability+'%', background:'#fff', borderRadius:999 }} />
              </div>
              <span style={{ fontSize:11, opacity:0.75, minWidth:32, textAlign:'right' }}>{c.gradeProbability}%</span>
            </div>
          ))}
        </div>
      </div>

      <p style={{ margin:0, fontSize:'var(--text-xs)', color:'var(--text-muted)', lineHeight:1.6 }}>
        Sharing is always optional. The link shows only this summary card — no session notes, uploaded materials, or private data are included.
      </p>

      <div style={{ display:'flex', gap:10 }}>
        <button onClick={copy} style={{ flex:1, background:copied?'#10b981':'var(--indigo-600)', color:'#fff', border:'none', borderRadius:'var(--radius-xl)', padding:'12px', fontWeight:700, fontSize:'var(--text-sm)', cursor:'pointer', fontFamily:'var(--font-sans)', transition:'background 0.15s' }}>
          {copied ? '✓ Link copied!' : '🔗 Copy shareable link'}
        </button>
        <button style={{ flex:1, background:'var(--surface-card)', color:'var(--text-body)', border:'1px solid var(--border-default)', borderRadius:'var(--radius-xl)', padding:'12px', fontWeight:600, fontSize:'var(--text-sm)', cursor:'pointer', fontFamily:'var(--font-sans)' }}>
          📄 Export as PDF
        </button>
      </div>
    </div>
  );
}
window.ShareProgress = ShareProgress;

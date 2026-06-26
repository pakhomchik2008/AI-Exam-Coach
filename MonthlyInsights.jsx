// AI Exam Coach — Personal Learning Insights / Monthly Report (#14)
function MonthlyInsights({ onBack }) {
  const [summary, setSummary] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  const stats = { hours:42, sessions:56, topicsMastered:18, cards:340, confidenceChange:16, streak:12 };
  const subjects = [
    { name:'Biology',   color:'#6366f1', from:'B', to:'A',  pFrom:54, pTo:62 },
    { name:'Chemistry', color:'#f43f5e', from:'D', to:'C',  pFrom:24, pTo:31 },
    { name:'History',   color:'#14b8a6', from:'A', to:'A*', pFrom:76, pTo:78 },
  ];

  const getAiSummary = async () => {
    setLoading(true);
    try {
      const p = `Write a 3-sentence personalised monthly study summary for a student: studied 42h, reviewed 340 flashcards, mastered 18 topics, Biology 54%→62%, Chemistry 24%→31%, History 76%→78% grade probability, 12-day study streak. Be specific, encouraging and give one clear focus for next month.`;
      setSummary(await window.claude.complete(p));
    } catch { setSummary('Unable to generate summary — please try again.'); }
    setLoading(false);
  };

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'var(--space-5)', fontFamily:'var(--font-sans)' }}>
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <button onClick={onBack} style={{ border:'none', background:'transparent', cursor:'pointer', color:'var(--text-muted)', fontSize:'var(--text-sm)', padding:0 }}>← Back</button>
        <div>
          <h1 style={{ margin:0, fontSize:'var(--text-xl)', fontWeight:700, color:'var(--text-strong)' }}>June Report</h1>
          <p style={{ margin:0, fontSize:11, color:'var(--text-muted)' }}>Personal learning insights · June 2026</p>
        </div>
      </div>

      {/* Stats grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10 }}>
        {[['⏱️', stats.hours+'h','Study time'],['📚', stats.topicsMastered,'Topics mastered'],['🃏', stats.cards,'Cards reviewed'],['📈','+'+stats.confidenceChange+'%','Confidence gain'],['✓',stats.sessions,'Sessions done'],['🔥',stats.streak,'Best streak']].map(([icon,val,label])=>(
          <div key={label} style={{ background:'var(--surface-card)', border:'1px solid var(--border-subtle)', borderRadius:'var(--radius-xl)', padding:14, textAlign:'center' }}>
            <div style={{ fontSize:20, marginBottom:4 }}>{icon}</div>
            <p style={{ margin:'0 0 2px', fontWeight:800, fontSize:'var(--text-xl)', color:'var(--text-strong)' }}>{val}</p>
            <p style={{ margin:0, fontSize:10, color:'var(--text-muted)' }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Grade trajectory */}
      <div style={{ background:'var(--surface-card)', border:'1px solid var(--border-subtle)', borderRadius:'var(--radius-2xl)', padding:20 }}>
        <h3 style={{ margin:'0 0 14px', fontSize:'var(--text-base)', fontWeight:700, color:'var(--text-strong)' }}>Grade Trajectory</h3>
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          {subjects.map(s=>(
            <div key={s.name}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:6 }}>
                <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <span style={{ width:8, height:8, borderRadius:'50%', background:s.color, flexShrink:0 }} />
                  <span style={{ fontSize:'var(--text-sm)', fontWeight:600, color:'var(--text-strong)' }}>{s.name}</span>
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:6, fontFamily:'var(--font-mono)', fontSize:'var(--text-sm)' }}>
                  <span style={{ color:'var(--text-muted)' }}>{s.from}</span>
                  <span style={{ color:'var(--text-faint)' }}>→</span>
                  <span style={{ color:'#10b981', fontWeight:700 }}>{s.to}</span>
                  <span style={{ fontSize:10, color:'#10b981', background:'#f0fdf4', borderRadius:999, padding:'1px 6px' }}>+{s.pTo-s.pFrom}%</span>
                </div>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:4 }}>
                <div>
                  <div style={{ height:6, background:'var(--surface-muted)', borderRadius:999, overflow:'hidden' }}><div style={{ height:'100%', width:s.pFrom+'%', background:'var(--slate-300)', borderRadius:999 }} /></div>
                  <p style={{ margin:'2px 0 0', fontSize:9, color:'var(--text-faint)' }}>June start: {s.pFrom}%</p>
                </div>
                <div>
                  <div style={{ height:6, background:'var(--surface-muted)', borderRadius:999, overflow:'hidden' }}><div style={{ height:'100%', width:s.pTo+'%', background:s.color, borderRadius:999 }} /></div>
                  <p style={{ margin:'2px 0 0', fontSize:9, color:'var(--text-faint)', textAlign:'right' }}>June end: {s.pTo}%</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Summary */}
      <div style={{ background:'var(--surface-card)', border:'1px solid var(--border-default)', borderRadius:'var(--radius-2xl)', padding:20 }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: summary?12:0 }}>
          <div>
            <p style={{ margin:'0 0 2px', fontWeight:700, color:'var(--text-strong)', fontSize:'var(--text-sm)' }}>🤖 AI Monthly Summary</p>
            <p style={{ margin:0, fontSize:11, color:'var(--text-muted)' }}>Personalised insight on your June progress</p>
          </div>
          {!summary && <button onClick={getAiSummary} disabled={loading} style={{ background:'var(--indigo-600)', color:'#fff', border:'none', borderRadius:'var(--radius-lg)', padding:'8px 16px', fontSize:'var(--text-xs)', fontWeight:600, cursor:'pointer', fontFamily:'var(--font-sans)', whiteSpace:'nowrap' }}>{loading?'Generating…':'Generate'}</button>}
        </div>
        {loading && <p style={{ margin:'12px 0 0', fontSize:'var(--text-sm)', color:'var(--text-muted)' }}>🤖 Writing your summary…</p>}
        {summary && <p style={{ margin:0, fontSize:'var(--text-sm)', color:'var(--text-body)', lineHeight:1.7 }}>{summary}</p>}
      </div>

      <button onClick={onBack} style={{ background:'var(--indigo-600)', color:'#fff', border:'none', borderRadius:'var(--radius-xl)', padding:14, fontWeight:700, fontSize:'var(--text-base)', cursor:'pointer', fontFamily:'var(--font-sans)' }}>Back to Study Hub</button>
    </div>
  );
}
window.MonthlyInsights = MonthlyInsights;

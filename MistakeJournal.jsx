// AI Exam Coach — Mistake Journal with Pattern Analysis
function MistakeJournal({ mistakes, onBack }) {
  const [analysis, setAnalysis] = React.useState(null);
  const [loading, setLoading]   = React.useState(false);

  // Group by topic
  const groups = mistakes.reduce((acc, m) => {
    if (!acc[m.topic]) acc[m.topic] = { topic:m.topic, subject:m.subject, items:[] };
    acc[m.topic].items.push(m);
    return acc;
  }, {});

  const analyse = async () => {
    setLoading(true);
    try {
      const summary = mistakes.map(m => `Q: ${m.question} | Wrong: ${m.studentAnswer} | Correct: ${m.correctAnswer}`).join('\n');
      const r = await window.claude.complete(`Identify 2-3 error patterns from these A-level student mistakes. Reply ONLY with JSON array: [{"pattern":"pattern name","detail":"one sentence","advice":"one actionable tip"}].\n\n${summary}`);
      const clean = r.replace(/```json\n?/g,'').replace(/```\n?/g,'').trim();
      setAnalysis(JSON.parse(clean));
    } catch { setAnalysis([{ pattern:'Pattern analysis unavailable', detail:'Please try again.', advice:'' }]); }
    setLoading(false);
  };

  const subjectColor = { Biology:'var(--indigo-600)', Chemistry:'var(--subject-rose)', History:'var(--subject-teal)' };

  return React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:'var(--space-5)',fontFamily:'var(--font-sans)'}},
    React.createElement('div',{style:{display:'flex',alignItems:'center',gap:12}},
      React.createElement('button',{onClick:onBack,style:{border:'none',background:'transparent',cursor:'pointer',color:'var(--text-muted)',fontSize:'var(--text-sm)',padding:0}},'← Back'),
      React.createElement('div',null,
        React.createElement('h1',{style:{margin:0,fontSize:'var(--text-xl)',fontWeight:700,color:'var(--text-strong)'}},'Mistake Journal'),
        React.createElement('p',{style:{margin:0,fontSize:11,color:'var(--text-muted)'}},mistakes.length+' mistakes recorded · '+mistakes.filter(m=>m.count>1).length+' recurring')
      )
    ),
    // AI Pattern analysis
    React.createElement('div',{style:{background:'var(--surface-card)',border:'1px solid var(--border-default)',borderRadius:'var(--radius-2xl)',padding:20}},
      React.createElement('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:analysis?14:0}},
        React.createElement('div',null,
          React.createElement('p',{style:{margin:'0 0 2px',fontWeight:700,color:'var(--text-strong)',fontSize:'var(--text-sm)'}},'🤖 AI Pattern Analysis'),
          React.createElement('p',{style:{margin:0,fontSize:11,color:'var(--text-muted)'}},'Identify recurring error patterns in your mistakes')
        ),
        !analysis && React.createElement('button',{onClick:analyse,disabled:loading,style:{background:'var(--indigo-600)',color:'#fff',border:'none',borderRadius:'var(--radius-lg)',padding:'8px 16px',fontWeight:600,fontSize:'var(--text-xs)',cursor:'pointer',fontFamily:'var(--font-sans)',whiteSpace:'nowrap'}},loading?'Analysing…':'Analyse now')
      ),
      loading && React.createElement('p',{style:{margin:'12px 0 0',fontSize:'var(--text-sm)',color:'var(--text-muted)'}},'🤖 Identifying patterns…'),
      analysis && React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:10}},
        ...analysis.map((p,i)=>React.createElement('div',{key:i,style:{background:'var(--indigo-50)',border:'1px solid var(--indigo-100)',borderRadius:'var(--radius-xl)',padding:'12px 14px'}},
          React.createElement('p',{style:{margin:'0 0 3px',fontWeight:700,color:'var(--indigo-700)',fontSize:'var(--text-sm)'}},'Pattern '+(i+1)+': '+p.pattern),
          React.createElement('p',{style:{margin:'0 0 4px',fontSize:'var(--text-xs)',color:'var(--indigo-600)',lineHeight:1.5}},p.detail),
          p.advice && React.createElement('p',{style:{margin:0,fontSize:'var(--text-xs)',color:'var(--indigo-500)',fontStyle:'italic'}},'💡 '+p.advice)
        ))
      )
    ),
    // Mistakes grouped by topic
    ...Object.values(groups).map(g=>
      React.createElement('div',{key:g.topic},
        React.createElement('div',{style:{display:'flex',alignItems:'center',gap:8,marginBottom:10}},
          React.createElement('span',{style:{width:8,height:8,borderRadius:'50%',background:subjectColor[g.subject]||'var(--indigo-600)',flexShrink:0}}),
          React.createElement('h3',{style:{margin:0,fontSize:'var(--text-sm)',fontWeight:700,color:'var(--text-strong)'}},''+g.topic),
          React.createElement('span',{style:{fontSize:11,color:'var(--text-faint)'}},g.items.length+' mistake'+(g.items.length>1?'s':''))
        ),
        React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:8}},
          ...g.items.map((m,i)=>React.createElement('div',{key:i,style:{background:'var(--surface-card)',border:'1px solid var(--border-subtle)',borderLeft:'3px solid '+(m.count>1?'#ef4444':'var(--border-default)'),borderRadius:'var(--radius-xl)',padding:'12px 14px'}},
            React.createElement('div',{style:{display:'flex',alignItems:'flex-start',justifyContent:'space-between',gap:8,marginBottom:6}},
              React.createElement('p',{style:{margin:0,fontWeight:600,color:'var(--text-strong)',fontSize:'var(--text-sm)',lineHeight:1.4}},m.question),
              m.count>1 && React.createElement('span',{style:{background:'#fef2f2',color:'#ef4444',borderRadius:999,padding:'2px 7px',fontSize:10,fontWeight:700,whiteSpace:'nowrap'}},m.count+'×')
            ),
            React.createElement('p',{style:{margin:'0 0 2px',fontSize:'var(--text-xs)',color:'#ef4444'}},'Your answer: '+m.studentAnswer),
            React.createElement('p',{style:{margin:'0 0 4px',fontSize:'var(--text-xs)',color:'#10b981'}},'Correct: '+m.correctAnswer),
            React.createElement('p',{style:{margin:0,fontSize:10,color:'var(--text-faint)'}},m.date)
          ))
        )
      )
    )
  );
}
window.MistakeJournal = MistakeJournal;

// AI Exam Coach — Mock Exam with AI Marking
function MockExam({ onBack }) {
  const DURATION = 600; // 10 min demo (real: 90 min)
  const Qs = [
    { id:'mq1', type:'mcq', q:'Where does glycolysis occur?', opts:['Mitochondrial matrix','Cytoplasm','Thylakoid membrane','Nucleus'], correct:1, marks:1, topic:'Cellular Respiration' },
    { id:'mq2', type:'short', q:'Describe two differences between aerobic and anaerobic respiration.', model:'Aerobic uses oxygen; anaerobic does not. Aerobic produces ~38 ATP; anaerobic only 2 ATP. Aerobic end-products are CO₂ and water; anaerobic produces lactic acid (or ethanol in plants).', marks:4, topic:'Cellular Respiration' },
    { id:'mq3', type:'mcq', q:'Which is the final electron acceptor in oxidative phosphorylation?', opts:['NAD⁺','FADH₂','Oxygen','ADP'], correct:2, marks:1, topic:'Respiration' },
    { id:'mq4', type:'short', q:'Explain how increasing temperature affects enzyme activity. Reference activation energy and denaturation.', model:'Rising temperature increases kinetic energy, boosting collision frequency and reducing effective activation energy — reaction rate rises. Above the optimum, bonds in the active site break (denaturation), permanently altering its shape so substrate can no longer bind.', marks:4, topic:'Enzymes' },
  ];

  const [phase,  setPhase]  = React.useState('intro');
  const [ans,    setAns]    = React.useState({});
  const [time,   setTime]   = React.useState(DURATION);
  const [mkPct,  setMkPct]  = React.useState(0);
  const [results,setResults]= React.useState(null);

  React.useEffect(() => {
    if (phase !== 'exam') return;
    if (time <= 0) { doSubmit(); return; }
    const t = setInterval(() => setTime(s=>s-1), 1000);
    return () => clearInterval(t);
  }, [phase, time]);

  const fmt = s => `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;

  const doSubmit = async () => {
    setPhase('marking');
    const out = []; let tot = 0, max = 0;
    for (let i = 0; i < Qs.length; i++) {
      const q = Qs[i]; max += q.marks;
      setMkPct(Math.round((i/Qs.length)*100));
      if (q.type === 'mcq') {
        const ok = ans[q.id] === q.correct;
        const sc = ok ? q.marks : 0; tot += sc;
        out.push({ ...q, studentAns: ans[q.id]!==undefined ? q.opts[ans[q.id]] : 'No answer', score:sc, feedback: ok ? 'Correct.' : 'Incorrect. Correct: '+q.opts[q.correct]+'.' });
      } else {
        const sa = ans[q.id]||'';
        if (!sa.trim()) { out.push({ ...q, studentAns:sa, score:0, feedback:'No answer provided.' }); continue; }
        try {
          const prompt = `You are an AQA A-level examiner. Mark strictly (max ${q.marks} marks).\nQ: "${q.q}"\nModel answer: "${q.model}"\nStudent: "${sa}"\nReply ONLY with JSON (no markdown): {"score":0-${q.marks},"feedback":"one marking comment"}`;
          const res = await window.claude.complete(prompt);
          const clean = res.replace(/```json\n?/g,'').replace(/```\n?/g,'').trim();
          const parsed = JSON.parse(clean);
          const sc = Math.min(q.marks, Math.max(0, Number(parsed.score)||0));
          tot += sc;
          out.push({ ...q, studentAns:sa, score:sc, feedback:parsed.feedback });
        } catch { out.push({ ...q, studentAns:sa, score:0, feedback:'Marking error — review manually.' }); }
      }
    }
    setMkPct(100);
    await new Promise(r=>setTimeout(r,400));
    const pct = tot/max;
    const grade = pct>=0.8?'A':pct>=0.7?'B':pct>=0.6?'C':pct>=0.5?'D':'E';
    setResults({ qs:out, tot, max, grade });
    setPhase('results');
  };

  if (phase==='intro') return React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:'var(--space-5)',fontFamily:'var(--font-sans)'}},
    React.createElement('button',{onClick:onBack,style:{border:'none',background:'transparent',cursor:'pointer',color:'var(--text-muted)',fontSize:'var(--text-sm)',textAlign:'left',padding:0}},'← Back'),
    React.createElement('div',{style:{background:'var(--surface-card)',border:'1px solid var(--border-default)',borderRadius:'var(--radius-2xl)',padding:28}},
      React.createElement('p',{style:{margin:'0 0 12px',fontSize:36,textAlign:'center'}},'📝'),
      React.createElement('h2',{style:{margin:'0 0 4px',fontSize:'var(--text-xl)',fontWeight:700,color:'var(--text-strong)',textAlign:'center'}},'Biology Mock Paper'),
      React.createElement('p',{style:{margin:'0 0 24px',fontSize:'var(--text-sm)',color:'var(--text-muted)',textAlign:'center'}},'Personalised · AQA A-Level style · AI marked'),
      React.createElement('div',{style:{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:12,marginBottom:20}},
        ...[['Questions',Qs.length],['Total marks',Qs.reduce((a,q)=>a+q.marks,0)],['Time','10 min']].map(([l,v])=>
          React.createElement('div',{key:l,style:{textAlign:'center',padding:14,background:'var(--surface-muted)',borderRadius:'var(--radius-xl)'}},
            React.createElement('p',{style:{margin:'0 0 4px',fontWeight:700,color:'var(--text-strong)',fontSize:'var(--text-lg)'}},''+v),
            React.createElement('p',{style:{margin:0,fontSize:11,color:'var(--text-muted)'}},l)
          )
        )
      ),
      React.createElement('div',{style:{background:'var(--indigo-50)',borderRadius:'var(--radius-xl)',padding:'12px 16px',marginBottom:20,fontSize:'var(--text-sm)',color:'var(--indigo-700)'}},'ℹ️ Focused on your weak topics: ',React.createElement('strong',null,'Cellular Respiration'),' & ',React.createElement('strong',null,'Enzymes')),
      React.createElement('button',{onClick:()=>setPhase('exam'),style:{width:'100%',background:'var(--indigo-600)',color:'#fff',border:'none',borderRadius:'var(--radius-xl)',padding:14,fontWeight:700,fontSize:'var(--text-base)',cursor:'pointer',fontFamily:'var(--font-sans)'}},'Start Exam →')
    )
  );

  if (phase==='exam') return React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:'var(--space-4)',fontFamily:'var(--font-sans)'}},
    React.createElement('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'10px 16px',background:'var(--surface-card)',border:'1px solid var(--border-default)',borderRadius:'var(--radius-xl)',position:'sticky',top:0,zIndex:10}},
      React.createElement('span',{style:{fontSize:'var(--text-sm)',fontWeight:600,color:'var(--text-strong)'}},'Biology Mock'),
      React.createElement('span',{style:{fontFamily:'var(--font-mono)',fontWeight:700,color:time<120?'#ef4444':'var(--text-strong)',fontSize:'var(--text-lg)'}},fmt(time))
    ),
    React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:16}},
      ...Qs.map((q,i)=>React.createElement('div',{key:q.id,style:{background:'var(--surface-card)',border:'1px solid var(--border-default)',borderRadius:'var(--radius-2xl)',padding:20}},
        React.createElement('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:12}},
          React.createElement('span',{style:{fontSize:11,fontWeight:600,color:'var(--text-faint)',textTransform:'uppercase'}},`Q${i+1} · ${q.topic}`),
          React.createElement('span',{style:{fontSize:11,color:'var(--text-muted)',background:'var(--surface-muted)',borderRadius:999,padding:'2px 8px'}},q.marks+' mark'+(q.marks>1?'s':''))
        ),
        React.createElement('p',{style:{margin:'0 0 14px',fontWeight:600,color:'var(--text-strong)',fontSize:'var(--text-sm)',lineHeight:1.5}},q.q),
        q.type==='mcq'
          ? React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:8}},
              ...q.opts.map((opt,oi)=>React.createElement('button',{key:oi,onClick:()=>setAns(a=>({...a,[q.id]:oi})),style:{display:'flex',alignItems:'center',gap:10,background:ans[q.id]===oi?'var(--indigo-50)':'var(--surface-muted)',border:'1px solid '+(ans[q.id]===oi?'var(--indigo-500)':'var(--border-subtle)'),borderRadius:'var(--radius-lg)',padding:'10px 14px',cursor:'pointer',textAlign:'left',fontFamily:'var(--font-sans)',fontSize:'var(--text-sm)',color:ans[q.id]===oi?'var(--indigo-700)':'var(--text-body)'}},
                React.createElement('span',{style:{width:22,height:22,borderRadius:'50%',background:ans[q.id]===oi?'var(--indigo-600)':'var(--surface-card)',border:'1px solid var(--border-default)',color:ans[q.id]===oi?'#fff':'var(--text-muted)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:10,fontWeight:700,flexShrink:0}},['A','B','C','D'][oi]),
                opt
              ))
            )
          : React.createElement('textarea',{value:ans[q.id]||'',onChange:e=>setAns(a=>({...a,[q.id]:e.target.value})),rows:4,placeholder:'Write your answer here…',style:{width:'100%',boxSizing:'border-box',border:'1px solid var(--border-default)',borderRadius:'var(--radius-xl)',padding:'12px 14px',fontSize:'var(--text-sm)',fontFamily:'var(--font-sans)',color:'var(--text-body)',background:'var(--surface-page)',resize:'vertical',outline:'none',lineHeight:1.6}})
      ))
    ),
    React.createElement('button',{onClick:doSubmit,style:{background:'var(--indigo-600)',color:'#fff',border:'none',borderRadius:'var(--radius-xl)',padding:14,fontWeight:700,fontSize:'var(--text-base)',cursor:'pointer',fontFamily:'var(--font-sans)'}},'Submit & Get AI Feedback →')
  );

  if (phase==='marking') return React.createElement('div',{style:{textAlign:'center',padding:'80px 24px',fontFamily:'var(--font-sans)'}},
    React.createElement('div',{style:{fontSize:52,marginBottom:16}},'🤖'),
    React.createElement('h2',{style:{margin:'0 0 8px',fontSize:'var(--text-xl)',fontWeight:700,color:'var(--text-strong)'}},'AI is marking your exam…'),
    React.createElement('p',{style:{margin:'0 0 24px',fontSize:'var(--text-sm)',color:'var(--text-muted)'}},'Comparing answers against mark scheme'),
    React.createElement('div',{style:{background:'var(--surface-muted)',borderRadius:999,height:8,overflow:'hidden',maxWidth:280,margin:'0 auto 10px'}},
      React.createElement('div',{style:{height:'100%',width:mkPct+'%',background:'var(--indigo-600)',borderRadius:999,transition:'width 0.5s ease'}})
    ),
    React.createElement('p',{style:{margin:0,fontSize:11,color:'var(--text-faint)'}},mkPct+'% complete')
  );

  if (phase==='results' && results) {
    const { qs, tot, max, grade } = results;
    const pct = Math.round((tot/max)*100);
    const gc = { A:'#10b981', B:'#6366f1', C:'#f59e0b', D:'#ef4444', E:'#dc2626' }[grade]||'#6366f1';
    return React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:'var(--space-5)',fontFamily:'var(--font-sans)'}},
      React.createElement('button',{onClick:onBack,style:{border:'none',background:'transparent',cursor:'pointer',color:'var(--text-muted)',fontSize:'var(--text-sm)',textAlign:'left',padding:0}},'← Back'),
      React.createElement('div',{style:{background:gc+'12',border:'1px solid '+gc+'30',borderRadius:'var(--radius-2xl)',padding:28,textAlign:'center'}},
        React.createElement('p',{style:{margin:'0 0 4px',fontSize:72,fontWeight:800,color:gc}},''+grade),
        React.createElement('p',{style:{margin:'0 0 6px',fontSize:'var(--text-xl)',fontWeight:700,color:'var(--text-strong)'}},`${tot} / ${max} marks (${pct}%)`),
        React.createElement('p',{style:{margin:0,fontSize:'var(--text-sm)',color:'var(--text-muted)'}},pct>=70?'Strong performance':'Review the feedback below and add weak topics to your schedule')
      ),
      React.createElement('h3',{style:{margin:0,fontSize:'var(--text-base)',fontWeight:700,color:'var(--text-strong)'}},'Question breakdown'),
      React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:12}},
        ...qs.map((r,i)=>React.createElement('div',{key:i,style:{background:'var(--surface-card)',border:'1px solid var(--border-subtle)',borderRadius:'var(--radius-xl)',padding:16}},
          React.createElement('div',{style:{display:'flex',alignItems:'flex-start',justifyContent:'space-between',gap:12,marginBottom:8}},
            React.createElement('p',{style:{margin:0,fontWeight:600,color:'var(--text-strong)',fontSize:'var(--text-sm)',flex:1}},`Q${i+1}. ${r.q}`),
            React.createElement('span',{style:{fontWeight:700,fontSize:'var(--text-sm)',color:r.score===r.marks?'#10b981':r.score>0?'#f59e0b':'#ef4444',whiteSpace:'nowrap'}},`${r.score}/${r.marks}`)
          ),
          r.studentAns && r.type==='short' && React.createElement('p',{style:{margin:'0 0 6px',fontSize:11,color:'var(--text-muted)',fontStyle:'italic',lineHeight:1.5}},'Your answer: '+r.studentAns.slice(0,140)+(r.studentAns.length>140?'…':'')),
          React.createElement('p',{style:{margin:0,fontSize:'var(--text-xs)',color:r.score===r.marks?'#065f46':'#92400e',background:r.score===r.marks?'#f0fdf4':'#fffbeb',padding:'6px 10px',borderRadius:8,lineHeight:1.5}},r.feedback)
        ))
      ),
      React.createElement('button',{onClick:onBack,style:{background:'var(--indigo-600)',color:'#fff',border:'none',borderRadius:'var(--radius-xl)',padding:14,fontWeight:700,fontSize:'var(--text-base)',cursor:'pointer',fontFamily:'var(--font-sans)'}},'Back to Study Hub')
    );
  }
  return null;
}
window.MockExam = MockExam;

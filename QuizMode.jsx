// AI Exam Coach — Adaptive Quiz Mode
function QuizMode({ onBack }) {
  const questions = window.DEFAULT_QUIZ;
  const [idx, setIdx]       = React.useState(0);
  const [sel, setSel]       = React.useState(null);
  const [submitted, setSubmit] = React.useState(false);
  const [score, setScore]   = React.useState(0);
  const [results, setResults] = React.useState([]);
  const [done, setDone]     = React.useState(false);
  const [expl, setExpl]     = React.useState(null);
  const [loadingExpl, setLoadingExpl] = React.useState(false);

  const q = questions[idx];
  const isCorrect = sel === q.correct;

  const submit = () => {
    if (sel === null) return;
    setSubmit(true);
    if (isCorrect) setScore(s=>s+1);
    setResults(r=>[...r,{ qid:q.id, correct:isCorrect, sel, q:q.question, correctTxt:q.options[q.correct], selTxt:q.options[sel] }]);
  };

  const next = () => {
    setExpl(null); setSel(null); setSubmit(false);
    if (idx+1 >= questions.length) setDone(true); else setIdx(i=>i+1);
  };

  const explain = async () => {
    if (loadingExpl) return;
    setLoadingExpl(true);
    try {
      const r = await window.claude.complete(`A-level student answered "${q.options[sel]}" for "${q.question}". Correct: "${q.options[q.correct]}". In 2 sentences: why were they wrong and what should they remember?`);
      setExpl(r);
    } catch { setExpl('AI explanation unavailable.'); }
    setLoadingExpl(false);
  };

  if (done) {
    const pct = Math.round((score/questions.length)*100);
    const wrong = results.filter(r=>!r.correct);
    return React.createElement('div', { style:{ display:'flex', flexDirection:'column', gap:'var(--space-5)', fontFamily:'var(--font-sans)' } },
      React.createElement('button', { onClick:onBack, style:{ border:'none', background:'transparent', cursor:'pointer', color:'var(--text-muted)', fontSize:'var(--text-sm)', padding:0 } }, '← Back'),
      React.createElement('div', { style:{ textAlign:'center', padding:'20px 0' } },
        React.createElement('p', { style:{ margin:'0 0 6px', fontSize:72, fontWeight:800, color:pct>=70?'#10b981':pct>=50?'#f59e0b':'#ef4444', fontFamily:'var(--font-mono)' } }, pct+'%'),
        React.createElement('h2', { style:{ margin:'0 0 4px', fontSize:'var(--text-xl)', fontWeight:700, color:'var(--text-strong)' } }, score+' / '+questions.length+' correct'),
        React.createElement('p', { style:{ margin:0, fontSize:'var(--text-sm)', color:'var(--text-muted)' } }, pct>=70?'Great work!':pct>=50?'Getting there — review below.':'These topics need more work.')
      ),
      wrong.length > 0 && React.createElement('div', null,
        React.createElement('h3', { style:{ margin:'0 0 12px', fontSize:'var(--text-base)', fontWeight:700, color:'var(--text-strong)' } }, 'Review these mistakes:'),
        React.createElement('div', { style:{ display:'flex', flexDirection:'column', gap:10 } },
          ...wrong.map((r,i)=>
            React.createElement('div', { key:i, style:{ background:'var(--surface-card)', border:'1px solid var(--border-subtle)', borderRadius:'var(--radius-xl)', padding:'14px 16px' } },
              React.createElement('p', { style:{ margin:'0 0 6px', fontWeight:600, color:'var(--text-strong)', fontSize:'var(--text-sm)' } }, r.q),
              React.createElement('p', { style:{ margin:'0 0 2px', fontSize:'var(--text-xs)', color:'#ef4444' } }, 'Your answer: '+r.selTxt),
              React.createElement('p', { style:{ margin:0, fontSize:'var(--text-xs)', color:'#10b981' } }, 'Correct: '+r.correctTxt)
            )
          )
        )
      ),
      React.createElement('button', { onClick:onBack, style:{ background:'var(--indigo-600)', color:'#fff', border:'none', borderRadius:'var(--radius-xl)', padding:'14px', fontWeight:700, fontSize:'var(--text-base)', cursor:'pointer', fontFamily:'var(--font-sans)' } }, 'Back to Study Hub')
    );
  }

  return React.createElement('div', { style:{ display:'flex', flexDirection:'column', gap:'var(--space-4)', fontFamily:'var(--font-sans)' } },
    React.createElement('div', { style:{ display:'flex', alignItems:'center', justifyContent:'space-between' } },
      React.createElement('button', { onClick:onBack, style:{ border:'none', background:'transparent', cursor:'pointer', color:'var(--text-muted)', fontSize:'var(--text-sm)', padding:0 } }, '← Back'),
      React.createElement('span', { style:{ fontSize:'var(--text-sm)', color:'var(--text-muted)' } }, (idx+1)+' / '+questions.length)
    ),
    React.createElement('div', { style:{ background:'var(--surface-muted)', borderRadius:999, height:4 } },
      React.createElement('div', { style:{ height:'100%', width:((idx/questions.length)*100)+'%', background:'var(--indigo-600)', borderRadius:999, transition:'width 0.3s' } })
    ),
    React.createElement('span', { style:{ background:'var(--indigo-50)', color:'var(--indigo-600)', borderRadius:999, padding:'3px 10px', fontSize:11, fontWeight:600, alignSelf:'flex-start' } }, q.topic),
    // Question card
    React.createElement('div', { style:{ background:'var(--surface-card)', border:'1px solid var(--border-default)', borderRadius:'var(--radius-2xl)', padding:'24px 20px' } },
      React.createElement('p', { style:{ margin:'0 0 6px', fontSize:11, color:'var(--text-faint)', textTransform:'uppercase', letterSpacing:1 } }, 'Question '+(idx+1)),
      React.createElement('p', { style:{ margin:0, fontSize:'var(--text-lg)', fontWeight:600, color:'var(--text-strong)', lineHeight:1.4 } }, q.question)
    ),
    // Answer options
    React.createElement('div', { style:{ display:'flex', flexDirection:'column', gap:10 } },
      ...q.options.map((opt,oi)=>{
        let bg='var(--surface-card)', border='var(--border-default)', col='var(--text-body)';
        if (submitted) {
          if (oi===q.correct)            { bg='#f0fdf4'; border='#10b981'; col='#065f46'; }
          else if (oi===sel && !isCorrect){ bg='#fef2f2'; border='#ef4444'; col='#991b1b'; }
        } else if (oi===sel) { bg='var(--indigo-50)'; border='var(--indigo-500)'; col='var(--indigo-700)'; }
        return React.createElement('button', {
          key:oi, onClick:()=>!submitted&&setSel(oi),
          style:{ display:'flex', alignItems:'center', gap:12, background:bg, border:'1px solid '+border, borderRadius:'var(--radius-xl)', padding:'14px 16px', cursor:submitted?'default':'pointer', textAlign:'left', fontFamily:'var(--font-sans)', fontSize:'var(--text-sm)', color:col, transition:'all 0.15s' }
        },
          React.createElement('span', { style:{ width:28, height:28, borderRadius:'50%', background:oi===sel?'var(--indigo-600)':'var(--surface-muted)', color:oi===sel?'#fff':'var(--text-muted)', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:11, flexShrink:0 } }, ['A','B','C','D'][oi]),
          opt
        );
      })
    ),
    // Submit / next
    !submitted
      ? React.createElement('button', { onClick:submit, disabled:sel===null, style:{ background:sel!==null?'var(--indigo-600)':'var(--slate-200)', color:sel!==null?'#fff':'var(--text-faint)', border:'none', borderRadius:'var(--radius-xl)', padding:'14px', fontWeight:700, fontSize:'var(--text-base)', cursor:sel!==null?'pointer':'default', fontFamily:'var(--font-sans)' } }, 'Submit Answer')
      : React.createElement('div', { style:{ display:'flex', flexDirection:'column', gap:10 } },
          React.createElement('div', { style:{ background:isCorrect?'#f0fdf4':'#fef2f2', border:'1px solid '+(isCorrect?'#10b98130':'#ef444430'), borderRadius:'var(--radius-xl)', padding:'14px 16px', display:'flex', alignItems:'center', gap:10 } },
            React.createElement('span', { style:{ fontSize:20 } }, isCorrect?'✅':'❌'),
            React.createElement('p', { style:{ margin:0, fontWeight:600, fontSize:'var(--text-sm)', color:isCorrect?'#065f46':'#991b1b' } }, isCorrect?'Correct!':'Incorrect — correct: '+q.options[q.correct])
          ),
          !isCorrect && React.createElement('div', null,
            !expl && !loadingExpl && React.createElement('button', { onClick:explain, style:{ border:'1px solid var(--border-default)', background:'var(--surface-card)', borderRadius:'var(--radius-lg)', padding:'8px 14px', fontSize:11, cursor:'pointer', color:'var(--text-muted)', fontFamily:'var(--font-sans)', display:'flex', alignItems:'center', gap:6 } }, '🤖 Explain why I was wrong'),
            loadingExpl && React.createElement('p', { style:{ margin:0, fontSize:'var(--text-sm)', color:'var(--text-muted)' } }, '🤖 Thinking…'),
            expl && React.createElement('div', { style:{ background:'var(--surface-card)', border:'1px solid var(--border-subtle)', borderRadius:'var(--radius-xl)', padding:'14px 16px' } },
              React.createElement('p', { style:{ margin:'0 0 6px', fontSize:11, fontWeight:600, color:'var(--indigo-600)', textTransform:'uppercase' } }, '🤖 AI Explanation'),
              React.createElement('p', { style:{ margin:0, fontSize:'var(--text-sm)', color:'var(--text-body)', lineHeight:1.6 } }, expl)
            )
          ),
          React.createElement('button', { onClick:next, style:{ background:'var(--indigo-600)', color:'#fff', border:'none', borderRadius:'var(--radius-xl)', padding:'14px', fontWeight:700, fontSize:'var(--text-base)', cursor:'pointer', fontFamily:'var(--font-sans)' } }, idx+1>=questions.length?'See Results →':'Next Question →')
        )
  );
}
window.QuizMode = QuizMode;

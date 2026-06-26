// AI Exam Coach — Upload & AI Generate Flow
function UploadFlow({ onBack, onGenerated }) {
  const SAMPLE = `Cellular Respiration releases energy from glucose as ATP.

Glycolysis occurs in the cytoplasm. Glucose (6C) → 2 pyruvate (3C). Net yield: 2 ATP, 2 NADH.

Link reaction: pyruvate → acetyl-CoA in mitochondrial matrix. Produces CO₂ and NADH.

Krebs cycle (mitochondrial matrix): each turn yields 3 NADH, 1 FADH₂, 1 ATP, 2 CO₂. Runs twice per glucose.

Oxidative phosphorylation (inner mitochondrial membrane): NADH and FADH₂ feed the electron transport chain. O₂ is the final electron acceptor. ~32 ATP produced via ATP synthase (chemiosmosis).`;

  const [step, setStep]     = React.useState('input');
  const [text, setText]     = React.useState('');
  const [cards, setCards]   = React.useState([]);
  const [pct, setPct]       = React.useState(0);
  const [label, setLabel]   = React.useState('');
  const [err, setErr]       = React.useState(null);

  const generate = async () => {
    if (!text.trim()) return;
    setStep('generating'); setPct(0); setErr(null);
    const steps = [[15,'Reading your notes…'],[40,'Identifying key concepts…'],[65,'Generating flashcards…'],[85,'Reviewing accuracy…']];
    for (const [p, l] of steps) { await new Promise(r=>setTimeout(r,420)); setPct(p); setLabel(l); }
    try {
      const prompt = `You are an expert exam prep tutor. Create exactly 6 high-quality flashcards from these study notes. Return ONLY a valid JSON array, no other text: [{"front":"concise question","back":"concise answer (max 2 sentences)","topic":"topic name"}]. Notes:\n\n${text.slice(0,1400)}`;
      const res = await window.claude.complete(prompt);
      const clean = res.replace(/```json\n?/g,'').replace(/```\n?/g,'').trim();
      const parsed = JSON.parse(clean);
      const nc = parsed.map((c,i)=>({ id:'gen_'+Date.now()+'_'+i, front:c.front, back:c.back, subject:'Generated', topic:c.topic||'Notes', ease:2.5, dueNow:true }));
      setPct(100); setLabel('Done!');
      await new Promise(r=>setTimeout(r,300));
      setCards(nc); setStep('preview');
    } catch(e) { setErr('Could not parse AI response — please try again.'); setStep('input'); }
  };

  const inputStyle = { width:'100%', boxSizing:'border-box', border:'1px solid var(--border-default)', borderRadius:'var(--radius-xl)', padding:'12px 16px', fontSize:'var(--text-sm)', fontFamily:'var(--font-sans)', color:'var(--text-body)', background:'var(--surface-page)', outline:'none', lineHeight:1.6 };

  if (step === 'generating') return (
    React.createElement('div', { style:{ textAlign:'center', padding:'80px 24px' } },
      React.createElement('div', { style:{ fontSize:52, marginBottom:16 } }, '🧠'),
      React.createElement('h2', { style:{ margin:'0 0 8px', fontSize:'var(--text-xl)', fontWeight:700, color:'var(--text-strong)', fontFamily:'var(--font-sans)' } }, 'AI is reading your notes…'),
      React.createElement('p', { style:{ margin:'0 0 24px', fontSize:'var(--text-sm)', color:'var(--text-muted)', fontFamily:'var(--font-sans)' } }, label),
      React.createElement('div', { style:{ background:'var(--surface-muted)', borderRadius:999, height:8, overflow:'hidden', maxWidth:300, margin:'0 auto 10px' } },
        React.createElement('div', { style:{ height:'100%', width:pct+'%', background:'var(--indigo-600)', borderRadius:999, transition:'width 0.45s ease' } })
      ),
      React.createElement('p', { style:{ margin:0, fontSize:11, color:'var(--text-faint)', fontFamily:'var(--font-sans)' } }, pct+'%')
    )
  );

  return React.createElement('div', { style:{ display:'flex', flexDirection:'column', gap:'var(--space-5)', fontFamily:'var(--font-sans)' } },
    React.createElement('div', { style:{ display:'flex', alignItems:'center', gap:12 } },
      React.createElement('button', { onClick:onBack, style:{ border:'1px solid var(--border-default)', background:'transparent', borderRadius:'var(--radius-lg)', padding:'6px 12px', fontSize:'var(--text-sm)', cursor:'pointer', color:'var(--text-muted)', fontFamily:'var(--font-sans)' } }, '← Back'),
      React.createElement('div', null,
        React.createElement('h1', { style:{ margin:0, fontSize:'var(--text-xl)', fontWeight:700, color:'var(--text-strong)' } }, 'Generate from Notes'),
        React.createElement('p', { style:{ margin:0, fontSize:11, color:'var(--text-muted)' } }, 'AI creates flashcards from your study materials')
      )
    ),

    step === 'input' && React.createElement(React.Fragment, null,
      React.createElement('div', {
        onClick:()=>setText(SAMPLE),
        style:{ borderRadius:'var(--radius-xl)', border:'2px dashed var(--border-default)', padding:'24px', textAlign:'center', cursor:'pointer', background:'var(--surface-page)' }
      },
        React.createElement('div', { style:{ fontSize:32, marginBottom:8 } }, '📎'),
        React.createElement('p', { style:{ margin:'0 0 4px', fontWeight:600, color:'var(--text-strong)', fontSize:'var(--text-sm)' } }, 'Click to load sample Biology notes'),
        React.createElement('p', { style:{ margin:0, fontSize:11, color:'var(--text-faint)' } }, 'In production: PDF · DOCX · Image · Paste')
      ),
      React.createElement('div', null,
        React.createElement('p', { style:{ margin:'0 0 8px', fontSize:'var(--text-sm)', fontWeight:600, color:'var(--text-body)' } }, 'Or paste your notes:'),
        React.createElement('textarea', { value:text, onChange:e=>setText(e.target.value), rows:7, placeholder:'Paste study notes, lecture slides or textbook content…', style:{...inputStyle, resize:'vertical'} })
      ),
      err && React.createElement('p', { style:{ margin:0, color:'var(--red-500)', fontSize:'var(--text-sm)' } }, err),
      React.createElement('button', {
        onClick:generate, disabled:!text.trim(),
        style:{ background:text.trim()?'var(--indigo-600)':'var(--slate-200)', color:text.trim()?'#fff':'var(--text-faint)', border:'none', borderRadius:'var(--radius-xl)', padding:'14px 24px', fontWeight:700, fontSize:'var(--text-base)', cursor:text.trim()?'pointer':'default', fontFamily:'var(--font-sans)', transition:'background 0.15s' }
      }, '✨ Generate Flashcards with AI')
    ),

    step === 'preview' && React.createElement(React.Fragment, null,
      React.createElement('div', { style:{ background:'var(--indigo-50)', border:'1px solid var(--indigo-100)', borderRadius:'var(--radius-xl)', padding:'14px 18px', display:'flex', alignItems:'center', gap:10 } },
        React.createElement('span', { style:{ color:'var(--indigo-600)', fontWeight:700, fontSize:18 } }, '✓'),
        React.createElement('div', null,
          React.createElement('p', { style:{ margin:'0 0 1px', fontWeight:700, color:'var(--indigo-700)', fontSize:'var(--text-sm)' } }, cards.length+' flashcards generated'),
          React.createElement('p', { style:{ margin:0, fontSize:11, color:'var(--indigo-500)' } }, 'Review below, then start studying')
        )
      ),
      React.createElement('div', { style:{ display:'flex', flexDirection:'column', gap:8 } },
        ...cards.map((c,i)=>
          React.createElement('div', { key:i, style:{ background:'var(--surface-card)', border:'1px solid var(--border-subtle)', borderRadius:'var(--radius-xl)', padding:'14px 16px' } },
            React.createElement('p', { style:{ margin:'0 0 6px', fontWeight:600, color:'var(--text-strong)', fontSize:'var(--text-sm)' } }, c.front),
            React.createElement('p', { style:{ margin:'0 0 8px', color:'var(--text-muted)', fontSize:'var(--text-sm)', lineHeight:1.5 } }, c.back),
            React.createElement('span', { style:{ background:'var(--indigo-50)', color:'var(--indigo-600)', borderRadius:999, padding:'2px 8px', fontSize:10, fontWeight:600 } }, c.topic)
          )
        )
      ),
      React.createElement('button', {
        onClick:()=>onGenerated(cards),
        style:{ background:'var(--indigo-600)', color:'#fff', border:'none', borderRadius:'var(--radius-xl)', padding:'14px 24px', fontWeight:700, fontSize:'var(--text-base)', cursor:'pointer', fontFamily:'var(--font-sans)' }
      }, 'Start studying these '+cards.length+' cards →')
    )
  );
}
window.UploadFlow = UploadFlow;

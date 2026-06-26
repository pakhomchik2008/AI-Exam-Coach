// AI Exam Coach — Flashcard Active Recall + Voice Mode (#7)
function FlashcardMode({ cards, allCards, onBack, onUpdateCards }) {
  const [idx, setIdx]         = React.useState(0);
  const [flipped, setFlipped] = React.useState(false);
  const [session, setSession] = React.useState([]);
  const [done, setDone]       = React.useState(false);
  const [expl, setExpl]       = React.useState(null);
  const [loadingExpl, setLe]  = React.useState(false);
  const [voiceOn, setVoiceOn] = React.useState(false);
  const [listening, setListening] = React.useState(false);
  const recRef  = React.useRef(null);
  const EASE = { hard:-0.3, ok:0, easy:0.2 };

  // Flip CSS
  React.useEffect(()=>{
    if (!document.getElementById('fc-flip')) {
      const s=document.createElement('style'); s.id='fc-flip';
      s.textContent='.fc-inner{transform-style:preserve-3d;transition:transform 0.42s cubic-bezier(.4,0,.2,1)}.fc-inner.flipped{transform:rotateY(180deg)}.fc-face{backface-visibility:hidden;-webkit-backface-visibility:hidden}.fc-back{transform:rotateY(180deg)}';
      document.head.appendChild(s);
    }
  },[]);

  const card = cards[idx];

  // Voice: speak card front when idx changes and voice is on
  React.useEffect(()=>{
    if (!voiceOn || !card) return;
    window.speechSynthesis && window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(card.front);
    u.rate=0.88; u.pitch=1;
    window.speechSynthesis && window.speechSynthesis.speak(u);
  },[voiceOn, idx]);

  // Voice: start/stop SpeechRecognition
  React.useEffect(()=>{
    if (!voiceOn) {
      if (recRef.current) { try { recRef.current.stop(); } catch {} recRef.current=null; }
      setListening(false); return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert('Voice not supported in this browser. Try Chrome.'); setVoiceOn(false); return; }
    const r = new SR();
    r.continuous=true; r.interimResults=false; r.lang='en-US';
    r.onstart = ()=>setListening(true);
    r.onend   = ()=>{ setListening(false); if (voiceOn && recRef.current) { try { recRef.current.start(); } catch {} } };
    r.onresult = e=>{
      const txt = e.results[e.results.length-1][0].transcript.toLowerCase().trim();
      if (txt.includes('flip')||txt.includes('show')||txt.includes('reveal')) setFlipped(true);
      else if (txt.includes('easy'))       rate('easy');
      else if (txt.includes('hard'))       rate('hard');
      else if (txt.includes('ok')||txt.includes('okay')) rate('ok');
      else if (txt.includes('back'))       { setFlipped(false); setExpl(null); }
    };
    try { r.start(); } catch {}
    recRef.current = r;
    return ()=>{ try { r.stop(); } catch {} };
  },[voiceOn]);

  const rate = (rating)=>{
    const ns=[...session,{ cardId:card.id, rating }];
    setSession(ns); setExpl(null); setFlipped(false);
    window.speechSynthesis && window.speechSynthesis.cancel();
    if (idx+1>=cards.length) {
      const updated=allCards.map(c=>{ const r=ns.find(s=>s.cardId===c.id); return r?{...c,ease:Math.max(1.3,Math.min(3.5,c.ease+EASE[r.rating])),dueNow:r.rating==='hard'}:c; });
      if (onUpdateCards) onUpdateCards(updated);
      setDone(true);
    } else {
      setTimeout(()=>setIdx(i=>i+1),180);
    }
  };

  const explain = async ()=>{
    if (loadingExpl||!flipped) return;
    setLe(true);
    try { setExpl(await window.claude.complete(`Explain in 2 sentences with a memory tip for an A-level student.\nQ: "${card.front}"\nA: "${card.back}"`)); }
    catch { setExpl('AI explanation unavailable.'); }
    setLe(false);
  };

  if (done) {
    const c={hard:session.filter(s=>s.rating==='hard').length,ok:session.filter(s=>s.rating==='ok').length,easy:session.filter(s=>s.rating==='easy').length};
    return (
      <div style={{display:'flex',flexDirection:'column',gap:'var(--space-5)',fontFamily:'var(--font-sans)'}}>
        <button onClick={onBack} style={{border:'none',background:'transparent',cursor:'pointer',color:'var(--text-muted)',fontSize:'var(--text-sm)',textAlign:'left',padding:0}}>← Back to Study Hub</button>
        <div style={{textAlign:'center',padding:'20px 0'}}>
          <div style={{fontSize:56,marginBottom:12}}>🎉</div>
          <h2 style={{margin:'0 0 6px',fontSize:'var(--text-2xl)',fontWeight:700,color:'var(--text-strong)'}}>Session complete!</h2>
          <p style={{margin:0,color:'var(--text-muted)',fontSize:'var(--text-sm)'}}>{cards.length} cards reviewed</p>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:12}}>
          {[['Hard',c.hard,'#ef4444'],['Ok',c.ok,'#f59e0b'],['Easy',c.easy,'#10b981']].map(([l,n,col])=>(
            <div key={l} style={{background:'var(--surface-card)',border:'1px solid var(--border-subtle)',borderRadius:'var(--radius-xl)',padding:16,textAlign:'center'}}>
              <p style={{margin:'0 0 4px',fontSize:32,fontWeight:700,color:col}}>{n}</p>
              <p style={{margin:0,fontSize:12,color:'var(--text-muted)'}}>{l}</p>
            </div>
          ))}
        </div>
        {c.hard>0&&<div style={{background:'var(--indigo-50)',border:'1px solid var(--indigo-100)',borderRadius:'var(--radius-xl)',padding:16,textAlign:'center'}}>
          <p style={{margin:'0 0 8px',fontWeight:600,color:'var(--indigo-700)',fontSize:'var(--text-sm)'}}>{c.hard} card{c.hard>1?'s':''} marked Hard — scheduled for tomorrow</p>
          <button onClick={onBack} style={{background:'var(--indigo-600)',color:'#fff',border:'none',borderRadius:'var(--radius-lg)',padding:'8px 20px',fontWeight:600,fontSize:'var(--text-sm)',cursor:'pointer',fontFamily:'var(--font-sans)'}}>Back to hub</button>
        </div>}
      </div>
    );
  }

  return (
    <div style={{display:'flex',flexDirection:'column',gap:'var(--space-4)',fontFamily:'var(--font-sans)'}}>
      {/* Header */}
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <button onClick={onBack} style={{border:'none',background:'transparent',cursor:'pointer',color:'var(--text-muted)',fontSize:'var(--text-sm)',padding:0}}>← Back</button>
        <span style={{fontSize:'var(--text-sm)',color:'var(--text-muted)'}}>{idx+1} / {cards.length}</span>
        {/* Voice toggle */}
        <button onClick={()=>setVoiceOn(v=>!v)} title={voiceOn?'Turn off voice':'Study hands-free with voice'} style={{
          border:'1px solid '+(voiceOn?'var(--indigo-500)':'var(--border-default)'),
          background:voiceOn?'var(--indigo-50)':'var(--surface-card)',
          color:voiceOn?'var(--indigo-700)':'var(--text-muted)',
          borderRadius:'var(--radius-lg)', padding:'5px 10px', fontSize:12, cursor:'pointer', fontFamily:'var(--font-sans)',
          display:'flex', alignItems:'center', gap:5,
        }}>
          {listening?<span style={{width:8,height:8,borderRadius:'50%',background:'#ef4444',display:'inline-block',animation:'pulse 1s infinite'}} />:'🎤'}
          {voiceOn ? (listening ? 'Listening…' : 'Voice on') : 'Voice'}
        </button>
      </div>

      {/* Progress */}
      <div style={{background:'var(--surface-muted)',borderRadius:999,height:4}}>
        <div style={{height:'100%',width:((idx/cards.length)*100)+'%',background:'var(--indigo-600)',borderRadius:999,transition:'width 0.3s'}} />
      </div>

      {/* Topic */}
      <div><span style={{background:'var(--indigo-50)',color:'var(--indigo-600)',borderRadius:999,padding:'4px 12px',fontSize:11,fontWeight:600}}>{card.topic}</span></div>

      {/* Voice mode guide */}
      {voiceOn && (
        <div style={{background:'var(--indigo-50)',border:'1px solid var(--indigo-100)',borderRadius:'var(--radius-xl)',padding:'10px 14px',fontSize:11,color:'var(--indigo-600)'}}>
          🎤 Say: <strong>"flip"</strong> to reveal · <strong>"easy"</strong> / <strong>"ok"</strong> / <strong>"hard"</strong> to rate
        </div>
      )}

      {/* Flip card */}
      <div style={{perspective:'1200px'}} onClick={()=>{setFlipped(f=>!f);setExpl(null);}}>
        <div className={'fc-inner'+(flipped?' flipped':'')} style={{position:'relative',height:260}}>
          <div className="fc-face" style={{position:'absolute',inset:0,background:'var(--surface-card)',border:'1px solid var(--border-default)',borderRadius:'var(--radius-2xl)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:32,textAlign:'center',cursor:'pointer'}}>
            <p style={{margin:'0 0 14px',fontSize:11,color:'var(--text-faint)',textTransform:'uppercase',letterSpacing:1}}>Question</p>
            <p style={{margin:0,fontSize:'var(--text-xl)',fontWeight:700,color:'var(--text-strong)',lineHeight:1.4}}>{card.front}</p>
            <p style={{margin:'18px 0 0',fontSize:11,color:'var(--text-faint)'}}>{voiceOn?'Say "flip" or tap':'Tap to reveal answer'}</p>
          </div>
          <div className="fc-face fc-back" style={{position:'absolute',inset:0,background:'linear-gradient(135deg,var(--indigo-50),#f5f3ff)',border:'1px solid var(--indigo-200)',borderRadius:'var(--radius-2xl)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:32,textAlign:'center',cursor:'pointer'}}>
            <p style={{margin:'0 0 14px',fontSize:11,color:'var(--indigo-400)',textTransform:'uppercase',letterSpacing:1}}>Answer</p>
            <p style={{margin:0,fontSize:'var(--text-lg)',fontWeight:600,color:'var(--text-strong)',lineHeight:1.5}}>{card.back}</p>
          </div>
        </div>
      </div>

      {/* AI Explain */}
      {flipped&&(
        <div>
          {!expl&&!loadingExpl&&<button onClick={explain} style={{border:'1px solid var(--border-default)',background:'var(--surface-card)',borderRadius:'var(--radius-lg)',padding:'8px 14px',fontSize:11,cursor:'pointer',color:'var(--text-muted)',fontFamily:'var(--font-sans)',display:'flex',alignItems:'center',gap:6}}>🤖 Explain with AI</button>}
          {loadingExpl&&<p style={{margin:0,fontSize:'var(--text-sm)',color:'var(--text-muted)'}}>🤖 Thinking…</p>}
          {expl&&<div style={{background:'var(--surface-card)',border:'1px solid var(--border-subtle)',borderRadius:'var(--radius-xl)',padding:'14px 16px'}}>
            <p style={{margin:'0 0 6px',fontSize:11,fontWeight:600,color:'var(--indigo-600)',textTransform:'uppercase'}}>🤖 AI Explanation</p>
            <p style={{margin:0,fontSize:'var(--text-sm)',color:'var(--text-body)',lineHeight:1.6}}>{expl}</p>
          </div>}
        </div>
      )}

      {/* Confidence buttons */}
      {flipped&&(
        <div style={{display:'flex',gap:10}}>
          {[['Hard','hard','#ef4444','#fef2f2'],['Ok','ok','#f59e0b','#fffbeb'],['Easy','easy','#10b981','#f0fdf4']].map(([l,v,col,bg])=>(
            <button key={v} onClick={()=>rate(v)} style={{flex:1,background:bg,border:'1px solid '+col+'30',borderRadius:'var(--radius-xl)',padding:12,fontWeight:700,fontSize:'var(--text-sm)',color:col,cursor:'pointer',fontFamily:'var(--font-sans)'}}>
              {voiceOn?<>Say "{l}"<br/><span style={{fontSize:10,opacity:0.7}}>or tap</span></>:l}
            </button>
          ))}
        </div>
      )}

      {/* Pulse keyframe */}
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`}</style>
    </div>
  );
}
window.FlashcardMode = FlashcardMode;

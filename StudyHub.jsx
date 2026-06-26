// AI Exam Coach — Phase C Study Hub (sub-router)
function StudyHub({ t }) {
  const [mode, setMode] = React.useState(null);
  const [cards, setCards] = React.useState(() => {
    try { const s = localStorage.getItem(window.PHASE_C_CARDS_KEY); return s ? JSON.parse(s) : window.DEFAULT_CARDS; } catch { return window.DEFAULT_CARDS; }
  });

  const saveCards = (c) => { setCards(c); try { localStorage.setItem(window.PHASE_C_CARDS_KEY, JSON.stringify(c)); } catch {} };
  const dueCards  = cards.filter(c => c.dueNow);
  const mistakes  = window.DEFAULT_MISTAKES;
  const achs      = window.ALL_ACHIEVEMENTS;

  if (mode === 'upload')       return React.createElement(window.UploadFlow, { onBack:()=>setMode(null), onGenerated:(nc)=>{ saveCards([...cards,...nc]); setMode('flashcard'); } });
  if (mode === 'flashcard')    return React.createElement(window.FlashcardMode, { cards: dueCards.length>0 ? dueCards : cards, allCards:cards, onBack:()=>setMode(null), onUpdateCards:saveCards });
  if (mode === 'quiz')         return React.createElement(window.QuizMode, { onBack:()=>setMode(null) });
  if (mode === 'exam')         return React.createElement(window.MockExam, { onBack:()=>setMode(null) });
  if (mode === 'journal')      return React.createElement(window.MistakeJournal, { mistakes, onBack:()=>setMode(null) });
  if (mode === 'achievements') return React.createElement(window.Achievements, { onBack:()=>setMode(null) });
  if (mode === 'insights')      return React.createElement(window.MonthlyInsights, { onBack:()=>setMode(null) });
  if (mode === 'share')         return React.createElement(window.ShareProgress,   { onBack:()=>setMode(null) });

  const ModeCard = ({ icon, title, desc, badge, onClick }) =>
    React.createElement('button', {
      onClick,
      style:{ background:'var(--surface-card)', border:'1px solid var(--border-subtle)', borderRadius:'var(--radius-2xl)', padding:'20px', textAlign:'left', cursor:'pointer', fontFamily:'var(--font-sans)', position:'relative', overflow:'hidden', transition:'transform 0.15s, box-shadow 0.15s', width:'100%' },
      onMouseEnter:e=>{ e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='var(--shadow-md)'; },
      onMouseLeave:e=>{ e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none'; },
    },
      badge && React.createElement('span', { style:{ position:'absolute', top:14, right:14, background:'var(--indigo-600)', color:'#fff', borderRadius:999, padding:'2px 8px', fontSize:11, fontWeight:700 } }, badge),
      React.createElement('div', { style:{ fontSize:28, marginBottom:10 } }, icon),
      React.createElement('p', { style:{ margin:'0 0 4px', fontWeight:700, color:'var(--text-strong)', fontSize:'var(--text-base)' } }, title),
      React.createElement('p', { style:{ margin:0, fontSize:'var(--text-sm)', color:'var(--text-muted)', lineHeight:1.5 } }, desc)
    );

  return React.createElement('div', { style:{ display:'flex', flexDirection:'column', gap:'var(--space-6)' } },
    // Header
    React.createElement('div', null,
      React.createElement('h1', { style:{ margin:'0 0 4px', fontSize:'var(--text-2xl)', fontWeight:700, color:'var(--text-strong)', fontFamily:'var(--font-sans)' } }, 'Study Mode'),
      React.createElement('p', { style:{ margin:0, fontSize:'var(--text-sm)', color:'var(--text-muted)', fontFamily:'var(--font-sans)' } }, `${dueCards.length} cards due · ${mistakes.filter(m=>m.count>1).length} recurring mistakes · 12-day streak`)
    ),
    // Banner — cards due
    dueCards.length > 0 && React.createElement('div', {
      style:{ background:'linear-gradient(135deg,var(--indigo-600),#7c3aed)', borderRadius:'var(--radius-2xl)', padding:'20px 24px', display:'flex', alignItems:'center', justifyContent:'space-between', gap:16 }
    },
      React.createElement('div', null,
        React.createElement('p', { style:{ margin:'0 0 2px', color:'rgba(255,255,255,0.7)', fontSize:11, fontWeight:600, textTransform:'uppercase', letterSpacing:0.5, fontFamily:'var(--font-sans)' } }, 'Due for review'),
        React.createElement('p', { style:{ margin:0, color:'#fff', fontWeight:700, fontSize:'var(--text-lg)', fontFamily:'var(--font-sans)' } }, `${dueCards.length} flashcards ready`)
      ),
      React.createElement('button', {
        onClick:()=>setMode('flashcard'),
        style:{ background:'#fff', color:'var(--indigo-700)', border:'none', borderRadius:'var(--radius-xl)', padding:'10px 20px', fontWeight:700, fontSize:'var(--text-sm)', cursor:'pointer', fontFamily:'var(--font-sans)', whiteSpace:'nowrap' }
      }, 'Start now →')
    ),
    // 2×2 grid
    React.createElement('div', { style:{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:'var(--space-3)' } },
      React.createElement(ModeCard, { icon:'⚡', title:'Active Recall', desc:`${cards.length} cards · ${dueCards.length} due today`, badge:dueCards.length||null, onClick:()=>setMode('flashcard') }),
      React.createElement(ModeCard, { icon:'🧠', title:'Adaptive Quiz', desc:'Questions targeting your weak topics', onClick:()=>setMode('quiz') }),
      React.createElement(ModeCard, { icon:'📝', title:'Mock Exam', desc:'AI-marked · personalised to your syllabus', onClick:()=>setMode('exam') }),
      React.createElement(ModeCard, { icon:'✨', title:'Generate from Notes', desc:'Paste notes → AI creates flashcards instantly', onClick:()=>setMode('upload') })
    ),
    // Secondary row
    React.createElement('div', { style:{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:'var(--space-3)' } },
      ...[
        { icon:'🔴', title:'Mistake Journal', sub:`${mistakes.filter(m=>m.count>1).length} recurring patterns`, onClick:()=>setMode('journal') },
        { icon:'🏆', title:'Achievements', sub:`${achs.filter(a=>a.unlocked).length}/${achs.length} unlocked`, onClick:()=>setMode('achievements') },
        { icon:'📊', title:'June Report', sub:'Monthly learning insights', onClick:()=>setMode('insights') },
        { icon:'👥', title:'Share Progress', sub:'For parents & teachers', onClick:()=>setMode('share') },
      ].map(({ icon, title, sub, onClick }) =>
        React.createElement('button', {
          key:title, onClick,
          style:{ display:'flex', alignItems:'center', gap:12, background:'var(--surface-card)', border:'1px solid var(--border-subtle)', borderRadius:'var(--radius-xl)', padding:'14px 16px', cursor:'pointer', fontFamily:'var(--font-sans)', textAlign:'left', width:'100%' }
        },
          React.createElement('span', { style:{ fontSize:22 } }, icon),
          React.createElement('div', null,
            React.createElement('p', { style:{ margin:0, fontWeight:600, fontSize:'var(--text-sm)', color:'var(--text-strong)' } }, title),
            React.createElement('p', { style:{ margin:0, fontSize:11, color:'var(--text-muted)' } }, sub)
          )
        )
      )
    )
  );
}
window.StudyHub = StudyHub;

// AI Exam Coach — Achievements Screen
function Achievements({ onBack }) {
  const achs = window.ALL_ACHIEVEMENTS;
  const unlocked = achs.filter(a=>a.unlocked).length;

  return React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:'var(--space-5)',fontFamily:'var(--font-sans)'}},
    React.createElement('div',{style:{display:'flex',alignItems:'center',gap:12}},
      React.createElement('button',{onClick:onBack,style:{border:'none',background:'transparent',cursor:'pointer',color:'var(--text-muted)',fontSize:'var(--text-sm)',padding:0}},'← Back'),
      React.createElement('div',null,
        React.createElement('h1',{style:{margin:0,fontSize:'var(--text-xl)',fontWeight:700,color:'var(--text-strong)'}},'Achievements'),
        React.createElement('p',{style:{margin:0,fontSize:11,color:'var(--text-muted)'}},unlocked+' of '+achs.length+' unlocked')
      )
    ),
    // Progress bar
    React.createElement('div',null,
      React.createElement('div',{style:{display:'flex',justifyContent:'space-between',marginBottom:6,fontSize:'var(--text-xs)',color:'var(--text-muted)'}}),
      React.createElement('div',{style:{background:'var(--surface-muted)',borderRadius:999,height:6}},
        React.createElement('div',{style:{height:'100%',width:Math.round((unlocked/achs.length)*100)+'%',background:'linear-gradient(90deg,var(--indigo-600),#7c3aed)',borderRadius:999,transition:'width 0.4s'}})
      ),
      React.createElement('p',{style:{margin:'6px 0 0',fontSize:11,color:'var(--text-muted)',textAlign:'right'}},Math.round((unlocked/achs.length)*100)+'% complete')
    ),
    // Recently unlocked
    React.createElement('div',null,
      React.createElement('h3',{style:{margin:'0 0 10px',fontSize:'var(--text-sm)',fontWeight:700,color:'var(--text-strong)',textTransform:'uppercase',letterSpacing:0.5,color:'var(--text-faint)'}},'Recently Unlocked'),
      React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:8}},
        ...achs.filter(a=>a.unlocked).map(a=>
          React.createElement('div',{key:a.id,style:{display:'flex',alignItems:'center',gap:14,background:'linear-gradient(135deg,var(--indigo-50),#f5f3ff)',border:'1px solid var(--indigo-100)',borderRadius:'var(--radius-xl)',padding:'14px 16px'}},
            React.createElement('span',{style:{fontSize:28,flexShrink:0}},a.icon),
            React.createElement('div',{style:{flex:1}},
              React.createElement('p',{style:{margin:'0 0 2px',fontWeight:700,color:'var(--indigo-700)',fontSize:'var(--text-sm)'}},''+a.title),
              React.createElement('p',{style:{margin:'0 0 2px',fontSize:'var(--text-xs)',color:'var(--indigo-500)',lineHeight:1.4}},''+a.desc),
              React.createElement('p',{style:{margin:0,fontSize:10,color:'var(--indigo-400)'}},'Unlocked '+a.date)
            ),
            React.createElement('span',{style:{fontSize:18}}, '✓')
          )
        )
      )
    ),
    // In progress
    React.createElement('div',null,
      React.createElement('h3',{style:{margin:'0 0 10px',fontSize:'var(--text-sm)',fontWeight:700,textTransform:'uppercase',letterSpacing:0.5,color:'var(--text-faint)'}},'In Progress'),
      React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:8}},
        ...achs.filter(a=>!a.unlocked).map(a=>
          React.createElement('div',{key:a.id,style:{display:'flex',alignItems:'center',gap:14,background:'var(--surface-card)',border:'1px solid var(--border-subtle)',borderRadius:'var(--radius-xl)',padding:'14px 16px',opacity:a.progress===0?0.5:1}},
            React.createElement('span',{style:{fontSize:28,flexShrink:0,filter:a.progress===0?'grayscale(1)':'none'}},a.icon),
            React.createElement('div',{style:{flex:1}},
              React.createElement('p',{style:{margin:'0 0 2px',fontWeight:700,color:'var(--text-strong)',fontSize:'var(--text-sm)'}},''+a.title),
              React.createElement('p',{style:{margin:'0 0 6px',fontSize:'var(--text-xs)',color:'var(--text-muted)',lineHeight:1.4}},''+a.desc),
              a.progress > 0 && React.createElement('div',null,
                React.createElement('div',{style:{background:'var(--surface-muted)',borderRadius:999,height:4}},
                  React.createElement('div',{style:{height:'100%',width:a.progress+'%',background:'var(--indigo-600)',borderRadius:999}})
                ),
                React.createElement('p',{style:{margin:'3px 0 0',fontSize:10,color:'var(--text-faint)'}},a.progress+'% complete')
              )
            )
          )
        )
      )
    )
  );
}
window.Achievements = Achievements;

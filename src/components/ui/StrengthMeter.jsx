export function StrengthMeter({ score }) {
  const levels = [
    { max:20,  label:'Weak',     color:'#b91c1c' },
    { max:40,  label:'Fair',     color:'#c2410c' },
    { max:60,  label:'Moderate', color:'#92400e' },
    { max:80,  label:'Strong',   color:'#166534' },
    { max:100, label:'Excellent',color:'#14532d' },
  ]
  const { label, color } = levels.find(l => score <= l.max) || levels[4]

  return (
    <div role="meter" aria-valuenow={score} aria-valuemin={0} aria-valuemax={100} aria-label={`Strength: ${label}`}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom:10 }}>
        <span style={{ fontSize:13, fontWeight:800, color, letterSpacing:'0.02em' }}>{label}</span>
        <span style={{ fontSize:22, fontWeight:900, color, letterSpacing:'-0.03em', lineHeight:1 }}>
          {score}<span style={{ fontSize:12, fontWeight:500, marginLeft:2, opacity:0.5 }}>/100</span>
        </span>
      </div>
      <div style={{ height:7, background:'#e8e0d8', borderRadius:99, overflow:'hidden' }}>
        <div style={{
          height:'100%', width:`${score}%`, background:color,
          borderRadius:99,
          transition:'width 0.5s cubic-bezier(.16,1,.3,1), background 0.3s',
        }}/>
      </div>
      <div style={{ display:'flex', justifyContent:'space-between', marginTop:5 }}>
        {['Weak','Fair','Moderate','Strong','Excellent'].map((l, i) => (
          <span key={l} style={{
            fontSize:9, fontWeight: score > i*20 ? 700 : 400,
            color: score > i*20 ? color : '#c4b8ac',
            letterSpacing:'0.03em', textTransform:'uppercase'
          }}>{l}</span>
        ))}
      </div>
    </div>
  )
}

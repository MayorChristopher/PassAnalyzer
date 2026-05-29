import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer style={{ borderTop:'1px solid #e8e0d8', background:'#f8f5f0' }}>
      <div style={{ maxWidth:1200, margin:'0 auto', padding:'16px 20px', display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'space-between', gap:12 }}>
        <div style={{ minWidth:0 }}>
          <span style={{ fontSize:13, fontWeight:700, color:'#1a1208' }}>NG Password Analyzer</span>
          <span style={{ fontSize:12, color:'#9c8878', marginLeft:8 }}>MOUAU Computer Science Research · 2026</span>
        </div>
        <nav style={{ display:'flex', gap:20 }}>
          {[['/', 'Analyze'], ['/about', 'About']].map(([to, label]) => (
            <Link key={to} to={to} style={{ fontSize:12, color:'#6b5c4e', fontWeight:600 }}
              onMouseEnter={e => e.currentTarget.style.color='#c8410a'}
              onMouseLeave={e => e.currentTarget.style.color='#6b5c4e'}>
              {label}
            </Link>
          ))}
        </nav>
        <span style={{ fontSize:11, color:'#9c8878' }}>Passwords are never stored or transmitted</span>
      </div>
    </footer>
  )
}

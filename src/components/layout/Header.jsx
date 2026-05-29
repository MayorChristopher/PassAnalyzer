import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

export function Header() {
  const [open, setOpen] = useState(false)
  const [apiOnline, setApiOnline] = useState(false)
  const { pathname } = useLocation()

  // Close menu on route change
  useEffect(() => { setOpen(false) }, [pathname])

  useEffect(() => {
    fetch((import.meta.env.VITE_API_URL || 'http://localhost:5000/api') + '/patterns')
      .then(() => setApiOnline(true))
      .catch(() => setApiOnline(false))
  }, [])

  const navLinks = [['/profile', 'Analyze'], ['/about', 'About']]

  return (
    <header style={{
      background: 'rgba(248,245,240,0.97)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid #e8e0d8',
      position: 'sticky', top: 0, zIndex: 50,
    }}>
      <div style={{ maxWidth:1200, margin:'0 auto', padding:'0 16px', height:52, display:'flex', alignItems:'center', justifyContent:'space-between', gap:8 }}>

        <Link to="/" style={{ display:'flex', alignItems:'center', gap:10, minWidth:0, overflow:'hidden' }}>
          <div style={{ width:30, height:30, borderRadius:8, background:'#1a1208', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
          </div>
          <div style={{ minWidth:0 }}>
            <span style={{ fontWeight:700, fontSize:14, color:'#1a1208', display:'block', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>NG Password Analyzer</span>
            <span style={{ fontSize:10, color:'#9c8878', display:'block' }}>MOUAU Research · 2026</span>
          </div>
        </Link>

        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          <nav style={{ display:'flex', alignItems:'center', gap:2 }} className="hidden-mobile">
            {navLinks.map(([to, label]) => (
              <Link key={to} to={to} style={{
                padding:'5px 14px', borderRadius:7, fontSize:12, fontWeight:600,
                color: pathname === to ? '#fff' : '#6b5c4e',
                background: pathname === to ? '#1a1208' : 'transparent',
                transition:'all 0.12s',
              }}>{label}</Link>
            ))}
          </nav>

          <button onClick={() => setOpen(o => !o)} className="show-mobile" style={{ background:'none', border:'none', cursor:'pointer', color:'#1a1208', padding:4 }}>
            {open ? <X size={20}/> : <Menu size={20}/>}
          </button>
        </div>
      </div>

      {open && (
        <div className="show-mobile" style={{ borderTop:'1px solid #e8e0d8', padding:'8px 16px 12px', flexDirection:'column', gap:2, background:'rgba(248,245,240,0.97)' }}>
          {navLinks.map(([to, label]) => (
            <Link key={to} to={to} style={{
              padding:'10px 12px', borderRadius:8, fontSize:14, fontWeight:600,
              color: pathname === to ? '#fff' : '#1a1208',
              background: pathname === to ? '#1a1208' : 'transparent',
            }}>{label}</Link>
          ))}
          <div style={{ marginTop:8, paddingTop:8, borderTop:'1px solid #e8e0d8', fontSize:11, color:'#9c8878' }}>
            {apiOnline ? 'Enhanced analysis active' : 'Running in offline mode'}
          </div>
        </div>
      )}
    </header>
  )
}

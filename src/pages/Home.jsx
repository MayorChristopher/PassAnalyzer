import { useNavigate } from 'react-router-dom'
import { CheckCircle } from 'lucide-react'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="grid-bg" style={{ minHeight:'100vh' }}>
      <div className="page-wrap">

        {/* ══ HERO ══════════════════════════════════════════════ */}
        <section className="hero-grid">

          {/* Left */}
          <div className="fade-up">
            <div style={{ display:'inline-flex', alignItems:'center', gap:6, background:'rgba(200,65,10,0.08)', border:'1px solid rgba(200,65,10,0.2)', borderRadius:6, padding:'4px 12px', marginBottom:18 }}>
              <span style={{ fontSize:11, fontWeight:700, color:'#9a3412' }}>MOUAU Computer Science Research · 2026</span>
            </div>

            <h1 style={{ fontSize:'clamp(1.7rem,5vw,3rem)', fontWeight:800, color:'#1a1208', lineHeight:1.15, letterSpacing:'-0.02em', marginBottom:16 }}>
              Your password is weaker<br/>
              <span style={{ color:'#c8410a' }}>than you think.</span>
            </h1>

            <p style={{ fontSize:15, color:'#6b5c4e', lineHeight:1.8, marginBottom:28, maxWidth:440 }}>
              Standard tools don't catch <strong style={{ color:'#1a1208' }}>Nigerian names</strong> or <strong style={{ color:'#1a1208' }}>local services</strong> in passwords.
              <span className="hidden-mobile"> This tool was built specifically for Nigerian users — it understands your names, your services, and how attackers target you.</span>
            </p>

            <div className="hero-buttons">
              <button className="btn btn-primary btn-lg" onClick={() => navigate('/profile')}>
                Check my password
              </button>
              <button className="btn btn-ghost btn-lg" onClick={() => navigate('/about')}>
                See how it works
              </button>
            </div>

            <div style={{ display:'flex', flexWrap:'wrap', gap:'6px 20px', marginTop:4 }} className="hidden-mobile">
              {['No account needed', 'Works without internet', 'Password is never stored'].map(t => (
                <span key={t} style={{ fontSize:12, color:'#9c8878', display:'flex', alignItems:'center', gap:5 }}>
                  <CheckCircle size={11} style={{ color:'#c8410a' }}/> {t}
                </span>
              ))}
            </div>
          </div>

          {/* Right — live proof */}
          <div className="fade-up-1">
            <div style={{ background:'#fff', border:'1px solid #e8e0d8', borderRadius:14, overflow:'hidden', boxShadow:'0 2px 12px rgba(26,18,8,0.08)' }}>

              <div style={{ padding:'14px 18px', borderBottom:'1px solid #e8e0d8', display:'flex', alignItems:'center', justifyContent:'space-between', background:'#faf8f5' }}>
                <span style={{ fontSize:12, fontWeight:700, color:'#1a1208' }}>Why standard tools fail Nigerians</span>
                <span style={{ fontSize:10, color:'#9c8878', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.05em' }}>live example</span>
              </div>

              <div style={{ padding:'16px 18px', borderBottom:'1px solid #e8e0d8' }}>
                <div style={{ fontSize:10, color:'#9c8878', marginBottom:6, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.06em' }}>Password tested</div>
                <code style={{ fontSize:17, fontWeight:700, color:'#1a1208', letterSpacing:'0.03em', wordBreak:'break-all', lineHeight:1.4 }}>Chukwuemeka2024!</code>
              </div>

              <div className="stat-pair">
                <div style={{ padding:'16px 18px', borderRight:'1px solid #e8e0d8' }}>
                  <div style={{ fontSize:10, fontWeight:700, color:'#9c8878', marginBottom:8, textTransform:'uppercase', letterSpacing:'0.07em' }}>Generic tool</div>
                  <div style={{ fontSize:26, fontWeight:900, color:'#92400e', lineHeight:1, marginBottom:6 }}>Medium</div>
                  <div style={{ fontSize:12, color:'#9c8878', lineHeight:1.6 }}>Has uppercase, number, symbol. Looks fine.</div>
                </div>
                <div style={{ padding:'16px 18px', background:'rgba(185,28,28,0.03)' }}>
                  <div style={{ fontSize:10, fontWeight:700, color:'#991b1b', marginBottom:8, textTransform:'uppercase', letterSpacing:'0.07em' }}>This tool</div>
                  <div style={{ fontSize:26, fontWeight:900, color:'#b91c1c', lineHeight:1, marginBottom:6 }}>Weak</div>
                  <div style={{ fontSize:12, color:'#6b5c4e', lineHeight:1.6 }}>"Chukwuemeka" is an Igbo name — first thing attackers try.</div>
                </div>
              </div>

              <div style={{ padding:'12px 18px', background:'rgba(200,65,10,0.05)', borderTop:'1px solid #e8e0d8', fontSize:12, color:'#9a3412', lineHeight:1.6 }} className="hidden-mobile">
                💡 Name + year + symbol is the most common Nigerian password pattern. It's in every attacker's wordlist.
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  )
}

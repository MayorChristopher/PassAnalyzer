import { useNavigate } from 'react-router-dom'
import { ArrowRight, CheckCircle } from 'lucide-react'

export default function About() {
  const navigate = useNavigate()

  return (
    <div className="grid-bg" style={{ minHeight:'100vh' }}>
      <div className="page-wrap">
        <section style={{ padding:'clamp(24px,4vw,56px) 0 clamp(40px,6vw,80px)' }}>

          <div style={{ display:'inline-flex', alignItems:'center', gap:6, background:'rgba(200,65,10,0.08)', border:'1px solid rgba(200,65,10,0.2)', borderRadius:6, padding:'4px 12px', marginBottom:20 }}>
            <span style={{ fontSize:11, fontWeight:700, color:'#9a3412' }}>MOUAU Computer Science · Final Year Research · 2026</span>
          </div>

          <h1 style={{ fontSize:'clamp(1.6rem,3vw,2.4rem)', fontWeight:800, color:'#1a1208', letterSpacing:'-0.02em', marginBottom:12, lineHeight:1.15 }}>
            Why we built this
          </h1>
          <p style={{ fontSize:15, color:'#6b5c4e', marginBottom:40, maxWidth:600, lineHeight:1.8 }}>
            Every Nigerian who has ever used their name, their child's name, or their bank's name in a password
            has been told by a generic tool that their password is "Medium" or even "Strong."
            That is wrong — and this research proves it.
          </p>

          {/* The problem */}
          <div style={{ background:'rgba(185,28,28,0.04)', border:'1px solid rgba(185,28,28,0.16)', borderRadius:14, padding:'24px', marginBottom:20 }}>
            <h2 style={{ fontSize:16, fontWeight:800, color:'#991b1b', marginBottom:12 }}>The problem</h2>
            <p style={{ fontSize:14, color:'#1a1208', lineHeight:1.85, marginBottom:14 }}>
              Standard password checkers — the ones built into browsers, used by banks, and recommended by security guides —
              were designed without Nigerian users in mind. They check for length, numbers, and symbols.
              They do not know that <strong>Chukwuemeka</strong>, <strong>Adaeze</strong>, <strong>Balogun</strong>, or <strong>GTBank</strong>
              are among the first words attackers try when targeting Nigerian accounts.
            </p>
            <p style={{ fontSize:14, color:'#1a1208', lineHeight:1.85 }}>
              NIBSS fraud reports (2022–2025) show that credential-based attacks on Nigerian financial accounts
              consistently exploit culturally predictable passwords. The tools meant to prevent this
              are blind to the very patterns being exploited.
            </p>
          </div>

          {/* What this system does */}
          <div style={{ background:'rgba(22,101,52,0.04)', border:'1px solid rgba(22,101,52,0.16)', borderRadius:14, padding:'24px', marginBottom:20 }}>
            <h2 style={{ fontSize:16, fontWeight:800, color:'#14532d', marginBottom:16 }}>What this system does differently</h2>
            <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
              {[
                { title:'Knows Nigerian names', body:'A dictionary of 200+ Igbo, Yoruba, and Hausa names — including common variations and combinations — is checked against every password.' },
                { title:'Understands local services', body:'GTBank, Access Bank, Jumia, JAMB, WAEC, MTN — names of services Nigerians use daily are flagged as high-risk password components.' },
                { title:'Adapts to who you are', body:"A banking professional and a student face different threats and understand security differently. Feedback is tailored to your literacy level and what you're protecting." },
                { title:'Shows you the gap', body:'The comparison feature shows exactly what a generic tool would say versus what this engine finds — making the research finding visible and tangible.' },
              ].map(({ title, body }) => (
                <div key={title} style={{ display:'flex', gap:12, alignItems:'flex-start' }}>
                  <CheckCircle size={15} style={{ color:'#166534', flexShrink:0, marginTop:2 }}/>
                  <div>
                    <span style={{ fontSize:13, fontWeight:700, color:'#1a1208' }}>{title} — </span>
                    <span style={{ fontSize:13, color:'#6b5c4e', lineHeight:1.7 }}>{body}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Privacy */}
          <div className="panel" style={{ padding:'24px', marginBottom:20 }}>
            <h2 style={{ fontSize:16, fontWeight:800, color:'#1a1208', marginBottom:12 }}>Your password never leaves your device</h2>
            <p style={{ fontSize:14, color:'#6b5c4e', lineHeight:1.85, marginBottom:12 }}>
              The core analysis runs entirely in your browser. When an internet connection is available,
              your password is converted to a SHA-256 hash before any network call is made —
              meaning the actual password is never transmitted or stored anywhere.
            </p>
            <p style={{ fontSize:14, color:'#6b5c4e', lineHeight:1.85 }}>
              No account. No tracking. No analytics. The tool works fully offline.
            </p>
          </div>

          {/* References */}
          <div className="panel" style={{ marginBottom:32, overflow:'hidden' }}>
            <div style={{ padding:'13px 18px', borderBottom:'1px solid #e8e0d8', background:'#faf8f5', borderRadius:'14px 14px 0 0' }}>
              <span style={{ fontSize:12, fontWeight:700, color:'#6b5c4e', textTransform:'uppercase', letterSpacing:'0.07em' }}>Research references</span>
            </div>
            <div className="refs-grid">
              {[
                'NIBSS Fraud Reports (2022–2025)',
                'CBN Risk-Based Cybersecurity Framework',
                'Protection Motivation Theory — Rogers (1975)',
                'zxcvbn password estimator — Dropbox Research',
                'NIST SP 800-63B Digital Identity Guidelines',
                'MOUAU Computer Science Department',
              ].map(r => (
                <div key={r} style={{ display:'flex', alignItems:'flex-start', gap:8, fontSize:13, color:'#1a1208', lineHeight:1.6 }}>
                  <CheckCircle size={11} style={{ color:'#c8410a', flexShrink:0, marginTop:3 }}/>{r}
                </div>
              ))}
            </div>
          </div>

          <button className="btn btn-primary btn-lg" onClick={() => navigate('/')}>
            Try the analyzer <ArrowRight size={14}/>
          </button>

        </section>
      </div>
    </div>
  )
}

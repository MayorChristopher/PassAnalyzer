import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { StrengthMeter } from '../components/ui/StrengthMeter'
import { usePasswordStrength } from '../hooks/usePasswordStrength'
import {
  ChevronLeft, AlertTriangle, Lightbulb, Clock,
  RefreshCw, ShieldAlert, Hash, ArrowRight, CheckCircle, Eye, EyeOff, Wifi, WifiOff
} from 'lucide-react'

function fmt(n) {
  if (!n) return '—'
  if (n >= 1e12) return `${(n/1e12).toFixed(1)}T`
  if (n >= 1e9)  return `${(n/1e9).toFixed(1)}B`
  if (n >= 1e6)  return `${(n/1e6).toFixed(1)}M`
  if (n >= 1e3)  return `${(n/1e3).toFixed(1)}K`
  return String(n)
}

const NIGERIAN_TYPES = ['nigerian_name','local_service','ethnic_name','yoruba_name','igbo_name','hausa_name','nigerian_slang','local_bank']

export default function PasswordCheck() {
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const profile = JSON.parse(sessionStorage.getItem('userProfile') || '{}')
  const { result, loading, source } = usePasswordStrength(password, profile)

  const handleCompare = () => {
    sessionStorage.setItem('comparePassword', password)
    navigate('/compare')
  }

  return (
    <div className="grid-bg" style={{ minHeight: '100vh' }}>
      <div className="page-wrap" style={{ maxWidth: 680, paddingTop: 32, paddingBottom: 60 }}>

        {/* Top bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
          <button onClick={() => navigate('/profile')} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-2)', fontWeight: 600 }}>
            <ChevronLeft size={15} /> Back
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {source === 'api' && (
              <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, fontWeight: 700, color: '#166534', background: 'var(--success-dim)', border: '1px solid var(--success-border)', padding: '3px 10px', borderRadius: 6 }}>
                <Wifi size={10} /> Live
              </span>
            )}
            {source === 'local' && (
              <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, fontWeight: 700, color: 'var(--warning)', background: 'var(--warning-dim)', border: '1px solid rgba(146,64,14,0.25)', padding: '3px 10px', borderRadius: 6 }}>
                <WifiOff size={10} /> Offline
              </span>
            )}
          </div>
        </div>

        <h1 style={{ fontSize: 'clamp(1.4rem,3vw,1.9rem)', fontWeight: 800, color: 'var(--text)', letterSpacing: '-0.02em', marginBottom: 6 }}>
          Password Analyzer
        </h1>
        <p style={{ fontSize: 14, color: 'var(--text-2)', marginBottom: 24, lineHeight: 1.7 }}>
          Real-time analysis with Nigerian cultural context
        </p>

        {/* Input */}
        <div className="panel" style={{ marginBottom: 16 }}>
          <div className="panel-header">
            <span className="panel-title">Test your password</span>
            {password && (
              <button onClick={() => setPassword('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-3)', fontSize: 12, display: 'flex', alignItems: 'center', gap: 4 }}>
                <RefreshCw size={10} /> Clear
              </button>
            )}
          </div>
          <div className="panel-body">
            <div style={{ position: 'relative' }}>
              <input
                type={show ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter any password to analyze…"
                autoComplete="off"
                className="pw-input"
              />
              <button type="button" onClick={() => setShow(s => !s)}
                style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-3)', padding: 2, display: 'flex' }}>
                {show ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 8 }}>
              <Hash size={9} style={{ color: 'var(--text-3)' }} />
              <span style={{ fontSize: 11, color: 'var(--text-3)' }}>SHA-256 hashed before any network call — password never transmitted</span>
            </div>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="panel" style={{ padding: '20px 18px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="spinner" style={{ width: 14, height: 14, border: '2px solid var(--border)', borderTopColor: 'var(--accent)', borderRadius: '50%', flexShrink: 0 }} />
            <span style={{ fontSize: 13, color: 'var(--text-2)' }}>Evaluating patterns…</span>
          </div>
        )}

        {/* Empty state */}
        {!result && !loading && !password && (
          <div className="panel" style={{ padding: '40px 24px', textAlign: 'center' }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>🔐</div>
            <p style={{ color: 'var(--text)', fontSize: 14, marginBottom: 6, fontWeight: 700 }}>Ready to analyze</p>
            <p style={{ color: 'var(--text-3)', fontSize: 13, lineHeight: 1.7 }}>Type a password above — results appear instantly</p>
          </div>
        )}

        {/* Results */}
        {result && !loading && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} className="fade-up">

            {/* Score */}
            <div className="panel">
              <div className="panel-header">
                <span className="panel-title">Password strength</span>
              </div>
              <div className="panel-body">
                <StrengthMeter score={result.strengthScore} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 14 }}>
                  <div className="kpi">
                    <div className="kpi-label"><Clock size={9} style={{ display: 'inline', marginRight: 3 }} />Time to crack</div>
                    <div className="kpi-value" style={{ wordBreak: 'break-word' }}>{result.timeToCrack}</div>
                  </div>
                  <div className="kpi">
                    <div className="kpi-label">Guess attempts</div>
                    <div className="kpi-value">{fmt(result.guessAttempts)}</div>
                  </div>
                </div>
                {result.breachMatch && (
                  <div className="alert alert-danger" style={{ marginTop: 12 }}>
                    <ShieldAlert size={13} style={{ flexShrink: 0, marginTop: 1 }} />
                    This password was found in a data breach — do not use it
                  </div>
                )}
              </div>
            </div>

            {/* Personalized insight */}
            <div style={{ background: '#fff', border: '2px solid var(--accent)', borderRadius: 14, boxShadow: '0 2px 8px rgba(200,65,10,0.1)' }}>
              <div style={{ padding: '13px 16px', borderBottom: '1px solid rgba(200,65,10,0.12)', display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(200,65,10,0.04)', borderRadius: '12px 12px 0 0' }}>
                <Lightbulb size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                <span style={{ fontSize: 13, fontWeight: 700, color: '#9a3412' }}>What this means for you</span>
                <span style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--text-3)', fontWeight: 600 }}>personalised</span>
              </div>
              <div style={{ padding: '14px 16px' }}>
                <p style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.85, whiteSpace: 'pre-line' }}>{result.feedbackMessage}</p>
              </div>
            </div>

            {/* Nigerian patterns */}
            {result.detectedPatterns?.length > 0 && (() => {
              const nigerian = result.detectedPatterns.filter(p => NIGERIAN_TYPES.includes(p.type))
              const other    = result.detectedPatterns.filter(p => !NIGERIAN_TYPES.includes(p.type))
              return (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {nigerian.length > 0 && (
                    <div style={{ background: 'rgba(185,28,28,0.04)', border: '1px solid rgba(185,28,28,0.18)', borderRadius: 12 }}>
                      <div style={{ padding: '11px 16px', borderBottom: '1px solid rgba(185,28,28,0.1)', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <AlertTriangle size={13} style={{ color: '#b91c1c', flexShrink: 0 }} />
                        <span style={{ fontSize: 12, fontWeight: 700, color: '#991b1b' }}>Nigerian pattern detected</span>
                      </div>
                      <div style={{ padding: '12px 16px', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {nigerian.map((p, i) => <span key={i} className="tag tag-red">{p.value} · {p.type.replace(/_/g, ' ')}</span>)}
                      </div>
                    </div>
                  )}
                  {other.length > 0 && (
                    <div className="panel">
                      <div className="panel-header">
                        <span className="panel-title">Other weak patterns</span>
                        <span className="tag tag-orange">{other.length} found</span>
                      </div>
                      <div className="panel-body" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {other.map((p, i) => {
                          const cls = p.severity === 'critical' ? 'tag-red' : p.severity === 'high' ? 'tag-orange' : 'tag-yellow'
                          return <span key={i} className={`tag ${cls}`}>{p.value} · {p.type.replace(/_/g, ' ')}</span>
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )
            })()}

            {/* Problems */}
            {result.problems?.length > 0 && (
              <div style={{ background: 'rgba(185,28,28,0.04)', border: '1px solid rgba(185,28,28,0.16)', borderRadius: 12 }}>
                <div style={{ padding: '11px 16px', borderBottom: '1px solid rgba(185,28,28,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, fontWeight: 700, color: '#991b1b' }}>
                    <AlertTriangle size={12} style={{ color: '#b91c1c' }} /> Problems found
                  </span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#b91c1c', background: 'rgba(185,28,28,0.08)', border: '1px solid rgba(185,28,28,0.18)', borderRadius: 6, padding: '2px 8px' }}>
                    {result.problems.length}
                  </span>
                </div>
                <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 9 }}>
                  {result.problems.map((p, i) => (
                    <div key={i} style={{ display: 'flex', gap: 10, fontSize: 13, color: 'var(--text)', lineHeight: 1.6, alignItems: 'flex-start' }}>
                      <span style={{ marginTop: 6, width: 5, height: 5, borderRadius: '50%', background: '#b91c1c', flexShrink: 0, display: 'inline-block' }} />
                      {p}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recommendations */}
            {result.recommendations?.length > 0 && (
              <div style={{ background: 'rgba(22,101,52,0.04)', border: '1px solid rgba(22,101,52,0.18)', borderRadius: 12 }}>
                <div style={{ padding: '11px 16px', borderBottom: '1px solid rgba(22,101,52,0.1)' }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#14532d' }}>How to fix it</span>
                </div>
                <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {result.recommendations.map((r, i) => (
                    <div key={i} style={{ display: 'flex', gap: 12, fontSize: 13, color: 'var(--text)', alignItems: 'flex-start', lineHeight: 1.6 }}>
                      <span style={{ background: 'rgba(22,101,52,0.1)', color: '#14532d', fontWeight: 700, fontSize: 11, borderRadius: 6, padding: '1px 7px', flexShrink: 0, marginTop: 1 }}>{i + 1}</span>
                      {r}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div style={{ display: 'flex', gap: 10, marginTop: 4, flexWrap: 'wrap' }}>
              <button className="btn btn-ghost" onClick={() => setPassword('')} style={{ flex: 1 }}>
                <RefreshCw size={13} /> Try Another
              </button>
              <button className="btn btn-primary" onClick={handleCompare} style={{ flex: 1 }}>
                Compare Feedback <ArrowRight size={13} />
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  )
}

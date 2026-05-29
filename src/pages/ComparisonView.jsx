import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { StrengthMeter } from '../components/ui/StrengthMeter'
import { evaluateBoth } from '../services/api'
import { evaluatePassword as localEvaluate } from '../services/strengthEvaluator'
import { ChevronLeft, CheckCircle, ArrowRight, TrendingDown } from 'lucide-react'

export default function ComparisonView() {
  const navigate = useNavigate()
  const password = sessionStorage.getItem('comparePassword') || ''
  const profile  = JSON.parse(sessionStorage.getItem('userProfile') || '{}')
  const userId   = sessionStorage.getItem('userId')
  const [data, setData]       = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!password) { navigate('/check'); return }
    async function load() {
      try {
        const result = await evaluateBoth(password, userId)
        setData(result)
      } catch {
        setData({ generic: localEvaluate(password, {}), personalized: localEvaluate(password, profile) })
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const masked = password.length > 4
    ? password[0] + password[1] + '*'.repeat(Math.max(0, password.length - 4)) + password.slice(-2)
    : '****'

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 240, gap: 12, color: 'var(--text-2)', fontSize: 13 }}>
        <div className="spinner" style={{ width: 16, height: 16, border: '2px solid var(--border)', borderTopColor: 'var(--accent)', borderRadius: '50%' }} />
        Generating comparison…
      </div>
    )
  }

  const { generic, personalized } = data
  const diff = generic.strengthScore - personalized.strengthScore

  return (
    <div className="grid-bg" style={{ minHeight: '100vh' }}>
      <div className="page-wrap" style={{ paddingTop: 32, paddingBottom: 60 }}>

        <button onClick={() => navigate('/check')} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-2)', fontWeight: 600, marginBottom: 28 }}>
          <ChevronLeft size={15} /> Back to Analyzer
        </button>

        <h1 style={{ fontSize: 'clamp(1.4rem,3vw,1.9rem)', fontWeight: 800, color: 'var(--text)', letterSpacing: '-0.02em', marginBottom: 6 }}>
          Generic vs Personalised
        </h1>
        <p style={{ fontSize: 14, color: 'var(--text-2)', marginBottom: 8, lineHeight: 1.7 }}>
          See exactly what generic tools miss about your password
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 28 }}>
          <span style={{ fontSize: 12, color: 'var(--text-3)' }}>Password tested:</span>
          <code style={{ fontSize: 12, fontFamily: 'monospace', background: '#faf8f5', border: '1px solid var(--border)', padding: '3px 10px', borderRadius: 6, color: 'var(--text-2)' }}>{masked}</code>
        </div>

        {/* Score difference callout */}
        {diff > 0 && (
          <div className="alert alert-warning" style={{ marginBottom: 20 }}>
            <TrendingDown size={14} style={{ flexShrink: 0, marginTop: 1 }} />
            Generic tools rate this password <strong>{diff} points higher</strong> than our Nigerian-aware analysis. That gap represents real risk being missed.
          </div>
        )}

        {/* Side by side */}
        <div className="compare-grid" style={{ marginBottom: 20 }}>
          {/* Generic */}
          <div className="panel">
            <div className="panel-header">
              <span className="panel-title">Generic Feedback</span>
              <span className="tag tag-muted">Standard</span>
            </div>
            <div className="panel-body">
              <StrengthMeter score={generic.strengthScore} />
              {generic.problems?.length > 0 && (
                <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8, borderTop: '1px solid var(--border)', paddingTop: 14 }}>
                  {generic.problems.slice(0, 4).map((p, i) => (
                    <div key={i} style={{ display: 'flex', gap: 8, fontSize: 12, color: 'var(--text-2)', alignItems: 'flex-start' }}>
                      <span style={{ color: 'var(--border-2)', marginTop: 1 }}>—</span>{p}
                    </div>
                  ))}
                </div>
              )}
              <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--border)' }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>Recommendation</p>
                <p style={{ fontSize: 13, color: 'var(--text-2)' }}>{generic.recommendations?.[0] || 'Add special characters to improve strength.'}</p>
              </div>
            </div>
          </div>

          {/* Personalized */}
          <div style={{ background: '#fff', border: '2px solid var(--accent)', borderRadius: 'var(--radius-lg)', boxShadow: '0 2px 8px rgba(200,65,10,0.1)' }}>
            <div style={{ padding: '13px 18px', borderBottom: '1px solid rgba(200,65,10,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(200,65,10,0.04)', borderRadius: 'calc(var(--radius-lg) - 2px) calc(var(--radius-lg) - 2px) 0 0' }}>
              <span className="panel-title">Personalised Feedback</span>
              <span className="tag tag-orange">🇳🇬 Nigeria</span>
            </div>
            <div className="panel-body">
              <StrengthMeter score={personalized.strengthScore} />
              {personalized.problems?.length > 0 && (
                <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8, borderTop: '1px solid var(--border)', paddingTop: 14 }}>
                  {personalized.problems.slice(0, 4).map((p, i) => (
                    <div key={i} style={{ display: 'flex', gap: 8, fontSize: 12, color: '#991b1b', alignItems: 'flex-start' }}>
                      <span style={{ marginTop: 1 }}>—</span>{p}
                    </div>
                  ))}
                </div>
              )}
              <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--border)' }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>Recommendation</p>
                <p style={{ fontSize: 13, color: 'var(--text-2)', whiteSpace: 'pre-line' }}>{personalized.feedbackMessage?.split('\n')[0]}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Why it matters */}
        <div className="panel" style={{ marginBottom: 28 }}>
          <div className="panel-header">
            <span className="panel-title">Why personalised analysis matters</span>
          </div>
          <div className="panel-body">
            <div className="about-grid">
              {[
                'Detects Nigerian names generic tools miss',
                'Explains WHY a password is actually weak',
                'References local fraud patterns (NIBSS data)',
                'Gives actionable, culturally-relevant advice',
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text)' }}>
                  <CheckCircle size={13} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <button className="btn btn-primary btn-lg" onClick={() => navigate('/check')}>
          Check Another Password <ArrowRight size={14} />
        </button>

      </div>
    </div>
  )
}

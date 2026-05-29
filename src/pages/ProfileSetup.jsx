import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { RadioCard } from '../components/ui/RadioCard'
import { createProfile } from '../services/api'
import { Lock, Loader, ArrowRight, ChevronLeft } from 'lucide-react'

const literacyOptions = [
  { value: 'low',    label: 'New to online security',                  description: "I'm just learning about passwords" },
  { value: 'medium', label: 'I use banking and social media regularly', description: 'I know the basics of staying safe online' },
  { value: 'high',   label: 'I understand technical security concepts', description: 'I know about encryption, entropy, and best practices' },
]
const deviceOptions = [
  { value: 'mobile',  label: 'Mobile phone' },
  { value: 'tablet',  label: 'Tablet' },
  { value: 'desktop', label: 'Computer' },
]
const usageOptions = [
  { value: 'banking',    label: 'Banking and money transfers', description: 'GTBank, Access Bank, UBA, etc.' },
  { value: 'ecommerce',  label: 'Online shopping',             description: 'Jumia, Konga, etc.' },
  { value: 'government', label: 'Government services',         description: 'JAMB, WAEC, NIMC, etc.' },
  { value: 'social',     label: 'Social media',                description: 'WhatsApp, Facebook, Instagram, etc.' },
  { value: 'general',    label: 'General browsing',            description: 'Email, news, entertainment' },
]

export default function ProfileSetup() {
  const navigate = useNavigate()
  const [profile, setProfile] = useState({ literacyLevel: '', deviceType: '', usageContext: '' })
  const [loading, setLoading] = useState(false)

  const set = (key, val) => setProfile(p => ({ ...p, [key]: val }))
  const canContinue = profile.literacyLevel && profile.deviceType && profile.usageContext
  const filled = [profile.literacyLevel, profile.deviceType, profile.usageContext].filter(Boolean).length

  const handleContinue = async () => {
    setLoading(true)
    try {
      const data = await createProfile(profile)
      sessionStorage.setItem('userId', data.userId)
    } catch { /* continue offline */ }
    finally {
      sessionStorage.setItem('userProfile', JSON.stringify(profile))
      setLoading(false)
      navigate('/check')
    }
  }

  return (
    <div className="grid-bg" style={{ minHeight: '100vh' }}>
      <div className="page-wrap" style={{ maxWidth: 560, paddingTop: 32, paddingBottom: 60 }}>

        {/* Top bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
          <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-2)', fontWeight: 600 }}>
            <ChevronLeft size={15} /> Back
          </button>
          <span style={{ fontSize: 12, color: 'var(--text-3)', fontWeight: 600 }}>{filled}/3 answered</span>
        </div>

        <h1 style={{ fontSize: 'clamp(1.4rem,3vw,1.9rem)', fontWeight: 800, color: 'var(--text)', letterSpacing: '-0.02em', marginBottom: 6 }}>
          Personalise Your Experience
        </h1>
        <p style={{ fontSize: 14, color: 'var(--text-2)', marginBottom: 32, lineHeight: 1.7 }}>
          3 quick questions so we can tailor your security advice
        </p>

        {/* Q1 */}
        <div style={{ marginBottom: 28 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10 }}>
            01 · Digital security experience
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {literacyOptions.map(opt => (
              <RadioCard key={opt.value} name="literacy" value={opt.value}
                checked={profile.literacyLevel === opt.value} onChange={() => set('literacyLevel', opt.value)}
                label={opt.label} description={opt.description} />
            ))}
          </div>
        </div>

        {/* Q2 */}
        <div style={{ marginBottom: 28 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10 }}>
            02 · Your device
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {deviceOptions.map(opt => (
              <RadioCard key={opt.value} name="device" value={opt.value}
                checked={profile.deviceType === opt.value} onChange={() => set('deviceType', opt.value)}
                label={opt.label} />
            ))}
          </div>
        </div>

        {/* Q3 */}
        <div style={{ marginBottom: 28 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10 }}>
            03 · Primary password use
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {usageOptions.map(opt => (
              <RadioCard key={opt.value} name="usage" value={opt.value}
                checked={profile.usageContext === opt.value} onChange={() => set('usageContext', opt.value)}
                label={opt.label} description={opt.description} />
            ))}
          </div>
        </div>

        {/* Privacy note */}
        <div className="panel" style={{ padding: '14px 16px', marginBottom: 24, display: 'flex', alignItems: 'flex-start', gap: 10 }}>
          <Lock size={14} style={{ color: 'var(--text-3)', flexShrink: 0, marginTop: 1 }} />
          <p style={{ fontSize: 12, color: 'var(--text-3)', lineHeight: 1.6, margin: 0 }}>
            Your answers personalise feedback only. Nothing is stored or linked to your identity.
          </p>
        </div>

        <button className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}
          onClick={handleContinue} disabled={!canContinue || loading}>
          {loading
            ? <><Loader size={15} className="spinner" /> Setting up...</>
            : <>Continue to Analyzer <ArrowRight size={15} /></>}
        </button>

      </div>
    </div>
  )
}

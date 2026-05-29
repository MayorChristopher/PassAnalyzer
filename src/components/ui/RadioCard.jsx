export function RadioCard({ name, value, checked, onChange, label, description }) {
  return (
    <label style={{
      display: 'flex', alignItems: 'flex-start', gap: 12, padding: '12px 14px',
      borderRadius: 10, border: `1.5px solid ${checked ? 'var(--accent)' : 'var(--border-2)'}`,
      background: checked ? 'var(--accent-dim)' : '#faf8f5',
      cursor: 'pointer', transition: 'all 0.12s',
    }}>
      <div style={{
        marginTop: 2, width: 16, height: 16, borderRadius: '50%', flexShrink: 0,
        border: `2px solid ${checked ? 'var(--accent)' : 'var(--border-2)'}`,
        background: checked ? 'var(--accent)' : 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {checked && <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#fff' }} />}
      </div>
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} style={{ display: 'none' }} />
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: checked ? 'var(--accent)' : 'var(--text)' }}>{label}</div>
        {description && <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>{description}</div>}
      </div>
    </label>
  )
}
